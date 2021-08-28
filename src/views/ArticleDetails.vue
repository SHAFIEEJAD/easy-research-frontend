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
<!--          <ToolTipWord v-show="false" src_word="the end" dist_word="bye" ></ToolTipWord>-->

          <v-card-text v-if="article !== null">

            <div id="spt" v-html="article.fullText" style="font-size: 1.7em; line-height: 2rem; font-weight: normal;">Segmentation et reconnaissance du



            </div>


          </v-card-text>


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


sr {
  cursor: pointer;
  position: relative;
  display: inline-block;
  border-bottom: #7d87a5 dotted 1px;
  color: #5e36af;
  margin: 3px 3px ;

}

d {
  opacity: 0;
  z-index: 99;
  color: #ffffff;
  width: 190px;
  display: block;
  font-size: 20px;
  padding: 5px 10px;
  border-radius: 3px;
  text-align: center;
  text-shadow: 1px 1px 2px #111;
  background: rgba(101, 100, 100, 0.9);
  border: 1px solid rgba(34,34,34,0.9);
  box-shadow: 0 0 3px rgba(23, 22, 22, 0.5);
  -webkit-transition: all .2s ease-in-out;
  -moz-transition: all .2s ease-in-out;
  -o-transition: all .2s ease-in-out;
  -ms-transition: all .2s ease-in-out;
  transition: all .2s ease-in-out;
  -webkit-transform: scale(0);
  -moz-transform: scale(0);
  -o-transform: scale(0);
  -ms-transform: scale(0);
  transform: scale(0);
  position: absolute;
  right: -80px;
  bottom: 40px;
}

d:before,d:after {
  content: '';
  border-left: 10px solid transparent;
  border-right: 10px solid transparent;
  border-top: 10px solid rgba(51,51,51,0.9);
  position: absolute;
  bottom: -10px;
  left: 43%;
}

sr:hover d,a:hover d {
  opacity: 1;
  -webkit-transform: scale(1);
  -moz-transform: scale(1);
  -o-transform: scale(1);
  -ms-transform: scale(1);
  transform: scale(1);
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

// let ToolTipWord = require("../components/Article/ToolTipWord.vue").default;

export default {
  components:{
    // ToolTipWord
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
    // document.getElementById('spt').innerHTML = this.article.fullText;
    // this.$forceUpdate();
    // this.forceRerender();
  },
  mounted() {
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

          this.renderComponent = true;
        });
    },
  },

  computed: {

  },

}
</script>
