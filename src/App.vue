<template>
  <v-app>

    <AppHeader></AppHeader>

    <router-view />

    <AppFooter></AppFooter>

  </v-app>
</template>

<style lang="scss">
@font-face {
  font-family: "Behiej";
  src: local("Behiej"),
  url(./assets/fonts/bahiej-janna-bold.ttf) format("truetype");
}

body{
  font-family: 'Behiej', serif !important;
}


.transparent-bg{
  background-color: transparent;
}
</style>
<script>
import AppHeader from "./components/General/AppHeader";
import AppFooter from "./components/General/AppFooter";
export default {
  components: {AppFooter, AppHeader}
}
</script>