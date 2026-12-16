export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === "/api/health") {
      try {
        const result = await env.DB.prepare("SELECT name FROM sqlite_master WHERE type='table' ORDER BY name").all();
        return Response.json({ app: "Home", database: "connected", tables: result.results ?? [] });
      } catch (error) {
        return Response.json({ app: "Home", database: "error", message: error.message }, { status: 500 });
      }
    }
    return new Response("Home property platform — database connected.", { headers: { "content-type": "text/plain; charset=utf-8" } });
  }
};