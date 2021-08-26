import api from './api';

export default {
    getArticles(){
        return api.get(this.$store.state.URL+'articles')
    },
    createSession(){
        return api.get('https://www.api.easy-research.org/current/public/sanctum/csrf-cookie')
    },
    login(params){
        // console.log(this.$store.state.URL);
        console.log('hi there');

        return api.post('https://www.api.easy-research.org/current/public/api/login', params);
    },
    logout(){
        return api.delete(this.$store.state.URL+'logout');
    },
    signUp(){}
}