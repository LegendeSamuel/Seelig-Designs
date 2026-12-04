// Cloudflare Worker vor den statischen Dateien aus dist/.
// Einzige Aufgabe: www.seelig-designs.eu dauerhaft auf die Hauptadresse
// ohne www umleiten. Alles andere liefern die Static Assets aus
// (inklusive _headers, _redirects und 404-Seite).

interface Env {
  ASSETS: { fetch: (request: Request) => Promise<Response> };
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    if (url.hostname === "www.seelig-designs.eu") {
      url.hostname = "seelig-designs.eu";
      return Response.redirect(url.toString(), 301);
    }
    return env.ASSETS.fetch(request);
  },
};
