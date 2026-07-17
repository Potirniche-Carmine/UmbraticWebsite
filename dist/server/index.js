const withSecurityHeaders = (response) => {
  const headers = new Headers(response.headers);
  headers.set("X-Content-Type-Options", "nosniff");
  headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
  headers.set("Permissions-Policy", "camera=(), microphone=(), geolocation=()");

  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
};

const fetchAsset = async (request, env, pathname) => {
  const assetUrl = new URL(request.url);
  assetUrl.pathname = pathname;
  return env.ASSETS.fetch(new Request(assetUrl, request));
};

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    let pathname = url.pathname;

    if (pathname.endsWith("/")) {
      pathname += "index.html";
    }

    let response = await fetchAsset(request, env, pathname);

    if (response.status === 404 && !pathname.split("/").pop().includes(".")) {
      response = await fetchAsset(request, env, `${pathname}.html`);
    }

    return withSecurityHeaders(response);
  },
};
