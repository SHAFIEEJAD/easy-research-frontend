<template>
  <v-main>

    <v-container class="pa-0 fonty" fluid>

      <!-- Intro Row -->
      <v-row no-gutters

             style="min-height: 75vh !important; "
             align="center"
             justify="space-around"
             class="pt-0 mt-16 transparent-body " >

        <v-col
            order="last"
            order-lg="first"
            order-md="first"
            class=" pt-0"
            align-self="center"
            cols="12"
            sm="12"
            md="4"
            lg="4"
        >
          <h1
              :class="{'display-2 mb-6': $vuetify.breakpoint.mdAndUp, 'display-1 mb-2': $vuetify.breakpoint.smAndDown}"
              class="display-2 text-center fonty">
            المفردات الجديدة و صعوبة اللغة لن تشكل لك عائقا بعد اليوم في البحث العلمي و قراءة المنشورات العلمية بعد الان!
          </h1>
          <h1 :class="displayClass"
              class="display-1 mt-2 text-center">
            استخدم easy research للحصول على ترجمة فورية أثناء قرائتك لبحثك العلمي
          </h1>

          <v-text-field
              style="width: 70%;"
              class="mx-auto"
              label="أدخل عنوان الورقة البحثية أو الموضوع"
              placeholder="Dense & Rounded"
              filled
              rounded
              dense
          ></v-text-field>

        </v-col>
        <div
            style="height: 2px !important; min-width: 90% !important; background-color: black !important;"
            class="d-md-none d-lg-none d-xl-none my-12 mx-0"
            inset
        ></div>
        <v-col
            order="first"
            order-lg="last"
            order-md="last"
            class="transparent-body "
            cols="12"
            sm="12"
            md="4"
            lg="4"
        >

          <v-img
              class="float-lg-left float-md-left mx-auto"
              width="70%"
              :src="bg_01">
          </v-img>

        </v-col>




      </v-row>

      <!-- Divider -->
      <div
          style="height: 2px !important; max-width: 80% !important; background-color: #aaa !important;"
          class="my-12 mx-auto"
          inset
      ></div>

      <!-- Vision Row -->
      <v-row no-gutters
             style="min-height: 75vh !important; "
             align="center"
             justify="space-around"
             class="pt-0" >

        <v-col
            cols="12"
            sm="12"
            md="4"
            lg="4"
        >
          <v-img
              class="float-lg-right float-md-right mx-auto"
              width="70%"
              :src="bg_02">
          </v-img>

        </v-col>

        <v-col class=" pt-0"
               align-self="center"
               cols="12"
               sm="12"
               md="4"
               lg="4"
        >
          <h1 class="display-2 text-center">
            خدمتنا تهدف الى تمكين المتعلمين الذين لم تتسنى لهم لافرصة لاتقان اللغة العربية من حقهم في مواصلى التعلم و تجاوز هذه الصعوبة
          </h1>

        </v-col>


      </v-row>

      <!-- Divider -->
      <div
          style="height: 2px !important; max-width: 80% !important; background-color: #aaa !important;"
          class="my-12 mx-auto"
          inset
      ></div>

      <!-- Statistics Row -->
      <v-row no-gutters
             style="min-height: 75vh !important; "
             align="center"
             justify="space-around"
             class="pt-0" >

        <v-col class="align-content-center pt-0"
               align-self="center"
               cols="12"
               sm="12"
               md="4"
               lg="4"
        >

          <h1 class="display-1 mt-2 text-center">
            عدد المستفيدين
          </h1>
          <h2 class="text-center">
            65464
          </h2>

        </v-col>

        <v-col
            cols="12"
            sm="12"
            md="4"
            lg="4"
        >
          <v-img
              class="align-center mx-auto"
              width="70%"
              :src="bg_03">
          </v-img>

        </v-col>

        <v-col class=" pt-0"
               align-self="center"
               cols="12"
               sm="12"
               md="4"
               lg="4"
        >

          <h1 class="display-1 mt-2 text-center">
            عدد المنشورات
          </h1>
          <h2 class="text-center">
            65465041
          </h2>

        </v-col>


      </v-row>

      <!-- Divider -->
      <div
          style="height: 2px !important; max-width: 80% !important; background-color: #aaa !important;"
          class="my-12 mx-auto"
          inset
      ></div>

      <!-- Donate Row -->
      <v-row no-gutters
             style="min-height: 75vh !important; "
             align="center"
             justify="space-around"
             class="pt-0" >

        <v-col
            align="center"
            cols="12"
            sm="12"
            md="4"
            lg="4"
        >
          <v-img
              class="float-lg-right float-md-right mx-auto
"
              width="70%"
              :src="bg_04">
          </v-img>

        </v-col>

        <v-col
            align="center"
            class=" pt-0"
            align-self="center"
            cols="12"
            sm="12"
            md="4"
            lg="4"
        >
          <h1 class="display-2 text-center">
            تبرع لتدعم حق التعليم
          </h1>

        </v-col>


      </v-row>


    </v-container>

  </v-main>
</template>

<style lang="scss">

@font-face {
  font-family: "Behiej";
  src: local("Behiej"),
  url("../assets/fonts/bahiej-janna-bold.ttf") format("truetype");
}

.fonty{
  font-family: 'Behiej' !important;
}

h1{
  font-family: 'Behiej' !important;
}
  #wrapper{
    position: relative;
    margin: 0 !important;
    width: 100% !important;
    height: 40em;
  }

  .transparent-body{
    background-color: transparent !important;
  }


</style>

<script>
export default {
  data: () => ({
    loading: false,
    selection: 1,
    bg_01: require('@/assets/01.svg'),
    bg_0101: require('@/assets/01.png'),
    bg_02: require('@/assets/02.svg'),
    bg_03: require('@/assets/03.svg'),
    bg_04: require('@/assets/04.svg'),

  }),

  methods: {
    reserve() {
      this.loading = true;
      setTimeout(() => (this.loading = false), 2000)
    },
  },

  computed: {
    displayClass() {
      let classString = ''
      switch (this.$vuetify.breakpoint.name) {
        case 'xs':
          classString = 'headline'
          break
        case 'sm':
          classString = 'display-1'
          break
        case 'md':
          classString = 'display-2'
          break
        case 'lg':
          classString = 'display-3'
          break
        case 'xl':
          classString = 'display-4'
          break
      }
      return classString
    }
  },

}
</script>
