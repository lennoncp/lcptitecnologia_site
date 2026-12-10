export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    // Endpoint nativo na Edge para receber dados do formulário de contato
    if (url.pathname === "/api/contato" && request.method === "POST") {
      try {
        const data = await request.json();
        return new Response(
          JSON.stringify({
            success: true,
            message: "Solicitação recebida com sucesso pela LCP TI Tecnologia.",
            timestamp: new Date().toISOString(),
            lead: { nome: data.nome, empresa: data.empresa }
          }),
          {
            status: 200,
            headers: { "Content-Type": "application/json" }
          }
        );
      } catch (err) {
        return new Response(
          JSON.stringify({ success: false, error: "Payload inválido" }),
          { status: 400, headers: { "Content-Type": "application/json" } }
        );
      }
    }

    // Serve os arquivos estáticos da pasta /public (SPA)
    const response = await env.ASSETS.fetch(request);
    const newHeaders = new Headers(response.headers);
    newHeaders.set("X-Frame-Options", "DENY");
    newHeaders.set("X-Content-Type-Options", "nosniff");
    newHeaders.set("Referrer-Policy", "strict-origin-when-cross-origin");

    return new Response(response.body, {
      status: response.status,
      statusText: response.statusText,
      headers: newHeaders
    });
  }
};