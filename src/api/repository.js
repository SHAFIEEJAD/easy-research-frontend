import api from './api';

export default {
    getArticles(){
        return api.get(this.$store.state.URL+'articles')
    },
    createSession(){
        return api.get('https://www.api.easy-research.org/current/public/sanctum/csrf-cookie')
    },
    login(params){
        return api.post('https://www.api.easy-research.org/current/public/api/login', params);
    },
    logout(){
        return api.post('https://www.api.easy-research.org/current/public/api/logout');
    },
    signUp(params){
        return api.post('https://www.api.easy-research.org/current/public/api/register', params);
    },
    search(params){
        return api.get('https://www.api.easy-research.org/current/public/api/articles/search/' + params);
    },
    translate(params){
        return api.post('https://www.api.easy-research.org/current/public/api/articles/translate' , params);
    },
    getArticleDetails(params){
        return api.get('https://www.api.easy-research.org/current/public/api/articles/' + params);
    }
}