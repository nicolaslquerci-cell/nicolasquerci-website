import type { Locale } from "../i18n";

type View = "market" | "order" | "risk";

const sample = {
  market: { symbol: "AAPL", name: "Apple Inc.", price: "182,46", delta: "+1,82%", path: "M0 131 C38 120 48 139 77 112 S129 119 155 92 S205 107 234 78 S276 96 307 61 S348 74 380 40 S420 48 460 19" },
  order: { symbol: "MSFT", name: "Microsoft", price: "421,78", delta: "+0,94%", path: "M0 137 C37 136 60 118 91 124 S130 92 162 96 S208 76 238 85 S278 51 310 64 S352 32 382 46 S424 18 460 23" },
  risk: { symbol: "NVDA", name: "NVIDIA", price: "124,38", delta: "−0,68%", path: "M0 32 C32 35 56 59 91 48 S137 76 168 65 S210 89 240 78 S286 101 317 96 S353 111 383 105 S425 128 460 121" },
} as const;

const labels: Record<Locale, {
  demo: string; market: string; portfolio: string; amount: string; duration: string; risk: string; riskText: string;
  value: string; watchlist: string; direction: string; review: string; title: string;
}> = {
  pt: { demo: "PROTÓTIPO · DADOS ILUSTRATIVOS", market: "Mercado", portfolio: "Visão geral", amount: "Valor da operação", duration: "Prazo", risk: "Risco máximo", riskText: "O valor investido pode ser perdido integralmente.", value: "Saldo demonstrativo", watchlist: "Acompanhamento", direction: "Direção", review: "Revisar operação", title: "Uma decisão de cada vez." },
  en: { demo: "PROTOTYPE · SAMPLE DATA", market: "Market", portfolio: "Overview", amount: "Trade amount", duration: "Duration", risk: "Maximum risk", riskText: "The entire amount invested may be lost.", value: "Demo balance", watchlist: "Watchlist", direction: "Direction", review: "Review trade", title: "One decision at a time." },
  es: { demo: "PROTOTIPO · DATOS ILUSTRATIVOS", market: "Mercado", portfolio: "Resumen", amount: "Importe de la operación", duration: "Plazo", risk: "Riesgo máximo", riskText: "Se puede perder todo el importe invertido.", value: "Saldo de demostración", watchlist: "Seguimiento", direction: "Dirección", review: "Revisar operación", title: "Una decisión a la vez." },
  zh: { demo: "原型 · 示例数据", market: "市场", portfolio: "概览", amount: "交易金额", duration: "期限", risk: "最大风险", riskText: "投入的全部金额均可能损失。", value: "演示余额", watchlist: "关注列表", direction: "方向", review: "查看交易", title: "一次做出一个决定。" },
};

function Chart({ view, compact = false }: { view: View; compact?: boolean }) {
  const d = sample[view].path;
  return <svg className={`ventrix-chart${compact ? " is-compact" : ""}`} viewBox="0 0 460 170" role="img" aria-label="Gráfico ilustrativo de variação de preço">
    <defs><linearGradient id={`ventrix-fill-${view}`} x1="0" y1="0" x2="0" y2="1"><stop stopColor="#aaf9a3" stopOpacity=".3" /><stop offset="1" stopColor="#aaf9a3" stopOpacity="0" /></linearGradient></defs>
    <path d="M0 42H460M0 86H460M0 130H460" fill="none" stroke="#ffffff" strokeOpacity=".11" strokeDasharray="4 7" />
    <path d={`${d} L460 170 H0 Z`} fill={`url(#ventrix-fill-${view})`} />
    <path d={d} fill="none" stroke="#aaf9a3" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="460" cy={view === "market" ? 19 : view === "order" ? 23 : 121} r="5" fill="#aaf9a3" />
  </svg>;
}

export function VentrixPreview({ locale, view }: { locale: Locale; view: View }) {
  const t = labels[locale];
  const item = sample[view];
  return <div className={`ventrix-preview is-${view}`}>
    <div className="ventrix-preview-top"><img src="/ventrix-wordmark.svg" alt="Ventrix" /><span>{t.demo}</span></div>
    <div className="ventrix-preview-lead"><span>{t.title}</span><img src="/ventrix-symbol.svg" alt="" /></div>
    <div className="ventrix-preview-panel">
      <div className="ventrix-preview-panel-head"><div><small>{t.market} / {item.symbol}</small><strong>{item.name}</strong></div><span>{item.delta}</span></div>
      <div className="ventrix-preview-price">US$ {item.price}</div>
      <Chart view={view} compact />
      <div className="ventrix-preview-axis"><span>09:00</span><span>10:00</span><span>11:00</span><span>12:00</span></div>
    </div>
    <div className="ventrix-preview-bottom"><div><small>{view === "risk" ? t.risk : t.value}</small><strong>{view === "risk" ? "US$ 100,00" : "US$ 10.000,00"}</strong></div><div><small>{view === "order" ? t.duration : t.watchlist}</small><strong>{view === "order" ? "05 min" : "03 ativos"}</strong></div></div>
    <div className="ventrix-preview-foot"><span className="ventrix-preview-pulse" />{view === "risk" ? t.riskText : t.demo}</div>
  </div>;
}

export function VentrixTerminal({ locale }: { locale: Locale }) {
  const t = labels[locale];
  return <div className="ventrix-terminal" aria-label="Protótipo ilustrativo da interface Ventrix">
    <div className="ventrix-terminal-top"><img src="/ventrix-wordmark.svg" alt="Ventrix" /><span>{t.demo}</span><span className="ventrix-terminal-avatar">NQ</span></div>
    <div className="ventrix-terminal-body">
      <aside className="ventrix-terminal-rail" aria-hidden="true"><img src="/ventrix-symbol.svg" alt="" /><span className="is-active">▦</span><span>◌</span><span>▤</span><span>⚙</span></aside>
      <div className="ventrix-terminal-main"><div className="ventrix-terminal-heading"><div><small>{t.portfolio} / {t.market}</small><h3>{t.title}</h3></div><div><small>{t.value}</small><strong>US$ 10.000,00</strong></div></div>
        <div className="ventrix-market-card"><div className="ventrix-market-head"><div><span className="ventrix-asset-icon">A</span><div><strong>AAPL <small>· Apple Inc.</small></strong><span>NYSE · USD</span></div></div><div><strong>US$ 182,46</strong><span>+1,82% hoje</span></div></div><Chart view="market" /><div className="ventrix-chart-times"><span>09:00</span><span>10:00</span><span>11:00</span><span>12:00</span></div></div>
        <div className="ventrix-watch"><span>{t.watchlist}</span><span>MSFT <b>+0,94%</b></span><span>NVDA <b>−0,68%</b></span></div>
      </div>
      <aside className="ventrix-ticket"><span className="ventrix-ticket-kicker">{t.review}</span><h4>AAPL / USD</h4><div className="ventrix-ticket-field"><small>{t.amount}</small><strong>US$ 100,00</strong></div><div className="ventrix-ticket-field"><small>{t.duration}</small><strong>05 min</strong></div><div className="ventrix-ticket-directions"><span>{t.direction}</span><div><b>↗</b><b>↘</b></div></div><div className="ventrix-ticket-risk"><small>{t.risk}</small><strong>US$ 100,00</strong><p>{t.riskText}</p></div><div className="ventrix-ticket-action">{t.review} →</div></aside>
    </div>
  </div>;
}
