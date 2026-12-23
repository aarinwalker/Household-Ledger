const OFF_BASE = "https://world.openfoodfacts.org/api/v2/product/";
const ALLOWED_ORIGIN = "*";

export default {
  async fetch(request) {
    const url = new URL(request.url);
    const headers = {
      "Access-Control-Allow-Origin": ALLOWED_ORIGIN,
      "Access-Control-Allow-Methods": "GET, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
      "Cache-Control": "public, max-age=86400"
    };
    if (request.method === "OPTIONS") return new Response(null, { headers });
    if (request.method !== "GET") return new Response("Method not allowed", { status: 405, headers });
    const match = url.pathname.match(/^\/product\/(\d{8,14})$/);
    if (!match) return new Response("Use /product/{8-to-14-digit-barcode}", { status: 400, headers });
    const barcode = match[1];
    try {
      const upstream = await fetch(
        OFF_BASE + encodeURIComponent(barcode) + "?fields=code,product_name,product_name_en,brands,quantity,categories,image_url,image_front_url",
        { headers: { "User-Agent": "HouseholdLedger/0.3 (personal household purchase tracker)" } }
      );
      const body = await upstream.text();
      return new Response(body, {
        status: upstream.status,
        headers: { ...headers, "Content-Type": "application/json; charset=utf-8" }
      });
    } catch (error) {
      return new Response(JSON.stringify({ error: "Catalog lookup failed" }), {
        status: 502,
        headers: { ...headers, "Content-Type": "application/json; charset=utf-8" }
      });
    }
  }
};
