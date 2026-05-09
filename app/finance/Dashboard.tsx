"use client";

import { useState, useEffect, useCallback } from "react";
import {
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  ReferenceLine,
} from "recharts";

const HYSA = 10000;
const ADA_TOKENS = 24000;
const FIDELITY = 22884;

const EXPENSES = [
  { label: "Rent", amount: 1000, color: "#f85149" },
  { label: "Food", amount: 200, color: "#f59e0b" },
  { label: "Personal", amount: 300, color: "#a78bfa" },
  { label: "Memberships", amount: 100, color: "#38bdf8" },
  { label: "Gas", amount: 50, color: "#fb923c" },
];

const MONTHLY_INCOME = 4300;
const TOTAL_EXPENSES = EXPENSES.reduce((s, e) => s + e.amount, 0);
const MONTHLY_SURPLUS = MONTHLY_INCOME - TOTAL_EXPENSES;
const MONTHS_TO_DEC = 7;
const PROJECTED_SAVINGS = MONTHLY_SURPLUS * MONTHS_TO_DEC;

const HISTORICAL = [
  { date: "Nov '24", net: 34200 },
  { date: "Dec '24", net: 35100 },
  { date: "Jan '25", net: 36400 },
  { date: "Feb '25", net: 37800 },
  { date: "Mar '25", net: 36900 },
  { date: "Apr '25", net: 38200 },
  { date: "May '25", net: 37500 },
  { date: "Jun '25", net: 39100 },
  { date: "Jul '25", net: 40300 },
  { date: "Aug '25", net: 38700 },
  { date: "Sep '25", net: 39500 },
  { date: "Oct '25", net: 41200 },
  { date: "Nov '25", net: 40800 },
  { date: "Dec '25", net: 42100 },
  { date: "Jan '26", net: 40500 },
  { date: "Feb '26", net: 39200 },
  { date: "Mar '26", net: 38900 },
  { date: "Apr '26", net: 39800 },
];

const fmt = (n: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(n);

const fmtSmall = (n: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 4,
    maximumFractionDigits: 4,
  }).format(n);

interface TooltipProps {
  active?: boolean;
  payload?: Array<{ color: string; dataKey: string; value: number }>;
  label?: string;
}

const CustomTooltip = ({ active, payload, label }: TooltipProps) => {
  if (active && payload && payload.length) {
    return (
      <div
        style={{
          background: "#161b22",
          border: "1px solid #00ff8833",
          padding: "8px 14px",
          borderRadius: 4,
          fontFamily: "monospace",
        }}
      >
        <div style={{ color: "#8b949e", fontSize: 11, marginBottom: 4 }}>
          {label}
        </div>
        {payload.map(
          (p, i) =>
            p.value && (
              <div
                key={i}
                style={{ color: p.color, fontSize: 13, fontWeight: 700 }}
              >
                {p.dataKey === "net" ? "ACTUAL" : "PROJECTED"}: {fmt(p.value)}
              </div>
            )
        )}
      </div>
    );
  }
  return null;
};

export default function Dashboard() {
  const [adaPrice, setAdaPrice] = useState(0.261);
  const [adaChange, setAdaChange] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);
  const [stale, setStale] = useState(false);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);
  const [error, setError] = useState(false);
  const [now, setNow] = useState(new Date());
  const [activeTab, setActiveTab] = useState("overview");

  const fetchAda = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch(
        "https://api.coingecko.com/api/v3/simple/price?ids=cardano&vs_currencies=usd&include_24hr_change=true"
      );
      if (!res.ok) throw new Error("fetch failed");
      const data = await res.json();
      setAdaPrice(data.cardano.usd);
      setAdaChange(data.cardano.usd_24h_change);
      setLastUpdated(new Date());
      setStale(false);
      setError(false);
    } catch {
      setStale(true);
      setError(true);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchAda();
    const iv = setInterval(fetchAda, 60000);
    return () => clearInterval(iv);
  }, [fetchAda]);

  useEffect(() => {
    const iv = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(iv);
  }, []);

  const cardanoValue = ADA_TOKENS * adaPrice;
  const netWorth = HYSA + cardanoValue + FIDELITY;
  const projectedDec = netWorth + PROJECTED_SAVINGS;

  const refPaycheck = new Date("2026-05-02");
  const msPerCycle = 14 * 24 * 60 * 60 * 1000;
  const cyclesPassed = Math.ceil((now.getTime() - refPaycheck.getTime()) / msPerCycle);
  const nextPaycheck = new Date(refPaycheck.getTime() + cyclesPassed * msPerCycle);
  const daysToPaycheck = Math.ceil(
    (nextPaycheck.getTime() - now.getTime()) / (1000 * 60 * 60 * 24)
  );

  const allocation = [
    { name: "HYSA", value: HYSA, color: "#00ff88" },
    { name: "Cardano", value: cardanoValue, color: "#f59e0b" },
    { name: "Fidelity IRA", value: FIDELITY, color: "#38bdf8" },
  ];

  const projectionMonths = [
    "May '26",
    "Jun '26",
    "Jul '26",
    "Aug '26",
    "Sep '26",
    "Oct '26",
    "Nov '26",
    "Dec '26",
  ];
  const projectionData = projectionMonths.map((m, i) => ({
    date: m,
    projected: Math.round(netWorth + MONTHLY_SURPLUS * (i + 1)),
  }));

  const chartData = [
    ...HISTORICAL,
    { date: "May '26", net: Math.round(netWorth), projected: Math.round(netWorth) },
    ...projectionData.slice(1).map((p) => ({ date: p.date, projected: p.projected })),
  ];

  const tabStyle = (tab: string): React.CSSProperties => ({
    background: "transparent",
    border: "none",
    borderBottom:
      activeTab === tab ? "2px solid #00ff88" : "2px solid transparent",
    color: activeTab === tab ? "#00ff88" : "#8b949e",
    padding: "8px 16px",
    cursor: "pointer",
    fontFamily: "inherit",
    fontSize: 11,
    letterSpacing: 1.5,
  });

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#0d0f14",
        color: "#e6edf3",
        fontFamily: "'IBM Plex Mono', monospace",
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@300;400;500;600;700&display=swap');
        @keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.3; } }
        * { box-sizing: border-box; }
      `}</style>

      {/* Header */}
      <div
        style={{
          borderBottom: "1px solid #21262d",
          padding: "14px 28px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          background: "#0d0f14",
          position: "sticky",
          top: 0,
          zIndex: 100,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <span
            style={{ color: "#00ff88", fontSize: 18, fontWeight: 700, letterSpacing: 2 }}
          >
            ▸ FINTERM
          </span>
          <span style={{ color: "#30363d", fontSize: 12 }}>v2.6.2</span>
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 16,
            fontSize: 11,
            color: "#8b949e",
          }}
        >
          {loading && (
            <span
              style={{
                color: "#f59e0b",
                display: "flex",
                alignItems: "center",
                gap: 5,
              }}
            >
              <span
                style={{
                  display: "inline-block",
                  width: 8,
                  height: 8,
                  borderRadius: "50%",
                  background: "#f59e0b",
                  animation: "pulse 1s infinite",
                }}
              />
              SYNCING
            </span>
          )}
          {stale && <span style={{ color: "#f59e0b" }}>⚠ STALE</span>}
          {lastUpdated && !loading && (
            <span>UPDATED {lastUpdated.toLocaleTimeString()}</span>
          )}
          <span style={{ color: "#30363d" }}>|</span>
          <span>{now.toLocaleTimeString()}</span>
          <button
            onClick={fetchAda}
            style={{
              background: "transparent",
              border: "1px solid #30363d",
              color: "#8b949e",
              padding: "3px 10px",
              borderRadius: 3,
              cursor: "pointer",
              fontFamily: "inherit",
              fontSize: 10,
              letterSpacing: 1,
            }}
          >
            ↺ REFRESH
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div
        style={{
          borderBottom: "1px solid #21262d",
          padding: "0 28px",
          display: "flex",
          gap: 4,
        }}
      >
        <button style={tabStyle("overview")} onClick={() => setActiveTab("overview")}>
          OVERVIEW
        </button>
        <button style={tabStyle("budget")} onClick={() => setActiveTab("budget")}>
          BUDGET
        </button>
        <button
          style={tabStyle("projection")}
          onClick={() => setActiveTab("projection")}
        >
          PROJECTION
        </button>
      </div>

      <div style={{ padding: "24px 28px", maxWidth: 1400, margin: "0 auto" }}>
        {/* Net Worth Hero */}
        <div
          style={{
            background: "linear-gradient(135deg, #161b22 0%, #0d1117 100%)",
            border: "1px solid #00ff8820",
            borderRadius: 8,
            padding: "28px 36px",
            marginBottom: 20,
            position: "relative",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              position: "absolute",
              top: 0,
              right: 0,
              width: 300,
              height: 300,
              background: "radial-gradient(circle, #00ff8808 0%, transparent 70%)",
              pointerEvents: "none",
            }}
          />
          <div
            style={{
              display: "flex",
              alignItems: "flex-start",
              justifyContent: "space-between",
              flexWrap: "wrap",
              gap: 20,
            }}
          >
            <div>
              <div
                style={{
                  fontSize: 11,
                  color: "#8b949e",
                  letterSpacing: 2,
                  marginBottom: 8,
                }}
              >
                TOTAL NET WORTH
              </div>
              <div
                style={{
                  fontSize: 52,
                  fontWeight: 700,
                  color: "#00ff88",
                  letterSpacing: -1,
                  lineHeight: 1,
                }}
              >
                {fmt(netWorth)}
              </div>
              <div style={{ marginTop: 10, fontSize: 11, color: "#8b949e" }}>
                Live as of {lastUpdated ? lastUpdated.toLocaleString() : "—"}
              </div>
            </div>
            <div style={{ textAlign: "right" }}>
              <div
                style={{
                  fontSize: 11,
                  color: "#8b949e",
                  letterSpacing: 2,
                  marginBottom: 8,
                }}
              >
                DEC &apos;26 PROJECTION
              </div>
              <div
                style={{
                  fontSize: 36,
                  fontWeight: 700,
                  color: "#a78bfa",
                  letterSpacing: -1,
                  lineHeight: 1,
                }}
              >
                {fmt(projectedDec)}
              </div>
              <div style={{ marginTop: 10, fontSize: 11, color: "#8b949e" }}>
                +{fmt(PROJECTED_SAVINGS)} IN SAVINGS
              </div>
            </div>
          </div>
          <div style={{ marginTop: 20 }}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                fontSize: 10,
                color: "#8b949e",
                marginBottom: 6,
              }}
            >
              <span>TODAY</span>
              <span>{((netWorth / projectedDec) * 100).toFixed(0)}% TO DEC GOAL</span>
              <span>DEC &apos;26</span>
            </div>
            <div style={{ height: 4, background: "#21262d", borderRadius: 2 }}>
              <div
                style={{
                  height: 4,
                  background: "linear-gradient(90deg, #00ff88, #a78bfa)",
                  width: `${(netWorth / projectedDec) * 100}%`,
                  borderRadius: 2,
                }}
              />
            </div>
          </div>
        </div>

        {/* Overview Tab */}
        {activeTab === "overview" && (
          <>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr 1fr",
                gap: 14,
                marginBottom: 20,
              }}
            >
              {/* HYSA */}
              <div
                style={{
                  background: "#161b22",
                  border: "1px solid #21262d",
                  borderRadius: 8,
                  padding: "20px 24px",
                }}
              >
                <div
                  style={{
                    fontSize: 10,
                    color: "#8b949e",
                    letterSpacing: 2,
                    marginBottom: 12,
                  }}
                >
                  WEALTHFRONT HYSA
                </div>
                <div style={{ fontSize: 28, fontWeight: 700, color: "#00ff88" }}>
                  {fmt(HYSA)}
                </div>
                <div style={{ marginTop: 8, fontSize: 11, color: "#8b949e" }}>
                  4.50% APY · FDIC INSURED
                </div>
                <div
                  style={{ marginTop: 12, height: 2, background: "#21262d", borderRadius: 1 }}
                >
                  <div
                    style={{
                      height: 2,
                      background: "#00ff88",
                      width: `${(HYSA / netWorth) * 100}%`,
                      borderRadius: 1,
                    }}
                  />
                </div>
                <div style={{ marginTop: 6, fontSize: 10, color: "#30363d" }}>
                  {((HYSA / netWorth) * 100).toFixed(1)}% of portfolio
                </div>
              </div>

              {/* Cardano */}
              <div
                style={{
                  background: "#161b22",
                  border: "1px solid #21262d",
                  borderRadius: 8,
                  padding: "20px 24px",
                  position: "relative",
                }}
              >
                {error && (
                  <div
                    style={{
                      position: "absolute",
                      top: 10,
                      right: 14,
                      fontSize: 9,
                      color: "#f59e0b",
                    }}
                  >
                    ⚠ STALE PRICE
                  </div>
                )}
                <div
                  style={{
                    fontSize: 10,
                    color: "#8b949e",
                    letterSpacing: 2,
                    marginBottom: 12,
                  }}
                >
                  CARDANO · 24,000 ADA
                </div>
                <div style={{ fontSize: 28, fontWeight: 700, color: "#f59e0b" }}>
                  {fmt(cardanoValue)}
                </div>
                <div
                  style={{ marginTop: 8, display: "flex", gap: 16, fontSize: 11 }}
                >
                  <span style={{ color: "#8b949e" }}>{fmtSmall(adaPrice)}/ADA</span>
                  {adaChange !== null && (
                    <span style={{ color: adaChange >= 0 ? "#00ff88" : "#f85149" }}>
                      {adaChange >= 0 ? "▲" : "▼"} {Math.abs(adaChange).toFixed(2)}%
                      24H
                    </span>
                  )}
                </div>
                <div
                  style={{ marginTop: 12, height: 2, background: "#21262d", borderRadius: 1 }}
                >
                  <div
                    style={{
                      height: 2,
                      background: "#f59e0b",
                      width: `${(cardanoValue / netWorth) * 100}%`,
                      borderRadius: 1,
                    }}
                  />
                </div>
                <div style={{ marginTop: 6, fontSize: 10, color: "#30363d" }}>
                  {((cardanoValue / netWorth) * 100).toFixed(1)}% of portfolio
                </div>
              </div>

              {/* Fidelity */}
              <div
                style={{
                  background: "#161b22",
                  border: "1px solid #21262d",
                  borderRadius: 8,
                  padding: "20px 24px",
                }}
              >
                <div
                  style={{
                    fontSize: 10,
                    color: "#8b949e",
                    letterSpacing: 2,
                    marginBottom: 12,
                  }}
                >
                  FIDELITY ROTH IRA · FFLEX
                </div>
                <div style={{ fontSize: 28, fontWeight: 700, color: "#38bdf8" }}>
                  {fmt(FIDELITY)}
                </div>
                <div style={{ marginTop: 8, fontSize: 11, color: "#8b949e" }}>
                  968.022 SHARES · MARKET HOURS ONLY
                </div>
                <div
                  style={{ marginTop: 12, height: 2, background: "#21262d", borderRadius: 1 }}
                >
                  <div
                    style={{
                      height: 2,
                      background: "#38bdf8",
                      width: `${(FIDELITY / netWorth) * 100}%`,
                      borderRadius: 1,
                    }}
                  />
                </div>
                <div style={{ marginTop: 6, fontSize: 10, color: "#30363d" }}>
                  {((FIDELITY / netWorth) * 100).toFixed(1)}% of portfolio
                </div>
              </div>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "2fr 1fr",
                gap: 14,
                marginBottom: 20,
              }}
            >
              {/* Net Worth Chart */}
              <div
                style={{
                  background: "#161b22",
                  border: "1px solid #21262d",
                  borderRadius: 8,
                  padding: "20px 24px",
                }}
              >
                <div
                  style={{
                    fontSize: 10,
                    color: "#8b949e",
                    letterSpacing: 2,
                    marginBottom: 20,
                  }}
                >
                  NET WORTH TREND + DEC PROJECTION
                </div>
                <ResponsiveContainer width="100%" height={200}>
                  <LineChart
                    data={chartData}
                    margin={{ top: 5, right: 10, left: 0, bottom: 5 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" stroke="#21262d" />
                    <XAxis
                      dataKey="date"
                      tick={{
                        fill: "#8b949e",
                        fontSize: 9,
                        fontFamily: "monospace",
                      }}
                      axisLine={false}
                      tickLine={false}
                    />
                    <YAxis
                      tick={{
                        fill: "#8b949e",
                        fontSize: 9,
                        fontFamily: "monospace",
                      }}
                      axisLine={false}
                      tickLine={false}
                      tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`}
                    />
                    <Tooltip content={<CustomTooltip />} />
                    <ReferenceLine
                      y={projectedDec}
                      stroke="#a78bfa"
                      strokeDasharray="4 4"
                      label={{
                        value: "DEC GOAL",
                        fill: "#a78bfa",
                        fontSize: 9,
                        fontFamily: "monospace",
                        position: "insideTopRight",
                      }}
                    />
                    <Line
                      type="monotone"
                      dataKey="net"
                      stroke="#00ff88"
                      strokeWidth={2}
                      dot={false}
                      activeDot={{ r: 4, fill: "#00ff88" }}
                    />
                    <Line
                      type="monotone"
                      dataKey="projected"
                      stroke="#a78bfa"
                      strokeWidth={2}
                      strokeDasharray="5 4"
                      dot={false}
                      activeDot={{ r: 4, fill: "#a78bfa" }}
                      connectNulls={false}
                    />
                  </LineChart>
                </ResponsiveContainer>
                <div style={{ display: "flex", gap: 20, marginTop: 10, fontSize: 10 }}>
                  <span style={{ color: "#00ff88" }}>— ACTUAL</span>
                  <span style={{ color: "#a78bfa" }}>- - PROJECTED</span>
                </div>
              </div>

              {/* Allocation Pie */}
              <div
                style={{
                  background: "#161b22",
                  border: "1px solid #21262d",
                  borderRadius: 8,
                  padding: "20px 24px",
                }}
              >
                <div
                  style={{
                    fontSize: 10,
                    color: "#8b949e",
                    letterSpacing: 2,
                    marginBottom: 12,
                  }}
                >
                  ALLOCATION
                </div>
                <ResponsiveContainer width="100%" height={160}>
                  <PieChart>
                    <Pie
                      data={allocation}
                      cx="50%"
                      cy="50%"
                      innerRadius={50}
                      outerRadius={75}
                      dataKey="value"
                      strokeWidth={0}
                    >
                      {allocation.map((entry, i) => (
                        <Cell key={i} fill={entry.color} opacity={0.9} />
                      ))}
                    </Pie>
                  </PieChart>
                </ResponsiveContainer>
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: 6,
                    marginTop: 8,
                  }}
                >
                  {allocation.map((a) => (
                    <div
                      key={a.name}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        fontSize: 11,
                      }}
                    >
                      <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
                        <span
                          style={{
                            display: "inline-block",
                            width: 8,
                            height: 8,
                            borderRadius: 2,
                            background: a.color,
                          }}
                        />
                        <span style={{ color: "#8b949e" }}>{a.name}</span>
                      </div>
                      <span style={{ color: a.color }}>
                        {((a.value / netWorth) * 100).toFixed(1)}%
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
              {/* Income Tracker */}
              <div
                style={{
                  background: "#161b22",
                  border: "1px solid #21262d",
                  borderRadius: 8,
                  padding: "20px 24px",
                }}
              >
                <div
                  style={{
                    fontSize: 10,
                    color: "#8b949e",
                    letterSpacing: 2,
                    marginBottom: 16,
                  }}
                >
                  INCOME TRACKER
                </div>
                <div
                  style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}
                >
                  {[
                    {
                      label: "NEXT PAYCHECK",
                      value: `${daysToPaycheck}d`,
                      sub: nextPaycheck.toLocaleDateString(),
                      color: "#00ff88",
                    },
                    {
                      label: "BI-WEEKLY (NET)",
                      value: "$2,150",
                      sub: "AVG $2,000–2,300",
                      color: "#e6edf3",
                    },
                    {
                      label: "MONTHLY EST.",
                      value: "$4,300",
                      sub: "2× BI-WEEKLY",
                      color: "#e6edf3",
                    },
                    {
                      label: "ANNUAL EST.",
                      value: "$55,900",
                      sub: "26 PAY PERIODS",
                      color: "#e6edf3",
                    },
                  ].map((item) => (
                    <div key={item.label}>
                      <div style={{ fontSize: 10, color: "#8b949e", marginBottom: 6 }}>
                        {item.label}
                      </div>
                      <div
                        style={{ fontSize: 22, fontWeight: 700, color: item.color }}
                      >
                        {item.value}
                      </div>
                      <div style={{ fontSize: 10, color: "#30363d", marginTop: 4 }}>
                        {item.sub}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Cardano Tracker */}
              <div
                style={{
                  background: "#161b22",
                  border: "1px solid #21262d",
                  borderRadius: 8,
                  padding: "20px 24px",
                }}
              >
                <div
                  style={{
                    fontSize: 10,
                    color: "#8b949e",
                    letterSpacing: 2,
                    marginBottom: 16,
                  }}
                >
                  CARDANO TRACKER
                </div>
                <div
                  style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}
                >
                  <div>
                    <div style={{ fontSize: 10, color: "#8b949e", marginBottom: 6 }}>
                      ADA/USD
                    </div>
                    <div style={{ fontSize: 22, fontWeight: 700, color: "#f59e0b" }}>
                      {adaPrice.toFixed(4)}
                    </div>
                    {adaChange !== null && (
                      <div
                        style={{
                          fontSize: 11,
                          color: adaChange >= 0 ? "#00ff88" : "#f85149",
                          marginTop: 4,
                        }}
                      >
                        {adaChange >= 0 ? "▲" : "▼"} {Math.abs(adaChange).toFixed(2)}%
                        24H
                      </div>
                    )}
                  </div>
                  <div>
                    <div style={{ fontSize: 10, color: "#8b949e", marginBottom: 6 }}>
                      HOLDINGS
                    </div>
                    <div style={{ fontSize: 22, fontWeight: 700, color: "#e6edf3" }}>
                      24,000
                    </div>
                    <div style={{ fontSize: 10, color: "#30363d", marginTop: 4 }}>
                      ADA TOKENS
                    </div>
                  </div>
                  <div>
                    <div style={{ fontSize: 10, color: "#8b949e", marginBottom: 6 }}>
                      TOTAL VALUE
                    </div>
                    <div style={{ fontSize: 22, fontWeight: 700, color: "#f59e0b" }}>
                      {fmt(cardanoValue)}
                    </div>
                    <div style={{ fontSize: 10, color: "#30363d", marginTop: 4 }}>
                      LIVE PRICE
                    </div>
                  </div>
                  <div>
                    <div style={{ fontSize: 10, color: "#8b949e", marginBottom: 6 }}>
                      BREAK-EVEN
                    </div>
                    <div style={{ fontSize: 22, fontWeight: 700, color: "#e6edf3" }}>
                      $0.2500
                    </div>
                    <div
                      style={{
                        fontSize: 10,
                        color: adaPrice >= 0.25 ? "#00ff88" : "#f85149",
                        marginTop: 4,
                      }}
                    >
                      {adaPrice >= 0.25 ? "▲ ABOVE" : "▼ BELOW"} TARGET
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </>
        )}

        {/* Budget Tab */}
        {activeTab === "budget" && (
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
            <div
              style={{
                background: "#161b22",
                border: "1px solid #21262d",
                borderRadius: 8,
                padding: "24px",
              }}
            >
              <div
                style={{
                  fontSize: 10,
                  color: "#8b949e",
                  letterSpacing: 2,
                  marginBottom: 20,
                }}
              >
                MONTHLY EXPENSES
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                {EXPENSES.map((e) => (
                  <div key={e.label}>
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        fontSize: 11,
                        marginBottom: 6,
                      }}
                    >
                      <span style={{ color: "#8b949e" }}>
                        {e.label.toUpperCase()}
                      </span>
                      <span style={{ color: e.color, fontWeight: 600 }}>
                        {fmt(e.amount)}
                      </span>
                    </div>
                    <div
                      style={{ height: 3, background: "#21262d", borderRadius: 2 }}
                    >
                      <div
                        style={{
                          height: 3,
                          background: e.color,
                          width: `${(e.amount / MONTHLY_INCOME) * 100}%`,
                          borderRadius: 2,
                        }}
                      />
                    </div>
                    <div style={{ fontSize: 9, color: "#30363d", marginTop: 4 }}>
                      {((e.amount / MONTHLY_INCOME) * 100).toFixed(1)}% of income
                    </div>
                  </div>
                ))}
                <div style={{ borderTop: "1px solid #21262d", paddingTop: 14 }}>
                  <div
                    style={{ display: "flex", justifyContent: "space-between", fontSize: 12 }}
                  >
                    <span style={{ color: "#8b949e" }}>TOTAL EXPENSES</span>
                    <span style={{ color: "#f85149", fontWeight: 700 }}>
                      {fmt(TOTAL_EXPENSES)}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              {/* Cash Flow */}
              <div
                style={{
                  background: "#161b22",
                  border: "1px solid #21262d",
                  borderRadius: 8,
                  padding: "24px",
                }}
              >
                <div
                  style={{
                    fontSize: 10,
                    color: "#8b949e",
                    letterSpacing: 2,
                    marginBottom: 16,
                  }}
                >
                  MONTHLY CASH FLOW
                </div>
                <div
                  style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12 }}
                >
                  <div>
                    <div style={{ fontSize: 10, color: "#8b949e", marginBottom: 6 }}>
                      INCOME
                    </div>
                    <div style={{ fontSize: 24, fontWeight: 700, color: "#00ff88" }}>
                      {fmt(MONTHLY_INCOME)}
                    </div>
                  </div>
                  <div>
                    <div style={{ fontSize: 10, color: "#8b949e", marginBottom: 6 }}>
                      EXPENSES
                    </div>
                    <div style={{ fontSize: 24, fontWeight: 700, color: "#f85149" }}>
                      {fmt(TOTAL_EXPENSES)}
                    </div>
                  </div>
                  <div>
                    <div style={{ fontSize: 10, color: "#8b949e", marginBottom: 6 }}>
                      SURPLUS
                    </div>
                    <div style={{ fontSize: 24, fontWeight: 700, color: "#a78bfa" }}>
                      {fmt(MONTHLY_SURPLUS)}
                    </div>
                  </div>
                </div>
                <div style={{ marginTop: 16 }}>
                  <div style={{ fontSize: 10, color: "#8b949e", marginBottom: 6 }}>
                    SAVINGS RATE
                  </div>
                  <div style={{ height: 6, background: "#21262d", borderRadius: 3 }}>
                    <div
                      style={{
                        height: 6,
                        background: "linear-gradient(90deg, #a78bfa, #00ff88)",
                        width: `${(MONTHLY_SURPLUS / MONTHLY_INCOME) * 100}%`,
                        borderRadius: 3,
                      }}
                    />
                  </div>
                  <div
                    style={{
                      fontSize: 11,
                      color: "#a78bfa",
                      marginTop: 6,
                      fontWeight: 600,
                    }}
                  >
                    {((MONTHLY_SURPLUS / MONTHLY_INCOME) * 100).toFixed(1)}% SAVED
                    MONTHLY
                  </div>
                </div>
              </div>

              {/* Savings Milestones */}
              <div
                style={{
                  background: "#161b22",
                  border: "1px solid #21262d",
                  borderRadius: 8,
                  padding: "24px",
                }}
              >
                <div
                  style={{
                    fontSize: 10,
                    color: "#8b949e",
                    letterSpacing: 2,
                    marginBottom: 16,
                  }}
                >
                  SAVINGS MILESTONES
                </div>
                {[1, 3, 6, 12].map((months) => {
                  const saved = netWorth + MONTHLY_SURPLUS * months;
                  const date = new Date(now);
                  date.setMonth(date.getMonth() + months);
                  return (
                    <div
                      key={months}
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        padding: "8px 0",
                        borderBottom: "1px solid #21262d",
                      }}
                    >
                      <span style={{ fontSize: 10, color: "#8b949e" }}>
                        {date
                          .toLocaleString("default", { month: "short", year: "2-digit" })
                          .toUpperCase()}
                      </span>
                      <span
                        style={{
                          fontSize: 13,
                          fontWeight: 600,
                          color:
                            months <= MONTHS_TO_DEC ? "#a78bfa" : "#e6edf3",
                        }}
                      >
                        {fmt(saved)}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* Projection Tab */}
        {activeTab === "projection" && (
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <div
              style={{
                background: "#161b22",
                border: "1px solid #21262d",
                borderRadius: 8,
                padding: "24px",
              }}
            >
              <div
                style={{
                  fontSize: 10,
                  color: "#8b949e",
                  letterSpacing: 2,
                  marginBottom: 20,
                }}
              >
                NET WORTH TRAJECTORY · MAY → DEC 2026
              </div>
              <ResponsiveContainer width="100%" height={260}>
                <LineChart
                  data={projectionData}
                  margin={{ top: 5, right: 20, left: 0, bottom: 5 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="#21262d" />
                  <XAxis
                    dataKey="date"
                    tick={{
                      fill: "#8b949e",
                      fontSize: 10,
                      fontFamily: "monospace",
                    }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    tick={{
                      fill: "#8b949e",
                      fontSize: 10,
                      fontFamily: "monospace",
                    }}
                    axisLine={false}
                    tickLine={false}
                    tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`}
                  />
                  <Tooltip content={<CustomTooltip />} />
                  <ReferenceLine
                    y={projectedDec}
                    stroke="#a78bfa"
                    strokeDasharray="4 4"
                  />
                  <Line
                    type="monotone"
                    dataKey="projected"
                    stroke="#a78bfa"
                    strokeWidth={2.5}
                    dot={{ fill: "#a78bfa", r: 4 }}
                    activeDot={{ r: 6 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>

            {/* ADA Scenarios */}
            <div
              style={{
                background: "#161b22",
                border: "1px solid #21262d",
                borderRadius: 8,
                padding: "24px",
              }}
            >
              <div
                style={{
                  fontSize: 10,
                  color: "#8b949e",
                  letterSpacing: 2,
                  marginBottom: 16,
                }}
              >
                DEC &apos;26 SCENARIOS · ADA PRICE IMPACT
              </div>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(4, 1fr)",
                  gap: 12,
                }}
              >
                {[
                  { label: "BEAR", price: 0.2, color: "#f85149" },
                  { label: "FLAT", price: adaPrice, color: "#8b949e" },
                  { label: "BULL", price: 0.5, color: "#00ff88" },
                  { label: "MOON", price: 1.0, color: "#f59e0b" },
                ].map((s) => {
                  const adaVal = ADA_TOKENS * s.price;
                  const nw = HYSA + adaVal + FIDELITY + PROJECTED_SAVINGS;
                  return (
                    <div
                      key={s.label}
                      style={{
                        background: "#0d1117",
                        border: `1px solid ${s.color}22`,
                        borderRadius: 6,
                        padding: "16px",
                      }}
                    >
                      <div
                        style={{
                          fontSize: 10,
                          color: s.color,
                          letterSpacing: 2,
                          marginBottom: 8,
                        }}
                      >
                        {s.label}
                      </div>
                      <div style={{ fontSize: 11, color: "#8b949e", marginBottom: 4 }}>
                        ADA @ ${s.price.toFixed(2)}
                      </div>
                      <div style={{ fontSize: 20, fontWeight: 700, color: s.color }}>
                        {fmt(nw)}
                      </div>
                      <div style={{ fontSize: 10, color: "#30363d", marginTop: 6 }}>
                        {nw > netWorth ? "+" : ""}
                        {fmt(nw - netWorth)} from today
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        <div
          style={{
            marginTop: 20,
            textAlign: "center",
            fontSize: 10,
            color: "#30363d",
            letterSpacing: 1,
          }}
        >
          FINTERM · PERSONAL FINANCE TERMINAL · DATA REFRESHES EVERY 60S · NOT
          FINANCIAL ADVICE
        </div>
      </div>
    </div>
  );
}
