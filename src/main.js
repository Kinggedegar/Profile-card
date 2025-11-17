// Line 1: Import Vue's createApp function
import { createApp } from 'vue'

// Line 2: Import your global styles (Tailwind lives here)
import './style.css'


// Line 3: Import your main component (the profile card)
import App from './App.vue'

// Line 4: Create the app and attach it to <div id="app"> in index.html
createApp(App).mount('#app')