import Vue from "vue";
import App from "./App.vue";
import router from "./router";
import store from "./store";
import vuetify from './plugins/vuetify' // path to vuetify export
import i18n from "./i18n";
import axios from 'axios';
import VueAxios from 'vue-axios';
// import api from './api/repository';

import "./assets/main.scss";

Vue.use(router).use(store)
// const lang = localStorage.getItem('lang') || 'en';
Vue.use(VueAxios, axios);
Vue.config.productionTip = false;

new Vue({
  i18n,
  router,
  store,
  render: (h) => h(App),
  vuetify
}).$mount("#app");
