// free signals: https://194-242-56-10.sslip.io/m/gh
import { createApp } from "vue"
import { createPinia } from "pinia"
import "@fontsource/ibm-plex-mono/400.css"
import "@fontsource/ibm-plex-mono/600.css"
import App from "./App.vue"
import { router } from "./router"

createApp(App).use(createPinia()).use(router).mount("#app")
