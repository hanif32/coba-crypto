"use client"

import { useEffect, useState } from "react"
import useSWR from "swr"
import { API } from "../lib/api"
import { ArrowUp, ArrowDown, Zap, DollarSign, BarChart3, TrendingUp } from "lucide-react"

const fetcher = (url: string, token?: string) =>
  API.get(url, { headers: token ? { "x-token": token } : {} }).then((r) => r.data)

export default function OrderPanel({ token }: { token: string }) {
  const { data: prices } = useSWR("/api/prices", (u) => fetcher(u), { refreshInterval: 1000 })
  const [symbol, setSymbol] = useState("EURUSD")
  const [amount, setAmount] = useState(20)
  const [leverage, setLeverage] = useState(20)
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    function onSym(e: any) {
      setSymbol(e.detail)
    }
    window.addEventListener("symbol:change", onSym as any)
    return () => window.removeEventListener("symbol:change", onSym as any)
  }, [])

  const price =
    prices && typeof prices === "object" && "ticks" in prices && prices.ticks ? ((prices.ticks as any)[symbol] ?? 0) : 0

  async function place(side: "BUY" | "SELL") {
    setIsLoading(true)
    try {
      await API.post("/api/orders", { symbol, side, amount, price }, { headers: { "x-token": token } })
      alert(`${side} ${symbol} @ ${price} (Amount: $${amount}, Lev: ${leverage}x)`)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="p-6 rounded-xl bg-card/80 backdrop-blur-xl border border-border/50 shadow-2xl flex flex-col gap-6 animate-slide-up">
      {/* Enhanced Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center">
            <Zap className="w-4 h-4 text-primary" />
          </div>
          <div>
            <div className="text-lg font-semibold text-foreground">Quick Order</div>
            <div className="text-xs text-muted-foreground">{symbol}</div>
          </div>
        </div>
        <div className="px-3 py-1.5 text-xs rounded-full bg-primary/20 text-primary border border-primary/30 animate-pulse">
          LIVE
        </div>
      </div>

      {/* Enhanced Price Section */}
      <div className="grid grid-cols-2 gap-4 p-4 rounded-lg bg-background/30 border border-border/30">
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <DollarSign className="w-3 h-3" />
            <span>USD PRICE</span>
          </div>
          <div className="text-2xl font-bold text-foreground">${price?.toFixed?.(4) ?? "—"}</div>
        </div>
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <TrendingUp className="w-3 h-3" />
            <span>WETH %</span>
          </div>
          <div className="text-2xl font-bold text-chart-2">{((price / 1600) * 100).toFixed(2)}%</div>
        </div>
      </div>

      {/* Enhanced Market Info Grid */}
      <div className="grid grid-cols-2 gap-3">
        {[
          { label: "Liquidity", value: "$2.5M", icon: BarChart3, color: "text-chart-1" },
          { label: "FDV", value: "$16.2M", icon: TrendingUp, color: "text-chart-2" },
          { label: "Market Cap", value: "$16.2M", icon: DollarSign, color: "text-chart-3" },
          { label: "24h Change", value: "-13.56%", icon: ArrowDown, color: "text-chart-4" },
        ].map((item, index) => (
          <div
            key={item.label}
            className="p-3 rounded-lg bg-background/20 border border-border/20 hover:bg-background/30 transition-colors duration-200"
          >
            <div className="flex items-center gap-2 text-xs text-muted-foreground mb-1">
              <item.icon className="w-3 h-3" />
              <span>{item.label}</span>
            </div>
            <div className={`text-sm font-semibold ${item.color}`}>{item.value}</div>
          </div>
        ))}
      </div>

      {/* Divider */}
      <div className="border-t border-border/30" />

      {/* Enhanced Input Section */}
      <div className="space-y-4">
        <div className="space-y-2">
          <label className="flex items-center gap-2 text-sm font-medium text-foreground">
            <DollarSign className="w-4 h-4" />
            Amount (USD)
          </label>
          <input
            className="w-full px-4 py-3 rounded-lg bg-background/50 border border-border focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-foreground transition-all duration-200"
            type="number"
            min={1}
            value={amount}
            onChange={(e) => setAmount(Number(e.target.value))}
            placeholder="Enter amount..."
          />
        </div>

        <div className="space-y-2">
          <label className="flex items-center gap-2 text-sm font-medium text-foreground">
            <BarChart3 className="w-4 h-4" />
            Leverage
          </label>
          <select
            className="w-full px-4 py-3 rounded-lg bg-background/50 border border-border focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-foreground transition-all duration-200"
            value={leverage}
            onChange={(e) => setLeverage(Number(e.target.value))}
          >
            {[1, 2, 5, 10, 20, 50, 100].map((n) => (
              <option key={n} value={n} className="bg-card text-foreground">
                {n}x Leverage
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Enhanced Action Buttons */}
      <div className="grid grid-cols-2 gap-3">
        <button
          onClick={() => place("BUY")}
          disabled={isLoading}
          className="group relative px-6 py-4 rounded-lg font-semibold text-lg bg-chart-2 hover:bg-chart-2/90 text-white transition-all duration-200 hover:scale-105 hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
          <div className="relative flex items-center justify-center gap-2">
            <ArrowUp className="w-5 h-5" />
            {isLoading ? "Processing..." : "BUY"}
          </div>
        </button>
        <button
          onClick={() => place("SELL")}
          disabled={isLoading}
          className="group relative px-6 py-4 rounded-lg font-semibold text-lg bg-chart-4 hover:bg-chart-4/90 text-white transition-all duration-200 hover:scale-105 hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
          <div className="relative flex items-center justify-center gap-2">
            <ArrowDown className="w-5 h-5" />
            {isLoading ? "Processing..." : "SELL"}
          </div>
        </button>
      </div>

      {/* Risk disclaimer */}
      <div className="text-xs text-muted-foreground text-center p-2 rounded bg-background/20">
        ⚠️ Trading involves risk. Only invest what you can afford to lose.
      </div>
    </div>
  )
}
