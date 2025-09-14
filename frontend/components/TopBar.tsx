"use client"

import useSWR from "swr"
import { API } from "../lib/api"
import { useEffect, useState } from "react"
import { TrendingUp, Wifi, Users } from "lucide-react"

const fetcher = (url: string, token?: string) =>
  API.get(url, { headers: token ? { "x-token": token } : {} }).then((r) => r.data)

export default function TopBar({ token }: { token: string }) {
  const { data: assets } = useSWR("/api/assets", (u) => fetcher(u))
  const { data: wallet } = useSWR(["/api/wallet", token], ([u, t]) => fetcher(u, t), { refreshInterval: 5000 })

  const [symbol, setSymbol] = useState("EURUSD")

  // expose selected symbol via CustomEvent
  useEffect(() => {
    window.dispatchEvent(new CustomEvent("symbol:change", { detail: symbol }))
  }, [symbol])

  const assetsData = Array.isArray(assets) ? assets : []
  const walletBalance = wallet && typeof wallet === "object" && "balance" in wallet ? wallet.balance : undefined

  return (
    <div className="w-full flex items-center justify-between px-6 py-4 rounded-xl bg-card/80 backdrop-blur-xl border border-border/50 shadow-2xl animate-slide-up">
      {/* Left side: brand + status + symbol selector */}
      <div className="flex items-center gap-6">
        {/* Brand with glow effect */}
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center animate-pulse-glow">
            <TrendingUp className="w-5 h-5 text-primary" />
          </div>
          <div className="font-bold text-2xl bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent tracking-tight">
            Tg.Casino
          </div>
        </div>

        {/* Live status indicator */}
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20">
          <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
          <Wifi className="w-3 h-3 text-primary" />
          <span className="text-xs font-medium text-primary">LIVE</span>
        </div>

        {/* Top traders badges with hover effects */}
        <div className="flex items-center gap-2 text-xs">
          <Users className="w-4 h-4 text-muted-foreground" />
          {["SKICAT", "MSKI", "RetardedBrett", "BRAIN"].map((trader, index) => (
            <span
              key={trader}
              className={`px-3 py-1.5 rounded-full border transition-all duration-300 hover:scale-105 hover:shadow-lg cursor-pointer ${
                index === 0
                  ? "bg-chart-1/20 text-chart-1 border-chart-1/40 hover:bg-chart-1/30"
                  : index === 1
                    ? "bg-chart-2/20 text-chart-2 border-chart-2/40 hover:bg-chart-2/30"
                    : index === 2
                      ? "bg-chart-3/20 text-chart-3 border-chart-3/40 hover:bg-chart-3/30"
                      : "bg-chart-4/20 text-chart-4 border-chart-4/40 hover:bg-chart-4/30"
              }`}
            >
              {trader}
            </span>
          ))}
        </div>

        {/* Enhanced symbol selector */}
        <select
          className="px-4 py-2 rounded-lg bg-card border border-border text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all duration-200 hover:bg-card/80"
          value={symbol}
          onChange={(e) => setSymbol(e.target.value)}
        >
          {assetsData.map((a: any) => (
            <option key={a.symbol} value={a.symbol} className="bg-card text-foreground">
              {a.name}
            </option>
          ))}
        </select>
      </div>

      {/* Right side: wallet balance with enhanced styling */}
      <div className="flex items-center gap-4">
        <div className="text-sm text-muted-foreground">Portfolio Balance</div>
        <div className="px-4 py-2 rounded-lg bg-primary/10 border border-primary/20">
          <span className="text-lg font-bold text-primary">
            ${typeof walletBalance === "number" ? walletBalance.toFixed(2) : "—"}
          </span>
        </div>
      </div>
    </div>
  )
}
