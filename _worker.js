export default {
  async fetch(request, env) {
    const country = request.cf?.country;
    const ua = request.headers.get("User-Agent") || "";
    const isSearchBot =
      /Googlebot|Bingbot|Slurp|DuckDuckBot|Baiduspider|YandexBot/i.test(ua);

    if (country && country !== "JP" && !isSearchBot) {
      return new Response(null, { status: 404 });
    }

    return env.ASSETS.fetch(request);
  },
};
