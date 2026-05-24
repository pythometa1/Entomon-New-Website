export const SITE = {
  name: "Entomon Pest Solutions",
  legalName: "Entomon Pest Solutions Pvt Ltd",
  tagline: "Govt-Licensed Pest Control in Pune since 2019",
  url: "https://www.entomonpestcontrol.com",
  locale: "en_IN",

  phone: "+918010281236",
  phoneDisplay: "+91 80102 81236",
  whatsapp: "918010281236",
  email: "entomon.pestsolution@gmail.com",

  address: {
    street: "Naryan Peth, Bhatacha Bol",
    city: "Pune",
    state: "Maharashtra",
    pincode: "411030",
    country: "IN",
  },

  geo: {
    lat: 18.5167,
    lng: 73.8567,
  },

  founded: 2019,
  yearsInBusiness: new Date().getFullYear() - 2019,

  // TODO(client): provide GSTIN and ISO certificate numbers; placeholders until supplied
  gstin: "",
  iso: "",

  // TODO(client): paste Google Business Profile share URL once available
  gbpUrl: "https://www.google.com/search?q=Entomon+Pest+Solution+Pune+reviews",

  // Aggregate rating — overwrite from reviews.json once Google Reviews export is imported
  googleRating: 4.8,
  reviewCount: 230,

  social: {
    facebook: "https://www.facebook.com/profile.php?id=61559519045004",
    instagram: "https://www.instagram.com/entomon_pest_solutions",
    youtube: "https://www.youtube.com/@EntomonPestSolutions/featured",
  },

  analytics: {
    ga4Id: "G-M80RQJTFHS",
  },

  // Used by Schema.org and structured data
  priceRange: "₹₹",
  currency: "INR",
  serviceArea: ["Pune", "Pimpri-Chinchwad"],

  // Trust-bar quick stats — overwrite as real numbers become available
  stats: {
    treatmentsCompleted: 12000,
    activeClients: 230,
    technicians: 12,
  },
} as const;

export type Site = typeof SITE;

export const whatsappLink = (
  message = "Hi Entomon, I'd like to book a pest control inspection."
) =>
  `https://api.whatsapp.com/send?phone=${SITE.whatsapp}&text=${encodeURIComponent(
    message
  )}`;

export const telLink = `tel:${SITE.phone}`;
export const mailtoLink = `mailto:${SITE.email}`;
