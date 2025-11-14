//import './assets/main.css'

import { createApp } from 'vue'
import App from './App.vue'
import router from './router/index';
import { createPinia } from 'pinia';
import { useAuthStore } from './stores/authStore';

const app = createApp(App);
const pinia = createPinia();

router.beforeEach((to, from)=> {
  const authStore = useAuthStore();
  const isAuthenticated = authStore.user.uid ? true : false;
  if(isAuthenticated && to.name == 'auth'){
    return {name: 'notes'};
  }

  if(!isAuthenticated && to.name !== 'auth'){
    return {name: 'auth'};
  }

});

app.use(router);
app.use(pinia);
app.mount('#app');
