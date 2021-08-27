<template >

  <v-container v-if="article !== null"  dir="ltr" class="pa-0" fluid >

    <!-- Title Row -->
    <v-row no-gutters
           dir="ltr"
           align="center"
           justify="space-around"
           class="pt-0 mt-16 transparent-body " >

      <v-col
          class="pl-16 mb-4"
          align-self="start"
          cols="12"
          sm="12"
          md="12"
          lg="12"
      >

        <h1 v-if="article !== null"
            class="display-1 mt-6 text-left " style="max-width: 85%;">
          {{ article.title }}
        </h1>


      </v-col>

      <v-col
          class="pl-16"
          align-self="start"
          cols="12"
          sm="12"
          md="6"
          lg="6"
      >

        <div class="text--primary pl-6 mt-1 mb-2 text-left">

          Authors:
          <div v-for="(v, i) in article.authors" :key="i" style="display: block !important;">
                  <span v-if="i === article.authors.length -1">
                    {{ v }}
                  </span>
            <span v-else>
                    {{ v }} &nbsp;-&nbsp;
                  </span>

          </div>

        </div>



      </v-col>

      <v-col
          class="pl-16"
          align-self="start"
          cols="12"
          sm="12"
          md="6"
          lg="6"
      >

        <p
            class="text--primary pl-6 mt-1 mb-2 text-left">
          Journal: {{ article.publisher }}
        </p>


      </v-col>

      <v-col
          class="pl-16"
          align-self="start"
          cols="12"
          sm="12"
          md="6"
          lg="6"
      >

        <p
            class="text--secondary pl-6 mt-1 mb-2 text-left">
          Publish Date: {{ article.datePublished  }}
        </p>


      </v-col>

      <v-col
          class="pl-16"
          align-self="start"
          cols="12"
          sm="12"
          md="6"
          lg="6"
      >

        <p
            class="text--secondary pl-6 mt-1 mb-2 text-left">
<!--          Article Language: unknown-->
        </p>


      </v-col>

    </v-row>

    <!-- Divider -->
    <div
        style="height: 1px !important; max-width: 90% !important; background-color: #aaa !important;"
        class="mt-4 mb-4 mx-auto"
        inset
    ></div>

    <!-- Card Row -->
    <v-row no-gutters
           dir="ltr"
           align="start"
           class="pt-0 px-10 mt-16 transparent-body " >

      <!-- Text Body Col -->
      <v-col
          class="pb-7 pt-0"
          cols="12"
          sm="12"
          md="9"
          lg="9"
      >
        <v-card
            color="#FAFAFA"
            style="max-width: 99% !important;"
        >
          <v-card-text>

            <div id="roottext"  :key="componentKey" class="" style="font-size: 1.7em; line-height: 2rem; font-weight: normal">

            </div>
          </v-card-text>


          <ToolTipWord v-show="false" src_word="the end" dist_word="bye" ></ToolTipWord>
        </v-card>


      </v-col>

      <!-- Translation Col -->
      <v-col
          class="pb-7 pt-0"
          cols="12"
          sm="12"
          md="3"
          lg="3"
      >
        <v-card
            color="#FAFAFA"
            style="max-width: 99% !important;"
        >
          <v-card-text>

            <div class="text--primary" style="font-size: 1.8em; line-height: 2rem;">
              Translate Words Here:
            </div>
          </v-card-text>

          <v-text-field
              background-color="#E0F7FA"
              style="width: 95%;"
              class="mx-auto"
              label="ترجم"
              placeholder=""
              filled
              rounded
          ></v-text-field>

          <!--            <v-card-actions>-->
          <!--              <v-btn-->
          <!--                  text-->
          <!--                  color="deep-purple accent-4"-->
          <!--              >-->
          <!--                قراءة البحث-->
          <!--              </v-btn>-->
          <!--            </v-card-actions>-->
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

let ToolTipWord = require("../components/Article/ToolTipWord.vue").default;

export default {
  components:{
    ToolTipWord
  },
  data: () => ({
    cards: 10,
    article:null,
    componentKey: 0,
    renderComponent: true,

  }),
  beforeRouteEnter (to, from, next) {
    next(vm => vm.getArticle(to.params.id));
  },

  beforeRouteUpdate (to, from, next) {
    this.articles = null;
    this.getArticle(to.params.id);
    next();
  },
  created() {
    this.$forceUpdate();
    this.forceRerender();
  },
  mounted() {
    this.$forceUpdate();
    this.forceRerender();
  },
  methods: {
    getArticle(id) {
      this.id = id;
      this.article = this.$store.state.articleDetails;
      this.$store.state.articleDetails = null;

      // var h = '<div>'+ this.article.fullText +'</div>';
      // var component = h.$mount();
      // document.getElementById('roottext').appendChild(component.$el);

    },
    forceRerender() {
      // Remove my-component from the DOM
        this.renderComponent = false;

        this.$nextTick(() => {
          // Add the component back in
          this.renderComponent = true;
        });
    },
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
