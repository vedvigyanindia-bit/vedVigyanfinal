// Auto-generated Ved Vigyan Catalog Data
function deriveMerchandising(products) {
  return products.map((product, index) => {
    const customOriginal = product.originalPrice;
    const discountPercent = customOriginal && product.price
      ? Math.round(((customOriginal - product.price) / customOriginal) * 100)
      : (18 + ((index * 7) % 23));
    const ratingValue = 4.2 + (((index * 13) % 8) / 10);
    const rating = Math.min(5.0, Number(ratingValue.toFixed(1)));
    const originalPrice = customOriginal || (product.price > 0
      ? Math.round(product.price / (1 - discountPercent / 100))
      : 0);

    const productSlug = product.slug || (product.name
      ? String(product.name).toLowerCase().trim().replace(/[()]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '')
      : product.id);

    const cleanUrl = `/products/${productSlug}`;

    return {
      ...product,
      slug: productSlug,
      url: cleanUrl,
      discountPercent,
      originalPrice,
      rating
    };
  });
}

window.VED_VIGYAN_DATA = {
  "store": {
  "name": "Ved Vigyan",
  "tagline": "Divine Wisdom & Sacred Jewels",
  "phone": "+91 7900811101",
  "email": "vedvigyanindia@gmail.com",
  "address": "Dehradun, Uttarakhand, India",
  "instagram": "https://www.instagram.com/",
  "youtube": "https://youtu.be/o9dREd5ZPhw?si=X2tbKalptHS0wmhD",
  "shipping": {
    "freeShippingThreshold": 999,
    "standardShippingFee": 99,
    "expressShippingFee": 149
  }
},
  "categories": [
  {
    "id": "all",
    "label": "All Products (59)"
  },
  {
    "id": "rudraksha",
    "label": "Original Nepal Rudraksha (22)"
  },
  {
    "id": "mala",
    "label": "Jaap Malas & Sacred Strings (11)"
  },
  {
    "id": "gemstone-tree",
    "label": "Vastu Gemstone Trees (2)"
  },
  {
    "id": "crystal-bracelet",
    "label": "Healing Crystal Bracelets (10)"
  },
  {
    "id": "zodiac-bracelet",
    "label": "Vedic Rashi (Zodiac) Bracelets (12)"
  }
],
  "products": [
  {
    "id": "vv_p01",
    "category": "rudraksha",
    "slug": "10-mukhi-rudraksh",
    "name": "10 Mukhi Rudraksha (Dasha Mukhi)",
    "price": 2599,
    "tags": [
      "rudraksha",
      "authentic",
      "vedic"
    ],
    "image": "/public/images/products/10-mukhi-rudraksh/1.webp",
    "imageAlt": "10 Mukhi Rudraksha (Dasha Mukhi) - Authentic Ved Vigyan Original Product",
    "images": [
      "/public/images/products/10-mukhi-rudraksh/1.webp",
      "/public/images/products/10-mukhi-rudraksh/2.webp",
      "/public/images/products/10-mukhi-rudraksh/3.webp",
      "/public/images/products/10-mukhi-rudraksh/4.webp",
      "/public/images/products/10-mukhi-rudraksh/5.webp",
      "/public/images/products/10-mukhi-rudraksh/6.webp",
      "/public/images/products/10-mukhi-rudraksh/7.webp",
      "/public/images/products/10-mukhi-rudraksh/8.webp",
      "/public/images/products/10-mukhi-rudraksh/9.webp",
      "/public/images/products/10-mukhi-rudraksh/10.webp",
      "/public/images/products/10-mukhi-rudraksh/11.webp",
      "/public/images/products/10-mukhi-rudraksh/12.webp"
    ],
    "certificate": "/public/images/products/10-mukhi-rudraksh/12.webp",
    "short": "Authentic 10 Mukhi Rudraksha for divine protection from negative energies & peace.",
    "description": "10 Mukhi Rudraksha (Dasha Mukhi) is an authentic spiritual item carefully sourced and verified by Ved Vigyan. Each piece is energized following Vedic traditions to provide peace, balance, and positive energy for daily wear and ritual practice.",
    "bullets": [
      "100% Authentic natural product with laboratory certificate",
      "Energized according to traditional Vedic rituals",
      "Includes authenticity test certificate & usage guide"
    ],
    "seoTitle": "10 Mukhi Rudraksha (Dasha Mukhi) - Buy Original Online | Ved Vigyan",
    "seoDescription": "Shop original 10 Mukhi Rudraksha (Dasha Mukhi) online at Ved Vigyan. Comes with lab certificate, free spiritual guidance, and fast delivery across India.",
    "url": "/products/10-mukhi-rudraksh",
    "discountPercent": 29,
    "originalPrice": 3657,
    "rating": 4.2,
    "inStock": true,
    "updatedAt": "2026-12-25T14:59:29.484Z"
  },
  {
    "id": "vv_p02",
    "category": "rudraksha",
    "slug": "11-mukhi-rudraksh",
    "name": "11 Mukhi Rudraksha (Ekadasha Mukhi)",
    "price": 2999,
    "tags": [
      "rudraksha",
      "authentic",
      "vedic"
    ],
    "image": "/public/images/products/11-mukhi-rudraksh/1.webp",
    "imageAlt": "11 Mukhi Rudraksha (Ekadasha Mukhi) - Authentic Ved Vigyan Original Product",
    "images": [
      "/public/images/products/11-mukhi-rudraksh/1.webp",
      "/public/images/products/11-mukhi-rudraksh/2.webp",
      "/public/images/products/11-mukhi-rudraksh/3.webp",
      "/public/images/products/11-mukhi-rudraksh/4.webp",
      "/public/images/products/11-mukhi-rudraksh/5.webp",
      "/public/images/products/11-mukhi-rudraksh/6.webp",
      "/public/images/products/11-mukhi-rudraksh/7.webp",
      "/public/images/products/11-mukhi-rudraksh/8.webp",
      "/public/images/products/11-mukhi-rudraksh/9.webp"
    ],
    "certificate": "/public/images/products/11-mukhi-rudraksh/9.webp",
    "short": "Authentic 11 Mukhi Rudraksha for courage, devotion, and Lord Hanuman's grace.",
    "description": "11 Mukhi Rudraksha (Ekadasha Mukhi) is an authentic spiritual item carefully sourced and verified by Ved Vigyan. Each piece is energized following Vedic traditions to provide peace, balance, and positive energy for daily wear and ritual practice.",
    "bullets": [
      "100% Authentic natural product with laboratory certificate",
      "Energized according to traditional Vedic rituals",
      "Includes authenticity test certificate & usage guide"
    ],
    "seoTitle": "11 Mukhi Rudraksha (Ekadasha Mukhi) - Buy Original Online | Ved Vigyan",
    "seoDescription": "Shop original 11 Mukhi Rudraksha (Ekadasha Mukhi) online at Ved Vigyan. Comes with lab certificate, free spiritual guidance, and fast delivery across India.",
    "url": "/products/11-mukhi-rudraksh",
    "discountPercent": 63,
    "originalPrice": 7999,
    "rating": 4.7,
    "inStock": true,
    "updatedAt": "2026-12-26T04:22:55.067Z"
  },
  {
    "id": "vv_p03",
    "category": "rudraksha",
    "slug": "12-mukhi-rudraksh",
    "name": "12 Mukhi Rudraksha (Dwadasha Mukhi)",
    "price": 3550,
    "tags": [
      "rudraksha",
      "authentic",
      "vedic"
    ],
    "image": "/product/Ved vigyan products/12 Mukhi Rudraksh/1.webp",
    "imageAlt": "12 Mukhi Rudraksha (Dwadasha Mukhi) - Authentic Ved Vigyan Original Product",
    "images": [
      "/product/Ved vigyan products/12 Mukhi Rudraksh/1.webp",
      "/product/Ved vigyan products/12 Mukhi Rudraksh/2.webp",
      "/product/Ved vigyan products/12 Mukhi Rudraksh/3.webp",
      "/public/images/products/12-mukhi-rudraksh/4.webp",
      "/public/images/products/12-mukhi-rudraksh/5.webp"
    ],
    "certificate": "/public/images/products/12-mukhi-rudraksh/5.webp",
    "short": "Authentic 12 Mukhi Rudraksha (Surya Rudraksha) for leadership, radiant aura, and vitality.",
    "description": "12 Mukhi Rudraksha (Dwadasha Mukhi) is an authentic spiritual item carefully sourced and verified by Ved Vigyan. Each piece is energized following Vedic traditions to provide peace, balance, and positive energy for daily wear and ritual practice.",
    "bullets": [
      "100% Authentic natural product with laboratory certificate",
      "Energized according to traditional Vedic rituals",
      "Includes authenticity test certificate & usage guide"
    ],
    "seoTitle": "12 Mukhi Rudraksha (Dwadasha Mukhi) - Buy Original Online | Ved Vigyan",
    "seoDescription": "Shop original 12 Mukhi Rudraksha (Dwadasha Mukhi) online at Ved Vigyan. Comes with lab certificate, free spiritual guidance, and fast delivery across India.",
    "url": "/products/12-mukhi-rudraksh",
    "discountPercent": 70,
    "originalPrice": 12000,
    "rating": 4.4,
    "inStock": true,
    "updatedAt": "2026-12-25T15:00:06.279Z"
  },
  {
    "id": "vv_p04",
    "category": "rudraksha",
    "slug": "2-mukhi-rudraksh",
    "name": "2 Mukhi Rudraksha (Dwi Mukhi)",
    "price": 1999,
    "tags": [
      "rudraksha",
      "authentic",
      "vedic"
    ],
    "image": "/public/images/products/2-mukhi-rudraksh/1.webp",
    "imageAlt": "2 Mukhi Rudraksha (Dwi Mukhi) - Authentic Ved Vigyan Original Product",
    "images": [
      "/public/images/products/2-mukhi-rudraksh/1.webp",
      "/public/images/products/2-mukhi-rudraksh/2.webp",
      "/public/images/products/2-mukhi-rudraksh/3.webp",
      "/public/images/products/2-mukhi-rudraksh/4.webp",
      "/public/images/products/2-mukhi-rudraksh/5.webp",
      "/public/images/products/2-mukhi-rudraksh/6.webp",
      "/public/images/products/2-mukhi-rudraksh/7.webp",
      "/public/images/products/2-mukhi-rudraksh/8.webp",
      "/public/images/products/2-mukhi-rudraksh/9.webp",
      "/public/images/products/2-mukhi-rudraksh/10.webp"
    ],
    "certificate": "/public/images/products/2-mukhi-rudraksh/10.webp",
    "short": "Authentic 2 Mukhi Rudraksha for unity, harmony, and peace of mind.",
    "description": "2 Mukhi Rudraksha (Dwi Mukhi) is an authentic spiritual item carefully sourced and verified by Ved Vigyan. Each piece is energized following Vedic traditions to provide peace, balance, and positive energy for daily wear and ritual practice.",
    "bullets": [
      "100% Authentic natural product with laboratory certificate",
      "Energized according to traditional Vedic rituals",
      "Includes authenticity test certificate & usage guide"
    ],
    "seoTitle": "2 Mukhi Rudraksha (Dwi Mukhi) - Buy Original Online | Ved Vigyan",
    "seoDescription": "Shop original 2 Mukhi Rudraksha (Dwi Mukhi) online at Ved Vigyan. Comes with lab certificate, free spiritual guidance, and fast delivery across India.",
    "url": "/products/2-mukhi-rudraksh",
    "originalPrice": 2500,
    "discountPercent": 20,
    "rating": 4.9,
    "inStock": true,
    "updatedAt": "2026-12-25T15:00:36.072Z"
  },
  {
    "id": "vv_p05",
    "category": "rudraksha",
    "slug": "3-mukhi-rudraksh",
    "name": "3 Mukhi Rudraksha (Tri Mukhi)",
    "price": 1850,
    "tags": [
      "rudraksha",
      "authentic",
      "vedic"
    ],
    "image": "/public/images/products/3-mukhi-rudraksh/1.webp",
    "imageAlt": "3 Mukhi Rudraksha (Tri Mukhi) - Authentic Ved Vigyan Original Product",
    "images": [
      "/public/images/products/3-mukhi-rudraksh/1.webp",
      "/public/images/products/3-mukhi-rudraksh/2.webp",
      "/public/images/products/3-mukhi-rudraksh/3.webp",
      "/public/images/products/3-mukhi-rudraksh/4.webp",
      "/public/images/products/3-mukhi-rudraksh/5.webp",
      "/public/images/products/3-mukhi-rudraksh/6.webp",
      "/public/images/products/3-mukhi-rudraksh/7.webp",
      "/public/images/products/3-mukhi-rudraksh/8.webp",
      "/public/images/products/3-mukhi-rudraksh/9.webp",
      "/public/images/products/3-mukhi-rudraksh/10.webp"
    ],
    "certificate": "/public/images/products/3-mukhi-rudraksh/10.webp",
    "short": "Authentic 3 Mukhi Rudraksha for self-confidence, energy, and vitality.",
    "description": "3 Mukhi Rudraksha (Tri Mukhi) is an authentic spiritual item carefully sourced and verified by Ved Vigyan. Each piece is energized following Vedic traditions to provide peace, balance, and positive energy for daily wear and ritual practice.",
    "bullets": [
      "100% Authentic natural product with laboratory certificate",
      "Energized according to traditional Vedic rituals",
      "Includes authenticity test certificate & usage guide"
    ],
    "seoTitle": "3 Mukhi Rudraksha (Tri Mukhi) - Buy Original Online | Ved Vigyan",
    "seoDescription": "Shop original 3 Mukhi Rudraksha (Tri Mukhi) online at Ved Vigyan. Comes with lab certificate, free spiritual guidance, and fast delivery across India.",
    "url": "/products/3-mukhi-rudraksh",
    "originalPrice": 4500,
    "discountPercent": 59,
    "rating": 4.6,
    "inStock": true,
    "updatedAt": "2026-12-31T09:20:01.156Z"
  },
  {
    "id": "vv_p06",
    "category": "rudraksha",
    "slug": "4-mukhi-rudraksh",
    "name": "4 Mukhi Rudraksha (Chatur Mukhi)",
    "price": 999,
    "tags": [
      "rudraksha",
      "authentic",
      "vedic"
    ],
    "image": "/product/Ved vigyan products/4 Mukhi Rudraksh/1.webp",
    "imageAlt": "4 Mukhi Rudraksha (Chatur Mukhi) - Authentic Ved Vigyan Original Product",
    "images": [
      "/product/Ved vigyan products/4 Mukhi Rudraksh/1.webp",
      "/product/Ved vigyan products/4 Mukhi Rudraksh/2.webp",
      "/product/Ved vigyan products/4 Mukhi Rudraksh/3.webp"
    ],
    "certificate": "/product/Ved vigyan products/4 Mukhi Rudraksh/3.webp",
    "short": "Authentic 4 Mukhi Rudraksha for wisdom, communication, and intellect.",
    "description": "4 Mukhi Rudraksha (Chatur Mukhi) is an authentic spiritual item carefully sourced and verified by Ved Vigyan. Each piece is energized following Vedic traditions to provide peace, balance, and positive energy for daily wear and ritual practice.",
    "bullets": [
      "100% Authentic natural product with laboratory certificate",
      "Energized according to traditional Vedic rituals",
      "Includes authenticity test certificate & usage guide"
    ],
    "seoTitle": "4 Mukhi Rudraksha (Chatur Mukhi) - Buy Original Online | Ved Vigyan",
    "seoDescription": "Shop original 4 Mukhi Rudraksha (Chatur Mukhi) online at Ved Vigyan. Comes with lab certificate, free spiritual guidance, and fast delivery across India.",
    "url": "/products/4-mukhi-rudraksh",
    "discountPercent": 30,
    "originalPrice": 1427,
    "rating": 4.3
  },
  {
    "id": "vv_p07",
    "category": "rudraksha",
    "slug": "gauri-sankar-rudraksh",
    "name": "Original Gauri Shankar Rudraksha",
    "price": 8999,
    "tags": [
      "rudraksha",
      "authentic",
      "vedic"
    ],
    "image": "/product/Ved vigyan products/Gauri Sankar Rudraksh/1.webp",
    "imageAlt": "Original Gauri Shankar Rudraksha - Authentic Ved Vigyan Original Product",
    "images": [
      "/product/Ved vigyan products/Gauri Sankar Rudraksh/1.webp",
      "/product/Ved vigyan products/Gauri Sankar Rudraksh/2.webp"
    ],
    "certificate": "/product/Ved vigyan products/5 Mukhi Rudraksh/3.webp",
    "short": "Rare conjoined Gauri Shankar Rudraksha for strong relationships & family harmony.",
    "description": "Original Gauri Shankar Rudraksha is an authentic spiritual item carefully sourced and verified by Ved Vigyan. Each piece is energized following Vedic traditions to provide peace, balance, and positive energy for daily wear and ritual practice.",
    "bullets": [
      "100% Authentic natural product with laboratory certificate",
      "Energized according to traditional Vedic rituals",
      "Includes authenticity test certificate & usage guide"
    ],
    "seoTitle": "Original Gauri Shankar Rudraksha - Buy Original Online | Ved Vigyan",
    "seoDescription": "Shop original Original Gauri Shankar Rudraksha online at Ved Vigyan. Comes with lab certificate, free spiritual guidance, and fast delivery across India.",
    "url": "/products/gauri-sankar-rudraksh",
    "discountPercent": 37,
    "originalPrice": 14284,
    "rating": 4.8
  },
  {
    "id": "vv_p08",
    "category": "rudraksha",
    "slug": "5-mukhi-nepali",
    "name": "5 Mukhi Nepali Rudraksha",
    "price": 599,
    "tags": [
      "rudraksha",
      "authentic",
      "vedic"
    ],
    "image": "/public/images/products/5-mukhi-nepali/1.webp",
    "imageAlt": "5 Mukhi Nepali Rudraksha - Authentic Ved Vigyan Original Product",
    "images": [
      "/public/images/products/5-mukhi-nepali/1.webp",
      "/public/images/products/5-mukhi-nepali/2.webp",
      "/public/images/products/5-mukhi-nepali/3.webp",
      "/public/images/products/5-mukhi-nepali/4.webp",
      "/public/images/products/5-mukhi-nepali/5.webp",
      "/public/images/products/5-mukhi-nepali/6.webp"
    ],
    "certificate": "/public/images/products/5-mukhi-nepali/6.webp",
    "short": "Premium 5 Mukhi Nepali Rudraksha bead for health, focus, and daily protection.",
    "description": "5 Mukhi Nepali Rudraksha is an authentic spiritual item carefully sourced and verified by Ved Vigyan. Each piece is energized following Vedic traditions to provide peace, balance, and positive energy for daily wear and ritual practice.",
    "bullets": [
      "100% Authentic natural product with laboratory certificate",
      "Energized according to traditional Vedic rituals",
      "Includes authenticity test certificate & usage guide"
    ],
    "seoTitle": "5 Mukhi Nepali Rudraksha - Buy Original Online | Ved Vigyan",
    "seoDescription": "Shop original 5 Mukhi Nepali Rudraksha online at Ved Vigyan. Comes with lab certificate, free spiritual guidance, and fast delivery across India.",
    "url": "/products/5-mukhi-nepali",
    "discountPercent": 21,
    "originalPrice": 758,
    "rating": 4.5,
    "inStock": true,
    "updatedAt": "2026-12-25T09:27:29.436Z"
  },
  {
    "id": "vv_p09",
    "category": "rudraksha",
    "slug": "5-mukhi-rudraksh",
    "name": "5 Mukhi Rudraksha (Panchmukhi)",
    "price": 699,
    "tags": [
      "rudraksha",
      "authentic",
      "vedic"
    ],
    "image": "/product/Ved vigyan products/5 Mukhi Rudraksh/1.webp",
    "imageAlt": "5 Mukhi Rudraksha (Panchmukhi) - Authentic Ved Vigyan Original Product",
    "images": [
      "/product/Ved vigyan products/5 Mukhi Rudraksh/1.webp",
      "/product/Ved vigyan products/5 Mukhi Rudraksh/2.webp",
      "/product/Ved vigyan products/5 Mukhi Rudraksh/3.webp"
    ],
    "certificate": "/product/Ved vigyan products/5 Mukhi Rudraksh/3.webp",
    "short": "Everyday authentic Panchmukhi Rudraksha for calmness, balance & focus.",
    "description": "5 Mukhi Rudraksha (Panchmukhi) is an authentic spiritual item carefully sourced and verified by Ved Vigyan. Each piece is energized following Vedic traditions to provide peace, balance, and positive energy for daily wear and ritual practice.",
    "bullets": [
      "100% Authentic natural product with laboratory certificate",
      "Energized according to traditional Vedic rituals",
      "Includes authenticity test certificate & usage guide"
    ],
    "seoTitle": "5 Mukhi Rudraksha (Panchmukhi) - Buy Original Online | Ved Vigyan",
    "seoDescription": "Shop original 5 Mukhi Rudraksha (Panchmukhi) online at Ved Vigyan. Comes with lab certificate, free spiritual guidance, and fast delivery across India.",
    "url": "/products/5-mukhi-rudraksh",
    "discountPercent": 28,
    "originalPrice": 971,
    "rating": 4.2
  },
  {
    "id": "vv_p10",
    "category": "rudraksha",
    "slug": "6-mukhi-rudraksh",
    "name": "6 Mukhi Rudraksha (Shad Mukhi)",
    "price": 1148,
    "tags": [
      "rudraksha",
      "authentic",
      "vedic"
    ],
    "image": "/product/Ved vigyan products/6 Mukhi Rudraksh/1.webp",
    "imageAlt": "6 Mukhi Rudraksha (Shad Mukhi) - Authentic Ved Vigyan Original Product",
    "images": [
      "/product/Ved vigyan products/6 Mukhi Rudraksh/1.webp",
      "/product/Ved vigyan products/6 Mukhi Rudraksh/2.webp",
      "/product/Ved vigyan products/6 Mukhi Rudraksh/3.webp"
    ],
    "certificate": "/product/Ved vigyan products/6 Mukhi Rudraksh/3.webp",
    "short": "Authentic 6 Mukhi Rudraksha for willpower, courage, and emotional balance.",
    "description": "6 Mukhi Rudraksha (Shad Mukhi) is an authentic spiritual item carefully sourced and verified by Ved Vigyan. Each piece is energized following Vedic traditions to provide peace, balance, and positive energy for daily wear and ritual practice.",
    "bullets": [
      "100% Authentic natural product with laboratory certificate",
      "Energized according to traditional Vedic rituals",
      "Includes authenticity test certificate & usage guide"
    ],
    "seoTitle": "6 Mukhi Rudraksha (Shad Mukhi) - Buy Original Online | Ved Vigyan",
    "seoDescription": "Shop original 6 Mukhi Rudraksha (Shad Mukhi) online at Ved Vigyan. Comes with lab certificate, free spiritual guidance, and fast delivery across India.",
    "url": "/products/6-mukhi-rudraksh",
    "discountPercent": 40,
    "originalPrice": 1900,
    "rating": 4.7,
    "inStock": true,
    "updatedAt": "2026-12-21T13:25:23.569Z"
  },
  {
    "id": "vv_p11",
    "category": "crystal-bracelet",
    "slug": "7-chakra-braclet",
    "name": "7 Chakra Healing Crystal Bracelet",
    "price": 699,
    "tags": [
      "crystal-bracelet",
      "authentic",
      "vedic"
    ],
    "image": "/product/Ved vigyan products/7 Chakra Braclet/1.webp",
    "imageAlt": "7 Chakra Healing Crystal Bracelet - Authentic Ved Vigyan Original Product",
    "images": [
      "/product/Ved vigyan products/7 Chakra Braclet/1.webp",
      "/product/Ved vigyan products/7 Chakra Braclet/2.webp",
      "/product/Ved vigyan products/7 Chakra Braclet/3.webp",
      "/public/images/products/7-chakra-braclet/4.webp",
      "/public/images/products/7-chakra-braclet/5.webp"
    ],
    "certificate": "/public/images/products/7-chakra-braclet/5.webp",
    "short": "Natural 7 Chakra gemstone bracelet for energy alignment and inner peace.",
    "description": "7 Chakra Healing Crystal Bracelet is an authentic spiritual item carefully sourced and verified by Ved Vigyan. Each piece is energized following Vedic traditions to provide peace, balance, and positive energy for daily wear and ritual practice.",
    "bullets": [
      "100% Authentic natural product with laboratory certificate",
      "Energized according to traditional Vedic rituals",
      "Includes authenticity test certificate & usage guide"
    ],
    "seoTitle": "7 Chakra Healing Crystal Bracelet - Buy Original Online | Ved Vigyan",
    "seoDescription": "Shop original 7 Chakra Healing Crystal Bracelet online at Ved Vigyan. Comes with lab certificate, free spiritual guidance, and fast delivery across India.",
    "url": "/products/7-chakra-braclet",
    "discountPercent": 19,
    "originalPrice": 863,
    "rating": 4.4,
    "inStock": true,
    "updatedAt": "2026-12-25T15:01:00.438Z"
  },
  {
    "id": "vv_p12",
    "category": "gemstone-tree",
    "slug": "7-chakra-tree",
    "name": "7 Chakra Crystal Gemstone Tree",
    "price": 951,
    "tags": [
      "gemstone-tree",
      "authentic",
      "vedic"
    ],
    "image": "/public/images/products/7-chakra-tree/1.webp",
    "imageAlt": "7 Chakra Crystal Gemstone Tree - Authentic Ved Vigyan Original Product",
    "images": [
      "/public/images/products/7-chakra-tree/1.webp",
      "/public/images/products/7-chakra-tree/2.webp",
      "/public/images/products/7-chakra-tree/3.webp",
      "/public/images/products/7-chakra-tree/4.webp",
      "/public/images/products/7-chakra-tree/5.webp",
      "/public/images/products/7-chakra-tree/6.webp"
    ],
    "certificate": "/public/images/products/7-chakra-tree/6.webp",
    "short": "Handcrafted 7 Chakra crystal tree for positive home energy & Vastu harmony.",
    "description": "7 Chakra Crystal Gemstone Tree is an authentic spiritual item carefully sourced and verified by Ved Vigyan. Each piece is energized following Vedic traditions to provide peace, balance, and positive energy for daily wear and ritual practice.",
    "bullets": [
      "100% Authentic natural product with laboratory certificate",
      "Energized according to traditional Vedic rituals",
      "Includes authenticity test certificate & usage guide"
    ],
    "seoTitle": "7 Chakra Crystal Gemstone Tree - Buy Original Online | Ved Vigyan",
    "seoDescription": "Shop original 7 Chakra Crystal Gemstone Tree online at Ved Vigyan. Comes with lab certificate, free spiritual guidance, and fast delivery across India.",
    "url": "/products/7-chakra-tree",
    "discountPercent": 47,
    "originalPrice": 1800,
    "rating": 4.9,
    "inStock": true,
    "updatedAt": "2026-12-29T10:25:59.723Z"
  },
  {
    "id": "vv_p13",
    "category": "rudraksha",
    "slug": "7-mukhi-rudraksh",
    "name": "7 Mukhi Rudraksha (Sapta Mukhi)",
    "price": 899,
    "tags": [
      "rudraksha",
      "authentic",
      "vedic"
    ],
    "image": "/product/Ved vigyan products/7 Mukhi Rudraksh/1.webp",
    "imageAlt": "7 Mukhi Rudraksha (Sapta Mukhi) - Authentic Ved Vigyan Original Product",
    "images": [
      "/product/Ved vigyan products/7 Mukhi Rudraksh/1.webp",
      "/product/Ved vigyan products/7 Mukhi Rudraksh/2.webp",
      "/product/Ved vigyan products/7 Mukhi Rudraksh/3.webp",
      "/product/Ved vigyan products/7 Mukhi Rudraksh/4-beej-mantra.jpg",
      "/product/Ved vigyan products/7 Mukhi Rudraksh/5-deity-planet.jpg",
      "/product/Ved vigyan products/7 Mukhi Rudraksh/6-rashi-zodiac.jpg",
      "/product/Ved vigyan products/7 Mukhi Rudraksh/7-certificate.webp",
      "/public/images/products/7-mukhi-rudraksh/8.webp",
      "/public/images/products/7-mukhi-rudraksh/9.webp"
    ],
    "certificate": "/public/images/products/7-mukhi-rudraksh/9.webp",
    "short": "Authentic 7 Mukhi Rudraksha for abundance, career growth, and stability.",
    "description": "7 Mukhi Rudraksha (Sapta Mukhi) is an authentic spiritual item carefully sourced and verified by Ved Vigyan. Each piece is energized following Vedic traditions to provide peace, balance, and positive energy for daily wear and ritual practice.",
    "bullets": [
      "100% Authentic natural product with laboratory certificate",
      "Energized according to traditional Vedic rituals",
      "Includes authenticity test certificate & usage guide"
    ],
    "seoTitle": "7 Mukhi Rudraksha (Sapta Mukhi) - Buy Original Online | Ved Vigyan",
    "seoDescription": "Shop original 7 Mukhi Rudraksha (Sapta Mukhi) online at Ved Vigyan. Comes with lab certificate, free spiritual guidance, and fast delivery across India.",
    "url": "/products/7-mukhi-rudraksh",
    "discountPercent": 40,
    "originalPrice": 1491,
    "rating": 4.6,
    "inStock": true,
    "updatedAt": "2026-12-28T06:40:35.029Z"
  },
  {
    "id": "vv_p14",
    "category": "rudraksha",
    "slug": "8-mukhi-rudraksh",
    "name": "8 Mukhi Rudraksh (Ashta Mukhi)",
    "price": 2999,
    "tags": [
      "rudraksha",
      "authentic",
      "vedic"
    ],
    "image": "/product/Ved vigyan products/8 Mukhi Rudraksh/1.webp",
    "imageAlt": "8 Mukhi Rudraksh (Ashta Mukhi) - Authentic Ved Vigyan Original Product",
    "images": [
      "/product/Ved vigyan products/8 Mukhi Rudraksh/1.webp",
      "/product/Ved vigyan products/8 Mukhi Rudraksh/2.webp",
      "/product/Ved vigyan products/8 Mukhi Rudraksh/3.webp"
    ],
    "certificate": "/product/Ved vigyan products/8 Mukhi Rudraksh/3.webp",
    "short": "Authentic 8 Mukhi Rudraksha to remove obstacles and invoke Lord Ganesha blessings.",
    "description": "8 Mukhi Rudraksh (Ashta Mukhi) is an authentic spiritual item carefully sourced and verified by Ved Vigyan. Each piece is energized following Vedic traditions to provide peace, balance, and positive energy for daily wear and ritual practice.",
    "bullets": [
      "100% Authentic natural product with laboratory certificate",
      "Energized according to traditional Vedic rituals",
      "Includes authenticity test certificate & usage guide"
    ],
    "seoTitle": "8 Mukhi Rudraksh (Ashta Mukhi) - Buy Original Online | Ved Vigyan",
    "seoDescription": "Shop original 8 Mukhi Rudraksh (Ashta Mukhi) online at Ved Vigyan. Comes with lab certificate, free spiritual guidance, and fast delivery across India.",
    "url": "/products/8-mukhi-rudraksh",
    "discountPercent": 40,
    "originalPrice": 4998,
    "rating": 4.3
  },
  {
    "id": "vv_p15",
    "category": "rudraksha",
    "slug": "9-mukhi-rudraksh",
    "name": "9 Mukhi Rudraksh (Nava Mukhi)",
    "price": 1651,
    "tags": [
      "rudraksha",
      "authentic",
      "vedic"
    ],
    "image": "/public/images/products/9-mukhi-rudraksh/1.webp",
    "imageAlt": "9 Mukhi Rudraksh (Nava Mukhi) - Authentic Ved Vigyan Original Product",
    "images": [
      "/public/images/products/9-mukhi-rudraksh/1.webp",
      "/public/images/products/9-mukhi-rudraksh/2.webp",
      "/public/images/products/9-mukhi-rudraksh/3.webp",
      "/public/images/products/9-mukhi-rudraksh/4.webp",
      "/public/images/products/9-mukhi-rudraksh/5.webp",
      "/public/images/products/9-mukhi-rudraksh/6.webp",
      "/public/images/products/9-mukhi-rudraksh/7.webp",
      "/public/images/products/9-mukhi-rudraksh/8.webp"
    ],
    "certificate": "/public/images/products/9-mukhi-rudraksh/8.webp",
    "short": "Authentic 9 Mukhi Rudraksha for spiritual power, fearlessness, and Goddess Durga protection.",
    "description": "9 Mukhi Rudraksh (Nava Mukhi) is an authentic spiritual item carefully sourced and verified by Ved Vigyan. Each piece is energized following Vedic traditions to provide peace, balance, and positive energy for daily wear and ritual practice.",
    "bullets": [
      "100% Authentic natural product with laboratory certificate",
      "Energized according to traditional Vedic rituals",
      "Includes authenticity test certificate & usage guide"
    ],
    "seoTitle": "9 Mukhi Rudraksh (Nava Mukhi) - Buy Original Online | Ved Vigyan",
    "seoDescription": "Shop original 9 Mukhi Rudraksh (Nava Mukhi) online at Ved Vigyan. Comes with lab certificate, free spiritual guidance, and fast delivery across India.",
    "url": "/products/9-mukhi-rudraksh",
    "discountPercent": 67,
    "originalPrice": 5000,
    "rating": 4.8,
    "inStock": true,
    "updatedAt": "2026-12-28T06:15:21.687Z"
  },
  {
    "id": "vv_p16",
    "category": "crystal-bracelet",
    "slug": "amethyst-bracelet",
    "name": "Natural Amethyst Healing Bracelet",
    "price": 699,
    "tags": [
      "crystal-bracelet",
      "authentic",
      "vedic"
    ],
    "image": "/product/Ved vigyan products/Amethyst Bracelet/1.webp",
    "imageAlt": "Natural Amethyst Healing Bracelet - Authentic Ved Vigyan Original Product",
    "images": [
      "/product/Ved vigyan products/Amethyst Bracelet/1.webp",
      "/product/Ved vigyan products/Amethyst Bracelet/2.webp",
      "/product/Ved vigyan products/Amethyst Bracelet/3.webp",
      "/product/Ved vigyan products/Amethyst Bracelet/Amethyst Bracelet (2).webp",
      "/public/images/products/amethyst-bracelet/5.webp",
      "/public/images/products/amethyst-bracelet/6.webp"
    ],
    "certificate": "/public/images/products/amethyst-bracelet/6.webp",
    "short": "Natural Amethyst crystal bracelet for stress relief, deep calm, and intuition.",
    "description": "Natural Amethyst Healing Bracelet is an authentic spiritual item carefully sourced and verified by Ved Vigyan. Each piece is energized following Vedic traditions to provide peace, balance, and positive energy for daily wear and ritual practice.",
    "bullets": [
      "100% Authentic natural product with laboratory certificate",
      "Energized according to traditional Vedic rituals",
      "Includes authenticity test certificate & usage guide"
    ],
    "seoTitle": "Natural Amethyst Healing Bracelet - Buy Original Online | Ved Vigyan",
    "seoDescription": "Shop original Natural Amethyst Healing Bracelet online at Ved Vigyan. Comes with lab certificate, free spiritual guidance, and fast delivery across India.",
    "url": "/products/amethyst-bracelet",
    "discountPercent": 31,
    "originalPrice": 1013,
    "rating": 4.5,
    "inStock": true,
    "updatedAt": "2026-12-26T06:05:08.869Z"
  },
  {
    "id": "vv_p17",
    "category": "zodiac-bracelet",
    "slug": "dhanu-sagittarius-braclet",
    "name": "Dhanu (धनु – Sagittarius) Rashi Bracelet",
    "price": 699,
    "tags": [
      "zodiac-bracelet",
      "authentic",
      "vedic"
    ],
    "image": "/product/Ved vigyan products/Dhanu (धनु – Sagittarius) Braclet/2.webp",
    "imageAlt": "Dhanu (धनु – Sagittarius) Rashi Bracelet - Authentic Ved Vigyan Original Product",
    "images": [
      "/product/Ved vigyan products/Dhanu (धनु – Sagittarius) Braclet/2.webp",
      "/product/Ved vigyan products/Dhanu (धनु – Sagittarius) Braclet/3.webp",
      "/public/images/products/dhanu-sagittarius-braclet/3.webp"
    ],
    "certificate": "/public/images/products/dhanu-sagittarius-braclet/3.webp",
    "short": "Tailored Rashi gemstone bracelet for Dhanu (Sagittarius) zodiac luck & focus.",
    "description": "Dhanu (धनु – Sagittarius) Rashi Bracelet is an authentic spiritual item carefully sourced and verified by Ved Vigyan. Each piece is energized following Vedic traditions to provide peace, balance, and positive energy for daily wear and ritual practice.",
    "bullets": [
      "100% Authentic natural product with laboratory certificate",
      "Energized according to traditional Vedic rituals",
      "Includes authenticity test certificate & usage guide"
    ],
    "seoTitle": "Dhanu (धनु – Sagittarius) Rashi Bracelet - Buy Original Online | Ved Vigyan",
    "seoDescription": "Shop original Dhanu (धनु – Sagittarius) Rashi Bracelet online at Ved Vigyan. Comes with lab certificate, free spiritual guidance, and fast delivery across India.",
    "url": "/products/dhanu-sagittarius-braclet",
    "zodiacSigns": [
      "Sagittarius"
    ],
    "discountPercent": 38,
    "originalPrice": 1127,
    "rating": 4.2,
    "inStock": true,
    "updatedAt": "2026-12-25T06:34:54.774Z"
  },
  {
    "id": "vv_p18",
    "category": "crystal-bracelet",
    "slug": "evil-eye-pendant",
    "name": "Evil Eye Protection Pendant",
    "price": 699,
    "tags": [
      "crystal-bracelet",
      "authentic",
      "vedic"
    ],
    "image": "/product/Ved vigyan products/Evil Eye Pendant/1.webp",
    "imageAlt": "Evil Eye Protection Pendant - Authentic Ved Vigyan Original Product",
    "images": [
      "/product/Ved vigyan products/Evil Eye Pendant/1.webp",
      "/public/images/products/evil-eye-pendant/2.webp",
      "/public/images/products/evil-eye-pendant/3.webp",
      "/public/images/products/evil-eye-pendant/4.webp",
      "/public/images/products/evil-eye-pendant/6.webp",
      "/public/images/products/evil-eye-pendant/7.webp",
      "/public/images/products/evil-eye-pendant/8.webp",
      "/public/images/products/evil-eye-pendant/9.webp",
      "/public/images/products/evil-eye-pendant/9-1798210915586.webp"
    ],
    "certificate": "/public/images/products/evil-eye-pendant/9-1798210915586.webp",
    "short": "Carry a timeless symbol of positivity and mindful living with the Evil Eye Protection Pendant from Ved Vigyan.",
    "description": "Carry a timeless symbol of positivity and mindful living with the Evil Eye Protection Pendant from Ved Vigyan. Inspired by traditions found across many cultures, the Evil Eye symbol is widely believed to help ward off negative intentions and encourage positive energy. \n\nCrafted with premium materials and carefully selected for quality, this pendant is suitable for everyday wear and complements both casual and traditional outfits.",
    "bullets": [
      "🧿 Premium Evil Eye Protection Pendant",
      "✅ Lab Certified Quality",
      "🌿 Energized according to traditional Vedic rituals",
      "📜 Authenticity Certificate Included",
      "💙 Elegant Blue Evil Eye Design",
      "🎁 Ideal for Daily Wear & Gifting",
      "👨 Suitable for Men & Women"
    ],
    "detailsHtml": "<div class=\"pdp-rich-content\"><h4 style=\"color:var(--lux-gold, #d4af37); margin-bottom: 8px;\">Evil Eye Protection Pendant — Product Details</h4><p>Carry a timeless symbol of positivity and mindful living with the Evil Eye Protection Pendant from Ved Vigyan. Inspired by traditions found across many cultures, the Evil Eye symbol is widely believed to help ward off negative intentions and encourage positive energy.</p><p>Crafted with premium materials and carefully selected for quality, this pendant is suitable for everyday wear and complements both casual and traditional outfits.</p><p>Whether you're purchasing it for yourself or gifting it to someone special, this elegant pendant combines meaningful symbolism with stylish design.</p><h5 style=\"margin-top: 16px; margin-bottom: 8px; font-weight:600;\">Product Highlights</h5><ul style=\"list-style: none; padding: 0; line-height: 1.8;\"><li>🧿 Premium Evil Eye Protection Pendant</li><li>✅ Lab Certified Quality</li><li>🌿 Energized according to traditional Vedic rituals</li><li>📜 Authenticity Certificate Included</li><li>💙 Elegant Blue Evil Eye Design</li><li>🎁 Ideal for Daily Wear & Gifting</li><li>👨 Suitable for Men & Women</li></ul><h5 style=\"margin-top: 18px; margin-bottom: 8px; font-weight:600;\">🌟 Traditional Significance & Benefits</h5><p>Across many cultures, the Evil Eye symbol has long been regarded as a protective emblem. Traditionally, it is believed to:</p><ul style=\"list-style: disc; padding-left: 20px; line-height: 1.7;\"><li>Encourage positive thoughts and mindful living</li><li>Symbolize protection from negative intentions</li><li>Serve as a meaningful spiritual accessory</li><li>Promote a sense of confidence and emotional balance</li><li>Complement meditation and spiritual practices</li><li>Make a thoughtful gift for loved ones</li></ul><p style=\"font-size: 12px; opacity: 0.8; font-style: italic; margin-top: 10px;\">Disclaimer: These beliefs are based on traditional cultural and spiritual practices and are not scientifically proven. This product is not intended to diagnose, treat, cure, or prevent any disease or guarantee specific outcomes.</p></div>",
    "howToUseHtml": "<div class=\"pdp-rich-content\"><h4 style=\"color:var(--lux-gold, #d4af37); margin-bottom: 8px;\">📿 How to Use</h4><ul style=\"list-style: none; padding: 0; line-height: 1.8;\"><li>1. Clean the pendant with a soft dry cloth before first use.</li><li>2. Many people choose to wear it after a personal prayer or meditation, according to their own traditions.</li><li>3. Wear it comfortably around your neck as part of your everyday accessories.</li><li>4. Keep it clean and dry for long-lasting shine.</li></ul></div>",
    "authenticityHtml": "<div class=\"pdp-rich-content\"><h4 style=\"color:var(--lux-gold, #d4af37); margin-bottom: 8px;\">💎 Why Choose Ved Vigyan?</h4><ul style=\"list-style: none; padding: 0; line-height: 1.8;\"><li>✔ Premium Quality Product</li><li>✔ Laboratory Certified</li><li>✔ 100% Authentic</li><li>✔ Energized Following Traditional Vedic Rituals</li><li>✔ Authenticity Certificate Included</li><li>✔ Carefully Packed</li><li>✔ Trusted Spiritual Brand</li><li>✔ Secure Shopping Experience</li></ul><h5 style=\"margin-top: 18px; margin-bottom: 8px; font-weight:600;\">🔬 Authenticity & Certification</h5><p>Every Evil Eye Protection Pendant from Ved Vigyan is quality-checked before dispatch.</p><p style=\"margin-bottom: 4px;\">Each order includes:</p><ul style=\"list-style: disc; padding-left: 20px; line-height: 1.7;\"><li>Laboratory Certificate</li><li>Authenticity Verification</li><li>Quality Inspection</li><li>Secure Packaging</li></ul></div>",
    "faqs": [
      {
        "q": "What is the significance of the Evil Eye pendant?",
        "a": "Across many cultures, the Evil Eye symbol is traditionally believed to ward off negative intentions, encourage positive energy, and serve as a protective emblem."
      },
      {
        "q": "Can men and women both wear this pendant?",
        "a": "Yes. The Evil Eye Protection Pendant is designed to be versatile and suitable for both men and women."
      },
      {
        "q": "Is an Authenticity Certificate included?",
        "a": "Yes. Every order includes an authenticity certificate and usage guide."
      },
      {
        "q": "How should I clean and maintain the pendant?",
        "a": "Wipe it gently with a soft dry cloth before first use and keep it dry and clean for long-lasting shine."
      },
      {
        "q": "Is Cash on Delivery available?",
        "a": "Yes. Cash on Delivery is available across most pincodes in India."
      }
    ],
    "seoTitle": "Evil Eye Protection Pendant - Buy Original Online | Ved Vigyan",
    "seoDescription": "Shop original Evil Eye Protection Pendant online at Ved Vigyan. Comes with lab certificate, free spiritual guidance, and fast delivery across India.",
    "url": "/products/evil-eye-pendant",
    "discountPercent": 22,
    "originalPrice": 896,
    "rating": 4.7,
    "inStock": true,
    "updatedAt": "2026-12-25T15:01:55.586Z"
  },
  {
    "id": "vv_p19",
    "category": "rudraksha",
    "slug": "ganesh-rudraksh",
    "name": "Original Ganesh Rudraksha",
    "price": 3800,
    "tags": [
      "rudraksha",
      "authentic",
      "vedic"
    ],
    "image": "/product/Ved vigyan products/Ganesh Rudraksh/1.webp",
    "imageAlt": "Original Ganesh Rudraksha - Authentic Ved Vigyan Original Product",
    "images": [
      "/product/Ved vigyan products/Ganesh Rudraksh/1.webp",
      "/product/Ved vigyan products/Ganesh Rudraksh/2.webp",
      "/public/images/products/ganesh-rudraksh/3.webp",
      "/public/images/products/ganesh-rudraksh/4.webp"
    ],
    "certificate": "/public/images/products/ganesh-rudraksh/4.webp",
    "short": "Authentic Ganesh Rudraksha bead with natural trunk formation for success & wisdom.",
    "description": "Original Ganesh Rudraksha is an authentic spiritual item carefully sourced and verified by Ved Vigyan. Each piece is energized following Vedic traditions to provide peace, balance, and positive energy for daily wear and ritual practice.",
    "bullets": [
      "100% Authentic natural product with laboratory certificate",
      "Energized according to traditional Vedic rituals",
      "Includes authenticity test certificate & usage guide"
    ],
    "seoTitle": "Original Ganesh Rudraksha - Buy Original Online | Ved Vigyan",
    "seoDescription": "Shop original Original Ganesh Rudraksha online at Ved Vigyan. Comes with lab certificate, free spiritual guidance, and fast delivery across India.",
    "url": "/products/ganesh-rudraksh",
    "discountPercent": 73,
    "originalPrice": 14000,
    "rating": 4.4,
    "inStock": true,
    "updatedAt": "2026-12-26T04:21:21.483Z"
  },
  {
    "id": "vv_p20",
    "category": "crystal-bracelet",
    "slug": "4-money-magnet",
    "name": "Money Magnet Bracelet (Pyrite & Citrine)",
    "price": 699,
    "tags": [
      "crystal-bracelet",
      "authentic",
      "vedic"
    ],
    "image": "/public/images/products/4-money-magnet/1.webp",
    "imageAlt": "Money Magnet Bracelet (Pyrite & Citrine) - Authentic Ved Vigyan Original Product",
    "images": [
      "/public/images/products/4-money-magnet/1.webp",
      "/public/images/products/4-money-magnet/2.webp",
      "/public/images/products/4-money-magnet/3.webp",
      "/public/images/products/4-money-magnet/4.webp",
      "/public/images/products/4-money-magnet/5.webp",
      "/public/images/products/4-money-magnet/6.webp",
      "/public/images/products/4-money-magnet/7.webp",
      "/public/images/products/4-money-magnet/8.webp",
      "/public/images/products/4-money-magnet/9.webp",
      "/public/images/products/4-money-magnet/10.webp"
    ],
    "certificate": "/public/images/products/4-money-magnet/10.webp",
    "short": "Attract wealth, prosperity, and financial growth with natural pyrite & citrine.",
    "description": "Money Magnet Bracelet (Pyrite & Citrine) is an authentic spiritual item carefully sourced and verified by Ved Vigyan. Each piece is energized following Vedic traditions to provide peace, balance, and positive energy for daily wear and ritual practice.",
    "bullets": [
      "100% Authentic natural product with laboratory certificate",
      "Energized according to traditional Vedic rituals",
      "Includes authenticity test certificate & usage guide"
    ],
    "seoTitle": "Money Magnet Bracelet (Pyrite & Citrine) - Buy Original Online | Ved Vigyan",
    "seoDescription": "Shop original Money Magnet Bracelet (Pyrite & Citrine) online at Ved Vigyan. Comes with lab certificate, free spiritual guidance, and fast delivery across India.",
    "url": "/products/4-money-magnet",
    "discountPercent": 36,
    "originalPrice": 1092,
    "rating": 4.9,
    "inStock": true,
    "updatedAt": "2026-12-25T15:02:12.569Z"
  },
  {
    "id": "vv_p21",
    "category": "crystal-bracelet",
    "slug": "gold-rudraksh-bracelet",
    "name": "Gold Capped Rudraksha Bracelet",
    "price": 799,
    "tags": [
      "crystal-bracelet",
      "authentic",
      "vedic"
    ],
    "image": "/product/Ved vigyan products/Gold Rudraksh Bracelet/1.webp",
    "imageAlt": "Gold Capped Rudraksha Bracelet - Authentic Ved Vigyan Original Product",
    "images": [
      "/product/Ved vigyan products/Gold Rudraksh Bracelet/1.webp",
      "/product/Ved vigyan products/Gold Rudraksh Bracelet/2.webp",
      "/public/images/products/gold-rudraksh-bracelet/4.webp",
      "/public/images/products/gold-rudraksh-bracelet/4-1798210956490.webp"
    ],
    "certificate": "/public/images/products/gold-rudraksh-bracelet/4-1798210956490.webp",
    "short": "Premium Rudraksha bracelet with elegant gold-tone capping for spiritual luxury.",
    "description": "Gold Capped Rudraksha Bracelet is an authentic spiritual item carefully sourced and verified by Ved Vigyan. Each piece is energized following Vedic traditions to provide peace, balance, and positive energy for daily wear and ritual practice.",
    "bullets": [
      "100% Authentic natural product with laboratory certificate",
      "Energized according to traditional Vedic rituals",
      "Includes authenticity test certificate & usage guide"
    ],
    "seoTitle": "Gold Capped Rudraksha Bracelet - Buy Original Online | Ved Vigyan",
    "seoDescription": "Shop original Gold Capped Rudraksha Bracelet online at Ved Vigyan. Comes with lab certificate, free spiritual guidance, and fast delivery across India.",
    "url": "/products/gold-rudraksh-bracelet",
    "discountPercent": 47,
    "originalPrice": 1500,
    "rating": 4.6,
    "inStock": true,
    "updatedAt": "2026-12-25T15:02:36.490Z"
  },
  {
    "id": "vv_p22",
    "category": "zodiac-bracelet",
    "slug": "kanya-virgo-braclet",
    "name": "Kanya (कन्या – Virgo) Rashi Bracelet",
    "price": 699,
    "tags": [
      "zodiac-bracelet",
      "authentic",
      "vedic"
    ],
    "image": "/product/Ved vigyan products/Kanya (कन्या – Virgo) Braclet/1.webp",
    "imageAlt": "Kanya (कन्या – Virgo) Rashi Bracelet - Authentic Ved Vigyan Original Product",
    "images": [
      "/product/Ved vigyan products/Kanya (कन्या – Virgo) Braclet/1.webp",
      "/product/Ved vigyan products/Kanya (कन्या – Virgo) Braclet/2.webp",
      "/product/Ved vigyan products/Kanya (कन्या – Virgo) Braclet/3.webp"
    ],
    "certificate": "/product/Ved vigyan products/Kanya (कन्या – Virgo) Braclet/3.webp",
    "short": "Tailored Rashi gemstone bracelet for Kanya (Virgo) zodiac prosperity & clarity.",
    "description": "Kanya (कन्या – Virgo) Rashi Bracelet is an authentic spiritual item carefully sourced and verified by Ved Vigyan. Each piece is energized following Vedic traditions to provide peace, balance, and positive energy for daily wear and ritual practice.",
    "bullets": [
      "100% Authentic natural product with laboratory certificate",
      "Energized according to traditional Vedic rituals",
      "Includes authenticity test certificate & usage guide"
    ],
    "seoTitle": "Kanya (कन्या – Virgo) Rashi Bracelet - Buy Original Online | Ved Vigyan",
    "seoDescription": "Shop original Kanya (कन्या – Virgo) Rashi Bracelet online at Ved Vigyan. Comes with lab certificate, free spiritual guidance, and fast delivery across India.",
    "url": "/products/kanya-virgo-braclet",
    "zodiacSigns": [
      "Virgo"
    ],
    "discountPercent": 27,
    "originalPrice": 958,
    "rating": 4.3
  },
  {
    "id": "vv_p23",
    "category": "zodiac-bracelet",
    "slug": "karka-cancer-braclet",
    "name": "Karka (कर्क – Cancer) Rashi Bracelet",
    "price": 699,
    "tags": [
      "zodiac-bracelet",
      "authentic",
      "vedic"
    ],
    "image": "/product/Ved vigyan products/Karka (कर्क – Cancer) Braclet/2.webp",
    "imageAlt": "Karka (कर्क – Cancer) Rashi Bracelet - Authentic Ved Vigyan Original Product",
    "images": [
      "/product/Ved vigyan products/Karka (कर्क – Cancer) Braclet/2.webp",
      "/public/images/products/karka-cancer-braclet/2.webp"
    ],
    "certificate": "/public/images/products/karka-cancer-braclet/2.webp",
    "short": "Tailored Rashi gemstone bracelet for Karka (Cancer) zodiac emotional balance & peace.",
    "description": "Karka (कर्क – Cancer) Rashi Bracelet is an authentic spiritual item carefully sourced and verified by Ved Vigyan. Each piece is energized following Vedic traditions to provide peace, balance, and positive energy for daily wear and ritual practice.",
    "bullets": [
      "100% Authentic natural product with laboratory certificate",
      "Energized according to traditional Vedic rituals",
      "Includes authenticity test certificate & usage guide"
    ],
    "seoTitle": "Karka (कर्क – Cancer) Rashi Bracelet - Buy Original Online | Ved Vigyan",
    "seoDescription": "Shop original Karka (कर्क – Cancer) Rashi Bracelet online at Ved Vigyan. Comes with lab certificate, free spiritual guidance, and fast delivery across India.",
    "url": "/products/karka-cancer-braclet",
    "zodiacSigns": [
      "Cancer"
    ],
    "discountPercent": 34,
    "originalPrice": 1059,
    "rating": 4.8,
    "inStock": true,
    "updatedAt": "2026-12-25T06:33:14.472Z"
  },
  {
    "id": "vv_p24",
    "category": "mala",
    "slug": "karungali-mala",
    "name": "Natural Karungali Ebony Wood Mala (108 Beads)",
    "price": 999,
    "tags": [
      "mala",
      "authentic",
      "vedic"
    ],
    "image": "/product/Ved vigyan products/Karungali mala/1.webp",
    "imageAlt": "Natural Karungali Ebony Wood Mala (108 Beads) - Authentic Ved Vigyan Original Product",
    "images": [
      "/product/Ved vigyan products/Karungali mala/1.webp",
      "/product/Ved vigyan products/Karungali mala/2.webp",
      "/public/images/products/karungali-mala/3.webp",
      "/public/images/products/karungali-mala/4.webp"
    ],
    "certificate": "/public/images/products/karungali-mala/4.webp",
    "short": "Authentic Karungali (Ebony wood) 108 bead mala for positive energy & protection.",
    "description": "Natural Karungali Ebony Wood Mala (108 Beads) is an authentic spiritual item carefully sourced and verified by Ved Vigyan. Each piece is energized following Vedic traditions to provide peace, balance, and positive energy for daily wear and ritual practice.",
    "bullets": [
      "100% Authentic natural product with laboratory certificate",
      "Energized according to traditional Vedic rituals",
      "Includes authenticity test certificate & usage guide"
    ],
    "seoTitle": "Natural Karungali Ebony Wood Mala (108 Beads) - Buy Original Online | Ved Vigyan",
    "seoDescription": "Shop original Natural Karungali Ebony Wood Mala (108 Beads) online at Ved Vigyan. Comes with lab certificate, free spiritual guidance, and fast delivery across India.",
    "url": "/products/karungali-mala",
    "discountPercent": 18,
    "originalPrice": 1218,
    "rating": 4.5,
    "inStock": true,
    "updatedAt": "2026-12-25T09:33:16.134Z"
  },
  {
    "id": "vv_p25",
    "category": "mala",
    "slug": "karungali-rudraksh-silver-cap-mala",
    "name": "Karungali Rudraksha Silver Cap Mala",
    "price": 970,
    "tags": [
      "mala",
      "authentic",
      "vedic"
    ],
    "image": "/product/Ved vigyan products/Karungali Rudraksh Silver Cap Mala/1.webp",
    "imageAlt": "Karungali Rudraksha Silver Cap Mala - Authentic Ved Vigyan Original Product",
    "images": [
      "/product/Ved vigyan products/Karungali Rudraksh Silver Cap Mala/1.webp",
      "/product/Ved vigyan products/Karungali Rudraksh Silver Cap Mala/2.webp",
      "/public/images/products/karungali-rudraksh-silver-cap-mala/3.webp",
      "/public/images/products/karungali-rudraksh-silver-cap-mala/4.webp",
      "/public/images/products/karungali-rudraksh-silver-cap-mala/5.webp"
    ],
    "certificate": "/public/images/products/karungali-rudraksh-silver-cap-mala/5.webp",
    "short": "Combination Karungali wood and Rudraksha mala with pure silver cap finish.",
    "description": "Karungali Rudraksha Silver Cap Mala is an authentic spiritual item carefully sourced and verified by Ved Vigyan. Each piece is energized following Vedic traditions to provide peace, balance, and positive energy for daily wear and ritual practice.",
    "bullets": [
      "100% Authentic natural product with laboratory certificate",
      "Energized according to traditional Vedic rituals",
      "Includes authenticity test certificate & usage guide"
    ],
    "seoTitle": "Karungali Rudraksha Silver Cap Mala - Buy Original Online | Ved Vigyan",
    "seoDescription": "Shop original Karungali Rudraksha Silver Cap Mala online at Ved Vigyan. Comes with lab certificate, free spiritual guidance, and fast delivery across India.",
    "url": "/products/karungali-rudraksh-silver-cap-mala",
    "discountPercent": 61,
    "originalPrice": 2500,
    "rating": 4.2,
    "inStock": true,
    "updatedAt": "2026-12-25T15:03:01.063Z"
  },
  {
    "id": "vv_p26",
    "category": "zodiac-bracelet",
    "slug": "kumbh-aquarius-braclet",
    "name": "Kumbh (कुंभ – Aquarius) Rashi Bracelet",
    "price": 699,
    "tags": [
      "zodiac-bracelet",
      "authentic",
      "vedic"
    ],
    "image": "/product/Ved vigyan products/Kumbh (कुंभ – Aquarius) Braclet/2.webp",
    "imageAlt": "Kumbh (कुंभ – Aquarius) Rashi Bracelet - Authentic Ved Vigyan Original Product",
    "images": [
      "/product/Ved vigyan products/Kumbh (कुंभ – Aquarius) Braclet/2.webp",
      "/product/Ved vigyan products/Kumbh (कुंभ – Aquarius) Braclet/3.webp",
      "/public/images/products/kumbh-aquarius-braclet/3.webp"
    ],
    "certificate": "/public/images/products/kumbh-aquarius-braclet/3.webp",
    "short": "Tailored Rashi gemstone bracelet for Kumbh (Aquarius) zodiac focus & success.",
    "description": "Kumbh (कुंभ – Aquarius) Rashi Bracelet is an authentic spiritual item carefully sourced and verified by Ved Vigyan. Each piece is energized following Vedic traditions to provide peace, balance, and positive energy for daily wear and ritual practice.",
    "bullets": [
      "100% Authentic natural product with laboratory certificate",
      "Energized according to traditional Vedic rituals",
      "Includes authenticity test certificate & usage guide"
    ],
    "seoTitle": "Kumbh (कुंभ – Aquarius) Rashi Bracelet - Buy Original Online | Ved Vigyan",
    "seoDescription": "Shop original Kumbh (कुंभ – Aquarius) Rashi Bracelet online at Ved Vigyan. Comes with lab certificate, free spiritual guidance, and fast delivery across India.",
    "url": "/products/kumbh-aquarius-braclet",
    "zodiacSigns": [
      "Aquarius"
    ],
    "discountPercent": 32,
    "originalPrice": 1028,
    "rating": 4.7,
    "inStock": true,
    "updatedAt": "2026-12-25T06:34:00.215Z"
  },
  {
    "id": "vv_p27",
    "category": "zodiac-bracelet",
    "slug": "makar-capricorn-braclet",
    "name": "Makar (मकर – Capricorn) Rashi Bracelet",
    "price": 699,
    "tags": [
      "zodiac-bracelet",
      "authentic",
      "vedic"
    ],
    "image": "/product/Ved vigyan products/Makar (मकर – Capricorn) Braclet/1.webp",
    "imageAlt": "Makar (मकर – Capricorn) Rashi Bracelet - Authentic Ved Vigyan Original Product",
    "images": [
      "/product/Ved vigyan products/Makar (मकर – Capricorn) Braclet/1.webp",
      "/product/Ved vigyan products/Makar (मकर – Capricorn) Braclet/2.webp",
      "/product/Ved vigyan products/Makar (मकर – Capricorn) Braclet/3.webp",
      "/product/Ved vigyan products/Makar (मकर – Capricorn) Braclet/makar rasi.webp"
    ],
    "certificate": "/product/Ved vigyan products/Makar (मकर – Capricorn) Braclet/3.webp",
    "short": "Tailored Rashi gemstone bracelet for Makar (Capricorn) zodiac stability & ambition.",
    "description": "Makar (मकर – Capricorn) Rashi Bracelet is an authentic spiritual item carefully sourced and verified by Ved Vigyan. Each piece is energized following Vedic traditions to provide peace, balance, and positive energy for daily wear and ritual practice.",
    "bullets": [
      "100% Authentic natural product with laboratory certificate",
      "Energized according to traditional Vedic rituals",
      "Includes authenticity test certificate & usage guide"
    ],
    "seoTitle": "Makar (मकर – Capricorn) Rashi Bracelet - Buy Original Online | Ved Vigyan",
    "seoDescription": "Shop original Makar (मकर – Capricorn) Rashi Bracelet online at Ved Vigyan. Comes with lab certificate, free spiritual guidance, and fast delivery across India.",
    "url": "/products/makar-capricorn-braclet",
    "zodiacSigns": [
      "Capricorn"
    ],
    "discountPercent": 39,
    "originalPrice": 1146,
    "rating": 4.4
  },
  {
    "id": "vv_p28",
    "category": "zodiac-bracelet",
    "slug": "meen-pisces-braclet",
    "name": "Meen (मीन – Pisces) Rashi Bracelet",
    "price": 699,
    "tags": [
      "zodiac-bracelet",
      "authentic",
      "vedic"
    ],
    "image": "/product/Ved vigyan products/Meen (मीन – Pisces) Braclet/1.webp",
    "imageAlt": "Meen (मीन – Pisces) Rashi Bracelet - Authentic Ved Vigyan Original Product",
    "images": [
      "/product/Ved vigyan products/Meen (मीन – Pisces) Braclet/1.webp",
      "/product/Ved vigyan products/Meen (मीन – Pisces) Braclet/2.webp",
      "/product/Ved vigyan products/Meen (मीन – Pisces) Braclet/3.webp"
    ],
    "certificate": "/product/Ved vigyan products/Meen (मीन – Pisces) Braclet/3.webp",
    "short": "Tailored Rashi gemstone bracelet for Meen (Pisces) zodiac intuition & spiritual calm.",
    "description": "Meen (मीन – Pisces) Rashi Bracelet is an authentic spiritual item carefully sourced and verified by Ved Vigyan. Each piece is energized following Vedic traditions to provide peace, balance, and positive energy for daily wear and ritual practice.",
    "bullets": [
      "100% Authentic natural product with laboratory certificate",
      "Energized according to traditional Vedic rituals",
      "Includes authenticity test certificate & usage guide"
    ],
    "seoTitle": "Meen (मीन – Pisces) Rashi Bracelet - Buy Original Online | Ved Vigyan",
    "seoDescription": "Shop original Meen (मीन – Pisces) Rashi Bracelet online at Ved Vigyan. Comes with lab certificate, free spiritual guidance, and fast delivery across India.",
    "url": "/products/meen-pisces-braclet",
    "zodiacSigns": [
      "Pisces"
    ],
    "discountPercent": 23,
    "originalPrice": 908,
    "rating": 4.9
  },
  {
    "id": "vv_p29",
    "category": "zodiac-bracelet",
    "slug": "mesh-aries-braclet",
    "name": "Mesh (मेष – Aries) Rashi Bracelet",
    "price": 699,
    "tags": [
      "zodiac-bracelet",
      "authentic",
      "vedic"
    ],
    "image": "/product/Ved vigyan products/Mesh (मेष – Aries) Braclet/1.webp",
    "imageAlt": "Mesh (मेष – Aries) Rashi Bracelet - Authentic Ved Vigyan Original Product",
    "images": [
      "/product/Ved vigyan products/Mesh (मेष – Aries) Braclet/1.webp",
      "/product/Ved vigyan products/Mesh (मेष – Aries) Braclet/2.webp"
    ],
    "certificate": "/product/Ved vigyan products/5 Mukhi Rudraksh/3.webp",
    "short": "Tailored Rashi gemstone bracelet for Mesh (Aries) zodiac confidence & energy.",
    "description": "Mesh (मेष – Aries) Rashi Bracelet is an authentic spiritual item carefully sourced and verified by Ved Vigyan. Each piece is energized following Vedic traditions to provide peace, balance, and positive energy for daily wear and ritual practice.",
    "bullets": [
      "100% Authentic natural product with laboratory certificate",
      "Energized according to traditional Vedic rituals",
      "Includes authenticity test certificate & usage guide"
    ],
    "seoTitle": "Mesh (मेष – Aries) Rashi Bracelet - Buy Original Online | Ved Vigyan",
    "seoDescription": "Shop original Mesh (मेष – Aries) Rashi Bracelet online at Ved Vigyan. Comes with lab certificate, free spiritual guidance, and fast delivery across India.",
    "url": "/products/mesh-aries-braclet",
    "zodiacSigns": [
      "Aries"
    ],
    "discountPercent": 30,
    "originalPrice": 999,
    "rating": 4.6
  },
  {
    "id": "vv_p30",
    "category": "zodiac-bracelet",
    "slug": "mithun-gemini-braclet",
    "name": "Mithun (मिथुन – Gemini) Rashi Bracelet",
    "price": 699,
    "tags": [
      "zodiac-bracelet",
      "authentic",
      "vedic"
    ],
    "image": "/product/Ved vigyan products/Mithun (मिथुन – Gemini) Braclet/1.webp",
    "imageAlt": "Mithun (मिथुन – Gemini) Rashi Bracelet - Authentic Ved Vigyan Original Product",
    "images": [
      "/product/Ved vigyan products/Mithun (मिथुन – Gemini) Braclet/1.webp",
      "/product/Ved vigyan products/Mithun (मिथुन – Gemini) Braclet/2.webp",
      "/product/Ved vigyan products/Mithun (मिथुन – Gemini) Braclet/3.webp"
    ],
    "certificate": "/product/Ved vigyan products/Mithun (मिथुन – Gemini) Braclet/3.webp",
    "short": "Tailored Rashi gemstone bracelet for Mithun (Gemini) zodiac intelligence & growth.",
    "description": "Mithun (मिथुन – Gemini) Rashi Bracelet is an authentic spiritual item carefully sourced and verified by Ved Vigyan. Each piece is energized following Vedic traditions to provide peace, balance, and positive energy for daily wear and ritual practice.",
    "bullets": [
      "100% Authentic natural product with laboratory certificate",
      "Energized according to traditional Vedic rituals",
      "Includes authenticity test certificate & usage guide"
    ],
    "seoTitle": "Mithun (मिथुन – Gemini) Rashi Bracelet - Buy Original Online | Ved Vigyan",
    "seoDescription": "Shop original Mithun (मिथुन – Gemini) Rashi Bracelet online at Ved Vigyan. Comes with lab certificate, free spiritual guidance, and fast delivery across India.",
    "url": "/products/mithun-gemini-braclet",
    "zodiacSigns": [
      "Gemini"
    ],
    "discountPercent": 37,
    "originalPrice": 1110,
    "rating": 4.3
  },
  {
    "id": "vv_p31",
    "category": "mala",
    "slug": "5-mukhi-nepali-rudraksha-mala-108-beads",
    "name": "5 Mukhi Nepali Rudraksha Mala 108 Beads | DRGTL Certified – Ved Vigyan",
    "price": 951,
    "tags": [
      "mala",
      "authentic",
      "vedic"
    ],
    "image": "/public/images/products/5-mukhi-nepali-rudraksha-mala-108-beads/1.webp",
    "imageAlt": "5 Mukhi Nepali Rudraksha Mala 108 Beads | DRGTL Certified – Ved Vigyan - Authentic Ved Vigyan Original Product",
    "images": [
      "/public/images/products/5-mukhi-nepali-rudraksha-mala-108-beads/1.webp",
      "/public/images/products/5-mukhi-nepali-rudraksha-mala-108-beads/2.webp",
      "/public/images/products/5-mukhi-nepali-rudraksha-mala-108-beads/4.webp",
      "/public/images/products/5-mukhi-nepali-rudraksha-mala-108-beads/6.webp",
      "/public/images/products/5-mukhi-nepali-rudraksha-mala-108-beads/7.webp",
      "/public/images/products/5-mukhi-nepali-rudraksha-mala-108-beads/10.webp",
      "/public/images/products/5-mukhi-nepali-rudraksha-mala-108-beads/11.webp",
      "/public/images/products/5-mukhi-nepali-rudraksha-mala-108-beads/12.webp",
      "/public/images/products/5-mukhi-nepali-rudraksha-mala-108-beads/9.webp",
      "/public/images/products/5-mukhi-nepali-rudraksha-mala-108-beads/10-1798349011128.webp"
    ],
    "certificate": "/public/images/products/5-mukhi-nepali-rudraksha-mala-108-beads/10-1798349011128.webp",
    "short": "108 Beads. DRGTL Certified. 100% Asli.",
    "description": "The 5 Mukhi Nepali Rudraksha Mala (108 Beads) from Ved Vigyan is one of the most revered rudraksha malas in Hindu tradition. Made with 108 natural Nepali Panchmukhi rudraksha beads, it is widely used for daily japa, mantra chanting, meditation and spiritual practice.\n\nEvery mala comes with an individual DRGTL lab certificate and QR code, so you can verify its authenticity online before you wear it.\n\nSignificance of 5 Mukhi (Panchmukhi) Rudraksha\nIn Hindu tradition, the 5 Mukhi Rudraksha is associated with Lord Shiva in his Kalagni Rudra form and is ruled by Jupiter (Brihaspati). It is the most commonly worn rudraksha, and a 108-bead mala is traditionally used for chanting \"Om Namah Shivaya\". Many devotees value it for a calm, focused and peaceful daily routine.\n\nWhy Choose Ved Vigyan Nepali Rudraksha Mala\n- 100% natural Nepali rudraksha beads, not dyed or moulded\n- Lab tested and X-ray verified for natural internal structure\n- Individual DRGTL authenticity certificate with QR code\n- Purified with Vedic mantras and rituals before dispatch\n- Tamper-proof packaging with free express shipping above ₹999\n- COD, UPI, cards and Paytm accepted\n\nHow to Use\nBegin preferably on a Monday morning after bathing. Sit facing east or north, hold the mala with devotion and chant \"Om Namah Shivaya\" 108 times (one full round). You can wear it daily or use it only for japa.\n\nCare Instructions\nKeep away from perfume, chemicals and excess water. Wipe gently with a dry cloth and apply a drop of natural oil every few weeks.\n\nNote: Rudraksha is a traditional and spiritual product. Experiences vary from person to person and results are not guaranteed.",
    "bullets": [
      "100% Original Nepali 5 Mukhi Rudraksha Mala – 108 Natural Beads",
      "DRGTL Lab Certified with QR Code Verification",
      "Lab Tested & X-Ray Verified for Natural Structure",
      "Vedic Mantra Purified Before Dispatch",
      "Ideal for Daily Japa, Om Namah Shivaya Chanting & Meditation",
      "Free Express Shipping Above ₹999 | COD Available"
    ],
    "detailsHtml": "<div class=\"pdp-rich-content\"><h4 style=\"color:var(--lux-gold, #d4af37); margin-bottom: 8px;\">Benefits of 5 Mukhi Nepali Rudraksha Mala</h4><p>The 5 Mukhi Nepali Rudraksha Mala (108 Beads) is one of the most revered Rudraksha malas in Hindu tradition. Associated with Lord Shiva (Kalagni Rudra), it is widely used for daily meditation, mantra chanting (Jaap), and spiritual practices.</p><h5 style=\"margin-top: 14px; margin-bottom: 8px; font-weight:600;\">Key Benefits</h5><ul style=\"list-style: none; padding: 0; line-height: 1.8;\"><li>✅ Supports a calm and focused mind during meditation</li><li>✅ Ideal for daily mantra chanting (108 beads)</li><li>✅ Traditionally believed to promote inner peace and spiritual growth</li><li>✅ Encourages discipline and mindfulness in daily life</li><li>✅ Comfortable for everyday wear</li><li>✅ Suitable for both beginners and experienced spiritual practitioners</li></ul><p style=\"font-size: 12px; opacity: 0.8; font-style: italic; margin-top: 10px;\">Note: These benefits are based on traditional Hindu beliefs and spiritual practices. They are not intended as medical or therapeutic claims.</p><h5 style=\"margin-top: 18px; margin-bottom: 8px; font-weight:600;\">🙏 Who Should Wear This Rudraksha?</h5><p>This Rudraksha Mala is suitable for:</p><ul style=\"list-style: disc; padding-left: 20px; line-height: 1.7;\"><li>Men and women</li><li>Students practicing concentration and meditation</li><li>Professionals seeking a mindful daily routine</li><li>Yoga practitioners</li><li>Spiritual seekers</li><li>Devotees of Lord Shiva</li><li>Individuals who perform daily Jaap</li><li>Anyone looking for an authentic Nepali Rudraksha Mala</li></ul><p style=\"margin-top:8px;\">The 5 Mukhi Rudraksha is traditionally regarded as one of the most universally suitable Rudraksha beads.</p><h5 style=\"margin-top: 18px; margin-bottom: 8px; font-weight:600;\">📦 What's Included?</h5><ul style=\"list-style: none; padding: 0; line-height: 1.8;\"><li>● 1 × Original 5 Mukhi Nepali Rudraksha Mala (108 Beads)</li><li>● Authenticity Certificate</li><li>● Usage Guide</li><li>● Premium Packaging</li></ul></div>",
    "howToUseHtml": "<div class=\"pdp-rich-content\"><h4 style=\"color:var(--lux-gold, #d4af37); margin-bottom: 8px;\">📿 How to Wear the 5 Mukhi Rudraksha Mala</h4><p>To wear and use your Rudraksha Mala:</p><ol style=\"padding-left: 20px; line-height: 1.8;\"><li>Wake up early and bathe before wearing it.</li><li>Offer a prayer to Lord Shiva.</li><li>Chant \"Om Namah Shivaya\" 108 times (optional but traditionally recommended).</li><li>Wear the mala around your neck or use it for daily Jaap.</li><li>Store it respectfully when not in use.</li></ol><h5 style=\"margin-top: 16px; margin-bottom: 8px; font-weight:600;\">Care Instructions</h5><ul style=\"list-style: disc; padding-left: 20px; line-height: 1.7;\"><li>Avoid exposing it to harsh chemicals.</li><li>Keep away from perfumes and detergents.</li><li>Clean occasionally with a soft cloth.</li><li>Apply a small amount of natural oil every few months to help maintain the beads.</li></ul></div>",
    "authenticityHtml": "<div class=\"pdp-rich-content\"><h4 style=\"color:var(--lux-gold, #d4af37); margin-bottom: 8px;\">Why Choose Ved Vigyan?</h4><ul style=\"list-style: none; padding: 0; line-height: 1.8;\"><li>✔ 100% Original Nepali Rudraksha</li><li>✔ Laboratory Tested Authenticity</li><li>✔ Energized According to Traditional Vedic Rituals</li><li>✔ Premium Quality Beads</li><li>✔ Includes Authenticity Certificate</li><li>✔ Carefully Packed for Safe Delivery</li><li>✔ Trusted by Thousands of Spiritual Seekers</li></ul></div>",
    "faqs": [
      {
        "q": "Is this an original Nepali Rudraksha?",
        "a": "Yes. Every mala is made using authentic Nepali Rudraksha beads and includes an authenticity certificate."
      },
      {
        "q": "Is the Rudraksha energized?",
        "a": "Yes. It is energized according to traditional Vedic rituals before dispatch."
      },
      {
        "q": "Can women wear this Rudraksha?",
        "a": "Yes. The 5 Mukhi Rudraksha is traditionally considered suitable for both men and women."
      },
      {
        "q": "Can I wear it every day?",
        "a": "Yes. It is suitable for regular use and daily spiritual practices."
      },
      {
        "q": "Can I use it for mantra chanting?",
        "a": "Absolutely. The 108-bead mala is designed for Jaap and meditation."
      },
      {
        "q": "Does it come with a certificate?",
        "a": "Yes. Every order includes an authenticity certificate."
      },
      {
        "q": "Is Cash on Delivery available?",
        "a": "If available in your location, Cash on Delivery can be selected during checkout."
      },
      {
        "q": "What is the delivery time?",
        "a": "Orders are generally delivered within 3–7 business days, depending on your location."
      },
      {
        "q": "What if I receive a damaged product?",
        "a": "If your product arrives damaged, contact our support team within the return window for assistance."
      },
      {
        "q": "How do I maintain my Rudraksha Mala?",
        "a": "Keep it clean and dry, avoid harsh chemicals, and occasionally apply a small amount of natural oil to preserve the beads."
      }
    ],
    "seoTitle": "5 Mukhi Nepali Rudraksha Mala 108 Beads | DRGTL Certified – Ved Vigyan - Buy Original Online | Ved Vigyan",
    "seoDescription": "Shop original 5 Mukhi Nepali Rudraksha Mala 108 Beads | DRGTL Certified – Ved Vigyan online at Ved Vigyan. Comes with lab certificate, free spiritual guidance, and fast delivery across India.",
    "url": "/products/5-mukhi-nepali-rudraksha-mala-108-beads",
    "discountPercent": 62,
    "originalPrice": 2500,
    "rating": 4.8,
    "inStock": true,
    "updatedAt": "2026-12-27T05:23:31.128Z"
  },
  {
    "id": "vv_p32",
    "category": "crystal-bracelet",
    "slug": "piride-braclet",
    "name": "Natural Pyrite Wealth Bracelet",
    "price": 699,
    "tags": [
      "crystal-bracelet",
      "authentic",
      "vedic"
    ],
    "image": "/product/Ved vigyan products/Piride Braclet/1.webp",
    "imageAlt": "Natural Pyrite Wealth Bracelet - Authentic Ved Vigyan Original Product",
    "images": [
      "/product/Ved vigyan products/Piride Braclet/1.webp",
      "/product/Ved vigyan products/Piride Braclet/2.webp",
      "/product/Ved vigyan products/Piride Braclet/3.webp",
      "/public/images/products/piride-braclet/4.webp",
      "/public/images/products/piride-braclet/5.webp"
    ],
    "certificate": "/public/images/products/piride-braclet/5.webp",
    "short": "Natural Pyrite (Fool's Gold) crystal bracelet for money magnet & career luck.",
    "description": "Natural Pyrite Wealth Bracelet is an authentic spiritual item carefully sourced and verified by Ved Vigyan. Each piece is energized following Vedic traditions to provide peace, balance, and positive energy for daily wear and ritual practice.",
    "bullets": [
      "100% Authentic natural product with laboratory certificate",
      "Energized according to traditional Vedic rituals",
      "Includes authenticity test certificate & usage guide"
    ],
    "seoTitle": "Natural Pyrite Wealth Bracelet - Buy Original Online | Ved Vigyan",
    "seoDescription": "Shop original Natural Pyrite Wealth Bracelet online at Ved Vigyan. Comes with lab certificate, free spiritual guidance, and fast delivery across India.",
    "url": "/products/piride-braclet",
    "discountPercent": 28,
    "originalPrice": 971,
    "rating": 4.5,
    "inStock": true,
    "updatedAt": "2026-12-25T15:03:23.744Z"
  },
  {
    "id": "vv_p33",
    "category": "crystal-bracelet",
    "slug": "rose-quartz-close",
    "name": "Natural Rose Quartz Crystal Bracelet",
    "price": 699,
    "tags": [
      "crystal-bracelet",
      "authentic",
      "vedic"
    ],
    "image": "/product/Ved vigyan products/Rose Quartz Close/1.webp",
    "imageAlt": "Natural Rose Quartz Crystal Bracelet - Authentic Ved Vigyan Original Product",
    "images": [
      "/product/Ved vigyan products/Rose Quartz Close/1.webp",
      "/product/Ved vigyan products/Rose Quartz Close/2.webp",
      "/product/Ved vigyan products/Rose Quartz Close/3.webp"
    ],
    "certificate": "/product/Ved vigyan products/Rose Quartz Close/3.webp",
    "short": "Natural Rose Quartz crystal bracelet for love, emotional healing & self-care.",
    "description": "Natural Rose Quartz Crystal Bracelet is an authentic spiritual item carefully sourced and verified by Ved Vigyan. Each piece is energized following Vedic traditions to provide peace, balance, and positive energy for daily wear and ritual practice.",
    "bullets": [
      "100% Authentic natural product with laboratory certificate",
      "Energized according to traditional Vedic rituals",
      "Includes authenticity test certificate & usage guide"
    ],
    "seoTitle": "Natural Rose Quartz Crystal Bracelet - Buy Original Online | Ved Vigyan",
    "seoDescription": "Shop original Natural Rose Quartz Crystal Bracelet online at Ved Vigyan. Comes with lab certificate, free spiritual guidance, and fast delivery across India.",
    "url": "/products/rose-quartz-close",
    "discountPercent": 35,
    "originalPrice": 1075,
    "rating": 4.2
  },
  {
    "id": "vv_p34",
    "category": "gemstone-tree",
    "slug": "rose-quartz-tree",
    "name": "Rose Quartz Healing Gemstone Tree",
    "price": 951,
    "tags": [
      "gemstone-tree",
      "authentic",
      "vedic"
    ],
    "image": "/product/Ved vigyan products/Rose Quartz Tree/1.webp",
    "imageAlt": "Rose Quartz Healing Gemstone Tree - Authentic Ved Vigyan Original Product",
    "images": [
      "/product/Ved vigyan products/Rose Quartz Tree/1.webp",
      "/product/Ved vigyan products/Rose Quartz Tree/2.webp",
      "/public/images/products/rose-quartz-tree/3.webp",
      "/public/images/products/rose-quartz-tree/4.webp",
      "/public/images/products/rose-quartz-tree/5.webp"
    ],
    "certificate": "/public/images/products/rose-quartz-tree/5.webp",
    "short": "Handcrafted Rose Quartz crystal tree for harmony, warmth & positive Vastu vibes.",
    "description": "Rose Quartz Healing Gemstone Tree is an authentic spiritual item carefully sourced and verified by Ved Vigyan. Each piece is energized following Vedic traditions to provide peace, balance, and positive energy for daily wear and ritual practice.",
    "bullets": [
      "100% Authentic natural product with laboratory certificate",
      "Energized according to traditional Vedic rituals",
      "Includes authenticity test certificate & usage guide"
    ],
    "seoTitle": "Rose Quartz Healing Gemstone Tree - Buy Original Online | Ved Vigyan",
    "seoDescription": "Shop original Rose Quartz Healing Gemstone Tree online at Ved Vigyan. Comes with lab certificate, free spiritual guidance, and fast delivery across India.",
    "url": "/products/rose-quartz-tree",
    "discountPercent": 44,
    "originalPrice": 1700,
    "rating": 4.7,
    "inStock": true,
    "updatedAt": "2026-12-25T15:03:53.474Z"
  },
  {
    "id": "vv_p35",
    "category": "mala",
    "slug": "rudraksh-jap-mala",
    "name": "Original Rudraksha Jaap Mala (108 Beads)",
    "price": 951,
    "tags": [
      "mala",
      "authentic",
      "vedic"
    ],
    "image": "/product/Ved vigyan products/Rudraksh Jap Mala/1.webp",
    "imageAlt": "Original Rudraksha Jaap Mala (108 Beads) - Authentic Ved Vigyan Original Product",
    "images": [
      "/product/Ved vigyan products/Rudraksh Jap Mala/1.webp",
      "/product/Ved vigyan products/Rudraksh Jap Mala/2.webp",
      "/product/Ved vigyan products/Rudraksh Jap Mala/asli-brand-comparison.jpg",
      "/public/images/products/rudraksh-jap-mala/4.webp",
      "/public/images/products/rudraksh-jap-mala/5.webp",
      "/public/images/products/rudraksh-jap-mala/6.webp",
      "/public/images/products/rudraksh-jap-mala/7.webp",
      "/public/images/products/rudraksh-jap-mala/8.webp"
    ],
    "certificate": "/public/images/products/rudraksh-jap-mala/8.webp",
    "short": "Traditional 108 bead Rudraksha jaap mala for daily chanting, meditation & sadhana.",
    "description": "The Original Rudraksha Jaap Mala (108 Beads) is handcrafted from authentic Rudraksha beads selected for purity, texture, and spiritual energy. Ideal for daily mantra chanting, meditation, and spiritual sadhana.",
    "bullets": [
      "100% Natural & Original 108 Bead Rudraksha Mala",
      "Pioneered GRRL Lab Certification & Siddhi Prakriya Energized",
      "Perfect for Mantra Chaining (Jaap) & Daily Sadhana",
      "Includes Authenticity Certificate & Sacred Packaging"
    ],
    "detailsHtml": "<div class=\"pdp-rich-content\"><h4 style=\"color:var(--lux-gold, #d4af37); margin-bottom: 8px;\">Original Rudraksha Jaap Mala (108 Beads) — Product Details</h4><p>The Original Rudraksha Jaap Mala (108 Beads) is one of the most trusted spiritual tools in Vedic tradition. Crafted with carefully selected Rudraksha beads and traditional knotting, it aids in mantra repetition, mental clarity, and spiritual elevation.</p><h5 style=\"margin-top: 14px; margin-bottom: 8px; font-weight:600;\">Key Features & Benefits</h5><ul style=\"list-style: none; padding: 0; line-height: 1.8;\"><li>✅ Traditional 108+1 Guru Bead Stringing</li><li>✅ Ideal for Daily Mantra Jaap & Meditation</li><li>✅ Promotes Inner Peace, Focus & Emotional Stability</li><li>✅ Laboratory Certified & Traditional Siddhi Energized</li><li>✅ Suitable for All Seekers, Men & Women</li></ul><h5 style=\"margin-top: 18px; margin-bottom: 8px; font-weight:600;\">📦 Package Includes</h5><ul style=\"list-style: none; padding: 0; line-height: 1.8;\"><li>● 1 × Original Rudraksha Jaap Mala (108 Beads)</li><li>● Laboratory Verification Certificate</li><li>● Usage & Care Instructions</li><li>● Premium Sacred Packaging</li></ul></div>",
    "howToUseHtml": "<div class=\"pdp-rich-content\"><h4 style=\"color:var(--lux-gold, #d4af37); margin-bottom: 8px;\">📿 How to Perform Jaap</h4><ol style=\"padding-left: 20px; line-height: 1.8;\"><li>Sit in a quiet space facing East or North.</li><li>Hold the mala in your right hand, using your thumb and middle finger to turn each bead.</li><li>Chant your chosen mantra (such as Om Namah Shivaya) for each bead.</li><li>Do not cross over the Guru bead; turn the mala around to continue additional rounds.</li></ol></div>",
    "authenticityHtml": "<div class=\"pdp-rich-content\"><h4 style=\"color:var(--lux-gold, #d4af37); margin-bottom: 8px;\">💎 Why Choose Ved Vigyan?</h4><ul style=\"list-style: none; padding: 0; line-height: 1.8;\"><li>✔ Pioneered GRRL Lab Certification In India</li><li>✔ Introduced Product Siddhi Prakriya</li><li>✔ Focus on Quality with Strict QC</li><li>✔ 100% Authentic & Natural Beads</li></ul></div>",
    "faqs": [
      {
        "q": "Is this mala 100% authentic?",
        "a": "Yes. Every Rudraksha Jaap Mala is lab certified and energized following Vedic rituals before dispatch."
      },
      {
        "q": "Can I wear this mala around my neck?",
        "a": "Yes. You can wear it as a sacred necklace or keep it exclusively for daily Jaap and meditation."
      }
    ],
    "seoTitle": "Original Rudraksha Jaap Mala (108 Beads) - Buy Original Online | Ved Vigyan",
    "seoDescription": "Shop original Original Rudraksha Jaap Mala (108 Beads) online at Ved Vigyan. Comes with lab certificate, free spiritual guidance, and fast delivery across India.",
    "url": "/products/rudraksh-jap-mala",
    "discountPercent": 50,
    "originalPrice": 1899,
    "rating": 4.4,
    "inStock": true,
    "updatedAt": "2026-12-26T04:09:25.849Z"
  },
  {
    "id": "vv_p36",
    "category": "mala",
    "slug": "silver-cap-karungali-mala",
    "name": "Silver Cap Original Karungali Mala",
    "price": 951,
    "tags": [
      "mala",
      "authentic",
      "vedic"
    ],
    "image": "/product/Ved vigyan products/Silver Cap Karungali Mala/1.webp",
    "imageAlt": "Silver Cap Original Karungali Mala - Authentic Ved Vigyan Original Product",
    "images": [
      "/product/Ved vigyan products/Silver Cap Karungali Mala/1.webp",
      "/product/Ved vigyan products/Silver Cap Karungali Mala/2.webp",
      "/product/Ved vigyan products/Silver Cap Karungali Mala/3.webp",
      "/public/images/products/silver-cap-karungali-mala/4.webp",
      "/public/images/products/silver-cap-karungali-mala/5.webp",
      "/public/images/products/silver-cap-karungali-mala/6.webp"
    ],
    "certificate": "/public/images/products/silver-cap-karungali-mala/6.webp",
    "short": "Authentic Karungali Ebony Wood Mala with pure silver caps for spiritual protection, inner peace & positive energy.",
    "description": "Silver Cap Original Karungali Mala is an authentic spiritual item carefully sourced and verified by Ved Vigyan. Each piece is energized following Vedic traditions to provide peace, balance, and positive energy for daily wear and ritual practice.",
    "bullets": [
      "100% Authentic natural product with laboratory certificate",
      "Energized according to traditional Vedic rituals",
      "Includes authenticity test certificate & usage guide"
    ],
    "seoTitle": "Silver Cap Original Karungali Mala - Buy Original Online | Ved Vigyan",
    "seoDescription": "Shop original Silver Cap Original Karungali Mala online at Ved Vigyan. Comes with lab certificate, free spiritual guidance, and fast delivery across India.",
    "url": "/products/silver-cap-karungali-mala",
    "discountPercent": 47,
    "originalPrice": 1800,
    "rating": 4.9,
    "inStock": true,
    "updatedAt": "2026-12-25T15:04:15.914Z"
  },
  {
    "id": "vv_p37",
    "category": "zodiac-bracelet",
    "slug": "singh-leo-braclet",
    "name": "Singh (सिंह – Leo) Rashi Bracelet",
    "price": 699,
    "tags": [
      "zodiac-bracelet",
      "authentic",
      "vedic"
    ],
    "image": "/product/Ved vigyan products/Singh (सिंह – Leo) Braclet/1.webp",
    "imageAlt": "Singh (सिंह – Leo) Rashi Bracelet - Authentic Ved Vigyan Original Product",
    "images": [
      "/product/Ved vigyan products/Singh (सिंह – Leo) Braclet/1.webp",
      "/product/Ved vigyan products/Singh (सिंह – Leo) Braclet/2.webp"
    ],
    "certificate": "/product/Ved vigyan products/5 Mukhi Rudraksh/3.webp",
    "short": "Tailored Rashi gemstone bracelet for Singh (Leo) zodiac leadership & magnetic aura.",
    "description": "Singh (सिंह – Leo) Rashi Bracelet is an authentic spiritual item carefully sourced and verified by Ved Vigyan. Each piece is energized following Vedic traditions to provide peace, balance, and positive energy for daily wear and ritual practice.",
    "bullets": [
      "100% Authentic natural product with laboratory certificate",
      "Energized according to traditional Vedic rituals",
      "Includes authenticity test certificate & usage guide"
    ],
    "seoTitle": "Singh (सिंह – Leo) Rashi Bracelet - Buy Original Online | Ved Vigyan",
    "seoDescription": "Shop original Singh (सिंह – Leo) Rashi Bracelet online at Ved Vigyan. Comes with lab certificate, free spiritual guidance, and fast delivery across India.",
    "url": "/products/singh-leo-braclet",
    "zodiacSigns": [
      "Leo"
    ],
    "discountPercent": 40,
    "originalPrice": 1165,
    "rating": 4.6
  },
  {
    "id": "vv_p38",
    "category": "mala",
    "slug": "spatik-mala",
    "name": "Natural Sphatik (Quartz Crystal) Mala",
    "price": 3999,
    "tags": [
      "mala",
      "authentic",
      "vedic"
    ],
    "image": "/product/Ved vigyan products/Spatik Mala/1.webp",
    "imageAlt": "Natural Sphatik (Quartz Crystal) Mala - Authentic Ved Vigyan Original Product",
    "images": [
      "/product/Ved vigyan products/Spatik Mala/1.webp",
      "/product/Ved vigyan products/Spatik Mala/2.webp",
      "/product/Ved vigyan products/Spatik Mala/3.webp"
    ],
    "certificate": "/product/Ved vigyan products/Spatik Mala/3.webp",
    "short": "Original Sphatik crystal 108 bead mala for cooling energy, mental clarity & jaap.",
    "description": "Natural Sphatik (Quartz Crystal) Mala is an authentic spiritual item carefully sourced and verified by Ved Vigyan. Each piece is energized following Vedic traditions to provide peace, balance, and positive energy for daily wear and ritual practice.",
    "bullets": [
      "100% Authentic natural product with laboratory certificate",
      "Energized according to traditional Vedic rituals",
      "Includes authenticity test certificate & usage guide"
    ],
    "seoTitle": "Natural Sphatik (Quartz Crystal) Mala - Buy Original Online | Ved Vigyan",
    "seoDescription": "Shop original Natural Sphatik (Quartz Crystal) Mala online at Ved Vigyan. Comes with lab certificate, free spiritual guidance, and fast delivery across India.",
    "url": "/products/spatik-mala",
    "discountPercent": 24,
    "originalPrice": 5262,
    "rating": 4.3
  },
  {
    "id": "vv_p39",
    "category": "crystal-bracelet",
    "slug": "tiger-eye-loose-big",
    "name": "Natural Tiger Eye Protection Bracelet",
    "price": 699,
    "tags": [
      "crystal-bracelet",
      "authentic",
      "vedic"
    ],
    "image": "/public/images/products/tiger-eye-loose-big/1.webp",
    "imageAlt": "Natural Tiger Eye Protection Bracelet - Authentic Ved Vigyan Original Product",
    "images": [
      "/public/images/products/tiger-eye-loose-big/1.webp",
      "/public/images/products/tiger-eye-loose-big/2.webp",
      "/public/images/products/tiger-eye-loose-big/3.webp",
      "/public/images/products/tiger-eye-loose-big/4.webp",
      "/public/images/products/tiger-eye-loose-big/5.webp",
      "/public/images/products/tiger-eye-loose-big/6.webp",
      "/public/images/products/tiger-eye-loose-big/7.webp"
    ],
    "certificate": "/public/images/products/tiger-eye-loose-big/7.webp",
    "short": "Natural Tiger Eye gemstone bracelet for courage, grounding & shielding negative energy.",
    "description": "Natural Tiger Eye Protection Bracelet is an authentic spiritual item carefully sourced and verified by Ved Vigyan. Each piece is energized following Vedic traditions to provide peace, balance, and positive energy for daily wear and ritual practice.",
    "bullets": [
      "100% Authentic natural product with laboratory certificate",
      "Energized according to traditional Vedic rituals",
      "Includes authenticity test certificate & usage guide"
    ],
    "seoTitle": "Natural Tiger Eye Protection Bracelet - Buy Original Online | Ved Vigyan",
    "seoDescription": "Shop original Natural Tiger Eye Protection Bracelet online at Ved Vigyan. Comes with lab certificate, free spiritual guidance, and fast delivery across India.",
    "url": "/products/tiger-eye-loose-big",
    "discountPercent": 31,
    "originalPrice": 1013,
    "rating": 4.8,
    "inStock": true,
    "updatedAt": "2026-12-26T18:23:50.609Z"
  },
  {
    "id": "vv_p40",
    "category": "zodiac-bracelet",
    "slug": "tula-libra-braclet",
    "name": "Tula (तुला – Libra) Rashi Bracelet",
    "price": 699,
    "tags": [
      "zodiac-bracelet",
      "authentic",
      "vedic"
    ],
    "image": "/product/Ved vigyan products/Tula (तुला – Libra) Braclet/1.webp",
    "imageAlt": "Tula (तुला – Libra) Rashi Bracelet - Authentic Ved Vigyan Original Product",
    "images": [
      "/product/Ved vigyan products/Tula (तुला – Libra) Braclet/1.webp",
      "/product/Ved vigyan products/Tula (तुला – Libra) Braclet/2.webp"
    ],
    "certificate": "/product/Ved vigyan products/5 Mukhi Rudraksh/3.webp",
    "short": "Tailored Rashi gemstone bracelet for Tula (Libra) zodiac harmony & career success.",
    "description": "Tula (तुला – Libra) Rashi Bracelet is an authentic spiritual item carefully sourced and verified by Ved Vigyan. Each piece is energized following Vedic traditions to provide peace, balance, and positive energy for daily wear and ritual practice.",
    "bullets": [
      "100% Authentic natural product with laboratory certificate",
      "Energized according to traditional Vedic rituals",
      "Includes authenticity test certificate & usage guide"
    ],
    "seoTitle": "Tula (तुला – Libra) Rashi Bracelet - Buy Original Online | Ved Vigyan",
    "seoDescription": "Shop original Tula (तुला – Libra) Rashi Bracelet online at Ved Vigyan. Comes with lab certificate, free spiritual guidance, and fast delivery across India.",
    "url": "/products/tula-libra-braclet",
    "zodiacSigns": [
      "Libra"
    ],
    "discountPercent": 38,
    "originalPrice": 1127,
    "rating": 4.5
  },
  {
    "id": "vv_p41",
    "category": "mala",
    "slug": "tulsi-jap-mala",
    "name": "Original Tulsi Jaap Mala",
    "price": 899,
    "tags": [
      "mala",
      "authentic",
      "vedic"
    ],
    "image": "/product/Ved vigyan products/Tulsi Jap Mala/1.webp",
    "imageAlt": "Original Tulsi Jaap Mala - Authentic Ved Vigyan Original Product",
    "images": [
      "/product/Ved vigyan products/Tulsi Jap Mala/1.webp",
      "/product/Ved vigyan products/Tulsi Jap Mala/2.webp",
      "/product/Ved vigyan products/Tulsi Jap Mala/3.webp",
      "/public/images/products/tulsi-jap-mala/4.webp",
      "/public/images/products/tulsi-jap-mala/5.webp"
    ],
    "certificate": "/public/images/products/tulsi-jap-mala/5.webp",
    "short": "Pure sacred Tulsi wood jaap mala for Vishnu bhakti, peace & daily chanting.",
    "description": "Original Tulsi Jaap Mala is an authentic spiritual item carefully sourced and verified by Ved Vigyan. Each piece is energized following Vedic traditions to provide peace, balance, and positive energy for daily wear and ritual practice.",
    "bullets": [
      "100% Authentic natural product with laboratory certificate",
      "Energized according to traditional Vedic rituals",
      "Includes authenticity test certificate & usage guide"
    ],
    "seoTitle": "Original Tulsi Jaap Mala - Buy Original Online | Ved Vigyan",
    "seoDescription": "Shop original Original Tulsi Jaap Mala online at Ved Vigyan. Comes with lab certificate, free spiritual guidance, and fast delivery across India.",
    "url": "/products/tulsi-jap-mala",
    "discountPercent": 22,
    "originalPrice": 1153,
    "rating": 4.2,
    "inStock": true,
    "updatedAt": "2026-12-25T15:04:52.576Z"
  },
  {
    "id": "vv_p42",
    "category": "mala",
    "slug": "tulsi-mala",
    "name": "Natural Tulsi Bead Mala (108 Beads)",
    "price": 851,
    "tags": [
      "mala",
      "authentic",
      "vedic"
    ],
    "image": "/public/images/products/tulsi-mala/1.webp",
    "imageAlt": "Natural Tulsi Bead Mala (108 Beads) - Authentic Ved Vigyan Original Product",
    "images": [
      "/public/images/products/tulsi-mala/1.webp",
      "/public/images/products/tulsi-mala/2.webp",
      "/public/images/products/tulsi-mala/3.webp",
      "/public/images/products/tulsi-mala/4.webp",
      "/public/images/products/tulsi-mala/5.webp",
      "/public/images/products/tulsi-mala/6.webp",
      "/public/images/products/tulsi-mala/7.webp",
      "/public/images/products/tulsi-mala/8.webp"
    ],
    "certificate": "/public/images/products/tulsi-mala/8.webp",
    "short": "Natural sacred Tulsi wood 108 bead mala for spiritual purity and protection.",
    "description": "Natural Tulsi Bead Mala (108 Beads) is an authentic spiritual item carefully sourced and verified by Ved Vigyan. Each piece is energized following Vedic traditions to provide peace, balance, and positive energy for daily wear and ritual practice.",
    "bullets": [
      "100% Authentic natural product with laboratory certificate",
      "Energized according to traditional Vedic rituals",
      "Includes authenticity test certificate & usage guide"
    ],
    "seoTitle": "Natural Tulsi Bead Mala (108 Beads) - Buy Original Online | Ved Vigyan",
    "seoDescription": "Shop original Natural Tulsi Bead Mala (108 Beads) online at Ved Vigyan. Comes with lab certificate, free spiritual guidance, and fast delivery across India.",
    "url": "/products/tulsi-mala",
    "discountPercent": 61,
    "originalPrice": 2200,
    "rating": 4.7,
    "inStock": true,
    "updatedAt": "2026-12-29T10:01:42.601Z"
  },
  {
    "id": "vv_p43",
    "category": "zodiac-bracelet",
    "slug": "vrishabh-taurus-braclet",
    "name": "Vrishabh (वृषभ – Taurus) Rashi Bracelet",
    "price": 699,
    "tags": [
      "zodiac-bracelet",
      "authentic",
      "vedic"
    ],
    "image": "/product/Ved vigyan products/Vrishabh (वृषभ – Taurus) Braclet/1.webp",
    "imageAlt": "Vrishabh (वृषभ – Taurus) Rashi Bracelet - Authentic Ved Vigyan Original Product",
    "images": [
      "/product/Ved vigyan products/Vrishabh (वृषभ – Taurus) Braclet/1.webp",
      "/product/Ved vigyan products/Vrishabh (वृषभ – Taurus) Braclet/2.webp",
      "/product/Ved vigyan products/Vrishabh (वृषभ – Taurus) Braclet/3.webp",
      "/product/Ved vigyan products/Vrishabh (वृषभ – Taurus) Braclet/vrisab rashi braclet.webp",
      "/public/images/products/vrishabh-taurus-braclet/5.webp",
      "/public/images/products/vrishabh-taurus-braclet/6.webp"
    ],
    "certificate": "/public/images/products/vrishabh-taurus-braclet/6.webp",
    "short": "Tailored Rashi gemstone bracelet for Vrishabh (Taurus) zodiac stability & luxury.",
    "description": "Vrishabh (वृषभ – Taurus) Rashi Bracelet is an authentic spiritual item carefully sourced and verified by Ved Vigyan. Each piece is energized following Vedic traditions to provide peace, balance, and positive energy for daily wear and ritual practice.",
    "bullets": [
      "100% Authentic natural product with laboratory certificate",
      "Energized according to traditional Vedic rituals",
      "Includes authenticity test certificate & usage guide"
    ],
    "seoTitle": "Vrishabh (वृषभ – Taurus) Rashi Bracelet - Buy Original Online | Ved Vigyan",
    "seoDescription": "Shop original Vrishabh (वृषभ – Taurus) Rashi Bracelet online at Ved Vigyan. Comes with lab certificate, free spiritual guidance, and fast delivery across India.",
    "url": "/products/vrishabh-taurus-braclet",
    "zodiacSigns": [
      "Taurus"
    ],
    "discountPercent": 36,
    "originalPrice": 1092,
    "rating": 4.4,
    "inStock": true,
    "updatedAt": "2026-12-26T04:19:56.354Z"
  },
  {
    "id": "vv_p44",
    "category": "mala",
    "slug": "original-haldi-mala",
    "name": "Original Haldi Mala",
    "price": 999,
    "originalPrice": 1300,
    "discountPercent": 23,
    "rating": 4.8,
    "tags": [
      "mala",
      "authentic",
      "vedic"
    ],
    "image": "/public/images/products/original-haldi-mala/1.jpg",
    "imageAlt": "Original Haldi Mala - Authentic Ved Vigyan Original Product",
    "images": [
      "/public/images/products/original-haldi-mala/1.jpg",
      "/public/images/products/original-haldi-mala/2.jpg",
      "/public/images/products/original-haldi-mala/3.jpg",
      "/public/images/products/original-haldi-mala/4.webp",
      "/public/images/products/original-haldi-mala/5.webp",
      "/public/images/products/original-haldi-mala/6.webp"
    ],
    "certificate": "/public/images/products/original-haldi-mala/6.webp",
    "short": "Traditional Haldi Mala for Prayer, Devotion, and Daily Spiritual Practice.",
    "description": "The Original Haldi Mala is a traditional spiritual mala made from natural turmeric (haldi). Turmeric holds an important place in Hindu traditions and is associated with auspiciousness, purity, and devotion.\n\nThis mala can be used during daily puja, mantra chanting, meditation, and other religious rituals. Its natural yellow color makes it a meaningful addition to your spiritual collection and a thoughtful gift for religious occasions and festivals.\n\n*Care Instructions:* Keep the mala away from moisture and store it in a clean, dry place to help maintain its quality.",
    "bullets": [
      "Made from natural turmeric (haldi)",
      "Traditional mala for puja and mantra chanting",
      "Yellow color symbolizing auspiciousness and devotion",
      "Suitable for daily spiritual practices and meditation",
      "Ideal for devotional gifting and religious occasions"
    ],
    "seoTitle": "Original Haldi Mala - Buy Original Online | Ved Vigyan",
    "seoDescription": "Shop original Original Haldi Mala online at Ved Vigyan. Comes with lab certificate, free spiritual guidance, and fast delivery across India.",
    "url": "/products/original-haldi-mala",
    "inStock": true,
    "createdAt": "2026-10-28T11:26:09.802Z",
    "updatedAt": "2026-12-25T15:05:07.661Z"
  },
  {
    "id": "vv_p45",
    "category": "mala",
    "slug": "5-mukhi-rudraksha-kantha-mala-108-1-beads",
    "name": "5 Mukhi Rudraksha Kantha mala 108+1 Beads",
    "price": 2350,
    "originalPrice": 8000,
    "discountPercent": 71,
    "rating": 4.8,
    "tags": [
      "mala",
      "authentic",
      "vedic"
    ],
    "image": "/public/images/products/5-mukhi-rudraksha-kantha-mala-108-1-beads/1.jpg",
    "imageAlt": "5 Mukhi Rudraksha Kantha mala 108+1 Beads - Authentic Ved Vigyan Original Product",
    "images": [
      "/public/images/products/5-mukhi-rudraksha-kantha-mala-108-1-beads/1.jpg",
      "/public/images/products/5-mukhi-rudraksha-kantha-mala-108-1-beads/2.jpg",
      "/public/images/products/5-mukhi-rudraksha-kantha-mala-108-1-beads/3.jpg",
      "/public/images/products/5-mukhi-rudraksha-kantha-mala-108-1-beads/4.jpg",
      "/public/images/products/5-mukhi-rudraksha-kantha-mala-108-1-beads/5.webp",
      "/public/images/products/5-mukhi-rudraksha-kantha-mala-108-1-beads/6.webp",
      "/public/images/products/5-mukhi-rudraksha-kantha-mala-108-1-beads/7.webp",
      "/public/images/products/5-mukhi-rudraksha-kantha-mala-108-1-beads/8.webp"
    ],
    "certificate": "/public/images/products/5-mukhi-rudraksha-kantha-mala-108-1-beads/8.webp",
    "short": "Embrace Tradition, Devotion & Mindful Living",
    "description": "Discover the traditional significance of the 5 Mukhi Rudraksha Kantha Mala from Ved Vigyan. Featuring textured Rudraksha beads, red thread detailing and a yellow tassel, this mala reflects the rich heritage of Indian spiritual traditions.\n\nThe five-faced Rudraksha is traditionally associated with Lord Shiva and is commonly used during prayer, meditation and mantra chanting. Incorporate this spiritual accessory into your personal devotional practice or gift it to someone who appreciates traditional spiritual items.\n\nCare Instructions: Keep dry, avoid harsh chemicals and perfumes, and store in a clean, dry place.",
    "bullets": [
      "Traditional 5 Mukhi Rudraksha bead design",
      "Associated with Lord Shiva in Hindu tradition",
      "Suitable for prayer, meditation and mantra chanting",
      "Distinctive red thread detailing with yellow tassel",
      "A thoughtful spiritual gift"
    ],
    "seoTitle": "5 Mukhi Rudraksha Kantha mala 108+1 Beads - Buy Original Online | Ved Vigyan",
    "seoDescription": "Shop original 5 Mukhi Rudraksha Kantha mala 108+1 Beads online at Ved Vigyan. Comes with lab certificate, free spiritual guidance, and fast delivery across India.",
    "url": "/products/5-mukhi-rudraksha-kantha-mala-108-1-beads",
    "inStock": true,
    "createdAt": "2026-10-28T11:39:39.206Z",
    "updatedAt": "2026-12-27T05:24:12.166Z"
  },
  {
    "id": "vv_p46",
    "category": "crystal-bracelet",
    "slug": "tiger-eye-bracelet-for-men",
    "name": "Tiger Eye Bracelet for Men | 100% Natural Stone Beads",
    "price": 699,
    "originalPrice": 1299,
    "discountPercent": 46,
    "rating": 4.8,
    "tags": [
      "crystal-bracelet",
      "authentic",
      "vedic",
      "tiger-eye",
      "mens"
    ],
    "image": "/product/Ved vigyan products/Tiger Eye Loose Big/1.webp",
    "imageAlt": "Tiger Eye Bracelet for Men | 100% Natural Stone Beads - Authentic Ved Vigyan Original Product",
    "images": [
      "/product/Ved vigyan products/Tiger Eye Loose Big/1.webp",
      "/product/Ved vigyan products/Tiger Eye Loose Big/2.webp",
      "/public/images/products/tiger-eye-bracelet-for-men/3.webp",
      "/public/images/products/tiger-eye-bracelet-for-men/4.webp",
      "/public/images/products/tiger-eye-bracelet-for-men/5.webp"
    ],
    "certificate": "/public/images/products/tiger-eye-bracelet-for-men/5.webp",
    "short": "Natural Tiger Eye Bracelet for Men. Strength. Focus. Grounding.",
    "description": "The Tiger Eye Bracelet for Men from Ved Vigyan is handcrafted with natural tiger eye gemstone beads known for their rich golden-brown, silky chatoyant shine. Designed as a comfortable elastic stretch bracelet, it suits daily wear, office, gym, meditation and gifting.\n\nSignificance of Tiger Eye Stone\nIn Vedic and crystal traditions, Tiger Eye is associated with the Solar Plexus (Manipura) Chakra. It is traditionally worn for confidence, courage, grounding and a calm, focused mindset. Many wearers also like it as a protective stone for daily life.\n\nWhy Choose Ved Vigyan Tiger Eye Bracelet\n- 100% natural tiger eye gemstone beads\n- Handcrafted in India with durable elastic stretch cord\n- Masculine, minimal design that works with formal and casual looks\n- Energized with traditional Vedic rituals before dispatch\n- Sacred, gift-ready packaging\n- Free shipping above ₹999, COD available\n\nSize & Fit\nBead size: [__ mm] | Fits wrist: [__ to __ inches] | Stretch fit, easy to wear and remove.\n\nWho Is It For?\nA great gift for husbands, brothers, fathers, friends and colleagues, for birthdays, Raksha Bandhan, Diwali or any milestone.\n\nHow to Wear\nWear it on your left or right wrist as you prefer. Many people start on a Sunday or Tuesday morning after bathing with a positive intention.\n\nCare Instructions\nStore in a clean, dry place. Keep away from perfume, harsh chemicals and excess water. Wipe gently with a soft cloth.\n\nNote: Gemstone benefits are based on traditional beliefs and personal experience. They are not a substitute for medical advice, and results are not guaranteed.",
    "bullets": [
      "100% Natural Tiger Eye Gemstone Beads – Golden-Brown Chatoyant Shine",
      "Handcrafted Elastic Stretch Bracelet for Comfortable Daily Wear",
      "Traditionally Worn for Confidence, Focus & Grounding",
      "Vedic Ritual Energized Before Dispatch",
      "Gift-Ready Sacred Packaging | Free Shipping Above ₹999",
      "Made in India | COD, UPI & Cards Accepted"
    ],
    "seoTitle": "Tiger Eye Bracelet for Men | 100% Natural Stone Beads - Buy Original Online | Ved Vigyan",
    "seoDescription": "Shop original Tiger Eye Bracelet for Men | 100% Natural Stone Beads online at Ved Vigyan. Comes with lab certificate, free spiritual guidance, and fast delivery across India.",
    "url": "/products/tiger-eye-bracelet-for-men",
    "inStock": true,
    "createdAt": "2026-10-29T10:10:49.564Z",
    "updatedAt": "2026-12-26T04:19:19.290Z"
  },
  {
    "id": "vv_p47",
    "category": "rudraksha",
    "slug": "original-7-mukhi-rudraksha-sapta-mukhi-nepali-lab-tested-certified",
    "name": "Original 7 Mukhi Rudraksha (Sapta Mukhi) | Special Pooja Abimantrit",
    "price": 1179,
    "originalPrice": 2100,
    "discountPercent": 44,
    "rating": 4.8,
    "tags": [
      "rudraksha",
      "authentic",
      "vedic"
    ],
    "image": "/public/images/products/original-7-mukhi-rudraksha-sapta-mukhi-nepali-lab-tested-certified/1.webp",
    "imageAlt": "Original 7 Mukhi Rudraksha (Sapta Mukhi) | Special Pooja Abimantrit - Authentic Ved Vigyan Original Product",
    "images": [
      "/public/images/products/original-7-mukhi-rudraksha-sapta-mukhi-nepali-lab-tested-certified/1.webp",
      "/public/images/products/original-7-mukhi-rudraksha-sapta-mukhi-nepali-lab-tested-certified/2.webp",
      "/public/images/products/original-7-mukhi-rudraksha-sapta-mukhi-nepali-lab-tested-certified/3.webp",
      "/public/images/products/original-7-mukhi-rudraksha-sapta-mukhi-nepali-lab-tested-certified/4.webp",
      "/public/images/products/original-7-mukhi-rudraksha-sapta-mukhi-nepali-lab-tested-certified/5.webp",
      "/public/images/products/original-7-mukhi-rudraksha-sapta-mukhi-nepali-lab-tested-certified/6.webp",
      "/public/images/products/original-7-mukhi-rudraksha-sapta-mukhi-nepali-lab-tested-certified/7.webp",
      "/public/images/products/original-7-mukhi-rudraksha-sapta-mukhi-nepali-lab-tested-certified/8.webp"
    ],
    "certificate": "/public/images/products/original-7-mukhi-rudraksha-sapta-mukhi-nepali-lab-tested-certified/8.webp",
    "short": "Original lab-certified Nepali 7 Mukhi (Sapta Mukhi) Rudraksha for prosperity, stability and Mahalakshmi’s blessings.",
    "description": "Original 7 Mukhi Rudraksha (Sapta Mukhi) – Nepali, Lab Certified\n\nThe 7 Mukhi Rudraksha, also called Sapta Mukhi Rudraksha, is a natural bead with seven lines (mukhis) running from top to bottom. This original Nepali 7 Mukhi Rudraksha is lab tested and comes with an authenticity certificate, so you receive a genuine, natural Rudraksha.\n\n7 Mukhi Rudraksha Benefits (as per Vedic tradition)\n• Associated with Goddess Mahalakshmi, worn for prosperity and financial stability\n• Linked to Lord Shani (Saturn), worn for discipline, balance and steady progress\n• Worn by devotees and professionals seeking growth in career and business\n• Used for japa and meditation with the Mahalakshmi mantra\n\nWhy buy from Ved Vigyan\n• 100% natural Nepali Rudraksha, not dyed or artificial\n• Lab certificate of authenticity with every bead\n• Energized as per Vedic rituals\n• Usage guide included\n\nHow to wear 7 Mukhi Rudraksha\nWear it on a red or yellow thread, or in a silver or gold cap. Begin on a Monday or Friday after a bath, with a prayer or the Om Namah Shivaya or Mahalakshmi mantra. Keep it clean and avoid wearing it in unclean conditions.\n\nWho can wear it?\nAnyone can wear a 7 Mukhi Rudraksha, including men, women and professionals, with faith and devotion.\n\nNote: Rudraksha is a natural product, so size, colour and line pattern may vary slightly between beads. Benefits are based on tradition and personal faith.",
    "bullets": [
      "100% original Nepali 7 Mukhi (Sapta Mukhi) Rudraksha, natural fruit seed",
      "Lab tested and certified, with authenticity certificate included",
      "Energized per traditional Vedic rituals before dispatch",
      "Traditionally linked to Goddess Mahalakshmi and Lord Shani",
      "Includes wearing guide and mantra instructions"
    ],
    "seoTitle": "Original 7 Mukhi Rudraksha (Sapta Mukhi) | Special Pooja Abimantrit - Buy Original Online | Ved Vigyan",
    "seoDescription": "Shop original Original 7 Mukhi Rudraksha (Sapta Mukhi) | Special Pooja Abimantrit online at Ved Vigyan. Comes with lab certificate, free spiritual guidance, and fast delivery across India.",
    "url": "/products/original-7-mukhi-rudraksha-sapta-mukhi-nepali-lab-tested-certified",
    "inStock": true,
    "createdAt": "2026-10-29T15:12:05.063Z",
    "updatedAt": "2026-12-25T15:06:03.316Z"
  },
  {
    "id": "vv_p48",
    "category": "mala",
    "slug": "original-kamal-gatta-mala-108-1-beads",
    "name": "Original Kamal Gatta Mala 108+1 Beads",
    "price": 1250,
    "originalPrice": 5000,
    "discountPercent": 75,
    "rating": 4.8,
    "tags": [
      "mala",
      "authentic",
      "vedic"
    ],
    "image": "/public/images/products/original-kamal-gatta-mala-108-1-beads/1.jpg",
    "imageAlt": "Original Kamal Gatta Mala 108+1 Beads - Authentic Ved Vigyan Original Product",
    "images": [
      "/public/images/products/original-kamal-gatta-mala-108-1-beads/1.jpg",
      "/public/images/products/original-kamal-gatta-mala-108-1-beads/2.jpg",
      "/public/images/products/original-kamal-gatta-mala-108-1-beads/3.png",
      "/public/images/products/original-kamal-gatta-mala-108-1-beads/4.webp",
      "/public/images/products/original-kamal-gatta-mala-108-1-beads/5.webp"
    ],
    "certificate": "/public/images/products/original-kamal-gatta-mala-108-1-beads/5.webp",
    "short": "The lotus seeds in the mala are known for their association with Goddess Lakshmi, the deity of wealth and prosperity.",
    "description": "How to Wear and Use a Kamal Gatta Mala\n\n\nWearing the Mala\n\n• Auspicious Day: Traditionally worn or first energized on a Friday (day of Goddess Lakshmi), during Diwali, or on special Lakshmi Puja days.\n• Placement: Can be worn around the neck or kept in a clean, sacred space.\n• Etiquette: Treat the mala with respect; keep it clean and avoid wearing it in impure environments or as a casual fashion accessory if it has been consecrated for worship.\n\n\nUsing the Mala for Japa (Mantra Chanting)\n\n• Purification: Before first use, gently purify the mala with Ganga Jal (Ganges water) and offer incense or prayers before a Lakshmi idol.\n• Hand Posture: Hold the mala in your right hand. Drape it over your middle or ring finger, and use your thumb to pull each bead toward your body.\n• Avoid the Index Finger: According to traditional consensus on Quora, avoid touching the beads with the index finger, as it is considered disrespectful in ritual practices.\n• The Guru Bead: Do not cross or step over the central guru bead. When you reach the guru bead at the end of 108 counts, turn the mala around in reverse direction to start the next round.\n• Mantras to Chant: Recite the Lakshmi Beej Mantra or Shree Sukta with focus and devotion.",
    "bullets": [
      "The Kamal Gatta Mala is a divine rosary crafted from sacred lotus seeds, symbolizing purity, spiritual growth, and divine connection. Each bead in this mala is energized through Vedic rituals by experienced pandits, making it a powerful tool for spiritual practices and personal transformation.",
      "The lotus seeds in the mala are known for their association with Goddess Lakshmi, the deity of wealth and prosperity. This mala is ideal for meditation, chanting, and attracting positivity and abundance into your life.",
      "Incorporate the Kamalgata Mala into your daily spiritual practices to invite divine blessings, clarity, and abundance into your life."
    ],
    "seoTitle": "Original Kamal Gatta Mala 108+1 Beads - Buy Original Online | Ved Vigyan",
    "seoDescription": "Shop original Original Kamal Gatta Mala 108+1 Beads online at Ved Vigyan. Comes with lab certificate, free spiritual guidance, and fast delivery across India.",
    "url": "/products/original-kamal-gatta-mala-108-1-beads",
    "inStock": true,
    "createdAt": "2026-11-02T10:04:22.876Z",
    "updatedAt": "2026-12-25T15:06:20.001Z"
  },
  {
    "id": "vv_p49",
    "category": "rudraksha",
    "slug": "5-mukhi-rudraksha-kantha-mala-54-1-beads",
    "name": "5 Mukhi Rudraksha Kantha mala 54+1 Beads",
    "price": 1500,
    "originalPrice": 2000,
    "discountPercent": 25,
    "rating": 4.8,
    "tags": [
      "rudraksha",
      "authentic",
      "vedic"
    ],
    "image": "/public/images/products/5-mukhi-rudraksha-kantha-mala-54-1-beads/1.jpg",
    "imageAlt": "5 Mukhi Rudraksha Kantha mala 54+1 Beads - Authentic Ved Vigyan Original Product",
    "images": [
      "/public/images/products/5-mukhi-rudraksha-kantha-mala-54-1-beads/1.jpg",
      "/public/images/products/5-mukhi-rudraksha-kantha-mala-54-1-beads/2.jpg",
      "/public/images/products/5-mukhi-rudraksha-kantha-mala-54-1-beads/3.jpg",
      "/public/images/products/5-mukhi-rudraksha-kantha-mala-54-1-beads/4.webp",
      "/public/images/products/5-mukhi-rudraksha-kantha-mala-54-1-beads/5.webp",
      "/public/images/products/5-mukhi-rudraksha-kantha-mala-54-1-beads/6.webp",
      "/public/images/products/5-mukhi-rudraksha-kantha-mala-54-1-beads/7.webp"
    ],
    "certificate": "/public/images/products/5-mukhi-rudraksha-kantha-mala-54-1-beads/7.webp",
    "short": "This Rudraksha kantha mala is made from natural 5 Mukhi Rudraksha beads",
    "description": "Discover the traditional significance of the 5 Mukhi Rudraksha Kantha Mala from Ved Vigyan. Featuring textured Rudraksha beads, red thread detailing and a yellow tassel, this mala reflects the rich heritage of Indian spiritual traditions. The five-faced Rudraksha is traditionally associated with Lord Shiva and is commonly used during prayer, meditation and mantra chanting. Incorporate this spiritual accessory into your personal devotional practice or gift it to someone who appreciates traditional spiritual items. Care Instructions: Keep dry, avoid harsh chemicals and perfumes, and store in a clean, dry place.",
    "bullets": [
      "100% Authentic natural product with laboratory certificate",
      "Energized according to traditional Vedic rituals",
      "Includes authenticity test certificate & usage guide"
    ],
    "seoTitle": "5 Mukhi Rudraksha Kantha mala 54+1 Beads - Buy Original Online | Ved Vigyan",
    "seoDescription": "Shop original 5 Mukhi Rudraksha Kantha mala 54+1 Beads online at Ved Vigyan. Comes with lab certificate, free spiritual guidance, and fast delivery across India.",
    "url": "/products/5-mukhi-rudraksha-kantha-mala-54-1-beads",
    "inStock": true,
    "createdAt": "2026-11-09T15:23:40.149Z",
    "updatedAt": "2026-12-27T05:24:30.363Z"
  },
  {
    "id": "vv_p50",
    "category": "rudraksha",
    "slug": "5-mukhi-rudraksha-bracelet-for-health-and-wealth",
    "name": "5 Mukhi Rudraksha Bracelet For Health and Wealth",
    "price": 850,
    "originalPrice": 1491,
    "discountPercent": 43,
    "rating": 4.8,
    "tags": [
      "rudraksha",
      "authentic",
      "vedic"
    ],
    "image": "/public/images/products/5-mukhi-rudraksha-bracelet-for-health-and-wealth/1.webp",
    "imageAlt": "5 Mukhi Rudraksha Bracelet For Health and Wealth - Authentic Ved Vigyan Original Product",
    "images": [
      "/public/images/products/5-mukhi-rudraksha-bracelet-for-health-and-wealth/1.webp",
      "/public/images/products/5-mukhi-rudraksha-bracelet-for-health-and-wealth/2.webp",
      "/public/images/products/5-mukhi-rudraksha-bracelet-for-health-and-wealth/3.webp",
      "/public/images/products/5-mukhi-rudraksha-bracelet-for-health-and-wealth/4.webp",
      "/public/images/products/5-mukhi-rudraksha-bracelet-for-health-and-wealth/5.webp",
      "/public/images/products/5-mukhi-rudraksha-bracelet-for-health-and-wealth/6.webp",
      "/public/images/products/5-mukhi-rudraksha-bracelet-for-health-and-wealth/7.webp",
      "/public/images/products/5-mukhi-rudraksha-bracelet-for-health-and-wealth/8.webp"
    ],
    "certificate": "/public/images/products/5-mukhi-rudraksha-bracelet-for-health-and-wealth/8.webp",
    "short": "An original 5 Mukhi Nepali Rudraksha Bracelet, traditionally associated with Lord Shiva, peace and spiritual well-being. Energized through traditional Vedic rituals and accompanied by an authenticity test certificate.",
    "description": "5 Mukhi Original Nepali Rudraksha Bracelet – For Peace, Positivity & Spiritual Growth\n\nThe 5 Mukhi Nepali Rudraksha Bracelet is a sacred spiritual accessory traditionally associated with Lord Shiva. Known for its five natural faces (Mukhis), this Rudraksha holds an important place in Hindu spiritual traditions.\n\nSpiritual Significance:\nThe 5 Mukhi Rudraksha is traditionally associated with peace, mindfulness, spiritual awareness and inner balance. It is believed to help reduce stress, improve concentration and encourage a positive mindset.\n\nProduct Highlights:\n\nMade with natural 5 Mukhi Nepali Rudraksha beads.\n\nCarefully selected for their natural texture and appearance.\n\nEnergized according to traditional Vedic rituals.\n\nSuitable for daily wear and meditation practices.\n\nComes with an authenticity test certificate and usage guide.\n\nHow to Wear:\nWear the bracelet comfortably on your wrist. It can be worn during daily activities and meditation. Maintain cleanliness and handle the natural Rudraksha beads with care.\n\nBring home the spiritual significance of 5 Mukhi Rudraksha and make it a meaningful part of your everyday spiritual journey.\n\nNote: Spiritual benefits are based on traditional beliefs and are not scientifically established medical effects.",
    "bullets": [
      "100% Authentic Natural 5 Mukhi Nepali Rudraksha Bracelet",
      "Energized According to Traditional Vedic Rituals",
      "Traditionally Associated with Lord Shiva",
      "Believed to Promote Mental Calmness and Inner Peace",
      "Supports Spiritual Growth, Focus & Positive Energy",
      "Includes Authenticity Test Certificate & Usage Guide",
      "Ideal for Daily Wear and Spiritual Practices"
    ],
    "seoTitle": "5 Mukhi Rudraksha Bracelet For Health and Wealth - Buy Original Online | Ved Vigyan",
    "seoDescription": "Shop original 5 Mukhi Rudraksha Bracelet For Health and Wealth online at Ved Vigyan. Comes with lab certificate, free spiritual guidance, and fast delivery across India.",
    "url": "/products/5-mukhi-rudraksha-bracelet-for-health-and-wealth",
    "inStock": true,
    "createdAt": "2026-11-14T11:24:12.150Z",
    "updatedAt": "2026-12-25T15:06:52.651Z"
  },
  {
    "id": "vv_p51",
    "category": "puja-items",
    "slug": "7-horses-on-raw-pyrite-frame",
    "name": "7 Horses on Raw Pyrite Frame | 100% Original",
    "price": 951,
    "originalPrice": 5000,
    "discountPercent": 81,
    "rating": 4.8,
    "tags": [
      "puja-items",
      "authentic",
      "vedic"
    ],
    "image": "/public/images/products/7-horses-on-raw-pyrite-frame/1.webp",
    "imageAlt": "7 Horses on Raw Pyrite Frame | 100% Original - Authentic Ved Vigyan Original Product",
    "images": [
      "/public/images/products/7-horses-on-raw-pyrite-frame/1.webp",
      "/public/images/products/7-horses-on-raw-pyrite-frame/2.webp",
      "/public/images/products/7-horses-on-raw-pyrite-frame/3.webp",
      "/public/images/products/7-horses-on-raw-pyrite-frame/4.webp",
      "/public/images/products/7-horses-on-raw-pyrite-frame/5.webp",
      "/public/images/products/7-horses-on-raw-pyrite-frame/6.webp",
      "/public/images/products/7-horses-on-raw-pyrite-frame/7.webp"
    ],
    "certificate": "/public/images/products/7-horses-on-raw-pyrite-frame/7.webp",
    "short": "A Symbol of Success, Prosperity, Growth & Positive Energy.",
    "description": "7 Horses on Raw Pyrite Frame – A Symbol of Success & Prosperity\n\nBring home the symbolic power of seven galloping horses with this beautifully designed 7 Horses on Raw Pyrite Frame.\n\nIn Vastu and traditional beliefs, seven running horses represent speed, determination, progress, success and continuous growth. The radiant Sun motif symbolizes energy, confidence and new beginnings.\n\nThe frame features a striking golden seven-horse design against a natural raw pyrite-inspired textured background, complemented by an elegant dark wooden frame with golden detailing.\n\nSignificance of Seven Horses:\n\nSuccess & Growth: Symbolizes progress and achievement in personal and professional life.\n\nProsperity: Traditionally associated with abundance and financial growth.\n\nPositive Energy: Represents enthusiasm, motivation and confidence.\n\nStrength & Determination: Symbolizes courage and the ability to overcome challenges.\n\nWhere to Place:\nSuitable for your home, office, workplace or business space. Choose a prominent and well-maintained location according to your Vastu preferences.\n\nSpecial Prepaid Order Offer:\nReceive an Energized Shri Hanuman Chalisa with prepaid orders.\n\nMake your space more inspiring with this beautiful combination of traditional symbolism and elegant décor.",
    "bullets": [
      "Beautiful 7 Horses design with a radiant Sun motif",
      "Features natural raw pyrite stone texture",
      "Premium handcrafted-style wooden frame with golden detailing",
      "Symbolizes success, progress, strength and prosperity",
      "Ideal for home, office and business spaces",
      "A meaningful gift for business owners and loved ones",
      "Get an Energized Hanuman Chalisa on prepaid orders"
    ],
    "seoTitle": "7 Horses on Raw Pyrite Frame | 100% Original - Buy Original Online | Ved Vigyan",
    "seoDescription": "Shop original 7 Horses on Raw Pyrite Frame | 100% Original online at Ved Vigyan. Comes with lab certificate, free spiritual guidance, and fast delivery across India.",
    "url": "/products/7-horses-on-raw-pyrite-frame",
    "inStock": true,
    "createdAt": "2026-11-14T11:37:17.952Z",
    "updatedAt": "2026-12-26T04:17:09.502Z"
  },
  {
    "id": "vv_p52",
    "category": "puja-items",
    "slug": "pure-braj-raj-mitti-from-holy-vrindavan-dham-1-1-pack",
    "name": "Pure Braj Raj Mitti  from Holy Vrindavan Dham ( 1 + 1 pack )",
    "price": 450,
    "originalPrice": 999,
    "discountPercent": 55,
    "rating": 4.8,
    "tags": [
      "puja-items",
      "authentic",
      "vedic"
    ],
    "image": "/public/images/products/pure-braj-raj-mitti-from-holy-vrindavan-dham-1-1-pack/2.webp",
    "imageAlt": "Pure Braj Raj Mitti  from Holy Vrindavan Dham ( 1 + 1 pack ) - Authentic Ved Vigyan Original Product",
    "images": [
      "/public/images/products/pure-braj-raj-mitti-from-holy-vrindavan-dham-1-1-pack/2.webp"
    ],
    "certificate": "/public/images/products/pure-braj-raj-mitti-from-holy-vrindavan-dham-1-1-pack/2.webp",
    "short": "Sacred Braj Raj Mitti from Vrindavan: Authentic Braj Raj Mitti collected from Holy Vrindavan Dham, the sacred land of Lord Krishna, traditionally used in Hindu pooja and bhakti rituals.",
    "description": "Ideal for Tilak & Daily Pooja: Perfect for applying traditional tilak, daily worship, bhajan, jap, and spiritual practices at home or temple.",
    "bullets": [
      "Ideal for Tilak & Daily Pooja: Perfect for applying traditional tilak, daily worship, bhajan, jap, and spiritual practices at home or temple."
    ],
    "seoTitle": "Pure Braj Raj Mitti  from Holy Vrindavan Dham ( 1 + 1 pack ) - Buy Original Online | Ved Vigyan",
    "seoDescription": "Shop original Pure Braj Raj Mitti  from Holy Vrindavan Dham ( 1 + 1 pack ) online at Ved Vigyan. Comes with lab certificate, free spiritual guidance, and fast delivery across India.",
    "url": "/products/pure-braj-raj-mitti-from-holy-vrindavan-dham-1-1-pack",
    "inStock": true,
    "createdAt": "2026-11-16T07:15:30.751Z",
    "updatedAt": "2026-11-16T07:24:40.933Z"
  },
  {
    "id": "vv_p53",
    "category": "rudraksha",
    "slug": "rudraksha-mala-for-men-original-natural-rudraksha-beads",
    "name": "Rudraksha Mala for Men – Original Natural Rudraksha Beads",
    "price": 950,
    "originalPrice": 2500,
    "discountPercent": 62,
    "rating": 4.8,
    "tags": [
      "rudraksha",
      "authentic",
      "vedic"
    ],
    "image": "/public/images/products/rudraksha-mala-for-men-original-natural-rudraksha-beads/1.webp",
    "imageAlt": "Rudraksha Mala for Men – Original Natural Rudraksha Beads - Authentic Ved Vigyan Original Product",
    "images": [
      "/public/images/products/rudraksha-mala-for-men-original-natural-rudraksha-beads/1.webp",
      "/public/images/products/rudraksha-mala-for-men-original-natural-rudraksha-beads/2.webp",
      "/public/images/products/rudraksha-mala-for-men-original-natural-rudraksha-beads/3.webp",
      "/public/images/products/rudraksha-mala-for-men-original-natural-rudraksha-beads/5.webp",
      "/public/images/products/rudraksha-mala-for-men-original-natural-rudraksha-beads/7.webp",
      "/public/images/products/rudraksha-mala-for-men-original-natural-rudraksha-beads/8.webp",
      "/public/images/products/rudraksha-mala-for-men-original-natural-rudraksha-beads/7-1798258575132.webp",
      "/public/images/products/rudraksha-mala-for-men-original-natural-rudraksha-beads/8-1798258575132.webp",
      "/public/images/products/rudraksha-mala-for-men-original-natural-rudraksha-beads/9.webp",
      "/public/images/products/rudraksha-mala-for-men-original-natural-rudraksha-beads/10.webp"
    ],
    "certificate": "/public/images/products/rudraksha-mala-for-men-original-natural-rudraksha-beads/10.webp",
    "short": "Experience divine energy, inner peace, and spiritual strength with an authentic Rudraksha Mala for Men.",
    "description": "Rudraksha Mala for Men – Natural Beads for Spiritual Wellness\n\nThe Rudraksha Mala for Men is a traditional spiritual accessory valued for its religious significance and association with Lord Shiva. Made from natural Rudraksha beads, this mala is suitable for men who wish to incorporate spirituality, meditation, and traditional practices into their daily lives.\n\nSpiritual Significance of Rudraksha Mala\n\nRudraksha holds a special place in Hindu traditions and is traditionally associated with Lord Shiva. It is commonly worn by devotees during prayers, meditation, and spiritual practices. Wearing a Rudraksha Mala is considered a symbol of devotion, discipline, and spiritual connection.\n\nWhy Choose a Rudraksha Mala for Men?\n\nTraditional Spiritual Value: Associated with Lord Shiva and ancient Vedic traditions.\n\nNatural Rudraksha Beads: Features naturally formed Rudraksha beads.\n\nMeditation and Prayer: Suitable for mantra chanting, meditation, and daily worship.\n\nDaily Spiritual Wear: Can be incorporated into everyday spiritual routines.\n\nTraditional Design: A timeless accessory for men who appreciate spiritual traditions.\n\nHow to Wear a Rudraksha Mala\n\nTraditionally, Rudraksha malas are worn after following customary purification and prayer rituals. They can also be used for mantra chanting and meditation. Follow the recommended care and wearing instructions to maintain the beads.\n\nWho Can Wear a Rudraksha Mala?\n\nMen interested in spirituality, meditation, traditional Hindu practices, and devotional worship may choose to wear a Rudraksha Mala. It is also a thoughtful spiritual gift for family members and loved ones.\n\nBuy Authentic Rudraksha Mala for Men from Ved Vigyan\n\nChoose Ved Vigyan for carefully selected Rudraksha products that honour traditional spiritual values. Every product is presented with attention to authenticity, quality, and customer guidance.\n\nBring home a Rudraksha Mala for Men and make it a meaningful part of your spiritual journey.",
    "bullets": [
      "100% Natural and Authentic Rudraksha Beads",
      "Carefully Selected Rudraksha for Spiritual Wear",
      "Lab-Tested for Authenticity and Quality",
      "Traditionally Associated with Lord Shiva",
      "Supports Meditation, Focus, and Spiritual Practices",
      "Comfortable to Wear for Daily Use",
      "Ideal for Men Seeking Spiritual Growth",
      "Includes Authenticity Certificate and Usage Guide"
    ],
    "seoTitle": "Rudraksha Mala for Men – Original Natural Rudraksha Beads - Buy Original Online | Ved Vigyan",
    "seoDescription": "Shop original Rudraksha Mala for Men – Original Natural Rudraksha Beads online at Ved Vigyan. Comes with lab certificate, free spiritual guidance, and fast delivery across India.",
    "url": "/products/rudraksha-mala-for-men-original-natural-rudraksha-beads",
    "inStock": true,
    "createdAt": "2026-11-16T08:56:36.150Z",
    "updatedAt": "2026-12-26T04:16:15.132Z"
  },
  {
    "id": "vv_p54",
    "category": "zodiac-bracelet",
    "slug": "natural-karungali-bracelet-original-certified",
    "name": "Natural Karungali Bracelet Original Certified",
    "price": 799,
    "originalPrice": 2500,
    "discountPercent": 68,
    "rating": 4.8,
    "tags": [
      "zodiac-bracelet",
      "authentic",
      "vedic"
    ],
    "image": "/public/images/products/natural-karungali-bracelet-original-certified/1.webp",
    "imageAlt": "Natural Karungali Bracelet Original Certified - Authentic Ved Vigyan Original Product",
    "images": [
      "/public/images/products/natural-karungali-bracelet-original-certified/1.webp",
      "/public/images/products/natural-karungali-bracelet-original-certified/2.webp",
      "/public/images/products/natural-karungali-bracelet-original-certified/3.webp",
      "/public/images/products/natural-karungali-bracelet-original-certified/5.webp",
      "/public/images/products/natural-karungali-bracelet-original-certified/6.webp",
      "/public/images/products/natural-karungali-bracelet-original-certified/7.webp",
      "/public/images/products/natural-karungali-bracelet-original-certified/7-1798180584660.webp",
      "/public/images/products/natural-karungali-bracelet-original-certified/8.webp",
      "/public/images/products/natural-karungali-bracelet-original-certified/9.webp"
    ],
    "certificate": "/public/images/products/natural-karungali-bracelet-original-certified/9.webp",
    "short": "Embrace the Protective Energy of Sacred Karungali Wood.",
    "description": "The Natural Karungali Bracelet by Ved Vigyan is crafted from Karungali, traditionally known as sacred Ebony wood. Deeply valued in Indian spiritual traditions, Karungali is associated with protection, grounding and the removal of negative influences.\n\nAccording to traditional beliefs, Karungali wood is considered a symbol of spiritual strength and positivity. Wearing a Karungali bracelet is believed to support inner balance, encourage mindfulness and strengthen one's spiritual connection.\n\nIts naturally dark wooden beads give the bracelet a distinctive and timeless appearance, making it suitable for both everyday wear and spiritual practices.\n\nSpiritual Significance:\n\nTraditionally associated with protection against negative energies.\n\nSymbolises strength, stability and grounding.\n\nBelieved to encourage positive thoughts and inner peace.\n\nCommonly worn by individuals interested in spiritual growth and meditation.\n\nHow to Wear:\nThe bracelet can be worn daily on either wrist. Wear it with a positive intention and maintain it with proper care.\n\nCare Instructions:\n\nKeep away from water and excessive moisture.\n\nAvoid direct contact with perfumes and harsh chemicals.\n\nStore in a clean, dry place when not in use.\n\nBring home the traditional significance of Karungali wood with Ved Vigyan's Natural Karungali Bracelet.",
    "bullets": [
      "Made from natural Karungali (Ebony) wood beads",
      "Traditionally valued for spiritual protection and positive energy",
      "Supports meditation, mindfulness and spiritual practices",
      "Lightweight and comfortable for everyday wear",
      "Natural wooden beads with a traditional finish",
      "A meaningful accessory for spiritual seekers"
    ],
    "seoTitle": "Natural Karungali Bracelet Original Certified - Buy Original Online | Ved Vigyan",
    "seoDescription": "Shop original Natural Karungali Bracelet Original Certified online at Ved Vigyan. Comes with lab certificate, free spiritual guidance, and fast delivery across India.",
    "url": "/products/natural-karungali-bracelet-original-certified",
    "inStock": true,
    "createdAt": "2026-11-17T09:34:32.493Z",
    "updatedAt": "2026-12-26T04:15:05.436Z"
  },
  {
    "id": "vv_p55",
    "category": "rudraksha",
    "slug": "abhimantrit-7-mukhi-nepali-rudraksha",
    "name": "Abhimantrit 7 Mukhi Nepali Rudraksha",
    "price": 799,
    "originalPrice": 1491,
    "discountPercent": 46,
    "rating": 4.8,
    "tags": [
      "rudraksha",
      "authentic",
      "vedic"
    ],
    "image": "/public/images/products/abhimantrit-7-mukhi-nepali-rudraksha/1.webp",
    "imageAlt": "Abhimantrit 7 Mukhi Nepali Rudraksha - Authentic Ved Vigyan Original Product",
    "images": [
      "/public/images/products/abhimantrit-7-mukhi-nepali-rudraksha/1.webp",
      "/public/images/products/abhimantrit-7-mukhi-nepali-rudraksha/2.webp",
      "/public/images/products/abhimantrit-7-mukhi-nepali-rudraksha/3.webp",
      "/public/images/products/abhimantrit-7-mukhi-nepali-rudraksha/4.webp",
      "/public/images/products/abhimantrit-7-mukhi-nepali-rudraksha/5.webp",
      "/public/images/products/abhimantrit-7-mukhi-nepali-rudraksha/6.webp",
      "/public/images/products/abhimantrit-7-mukhi-nepali-rudraksha/7.webp"
    ],
    "certificate": "/public/images/products/abhimantrit-7-mukhi-nepali-rudraksha/7.webp",
    "short": "Blessed with the divine energy of Lord Shani, bringing prosperity, stability, protection and spiritual growth.",
    "description": "Abhimantit 7 Mukhi Nepali Rudraksha – Divine Blessings for Prosperity & Protection\n\nThe 7 Mukhi Nepali Rudraksha is a sacred spiritual bead traditionally associated with Goddess Lakshmi, the goddess of wealth, prosperity and abundance. It is also associated with Lord Shani and is believed to help the wearer overcome financial challenges, negative influences and obstacles in life.\n\nOriginating from Nepal, this Rudraksha is valued for its natural structure, distinct seven faces (Mukhis) and spiritual significance.\n\nSPIRITUAL SIGNIFICANCE:\nThe 7 Mukhi Rudraksha is traditionally believed to invite prosperity, financial stability, peace and positive energy. It is also associated with spiritual balance and protection.\n\nKEY BENEFITS:\n• Traditionally associated with wealth and prosperity.\n• Believed to help overcome financial obstacles.\n• Promotes inner peace and emotional balance.\n• Supports spiritual growth and positive thinking.\n• Associated with protection from negative influences.\n\nWHY CHOOSE VED VIGYAN?\n• Carefully selected natural Rudraksha.\n• Authenticity and laboratory certification.\n• Traditionally energized through Vedic rituals.\n• Complete wearing and care guidance.\n\nHOW TO WEAR:\nWear the Rudraksha as a pendant or keep it close to your body. Traditionally, Monday or Saturday is considered suitable for wearing Rudraksha. Follow the recommended Vedic rituals before wearing.\n\nBring home the sacred 7 Mukhi Nepali Rudraksha from Ved Vigyan and embrace its timeless spiritual significance.",
    "bullets": [
      "100% Natural 7 Mukhi Nepali Rudraksha",
      "Authentic Rudraksha with laboratory certification",
      "Traditionally associated with Goddess Lakshmi",
      "Believed to attract prosperity, wealth and abundance",
      "Supports spiritual growth, peace and positive energy",
      "Includes authenticity certificate and wearing guidelines"
    ],
    "seoTitle": "Abhimantrit 7 Mukhi Nepali Rudraksha - Buy Original Online | Ved Vigyan",
    "seoDescription": "Shop original Abhimantrit 7 Mukhi Nepali Rudraksha online at Ved Vigyan. Comes with lab certificate, free spiritual guidance, and fast delivery across India.",
    "url": "/products/abhimantrit-7-mukhi-nepali-rudraksha",
    "inStock": true,
    "createdAt": "2026-12-21T13:06:12.052Z",
    "updatedAt": "2026-12-26T04:14:46.157Z"
  },
  {
    "id": "vv_p56",
    "category": "rudraksha",
    "slug": "powerfull-nazar-suraksha-yantra",
    "name": "Powerfull Nazar Suraksha Yantra ( Combination 5 Mukhi + Evil Eye Pendant ) | 100% Successful",
    "price": 951,
    "originalPrice": 1800,
    "discountPercent": 47,
    "rating": 4.8,
    "tags": [
      "rudraksha",
      "authentic",
      "vedic"
    ],
    "image": "/public/images/products/powerfull-nazar-suraksha-yantra/1.webp",
    "imageAlt": "Powerfull Nazar Suraksha Yantra ( Combination 5 Mukhi + Evil Eye Pendant ) | 100% Successful - Authentic Ved Vigyan Original Product",
    "images": [
      "/public/images/products/powerfull-nazar-suraksha-yantra/1.webp",
      "/public/images/products/powerfull-nazar-suraksha-yantra/2.webp",
      "/public/images/products/powerfull-nazar-suraksha-yantra/3.webp",
      "/public/images/products/powerfull-nazar-suraksha-yantra/4.webp",
      "/public/images/products/powerfull-nazar-suraksha-yantra/5.webp",
      "/public/images/products/powerfull-nazar-suraksha-yantra/6.webp"
    ],
    "certificate": "/public/images/products/powerfull-nazar-suraksha-yantra/6.webp",
    "short": "A Powerful Combination of 5 Mukhi Rudraksha & Evil Eye for Spiritual Protection and Positive Energy.",
    "description": "Powerful Nazar Suraksha Yantra – 5 Mukhi Rudraksha + Evil Eye Pendant\n\nProtect your positive energy and embrace spiritual well-being with the Powerful Nazar Suraksha Yantra from Ved Vigyan. This unique combination features two 5 Mukhi Rudraksha beads paired with an Evil Eye Pendant, beautifully arranged on a red thread.\n\nSpiritual Significance:\n\n5 Mukhi Rudraksha: Traditionally associated with Lord Shiva, the 5 Mukhi Rudraksha is considered a symbol of peace, balance, meditation and spiritual growth.\n\nEvil Eye Pendant: The Evil Eye symbol is traditionally believed to protect against negative energies, jealousy and unwanted Nazar.\n\nRed Thread: Traditionally associated with protection and auspiciousness, the red thread completes this spiritual combination.\n\nWhy Choose This Combination?\n\nCombines the spiritual significance of 5 Mukhi Rudraksha with the traditional Evil Eye symbol.\n\nDesigned for everyday spiritual wear.\n\nA meaningful accessory for those seeking positivity and peace.\n\nSuitable for both men and women.\n\nBring home the Powerful Nazar Suraksha Yantra from Ved Vigyan and embrace the traditional symbols of spiritual protection and positivity.\n\nVED VIGYAN – Divine Wisdom & Sacred Jewels",
    "bullets": [
      "Combination of 2 Natural 5 Mukhi Rudraksha Beads & Evil Eye Pendant",
      "Traditional Nazar Suraksha Design",
      "5 Mukhi Rudraksha Associated with Peace and Spiritual Well-being",
      "Evil Eye Symbol Traditionally Believed to Ward Off Negative Nazar",
      "Comfortable Red Thread for Everyday Wear",
      "Suitable for Men and Women",
      "A Meaningful Spiritual Accessory for Daily Wear"
    ],
    "seoTitle": "Powerfull Nazar Suraksha Yantra ( Combination 5 Mukhi + Evil Eye Pendant ) | 100% Successful - Buy Original Online | Ved Vigyan",
    "seoDescription": "Shop original Powerfull Nazar Suraksha Yantra ( Combination 5 Mukhi + Evil Eye Pendant ) | 100% Successful online at Ved Vigyan. Comes with lab certificate, free spiritual guidance, and fast delivery across India.",
    "url": "/products/powerfull-nazar-suraksha-yantra",
    "inStock": true,
    "createdAt": "2026-12-22T08:44:56.505Z"
  },
  {
    "id": "vv_p57",
    "category": "crystal-bracelet",
    "slug": "amethyst-money-magnet-bracelet-combo-100-successful",
    "name": "Amethyst & Money Magnet Bracelet Combo | 100% Successful",
    "price": 1250,
    "originalPrice": 2200,
    "discountPercent": 43,
    "rating": 4.8,
    "tags": [
      "crystal-bracelet",
      "authentic",
      "vedic"
    ],
    "image": "/public/images/products/amethyst-money-magnet-bracelet-combo-100-successful/1.webp",
    "imageAlt": "Amethyst & Money Magnet Bracelet Combo | 100% Successful - Authentic Ved Vigyan Original Product",
    "images": [
      "/public/images/products/amethyst-money-magnet-bracelet-combo-100-successful/1.webp",
      "/public/images/products/amethyst-money-magnet-bracelet-combo-100-successful/2.webp",
      "/public/images/products/amethyst-money-magnet-bracelet-combo-100-successful/3.webp",
      "/public/images/products/amethyst-money-magnet-bracelet-combo-100-successful/4.webp",
      "/public/images/products/amethyst-money-magnet-bracelet-combo-100-successful/5.webp"
    ],
    "certificate": "/public/images/products/amethyst-money-magnet-bracelet-combo-100-successful/5.webp",
    "short": "Attract Abundance, Invite Prosperity & Embrace Positive Energy with the Amethyst & Money Magnet Bracelet Combo.",
    "description": "Amethyst & Money Magnet Bracelet Combo – Invite Positivity and Abundance\n\nBring together elegance, spiritual significance and the traditional symbolism of prosperity with the Amethyst & Money Magnet Bracelet Combo from Ved Vigyan.\n\nThis exclusive combo features two beautifully designed bracelets, combining the rich purple shades of Amethyst with the colourful gemstone-inspired beads of the Money Magnet Bracelet.\n\n1. Amethyst Bracelet – Peace & Clarity\n\nAmethyst is a beautiful purple gemstone traditionally associated with calmness, mental clarity and spiritual awareness. It is popular among those who appreciate meditation, mindfulness and positive living.\n\nTraditional Significance:\n\nAssociated with peace and tranquillity.\n\nSymbolises spiritual awareness and inner balance.\n\nTraditionally valued for its connection with clarity and mindfulness.\n\n2. Money Magnet Bracelet – Abundance & Prosperity\n\nThe Money Magnet Bracelet features a beautiful combination of colourful beads and golden-tone accents. It is designed around the traditional symbolism of wealth, abundance, success and financial prosperity.\n\nTraditional Significance:\n\nSymbolises abundance and prosperity.\n\nRepresents success, growth and positive opportunities.\n\nServes as a reminder to maintain a positive mindset towards financial goals.\n\nWhy Choose This Combo?\n\nTwo complementary bracelets in one exclusive combo.\n\nCombines the traditional significance of Amethyst and prosperity-inspired gemstones.\n\nElegant and attractive design for everyday styling.\n\nSuitable for men and women.\n\nA thoughtful gift for someone special.\n\nInvite positivity, embrace abundance and add a touch of elegance to your everyday style with the Amethyst & Money Magnet Bracelet Combo.\n\nVED VIGYAN – Divine Wisdom & Sacred Jewels",
    "bullets": [
      "Exclusive Combo of Amethyst & Money Magnet Bracelets",
      "Amethyst Traditionally Associated with Peace, Calmness & Clarity",
      "Money Magnet Bracelet Designed Around Abundance & Prosperity",
      "Beautiful Combination of Multiple Natural-Look Gemstone Beads",
      "Elegant Beaded Design with Golden-Tone Accents",
      "Suitable for Men and Women",
      "Perfect for Daily Wear and Gifting"
    ],
    "seoTitle": "Amethyst & Money Magnet Bracelet Combo | 100% Successful - Buy Original Online | Ved Vigyan",
    "seoDescription": "Shop original Amethyst & Money Magnet Bracelet Combo | 100% Successful online at Ved Vigyan. Comes with lab certificate, free spiritual guidance, and fast delivery across India.",
    "url": "/products/amethyst-money-magnet-bracelet-combo-100-successful",
    "inStock": true,
    "createdAt": "2026-12-22T10:08:35.956Z"
  },
  {
    "id": "vv_p58",
    "category": "rudraksha",
    "slug": "11-mukhi-rudraksha-abhimantrit-by-special-pooja-100-successful",
    "name": "11 Mukhi Rudraksha | Abhimantrit By Special Pooja | 100% Successful",
    "price": 3600,
    "originalPrice": 13000,
    "discountPercent": 72,
    "rating": 4.8,
    "tags": [
      "rudraksha",
      "authentic",
      "vedic"
    ],
    "image": "/public/images/products/11-mukhi-rudraksha-abhimantrit-by-special-pooja-100-successful/1.webp",
    "imageAlt": "11 Mukhi Rudraksha | Abhimantrit By Special Pooja | 100% Successful - Authentic Ved Vigyan Original Product",
    "images": [
      "/public/images/products/11-mukhi-rudraksha-abhimantrit-by-special-pooja-100-successful/1.webp",
      "/public/images/products/11-mukhi-rudraksha-abhimantrit-by-special-pooja-100-successful/2.webp",
      "/public/images/products/11-mukhi-rudraksha-abhimantrit-by-special-pooja-100-successful/3.webp",
      "/public/images/products/11-mukhi-rudraksha-abhimantrit-by-special-pooja-100-successful/4.webp",
      "/public/images/products/11-mukhi-rudraksha-abhimantrit-by-special-pooja-100-successful/5.webp",
      "/public/images/products/11-mukhi-rudraksha-abhimantrit-by-special-pooja-100-successful/6.webp",
      "/public/images/products/11-mukhi-rudraksha-abhimantrit-by-special-pooja-100-successful/7.webp",
      "/public/images/products/11-mukhi-rudraksha-abhimantrit-by-special-pooja-100-successful/8.webp"
    ],
    "certificate": "/public/images/products/11-mukhi-rudraksha-abhimantrit-by-special-pooja-100-successful/8.webp",
    "short": "11 Mukhi Rudraksha – A Sacred Symbol of Lord Hanuman's Strength, Courage, Wisdom & Divine Protection. 2. Key Highlights / Bullets (One Per Line)",
    "description": "11 Mukhi Rudraksha is a sacred and spiritually significant Rudraksha associated with Lord Hanuman, symbolising courage, strength, wisdom, confidence and divine protection. Traditionally, the 11 Mukhi Rudraksha is believed to help overcome fear, develop inner strength and encourage a positive mindset.\n\nThis Original 11 Mukhi Nepal Rudraksha is carefully selected for its natural characteristics and authenticity. It is Abhim antrit through traditional Vedic rituals and special Pooja, making it a meaningful choice for devotees seeking spiritual growth and divine blessings.\n\nAccording to traditional beliefs, wearing 11 Mukhi Rudraksha may help with:\n\n• Building confidence and courage\n• Developing mental clarity and concentration\n• Overcoming fear and negativity\n• Encouraging spiritual awareness and inner peace\n• Seeking the blessings of Lord Hanuman\n• Strengthening devotion and meditation practices\n\nWHY CHOOSE VED VIGYAN?\n\nVed Vigyan brings you carefully selected authentic Rudraksha products with a focus on quality, traditional significance and spiritual value. Each Rudraksha is handled with care and provided with an authenticity certificate for added confidence.\n\nHOW TO WEAR 11 MUKHI RUDRAKSHA?\n\nTraditionally, Monday or Tuesday is considered suitable for wearing Rudraksha. Clean the Rudraksha, offer prayers to Lord Shiva or Lord Hanuman, chant the appropriate mantra and wear it with devotion.\n\nBring home the divine significance of 11 Mukhi Rudraksha and embrace a spiritual journey filled with courage, devotion and positive energy.\n\nChoose Original 11 Mukhi Nepal Rudraksha from Ved Vigyan.",
    "bullets": [
      "100% Natural & Authentic 11 Mukhi Nepal Rudraksha",
      "Sourced from Nepal with natural Rudraksha characteristics",
      "Abhimantrit through traditional Vedic rituals and special Pooja",
      "Associated with Lord Hanuman's courage, strength and protection",
      "Believed to support confidence, focus and spiritual growth",
      "Comes with an authenticity certificate",
      "Suitable for daily wear and spiritual practices",
      "Carefully packed to preserve its natural quality"
    ],
    "seoTitle": "11 Mukhi Rudraksha | Abhimantrit By Special Pooja | 100% Successful - Buy Original Online | Ved Vigyan",
    "seoDescription": "Shop original 11 Mukhi Rudraksha | Abhimantrit By Special Pooja | 100% Successful online at Ved Vigyan. Comes with lab certificate, free spiritual guidance, and fast delivery across India.",
    "url": "/products/11-mukhi-rudraksha-abhimantrit-by-special-pooja-100-successful",
    "inStock": true,
    "createdAt": "2026-12-23T09:18:08.559Z"
  },
  {
    "id": "vv_p59",
    "category": "rudraksha",
    "slug": "rudraksha-mala-rudraksha-braclet-combo-100-successful",
    "name": "Rudraksha mala + Rudraksha Braclet Combo | 100% Successful",
    "price": 1500,
    "originalPrice": 3000,
    "discountPercent": 50,
    "rating": 4.8,
    "tags": [
      "rudraksha",
      "authentic",
      "vedic"
    ],
    "image": "/public/images/products/rudraksha-mala-rudraksha-braclet-combo-100-successful/1.webp",
    "imageAlt": "Rudraksha mala + Rudraksha Braclet Combo | 100% Successful - Authentic Ved Vigyan Original Product",
    "images": [
      "/public/images/products/rudraksha-mala-rudraksha-braclet-combo-100-successful/1.webp",
      "/public/images/products/rudraksha-mala-rudraksha-braclet-combo-100-successful/2.webp",
      "/public/images/products/rudraksha-mala-rudraksha-braclet-combo-100-successful/3.webp",
      "/public/images/products/rudraksha-mala-rudraksha-braclet-combo-100-successful/4.webp",
      "/public/images/products/rudraksha-mala-rudraksha-braclet-combo-100-successful/5.webp",
      "/public/images/products/rudraksha-mala-rudraksha-braclet-combo-100-successful/6.webp",
      "/public/images/products/rudraksha-mala-rudraksha-braclet-combo-100-successful/7.webp"
    ],
    "certificate": "/public/images/products/rudraksha-mala-rudraksha-braclet-combo-100-successful/7.webp",
    "short": "Experience the divine energy of Rudraksha with a combination of spiritual connection, inner peace and positive living.",
    "description": "Rudraksha Mala + Rudraksha Bracelet Combo – A Perfect Blend of Spirituality and Tradition\n\nBring the timeless spiritual significance of Rudraksha into your everyday life with the Rudraksha Mala and Rudraksha Bracelet Combo from Ved Vigyan.\n\nRudraksha has been deeply respected in Indian spiritual traditions and is associated with Lord Shiva. It is traditionally believed to encourage inner peace, mental clarity, spiritual awareness and a balanced lifestyle.\n\nSignificance of Rudraksha Mala:\n\nThe Rudraksha Mala is traditionally used for meditation, mantra chanting and spiritual practices. It helps create a dedicated space for prayer, mindfulness and connecting with your spiritual side.\n\nSignificance of Rudraksha Bracelet:\n\nThe Rudraksha Bracelet combines traditional spiritual significance with everyday convenience. It can be worn regularly as a reminder of faith, positivity and spiritual discipline.\n\nWhy Choose This Combo?\n\nTwo complementary Rudraksha accessories in one combo.\n\nSuitable for daily wear and spiritual practices.\n\nInspired by traditional Vedic beliefs.\n\nA thoughtful spiritual gift for loved ones.\n\nCombines traditional elegance with everyday usability.\n\nHow to Use:\n\nWear the Rudraksha Bracelet comfortably on your wrist. Use the Rudraksha Mala during meditation, prayer or mantra chanting. Keep both products clean and handle them with care.\n\nBring home the spiritual essence of Rudraksha with Ved Vigyan and make spirituality a meaningful part of your everyday routine.",
    "bullets": [
      "• Made from natural Rudraksha beads.",
      "• Traditional spiritual significance of Rudraksha.",
      "• Includes Rudraksha Mala and Rudraksha Bracelet.",
      "• Ideal for daily wear, meditation and spiritual practices.",
      "• Designed for a comfortable and traditional look.",
      "• Supports mindfulness, positivity and spiritual connection.",
      "• A meaningful choice for personal use or gifting."
    ],
    "seoTitle": "Rudraksha mala + Rudraksha Braclet Combo | 100% Successful - Buy Original Online | Ved Vigyan",
    "seoDescription": "Shop original Rudraksha mala + Rudraksha Braclet Combo | 100% Successful online at Ved Vigyan. Comes with lab certificate, free spiritual guidance, and fast delivery across India.",
    "url": "/products/rudraksha-mala-rudraksha-braclet-combo-100-successful",
    "inStock": true,
    "createdAt": "2026-12-25T06:52:34.883Z",
    "updatedAt": "2026-12-25T15:07:27.471Z"
  }
]
};
