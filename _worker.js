export default {
  async fetch(request, env) {
    const country = request.cf?.country;
    const ua = request.headers.get("User-Agent") || "";

    // 主要な検索クローラーかどうかを簡易判定
    const isSearchBot =
      /Googlebot|Bingbot|Slurp|DuckDuckBot|Baiduspider|YandexBot/i.test(ua);

    // テスト用：特定のヘッダーがあれば強制的に米国(US)扱いにする
    const testCountry = request.headers.get("X-Test-Country") || country;

    // 「日本（JP）ではない」かつ「検索クローラーでもない」場合は空の404を返す
    if (testcountry && testcountry !== "JP" && !isSearchBot) {
      return new Response(null, { status: 404 });
    }

    // 日本からのアクセスと検索ボットは通常どおり表示
    return env.ASSETS.fetch(request);
  },
};
