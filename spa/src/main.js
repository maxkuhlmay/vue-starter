import '@/styles.css';

import App from '@/App.vue';
import router from '@/app/router';
import { createApp } from 'vue';

const app = createApp(App);

app.use(router);

app.mount('#app');
