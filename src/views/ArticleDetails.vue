<template>

  <v-container class="pa-0" fluid>

    <!-- Title Row -->
    <v-row no-gutters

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

        <h1 :class="displayClass"
            class="display-1 mt-2 text-center">
          نتيجة البحث عن: "Raouf Hamdan"
        </h1>


      </v-col>





    </v-row>

    <!-- Divider -->
    <div
        style="height: 2px !important; max-width: 80% !important; background-color: #aaa !important;"
        class="my-12 mx-auto"
        inset
    ></div>

    <!-- Card Row -->
    <v-row no-gutters
           align="center"
           justify="space-around"
           class="pt-0 px-10 mt-16 transparent-body " >

      <v-col v-for="card in cards" :key="card"
          order="last"
          order-lg="first"
          order-md="first"
          class="pb-7 pt-0"
          align-self="center"
          cols="12"
          sm="12"
          md="12"
          lg="12"
      >
          <v-card 
          >
            <v-card-text>
              <div>اسم المجلة</div>
              <h1 class="my-3 text--primary">
                عنوان البحث
              </h1>
              <p>التاريخ</p>
              <p>أسماء المؤلفين - اسم مؤلف - اسم اضافي</p>
              <div class="text--primary">
                سطرين كاملين من ملخص عن البحث بحيث يستطيع المستعرض اخذ لمحة عن موضوع <br>
                البحث الموجود هنا
              </div>
            </v-card-text>
            <v-card-actions>
              <v-btn
                  text
                  color="deep-purple accent-4"
              >
                قراءة البحث
              </v-btn>
            </v-card-actions>
          </v-card>


      </v-col>

    </v-row>



  </v-container>

</template>

<style lang="scss">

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
    cards: 10,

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
