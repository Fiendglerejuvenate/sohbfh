// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
declare const __APP_VERSION__: string

declare module "*.vue" {
  import type { DefineComponent } from "vue"
  const component: DefineComponent<object, object, unknown>
  export default component
}
