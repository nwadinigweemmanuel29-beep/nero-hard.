const quotes = [
  { category: "discipline", text: "Discipline is choosing the life you want over the comfort you want today.", source: "NERO HARD Original" },
  { category: "faith", text: "Walk by faith, not by sight.", source: "2 Corinthians 5:7" },
  { category: "strength", text: "You were not built to surrender every time the road gets difficult.", source: "NERO HARD Original" },
  { category: "faith", text: "Be strong and courageous. Do not be afraid; do not be discouraged.", source: "Joshua 1:9" },
  { category: "legacy", text: "Build quietly. Let the fruit of your work introduce you.", source: "NERO HARD Original" },
  { category: "discipline", text: "Small promises kept to yourself become the foundation of confidence.", source: "NERO HARD Original" }
];

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/api/quotes") {
      const category = url.searchParams.get("category");
      const result = category && category !== "all"
        ? quotes.filter((item) => item.category === category)
        : quotes;
      return Response.json({ brand: "NERO HARD", quotes: result }, {
        headers: { "Cache-Control": "public, max-age=300" }
      });
    }

    if (url.pathname === "/api/health") {
      return Response.json({ status: "ok", service: "NERO HARD Worker" });
    }

    return env.ASSETS.fetch(request);
  }
};
