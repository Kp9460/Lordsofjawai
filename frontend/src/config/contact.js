export const CONTACT_PHONE = "+91 78776 69686";
export const CONTACT_PHONE_LINK = CONTACT_PHONE.replace(/[^\d+]/g, "");
export const CONTACT_WHATSAPP_NUMBER = CONTACT_PHONE.replace(/\D/g, "");
export const CONTACT_WHATSAPP_URL = `https://wa.me/${CONTACT_WHATSAPP_NUMBER}`;

export const CONTACT_EMAIL = "lords.of.jawai@gmail.com";
export const GMAIL_COMPOSE_URL = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(CONTACT_EMAIL)}`;

export const LOCATION_QUERY = "Jawai, Rajasthan, India";
export const GOOGLE_MAPS_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(LOCATION_QUERY)}`;
export const GOOGLE_MAPS_EMBED_URL = `https://www.google.com/maps?q=${encodeURIComponent(LOCATION_QUERY)}&output=embed`;
