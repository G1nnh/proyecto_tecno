import { createApp, h } from 'vue'
import { createInertiaApp } from '@inertiajs/vue3'
import { resolvePageComponent } from 'laravel-vite-plugin/inertia-helpers'
import { router } from '@inertiajs/vue3'
import NProgress from '@inertiajs/progress'
import './bootstrap'

NProgress.init({
  delay: 250,
  color: '#4B5563',
  includeCSS: true,
  showSpinner: false,
})

createInertiaApp({
  resolve: (name) =>
    resolvePageComponent(`./Pages/${name}.vue`, import.meta.glob('./Pages/**/*.vue')),
  setup({ el, App, props, plugin }) {
    createApp({ render: () => h(App, props) })
      .use(plugin)
      .mount(el)
  },
})
