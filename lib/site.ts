export const SITE_URL = "https://www.meuflatnapraia.com.br";

// Portal só de reservas (hóspedes). Mesmo projeto Next/Vercel: next.config.ts
// reescreve as requisições desse host para app/portal. O motor da Ayrton
// (pagamento, widget, portal do proprietário) continua em reservas.
export const PORTAL_HOST = "reserve.meuflatnapraia.com.br";
export const PORTAL_URL = `https://${PORTAL_HOST}`;

// Liga quando o DNS de reserve.* estiver apontando para a Vercel. Com true, os
// links de reserva do site principal vão para o portal e /flats redireciona.
export const PORTAL_LIVE = false;

// Link de reserva usado no site principal.
export const reserveHref = (path = "/flats") => (PORTAL_LIVE ? `${PORTAL_URL}${path}` : path);
