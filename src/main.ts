import { mount } from 'svelte'
import './index.scss'
import App from './components/app/app.svelte'

const app = mount(App, {
  target: document.getElementById('app')!,
})

export default app
