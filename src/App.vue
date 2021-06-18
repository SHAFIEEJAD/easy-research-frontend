<template>
  <v-app class="fonty">

    <AppHeader></AppHeader>

    <router-view />

    <AppFooter></AppFooter>

  </v-app>
</template>

<style lang="scss">

.fonty{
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