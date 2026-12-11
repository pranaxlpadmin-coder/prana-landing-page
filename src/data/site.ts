// Datos de contacto en un solo lugar. Reemplaza el número de WhatsApp (formato 52 + 10 dígitos).
const WHATSAPP_NUMBER = '520000000000'; // TODO: número real de WhatsApp
const WHATSAPP_MESSAGE = 'Hola Prana, quiero reservar mi sesión gratis.';

export const site = {
  name: 'Prana Training Studio',
  url: 'https://prana-xlp.com',
  whatsappUrl: `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`,
  instagramUrl: 'https://www.instagram.com/pranaxl/',
  address: {
    street: 'P.º de los Alpes 31, Piso 3',
    locality: 'Xalapa-Enríquez',
    region: 'Veracruz',
    postalCode: '91193',
    country: 'MX',
  },
  geo: { lat: 19.5196834, lng: -96.8712626 },
};

export const whatsappUrlFor = (message: string) =>
  site.whatsappUrl.split('?')[0] + `?text=${encodeURIComponent(message)}`;
