// Mock API client for demo purposes
export const API = {
  get: async (url: string, config?: any) => {
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 100))

    // Mock responses based on URL
    if (url === "/api/assets") {
      return {
        data: [
          { symbol: "EURUSD", name: "EUR/USD" },
          { symbol: "GBPUSD", name: "GBP/USD" },
          { symbol: "USDJPY", name: "USD/JPY" },
          { symbol: "BTCUSD", name: "BTC/USD" },
          { symbol: "ETHUSD", name: "ETH/USD" },
        ],
      }
    }

    if (url === "/api/prices") {
      return {
        data: {
          ticks: {
            EURUSD: 1.0845 + (Math.random() - 0.5) * 0.01,
            GBPUSD: 1.2634 + (Math.random() - 0.5) * 0.01,
            USDJPY: 149.82 + (Math.random() - 0.5) * 1,
            BTCUSD: 43250 + (Math.random() - 0.5) * 1000,
            ETHUSD: 2650 + (Math.random() - 0.5) * 100,
          },
        },
      }
    }

    if (url === "/api/wallet") {
      return {
        data: {
          balance: 12500.75 + (Math.random() - 0.5) * 100,
        },
      }
    }

    if (url === "/api/orders") {
      return {
        data: [
          {
            id: 1,
            time: new Date(Date.now() - 300000).toISOString(),
            symbol: "EURUSD",
            side: "BUY",
            amount: 100,
            price: 1.0845,
          },
          {
            id: 2,
            time: new Date(Date.now() - 600000).toISOString(),
            symbol: "BTCUSD",
            side: "SELL",
            amount: 50,
            price: 43250,
          },
        ],
      }
    }

    return { data: null }
  },

  post: async (url: string, data: any, config?: any) => {
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 500))
    return { data: { success: true } }
  },
}
