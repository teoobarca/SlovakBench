// Language routing for the static site (what src/proxy.ts did on Vercel).
// Slovak lives at "/" (served from out/sk.html), English at "/en".
// Only the paths listed in wrangler.jsonc → run_worker_first reach this code;
// every other file is served straight from the static assets.
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const path = url.pathname;

    // "/sk" and "/sk/..." pages: the canonical Slovak URL has no prefix.
    if (path === "/sk" || path === "/sk/") {
      url.pathname = "/";
      return Response.redirect(url.toString(), 307);
    }

    if (path === "/") {
      // A visitor who picked English (language switcher sets the cookie).
      const cookie = request.headers.get("cookie") ?? "";
      if (/(?:^|;\s*)language=en(?:;|$)/.test(cookie)) {
        url.pathname = "/en";
        return Response.redirect(url.toString(), 307);
      }
      return serve(env, request, url, "/sk");
    }

    // Client-side navigation to "/" asks for the root's RSC payloads.
    if (path === "/index.txt") return serve(env, request, url, "/sk.txt");
    if (path.startsWith("/__next.")) return serve(env, request, url, `/sk${path}`);

    return env.ASSETS.fetch(request);
  },
};

// Same method and headers (HEAD, If-None-Match), different asset path.
function serve(env, request, url, assetPath) {
  const target = new URL(url);
  target.pathname = assetPath;
  return env.ASSETS.fetch(new Request(target, request));
}
