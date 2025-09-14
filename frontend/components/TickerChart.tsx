"use client"

import { ComposedChart, XAxis, YAxis, Tooltip, ResponsiveContainer, Bar, Customized, CartesianGrid } from "recharts"
import { TrendingUp, TrendingDown, Activity } from "lucide-react"

// Enhanced mock data with more realistic trading patterns
const mockData = [
  { date: "08:00", open: 0.000152, high: 0.0001545, low: 0.000148, close: 0.00015, volume: 600000 },
  { date: "08:15", open: 0.00015, high: 0.000153, low: 0.000149, close: 0.0001525, volume: 450000 },
  { date: "08:30", open: 0.0001525, high: 0.000155, low: 0.000151, close: 0.000154, volume: 500000 },
  { date: "08:45", open: 0.000154, high: 0.000156, low: 0.000152, close: 0.0001555, volume: 700000 },
  { date: "09:00", open: 0.0001555, high: 0.000157, low: 0.000153, close: 0.0001545, volume: 650000 },
  { date: "09:15", open: 0.0001545, high: 0.000156, low: 0.000152, close: 0.000154, volume: 580000 },
]

type CandleProps = {
  x: number
  width: number
  payload: (typeof mockData)[0]
  yScale: (val: number) => number
}

const CustomCandle = ({ x, width, payload, yScale }: CandleProps) => {
  const { open, close, high, low } = payload

  if (!open || !close || !high || !low || !yScale || typeof yScale !== "function") {
    return null
  }

  const numOpen = Number(open)
  const numClose = Number(close)
  const numHigh = Number(high)
  const numLow = Number(low)

  if (isNaN(numOpen) || isNaN(numClose) || isNaN(numHigh) || isNaN(numLow)) {
    return null
  }

  const isGreen = numClose > numOpen
  const color = isGreen ? "#22c55e" : "#ef4444" // Green : Red

  const yHigh = yScale(numHigh)
  const yLow = yScale(numLow)
  const yOpen = yScale(numOpen)
  const yClose = yScale(numClose)

  if (isNaN(yHigh) || isNaN(yLow) || isNaN(yOpen) || isNaN(yClose)) {
    return null
  }

  return (
    <g className="hover:opacity-80 transition-opacity duration-200">
      {/* Wick */}
      <line x1={x + width / 2} y1={yHigh} x2={x + width / 2} y2={yLow} stroke={color} strokeWidth={1.5} opacity={0.8} />
      {/* Body */}
      <rect
        x={x + 1}
        y={Math.min(yOpen, yClose)}
        width={Math.max(2, width - 2)}
        height={Math.max(1, Math.abs(yOpen - yClose))}
        fill={color}
        opacity={0.9}
        rx={1}
      />
    </g>
  )
}

const TickerChart = () => {
  const currentPrice = mockData[mockData.length - 1].close
  const previousPrice = mockData[mockData.length - 2].close
  const priceChange = currentPrice - previousPrice
  const priceChangePercent = (priceChange / previousPrice) * 100
  const isPositive = priceChange > 0

  return (
    <div
      className="p-6 rounded-xl border shadow-xl animate-fade-in"
      style={{
        backgroundColor: "hsl(var(--card))",
        borderColor: "hsl(var(--border))",
        backdropFilter: "blur(8px)",
      }}
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <Activity className="w-5 h-5" style={{ color: "hsl(var(--primary))" }} />
            <div className="text-lg font-semibold" style={{ color: "hsl(var(--foreground))" }}>
              CHAOS / WETH
            </div>
            <span
              className="px-2 py-1 text-xs rounded-md"
              style={{
                backgroundColor: "hsl(var(--muted))",
                color: "hsl(var(--muted-foreground))",
              }}
            >
              15m
            </span>
          </div>

          {/* Price change indicator */}
          <div
            className="flex items-center gap-1 px-3 py-1 rounded-full"
            style={{
              backgroundColor: isPositive ? "rgba(34, 197, 94, 0.2)" : "rgba(239, 68, 68, 0.2)",
              color: isPositive ? "#22c55e" : "#ef4444",
            }}
          >
            {isPositive ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
            <span className="text-sm font-medium">
              {isPositive ? "+" : ""}
              {priceChangePercent.toFixed(2)}%
            </span>
          </div>
        </div>

        {/* Current price display */}
        <div className="text-right">
          <div className="text-2xl font-bold" style={{ color: "hsl(var(--foreground))" }}>
            {currentPrice.toFixed(6)}
          </div>
          <div style={{ color: isPositive ? "#22c55e" : "#ef4444" }} className="text-sm">
            {isPositive ? "+" : ""}
            {priceChange.toFixed(6)}
          </div>
        </div>
      </div>

      {/* Chart */}
      <div
        className="w-full h-[400px] rounded-lg p-4"
        style={{
          backgroundColor: "rgba(0, 0, 0, 0.2)",
        }}
      >
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart data={mockData} margin={{ top: 20, right: 40, left: 10, bottom: 20 }}>
            {/* Grid */}
            <CartesianGrid
              strokeDasharray="2 2"
              stroke="hsl(var(--border))"
              opacity={0.3}
              horizontal={true}
              vertical={false}
            />

            {/* Axes */}
            <XAxis
              dataKey="date"
              stroke="hsl(var(--muted-foreground))"
              tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              yAxisId="price"
              domain={["dataMin - 0.000001", "dataMax + 0.000001"]}
              stroke="hsl(var(--muted-foreground))"
              tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }}
              axisLine={false}
              tickLine={false}
              tickFormatter={(val) => val.toFixed(6)}
            />
            <YAxis yAxisId="volume" orientation="right" hide />

            {/* Tooltip */}
            <Tooltip
              formatter={(value: any, name: any) => {
                if (name === "volume") {
                  return [value.toLocaleString(), "Volume"]
                }
                return [Number(value).toFixed(6), name.toUpperCase()]
              }}
              labelFormatter={(label) => `Time: ${label}`}
              contentStyle={{
                backgroundColor: "hsl(var(--card))",
                border: "1px solid hsl(var(--border))",
                borderRadius: "8px",
                boxShadow: "0 10px 25px rgba(0,0,0,0.3)",
                color: "hsl(var(--foreground))",
              }}
            />

            {/* Custom Candles */}
            <Customized
              component={(props: any) => {
                const xScale = props.xAxisMap?.["0"]?.scale
                const yScale = props.yAxisMap?.["price"]?.scale

                if (!xScale || !yScale || typeof yScale !== "function") {
                  return null
                }

                const bandWidth = xScale.bandwidth ? xScale.bandwidth() : 60
                const candleWidth = Math.max(8, bandWidth * 0.6)

                return (
                  <>
                    {mockData.map((entry, index) => {
                      const xPos = xScale(entry.date)
                      if (isNaN(xPos)) return null

                      return (
                        <CustomCandle
                          key={`candle-${index}`}
                          x={xPos - candleWidth / 2}
                          width={candleWidth}
                          payload={entry}
                          yScale={yScale}
                        />
                      )
                    })}
                  </>
                )
              }}
            />

            {/* Volume Bars */}
            <Bar
              dataKey="volume"
              yAxisId="volume"
              fill="hsl(var(--primary))"
              opacity={0.3}
              barSize={8}
              radius={[2, 2, 0, 0]}
            />
          </ComposedChart>
        </ResponsiveContainer>
      </div>

      {/* Market stats footer */}
      <div className="grid grid-cols-4 gap-4 mt-4 pt-4" style={{ borderTop: "1px solid hsl(var(--border))" }}>
        <div className="text-center">
          <div className="text-xs" style={{ color: "hsl(var(--muted-foreground))" }}>
            24h High
          </div>
          <div className="text-sm font-semibold" style={{ color: "#22c55e" }}>
            0.0001570
          </div>
        </div>
        <div className="text-center">
          <div className="text-xs" style={{ color: "hsl(var(--muted-foreground))" }}>
            24h Low
          </div>
          <div className="text-sm font-semibold" style={{ color: "#ef4444" }}>
            0.0001480
          </div>
        </div>
        <div className="text-center">
          <div className="text-xs" style={{ color: "hsl(var(--muted-foreground))" }}>
            Volume
          </div>
          <div className="text-sm font-semibold" style={{ color: "hsl(var(--foreground))" }}>
            2.9M
          </div>
        </div>
        <div className="text-center">
          <div className="text-xs" style={{ color: "hsl(var(--muted-foreground))" }}>
            Market Cap
          </div>
          <div className="text-sm font-semibold" style={{ color: "hsl(var(--foreground))" }}>
            $16.2M
          </div>
        </div>
      </div>
    </div>
  )
}

export default TickerChart
