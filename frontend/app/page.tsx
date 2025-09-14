"use client"

import { useEffect, useState } from "react"
import TopBar from "../components/TopBar"
import TickerChart from "../components/TickerChart"
import OrderPanel from "../components/OrderPanel"
import PositionsTable from "../components/PositionsTable"

export default function HomePage() {
  const [token, setToken] = useState<string>("")

  useEffect(() => {
    const storedToken = localStorage.getItem("token") || "demo-token-123"
    setToken(storedToken)
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-background/80">
      {/* Background pattern */}
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(99,102,241,0.1),transparent_50%)] pointer-events-none" />

      <main className="relative p-6 space-y-6 max-w-7xl mx-auto">
        {/* Top Bar */}
        <TopBar token={token} />

        {/* Main Trading Interface */}
        <div className="grid xl:grid-cols-[2.5fr_1fr] gap-6">
          {/* Chart Section */}
          <div className="space-y-6">
            <TickerChart />
          </div>

          {/* Order Panel */}
          <div className="space-y-6">
            <OrderPanel token={token} />
          </div>
        </div>

        {/* Positions Table */}
        <PositionsTable token={token} />

        {/* Enhanced Status Footer */}
        <div className="flex justify-between items-center text-sm text-muted-foreground p-4 rounded-lg bg-card/30 border border-border/20">
          <div className="flex items-center space-x-6">
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-chart-2 rounded-full animate-pulse" />
              <span>Market Open</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-primary rounded-full animate-pulse" />
              <span>Real-time Data</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-chart-3 rounded-full animate-pulse" />
              <span>WebSocket Connected</span>
            </div>
          </div>
          <div className="text-xs opacity-60">Tg.Casino Trading Platform • Demo Environment</div>
        </div>
      </main>
    </div>
  )
}
