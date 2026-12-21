// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { reactive } from "vue"

// optional parts the backend runs only when config.yaml turns them on (it says which in /api/health)
export const features = reactive({ btcgate: false, orderflow: false, dashboard: false })
fetch("/api/health").then((response) => response.json()).then((health) => {
  features.btcgate = !!health.btcgate
  features.orderflow = !!health.orderflow
  features.dashboard = !!health.dashboard
}).catch(() => {})
