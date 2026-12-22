const crypto = require("crypto");

function sendJson(res, statusCode, payload) {
  res.status(statusCode).json(payload);
}

function sanitizeText(value, maxLength = 250) {
  return String(value || "").trim().slice(0, maxLength);
}

function sanitizeCustomer(customer = {}) {
  return {
    name: sanitizeText(customer.name, 120),
    phone: sanitizeText(customer.phone, 30),
    address: sanitizeText(customer.address, 500),
    city: sanitizeText(customer.city, 120),
    state: sanitizeText(customer.state, 120),
    pincode: sanitizeText(customer.pincode, 20),
    email: sanitizeText(customer.email, 150)
  };
}

function sanitizeItems(items = []) {
  if (!Array.isArray(items)) return [];

  return items
    .map((item) => ({
      id: sanitizeText(item.id || item.slug || item.name || `item_${Math.random().toString(36).substring(2, 8)}`, 80),
      name: sanitizeText(item.name || item.title || "Spiritual Item", 200),
      qty: Math.max(1, Number(item.qty || item.quantity || 1)),
      price: Math.max(0, Number(item.price ?? 0)),
      url: sanitizeText(item.url || "", 300),
      image: sanitizeText(item.image || "", 300)
    }))
    .filter((item) => item.name && Number.isFinite(item.qty) && Number.isFinite(item.price));
}

function calculateAmount(items) {
  return items.reduce((sum, item) => sum + item.qty * item.price, 0);
}

const FREE_SHIPPING_PREPAID_IDS = new Set([
  "vv_5mukhi_arun_valley_499",
  "vv_5mukhi_arun_valley_499_siddhi"
]);

function calculatePrepaidTotals(items = []) {
  const subtotal = calculateAmount(items);
  const paidItems = items.filter(
    (it) => !it.isFreeGift && it.id !== "free_5_mukhi_rudraksha" && Number(it.price || 0) > 0
  );
  const isSpecialFreeShipping =
    paidItems.length > 0 &&
    paidItems.some((it) => it.id === "vv_5mukhi_arun_valley_499") &&
    paidItems.every((it) => FREE_SHIPPING_PREPAID_IDS.has(it.id));

  if (isSpecialFreeShipping) {
    return { subtotal, prepaidDiscount: 0, shipping: 0, amount: subtotal };
  }

  const prepaidDiscount = Math.round(subtotal * 0.05); // 5% Prepaid Discount
  const shipping = subtotal >= 999 ? 0 : 99;
  const amount = subtotal - prepaidDiscount + shipping;
  return { subtotal, prepaidDiscount, shipping, amount };
}

function createReceipt() {
  return `vv_${Date.now()}_${crypto.randomBytes(3).toString("hex")}`;
}

function createInternalOrderId() {
  return `VV${Date.now().toString().slice(-8)}${crypto.randomBytes(2).toString("hex").toUpperCase()}`;
}

async function createRazorpayOrder(amount, receipt) {
  const keyId = process.env.RAZORPAY_KEY_ID;
  const keySecret = process.env.RAZORPAY_KEY_SECRET;

  if (!keyId || !keySecret) {
    throw new Error("Missing Razorpay credentials. Please configure RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET in environment variables.");
  }

  const response = await fetch("https://api.razorpay.com/v1/orders", {
    method: "POST",
    headers: {
      Authorization: `Basic ${Buffer.from(`${keyId}:${keySecret}`).toString("base64")}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      amount: Math.round(amount * 100),
      currency: "INR",
      receipt,
      payment_capture: 1
    })
  });

  const payload = await response.json();
  if (!response.ok) {
    const reason = payload?.error?.description || "Unable to create Razorpay order";
    throw new Error(reason);
  }

  return payload;
}

function verifyRazorpaySignature(orderId, paymentId, signature) {
  const secret = process.env.RAZORPAY_KEY_SECRET;
  if (!secret) {
    throw new Error("Missing Razorpay secret");
  }

  const digest = crypto
    .createHmac("sha256", secret)
    .update(`${orderId}|${paymentId}`)
    .digest("hex");

  return digest === signature;
}

function parseCheckoutPayload(body = {}) {
  const customer = sanitizeCustomer(body.customer);
  const items = sanitizeItems(body.items);
  const amount = calculateAmount(items);

  return { customer, items, amount };
}

function validateCheckoutPayload(customer, items, amount) {
  if (
    !customer.name ||
    !customer.phone ||
    !customer.email ||
    !customer.address ||
    !customer.city ||
    !customer.state ||
    !customer.pincode
  ) {
    const err = new Error("Full name, phone, email, address, city, state, and pincode are required");
    err.statusCode = 400;
    throw err;
  }

  if (!items.length || amount <= 0) {
    const err = new Error("Cart is empty or invalid");
    err.statusCode = 400;
    throw err;
  }
}

async function saveOrderRecord({ customer, items, paymentMethod = "razorpay", razorpayOrderId = "", razorpayPaymentId = "" }) {
  const orderService = require("../../backend/src/services/orderService");
  if (paymentMethod === "cod") {
    const res = await orderService.createCodOrder({ customer, items });
    return { order_id: res.order.orderId, amount: res.order.amount, created_at: res.order.date };
  }
  const res = await orderService.createOrder({ customer, items, razorpayOrderId, razorpayPaymentId });
  return { order_id: res.order.orderId, amount: res.order.amount, created_at: res.order.date };
}

module.exports = {
  calculatePrepaidTotals,
  createInternalOrderId,
  createRazorpayOrder,
  createReceipt,
  parseCheckoutPayload,
  saveOrderRecord,
  sendJson,
  sanitizeText,
  validateCheckoutPayload,
  verifyRazorpaySignature
};
