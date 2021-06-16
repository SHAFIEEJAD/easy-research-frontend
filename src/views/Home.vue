<template>

  <div id="wrapper">
    <v-img
        class="float-left"
        max-width="55%"
        :src="bg_01">

    </v-img>



    <!--    <v-card id="content"-->


  </div>

</template>

<style lang="scss">

  #wrapper{
    position: relative;
    width: 100%;

    height: 40em;
    #bg{
      width: 40%;
      position: static;

      z-index: -100;
    }
    #content{
      box-sizing: content-box !important;
      position: absolute;
      z-index: 100;
      top: 0;
      left: 50%;
    }
  }

</style>

<script>
export default {
  data: () => ({
    loading: false,
    selection: 1,
    bg_01: require('@/assets/01.png'),

  }),

  methods: {
    reserve() {
      this.loading = true;
      setTimeout(() => (this.loading = false), 2000)
    },
  },
}
</script>
