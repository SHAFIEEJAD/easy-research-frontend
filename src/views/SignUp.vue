<template>
  <v-main style="overflow: hidden; position: relative">

    <div
        style="height: 100%; width: 100%; opacity: 0.2;
    content: ' ';
    display: block;
    position: absolute;
    left: 0;
    top: 0;
    background-color: #5e36af;"
        :style="{
      background: 'url(' + bg02 + ')',
      backgroundOrigin: 'border-box',
      backgroundRepeat: 'repeat',
    }"
    ></div>
    <v-container class="pa-0 mt-0"
                 style="position: relative;"

                 fluid>


      <!-- Intro Row -->
      <v-row no-gutters
             style="min-height: 75vh !important; "
             align="center"
             justify="space-around"
             class="pt-0 mt-16 transparent-body" >

        <v-col

            class=" pt-0"
            align-self="center"
            cols="12"
            sm="12"
            md="12"
            lg="12"
        >
          <h1
              class="text-center header-2-text" style="color: #5e36af">
            قم بالتسجيل في المنصة لتتمتع بالعديد من الميزات التي نوفرها لمجتمع الباحثين
          </h1>


        </v-col>

        <v-col
            order="first"
            order-lg="last"
            order-md="last"
            class="transparent-body "
            cols="12"
            sm="12"
            md="12"
            lg="12"
        >

          <v-form v-model="valid">
            <v-container>
              <v-row>
                <v-col
                    cols="12"
                    md="6"
                >
                  <v-text-field
                      v-model="firstname"
                      :rules="nameRules"
                      :counter="10"
                      :label="$t('formFirstName')"
                      required
                  ></v-text-field>
                </v-col>

                <v-col
                    cols="12"
                    md="6"
                >
                  <v-text-field
                      v-model="lastname"
                      :rules="nameRules"
                      :counter="10"
                      :label="$t('formLastName')"
                      required
                  ></v-text-field>
                </v-col>

                <v-col
                    cols="12"
                    md="6"
                >
                  <v-text-field
                      v-model="email"
                      :rules="emailRules"
                      :label="$t('formEmail')"
                      required
                  ></v-text-field>
                </v-col>

                <v-col
                    cols="12"
                    md="6"
                >
                  <v-text-field
                      v-model="lastname"
                      :rules="nameRules"
                      :counter="10"
                      :label="$t('formPhone')"
                      required
                  ></v-text-field>
                </v-col>

                <v-col
                    cols="12"
                    md="6"
                >
                  <v-text-field
                      v-model="lastname"
                      :rules="nameRules"
                      :counter="10"
                      :label="$t('formPassword')"
                      required
                  ></v-text-field>
                </v-col>

                <v-col
                    cols="12"
                    md="6"
                >
                  <v-text-field
                      v-model="lastname"
                      :rules="nameRules"
                      :counter="10"
                      :label="$t('formConfirmPassword')"
                      required
                  ></v-text-field>
                </v-col>

                <v-col
                    cols="12"
                    md="6"
                    align-self="center"
                    align="space-around"
                >
                  <v-btn
                      align-self="center"
                      align="space-around"
                      color="primary"
                      class="mr-4"
                      type="submit"
                      :disabled="invalid"
                  >
                    تسجيل
                  </v-btn>
                  <v-btn
                      align-self="center"
                      align="space-around"
                      class="mr-6"
                      @click="clear">
                    ألغاء
                  </v-btn>
                </v-col>



              </v-row>


            </v-container>


          </v-form>


        </v-col>




      </v-row>

      <!-- Divider -->
      <div
          style="height: 2px !important; max-width: 80% !important; background-color: #aaa !important;"
          class="my-12 mx-auto"
          inset
      ></div>




    </v-container>

  </v-main>
</template>

<style lang="scss">


.home {
  background-image: url('/src/assets/bg02.png') !important;
  background-repeat: repeat !important;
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

.header-text{
  font-size: 4em;
}

.header-2-text{
  font-size: 2.5em;
}

</style>

<script>
export default {
  name:"SignUp",
  data: () => ({
    loading: false,
    selection: 1,
    logo: require('@/assets/logo.svg'),
    bg01: require('@/assets/bg01.png'),
    bg02: require('@/assets/bg02.png'),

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
