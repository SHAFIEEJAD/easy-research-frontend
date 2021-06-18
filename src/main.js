import Vue from "vue";
import App from "./App.vue";
import router from "./router";
import store from "./store";
import vuetify from './plugins/vuetify' // path to vuetify export
import i18n from "./i18n";
import "./assets/main.scss";

// const lang = localStorage.getItem('lang') || 'en';

Vue.config.productionTip = false;

new Vue({
  i18n,
  router,
  store,
  render: (h) => h(App),
  vuetify
}).$mount("#app");
