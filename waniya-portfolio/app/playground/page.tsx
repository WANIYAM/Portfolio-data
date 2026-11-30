"use client";

import { useState } from "react";
import ContactSection from "@/components/ContactSection";

// --- WIDGET 1 DATA: Chart Studio ---
const CHART_DATA = {
  revenue: [
    { label: "Electronics", val: 420, display: "$420K", pct: 85 },
    { label: "Apparel", val: 280, display: "$280K", pct: 56 },
    { label: "Home & Garden", val: 340, display: "$340K", pct: 68 },
    { label: "Beauty Care", val: 490, display: "$490K", pct: 100 },
  ],
  profitMargin: [
    { label: "Electronics", val: 24, display: "24.2%", pct: 47 },
    { label: "Apparel", val: 38, display: "38.5%", pct: 75 },
    { label: "Home & Garden", val: 29, display: "29.1%", pct: 57 },
    { label: "Beauty Care", val: 51, display: "51.1%", pct: 100 },
  ],
  orders: [
    { label: "Electronics", val: 8200, display: "8.2K", pct: 67 },
    { label: "Apparel", val: 12400, display: "12.4K", pct: 100 },
    { label: "Home & Garden", val: 6800, display: "6.8K", pct: 55 },
    { label: "Beauty Care", val: 9500, display: "9.5K", pct: 77 },
  ],
};

// --- WIDGET 2 DATA: SQL vs Python ---
const CODE_SNIPPETS = {
  churn: {
    title: "90-Day Churn Tagging",
    sql: `-- Identify customers with no orders in 90 days
WITH LastOrder AS (
  SELECT
    customer_id,
    MAX(order_date) AS latest_order
  FROM sales_transactions
  GROUP BY customer_id
)
SELECT
  customer_id,
  latest_order,
  CASE
    WHEN latest_order < CURRENT_DATE - INTERVAL '90 days' THEN 1
    ELSE 0
  END AS is_churned
FROM LastOrder;`,
    python: `# Pandas time-based 90-day churn definition
cutoff_date = df['order_date'].max() - pd.Timedelta(days=90)

churn_df = (
    df.groupby('customer_id')['order_date']
      .max()
      .reset_index()
)
churn_df['is_churned'] = (churn_df['order_date'] < cutoff_date).astype(int)
print(f"Overall Churn Rate: {churn_df['is_churned'].mean():.1%}")`,
  },
  rolling: {
    title: "7-Day Rolling Revenue Average",
    sql: `-- Daily revenue with a 7-day trailing moving average
SELECT
  order_date,
  SUM(revenue) AS daily_rev,
  AVG(SUM(revenue)) OVER (
    ORDER BY order_date
    ROWS BETWEEN 6 PRECEDING AND CURRENT ROW
  ) AS rolling_7d_avg
FROM sales_transactions
GROUP BY order_date
ORDER BY order_date;`,
    python: `# 7-day rolling revenue window in Pandas
daily_sales = (
    df.groupby('order_date')['revenue']
      .sum()
      .reset_index()
      .sort_values('order_date')
)

daily_sales['rolling_7d_avg'] = (
    daily_sales['revenue']
      .rolling(window=7, min_periods=1)
      .mean()
)`,
  },
  rfm: {
    title: "RFM Segmentation Quantiles",
    sql: `-- Compute Recency, Frequency, Monetary quartiles
WITH rfm_raw AS (
  SELECT
    customer_id,
    CURRENT_DATE - MAX(order_date) AS recency,
    COUNT(DISTINCT order_id) AS frequency,
    SUM(revenue) AS monetary
  FROM sales_transactions
  GROUP BY customer_id
)
SELECT
  customer_id,
  NTILE(4) OVER (ORDER BY recency DESC) AS r_score,
  NTILE(4) OVER (ORDER BY frequency ASC) AS f_score,
  NTILE(4) OVER (ORDER BY monetary ASC) AS m_score
FROM rfm_raw;`,
    python: `# Scikit-Learn / Quantiles for RFM scoring
snapshot = df['order_date'].max() + pd.Timedelta(days=1)

rfm = df.groupby('customer_id').agg({
    'order_date': lambda x: (snapshot - x.max()).days,
    'order_id': 'nunique',
    'revenue': 'sum'
}).rename(columns={'order_date': 'R', 'order_id': 'F', 'revenue': 'M'})

rfm['R_score'] = pd.qcut(rfm['R'], 4, labels=[4, 3, 2, 1])
rfm['F_score'] = pd.qcut(rfm['F'].rank(method='first'), 4, labels=[1, 2, 3, 4])
rfm['M_score'] = pd.qcut(rfm['M'], 4, labels=[1, 2, 3, 4])`,
  },
};

export default function PlaygroundPage() {
  // Widget 1 state
  const [metric, setMetric] = useState<"revenue" | "profitMargin" | "orders">("revenue");

  // Widget 2 state
  const [snippetKey, setSnippetKey] = useState<"churn" | "rolling" | "rfm">("churn");
  const [lang, setLang] = useState<"sql" | "python">("sql");
  const [copied, setCopied] = useState(false);

  // Widget 3 state (Demand predictor)
  const [price, setPrice] = useState(19.99);
  const [score, setScore] = useState(84);
  const [genre, setGenre] = useState<"Strategy" | "RPG" | "Action">("RPG");

  // Formula approximating ML regressor output
  const genreMultiplier = genre === "RPG" ? 1.35 : genre === "Strategy" ? 1.1 : 1.5;
  const estimatedOwners = Math.round(
    Math.max(500, (score * 280 - price * 420) * genreMultiplier)
  );
  const predictedRevenue = Math.round(estimatedOwners * price * 0.7); // 30% Steam cut

  function handleCopy() {
    const code = CODE_SNIPPETS[snippetKey][lang];
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <>
      <div className="ca-grid px-4 pb-24 pt-14 sm:px-8 sm:pt-20 lg:px-20">
        {/* Header */}
        <div className="mx-auto max-w-4xl text-center">
          <p className="ca-hand text-2xl text-[var(--ca-ink)] sm:text-3xl">welcome to the</p>
          <h1 className="ca-display mt-2 text-6xl uppercase leading-none tracking-tight sm:text-8xl md:text-9xl">
            PLAYGROUND
          </h1>
          <p
            className="ca-mono mt-4 inline-block border-2 border-[var(--ca-ink)] px-5 py-2 text-xs font-bold uppercase tracking-widest text-[var(--ca-ink)] shadow-[3px_3px_0_var(--ca-ink)] sm:text-sm"
            style={{ backgroundColor: "var(--ca-yellow-soft)" }}
          >
            🧪 Interactive charts, SQL ⇄ Python benchmarks & ML simulators
          </p>
        </div>

        <div className="mx-auto mt-16 flex max-w-5xl flex-col gap-16">
          {/* ========================================================
              WIDGET 1: LIVE INTERACTIVE CHART STUDIO
          ======================================================== */}
          <section className="ca-doodle-box border-[3px] border-[var(--ca-ink)] bg-white p-6 shadow-[8px_10px_0_var(--ca-ink)] sm:p-10">
            <div className="flex flex-col justify-between gap-4 border-b-2 border-[var(--ca-ink)]/15 pb-6 sm:flex-row sm:items-center">
              <div>
                <span className="ca-mono text-xs font-bold uppercase tracking-widest text-[var(--ca-blue)]">
                  Widget 01 · Live Data Visualizer
                </span>
                <h2 className="text-2xl font-bold tracking-tight text-[var(--ca-ink)] sm:text-3xl">
                  Retail Segment Performance Studio
                </h2>
              </div>

              {/* Slicers */}
              <div className="flex flex-wrap gap-2">
                {[
                  { key: "revenue", label: "Revenue ($)" },
                  { key: "profitMargin", label: "Profit Margin (%)" },
                  { key: "orders", label: "Total Orders" },
                ].map((item) => (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => setMetric(item.key as typeof metric)}
                    className={`ca-mono cursor-pointer rounded-sm border-2 border-[var(--ca-ink)] px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider transition-transform ${
                      metric === item.key
                        ? "bg-[var(--ca-yellow)] shadow-[2px_2px_0_var(--ca-ink)]"
                        : "bg-white hover:bg-[var(--ca-chrome)]"
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Live Chart Bars */}
            <div className="mt-8 space-y-5">
              {CHART_DATA[metric].map((bar, idx) => {
                const colors = ["#426ce0", "#bf4b72", "#2a8261", "#e5a100"];
                return (
                  <div key={bar.label} className="space-y-1.5">
                    <div className="flex justify-between text-xs font-bold sm:text-sm">
                      <span className="text-[var(--ca-ink)]">{bar.label}</span>
                      <span className="ca-mono font-bold text-[var(--ca-ink)]">{bar.display}</span>
                    </div>

                    <div className="h-8 w-full border-2 border-[var(--ca-ink)] bg-[var(--ca-surface)] p-0.5">
                      <div
                        className="flex h-full items-center justify-end pr-2 text-[10px] font-bold text-white transition-all duration-500 ease-out"
                        style={{
                          width: `${bar.pct}%`,
                          backgroundColor: colors[idx % colors.length],
                        }}
                      >
                        {bar.pct > 25 && <span>{bar.display}</span>}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <p className="ca-hand mt-6 text-right text-xl text-[var(--ca-ink)]/75 sm:text-2xl">
              ✦ reactive state powered by custom SVG styling
            </p>
          </section>

          {/* ========================================================
              WIDGET 2: SQL ⇄ PYTHON QUERY LAB
          ======================================================== */}
          <section className="ca-doodle-box border-[3px] border-[var(--ca-ink)] bg-white p-6 shadow-[8px_10px_0_var(--ca-ink)] sm:p-10">
            <div className="flex flex-col justify-between gap-4 border-b-2 border-[var(--ca-ink)]/15 pb-6 sm:flex-row sm:items-center">
              <div>
                <span className="ca-mono text-xs font-bold uppercase tracking-widest text-[var(--ca-magenta)]">
                  Widget 02 · Analytics Rosetta Stone
                </span>
                <h2 className="text-2xl font-bold tracking-tight text-[var(--ca-ink)] sm:text-3xl">
                  SQL ⇄ Python/Pandas Dual View
                </h2>
              </div>

              {/* Task Selector */}
              <div className="flex flex-wrap gap-2">
                {[
                  { key: "churn", label: "90-Day Churn" },
                  { key: "rolling", label: "7D Rolling Avg" },
                  { key: "rfm", label: "RFM Quartiles" },
                ].map((item) => (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => setSnippetKey(item.key as typeof snippetKey)}
                    className={`ca-mono cursor-pointer rounded-sm border-2 border-[var(--ca-ink)] px-3 py-1 text-xs font-bold uppercase tracking-wider transition-transform ${
                      snippetKey === item.key
                        ? "bg-[var(--ca-magenta)] text-white shadow-[2px_2px_0_var(--ca-ink)]"
                        : "bg-white hover:bg-[var(--ca-chrome)] text-[var(--ca-ink)]"
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Language Tabs & Copy Button */}
            <div className="mt-6 flex items-center justify-between">
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setLang("sql")}
                  className={`ca-mono cursor-pointer rounded-t-md border-2 border-b-0 border-[var(--ca-ink)] px-4 py-2 text-xs font-bold uppercase tracking-widest ${
                    lang === "sql" ? "bg-[var(--ca-ink)] text-white" : "bg-[var(--ca-chrome)] text-[var(--ca-ink)]"
                  }`}
                >
                  PostgreSQL / T-SQL
                </button>
                <button
                  type="button"
                  onClick={() => setLang("python")}
                  className={`ca-mono cursor-pointer rounded-t-md border-2 border-b-0 border-[var(--ca-ink)] px-4 py-2 text-xs font-bold uppercase tracking-widest ${
                    lang === "python" ? "bg-[var(--ca-ink)] text-white" : "bg-[var(--ca-chrome)] text-[var(--ca-ink)]"
                  }`}
                >
                  Python (Pandas)
                </button>
              </div>

              <button
                type="button"
                onClick={handleCopy}
                className="ca-mono cursor-pointer border-2 border-[var(--ca-ink)] bg-white px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-[var(--ca-ink)] shadow-[2px_2px_0_var(--ca-ink)] transition-transform hover:-translate-y-0.5"
              >
                {copied ? "✓ Copied!" : "📋 Copy Code"}
              </button>
            </div>

            {/* Code Display Frame */}
            <div className="border-2 border-[var(--ca-ink)] bg-[var(--ca-ink)] p-5 text-white">
              <pre className="ca-mono overflow-x-auto text-xs leading-relaxed text-emerald-300 sm:text-sm">
                <code>{CODE_SNIPPETS[snippetKey][lang]}</code>
              </pre>
            </div>
          </section>

          {/* ========================================================
              WIDGET 3: STEAM ML PREDICTOR SIMULATOR
          ======================================================== */}
          <section className="ca-doodle-box border-[3px] border-[var(--ca-ink)] bg-[#f7f4ec] p-6 shadow-[8px_10px_0_var(--ca-ink)] sm:p-10">
            <span className="ca-mono text-xs font-bold uppercase tracking-widest text-[#2a8261]">
              Widget 03 · XGBoost Simulator
            </span>
            <h2 className="text-2xl font-bold tracking-tight text-[var(--ca-ink)] sm:text-3xl">
              Steam Game Success Predictor (Live Simulation)
            </h2>
            <p className="mt-2 text-sm text-[var(--ca-ink)]/75">
              Simulates the logic behind Project 01&apos;s XGBoost regressor trained on 26,564 games.
            </p>

            <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-2">
              {/* Sliders on Left */}
              <div className="space-y-6">
                <div>
                  <div className="flex justify-between text-xs font-bold uppercase tracking-wider">
                    <span>Base Price ($USD)</span>
                    <span className="ca-mono text-sm">${price.toFixed(2)}</span>
                  </div>
                  <input
                    type="range"
                    min="4.99"
                    max="69.99"
                    step="5"
                    value={price}
                    onChange={(e) => setPrice(parseFloat(e.target.value))}
                    className="mt-2 w-full cursor-pointer accent-[var(--ca-ink)]"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-xs font-bold uppercase tracking-wider">
                    <span>Positive Review Ratio (%)</span>
                    <span className="ca-mono text-sm">{score}%</span>
                  </div>
                  <input
                    type="range"
                    min="40"
                    max="98"
                    step="1"
                    value={score}
                    onChange={(e) => setScore(parseInt(e.target.value))}
                    className="mt-2 w-full cursor-pointer accent-[var(--ca-ink)]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider">
                    Primary Genre
                  </label>
                  <div className="mt-2 flex gap-2">
                    {(["Strategy", "RPG", "Action"] as const).map((g) => (
                      <button
                        key={g}
                        type="button"
                        onClick={() => setGenre(g)}
                        className={`ca-mono flex-1 cursor-pointer border-2 border-[var(--ca-ink)] py-2 text-xs font-bold uppercase tracking-wider ${
                          genre === g ? "bg-[var(--ca-blue)] text-white" : "bg-white text-[var(--ca-ink)]"
                        }`}
                      >
                        {g}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Reactive Predictions Output Card */}
              <div className="relative -rotate-1 border-2 border-[var(--ca-ink)] bg-[var(--ca-mint)] p-6 shadow-[4px_6px_0_var(--ca-ink)]">
                <span
                  aria-hidden="true"
                  className="absolute -top-2.5 left-10 h-5 w-20 -rotate-3 bg-white/70 shadow-sm"
                />
                <p className="ca-mono text-xs font-bold uppercase tracking-widest text-[var(--ca-ink)]/75">
                  ML Model Forecast
                </p>

                <div className="mt-4 space-y-3">
                  <div>
                    <span className="text-xs uppercase tracking-wider text-[var(--ca-ink)]/75">Estimated Owners:</span>
                    <p className="ca-display text-5xl font-bold tracking-tight text-[var(--ca-ink)] sm:text-6xl">
                      ~{estimatedOwners.toLocaleString()}
                    </p>
                  </div>

                  <div>
                    <span className="text-xs uppercase tracking-wider text-[var(--ca-ink)]/75">Est. Net Revenue (after platform cut):</span>
                    <p className="ca-mono text-2xl font-bold text-[#1e5a3f]">
                      ${predictedRevenue.toLocaleString()} USD
                    </p>
                  </div>

                  <div className="border-t border-[var(--ca-ink)]/20 pt-3">
                    <p className="ca-hand text-xl text-[var(--ca-ink)]/85">
                      {score > 85
                        ? "🔥 High probability of viral tier reception!"
                        : score > 70
                          ? "👍 Steady commercial performance expected."
                          : "⚠️ High churn risk below 70% positive reception."}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>

      <ContactSection surfaceClass="ca-grid" />
    </>
  );
}