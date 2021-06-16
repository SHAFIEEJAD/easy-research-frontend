<template>
  <v-app>

    <AppHeader></AppHeader>

    <router-view />

  </v-app>
</template>

<style lang="scss">

.transparent-bg{
  background-color: transparent;
}
</style>
<script>
import AppHeader from "./components/General/AppHeader";
export default {
  components: {AppHeader}
}
</script>