import { Commit, createStore } from 'vuex'
import createPersistedState from "vuex-persistedstate";


export default createStore({
  state: {
    authentication: false,
     username: "",
    name: "",
    surname: "",
    city: "",
    email: "",
    phone: ""
  },
  getters: {
    getUsername: state => {
      return state.username
    },
     getName: state => {
      return state.name
    },
     getSurname: state => {
      return state.surname
    },
     getCity: state => {
      return state.city
    },
     getEmail: state => {
      return state.email
    },
     getPhone: state => {
      return state.phone
    },

  },
  mutations: {
    SET_AUTH: (state: {authentication: boolean}, auth: boolean) => state.authentication = auth,
     SET_USERNAME: (state, username) => { state.username = username;},
    SET_NAME: (state, name) => { state.name = name;},
    SET_SURNAME: (state, surname) => { state.surname = surname;},
    SET_CITY: (state, city) => { state.city = city;},
    SET_EMAIL: (state, email) => { state.email = email;},
    SET_PHONE: (state, phone) => { state.phone = phone;}
    
  },
  actions: {
    setAuth: ({commit}: { commit: Commit}, auth: boolean) => commit('SET_AUTH', auth),
     setUsername: ({commit}: { commit: Commit}, username: string) => commit('SET_USERNAME', username),
    setName: ({commit}: { commit: Commit}, name: string) => commit('SET_NAME', name),
    setSurname: ({commit}: { commit: Commit}, surname: string) => commit('SET_SURNAME', surname),
    setCity: ({commit}: { commit: Commit}, city: string) => commit('SET_CITY', city),
    setEmail: ({commit}: { commit: Commit}, email: string) => commit('SET_EMAIL', email),
    setPhone: ({commit}: { commit: Commit}, phone: string) => commit('SET_PHONE', phone)
   

  },
  modules: {
  },
   plugins: [createPersistedState()]
})
