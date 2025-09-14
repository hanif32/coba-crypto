"use client"

import useSWR from "swr"
import { API } from "../lib/api"
import { Clock, TrendingUp, TrendingDown, Activity } from "lucide-react"

const fetcher = (url: string, token?: string) =>
  API.get(url, { headers: token ? { "x-token": token } : {} }).then((r) => r.data)

export default function PositionsTable({ token }: { token: string }) {
  const { data } = useSWR(["/api/orders", token], ([u, t]) => fetcher(u, t), {
    refreshInterval: 3000,
  })

  const ordersData = Array.isArray(data) ? data : []

  return (
    <div className="p-6 rounded-xl bg-card/80 backdrop-blur-xl border border-border/50 shadow-2xl animate-fade-in">
      {/* Enhanced Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center">
            <Activity className="w-4 h-4 text-primary" />
          </div>
          <div>
            <div className="text-lg font-semibold text-foreground">Recent Orders</div>
            <div className="text-xs text-muted-foreground">Live trading activity</div>
          </div>
        </div>
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20">
          <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
          <span className="text-xs font-medium text-primary">Auto-refresh</span>
        </div>
      </div>

      {/* Enhanced Table */}
      <div className="overflow-hidden rounded-lg border border-border/30 bg-background/20">
        <table className="w-full text-sm">
          <thead className="bg-background/40 border-b border-border/30">
            <tr>
              <th className="text-left p-4 font-semibold text-muted-foreground">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  Time
                </div>
              </th>
              <th className="text-left p-4 font-semibold text-muted-foreground">Symbol</th>
              <th className="text-left p-4 font-semibold text-muted-foreground">Side</th>
              <th className="text-right p-4 font-semibold text-muted-foreground">Amount</th>
              <th className="text-right p-4 font-semibold text-muted-foreground">Price</th>
            </tr>
          </thead>
          <tbody>
            {ordersData.length > 0 ? (
              ordersData
                .slice()
                .reverse()
                .map((o: any, index: number) => (
                  <tr
                    key={o.id}
                    className="border-t border-border/20 hover:bg-background/30 transition-all duration-200 group animate-slide-up"
                    style={{ animationDelay: `${index * 50}ms` }}
                  >
                    <td className="p-4 text-foreground">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-primary/50" />
                        {new Date(o.time).toLocaleTimeString()}
                      </div>
                    </td>
                    <td className="p-4">
                      <div className="font-medium text-foreground group-hover:text-primary transition-colors duration-200">
                        {o.symbol}
                      </div>
                    </td>
                    <td className="p-4">
                      <div
                        className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-semibold ${
                          o.side === "BUY"
                            ? "bg-chart-2/20 text-chart-2 border border-chart-2/30"
                            : "bg-chart-4/20 text-chart-4 border border-chart-4/30"
                        }`}
                      >
                        {o.side === "BUY" ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                        {o.side}
                      </div>
                    </td>
                    <td className="p-4 text-right">
                      <div className="font-medium text-foreground">${o.amount}</div>
                    </td>
                    <td className="p-4 text-right">
                      <div className="font-mono text-foreground">{o.price}</div>
                    </td>
                  </tr>
                ))
            ) : (
              <tr>
                <td className="p-8 text-center text-muted-foreground" colSpan={5}>
                  <div className="flex flex-col items-center gap-2">
                    <Activity className="w-8 h-8 opacity-50" />
                    <div>No orders yet</div>
                    <div className="text-xs">Start trading to see your order history</div>
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Enhanced Footer Stats */}
      {ordersData.length > 0 && (
        <div className="flex items-center justify-between mt-4 pt-4 border-t border-border/30 text-xs text-muted-foreground">
          <div className="flex items-center gap-4">
            <span>Total Orders: {ordersData.length}</span>
            <span>•</span>
            <span>Last Updated: {new Date().toLocaleTimeString()}</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-chart-2 animate-pulse" />
            <span>Live Data</span>
          </div>
        </div>
      )}
    </div>
  )
}
