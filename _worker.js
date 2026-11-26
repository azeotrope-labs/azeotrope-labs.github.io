// Cloudflare Pages advanced-mode worker for azeotrope.space (public teaser).
// 1) Canonical host: www.azeotrope.space -> azeotrope.space (301).  2) Otherwise serve static assets.
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.hostname === "www.azeotrope.space") {
      url.hostname = "azeotrope.space";
      return Response.redirect(url.toString(), 301);
    }
    return env.ASSETS.fetch(request);
  },
};
