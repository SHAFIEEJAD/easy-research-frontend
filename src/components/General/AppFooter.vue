<template>
<v-container fluid>
  <v-row class="grey" style="height: 15vh">
    <v-col
        align-self="center"
             cols="12"
             sm="12"
             md="4"
             lg="4"
        class="blue">

      Hello
    </v-col >

    <v-col
        align-self="center"
             cols="12"
             sm="12"
             md="4"
             lg="4"
        class="yellow">
      Second
    </v-col>

    <v-col
        align-self="center"
             cols="12"
             sm="12"
             md="4"
             lg="4"
        class="footer-border"
        color="">

      <v-img
          class="mx-auto "
          max-height="90%"
          max-width="65%"
          :src="logo">

      </v-img>

    </v-col>
  </v-row>
</v-container>
</template>

<script>
export default {
  name: "AppFooter",
  data: () => ({
    logo: require('@/assets/logo-white.svg'),
  }),

}
</script>

<style scoped>

.footer-border{
  border-right: white solid 0.2em;
}
</style>