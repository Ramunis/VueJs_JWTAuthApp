<template>

 <nav class="navbar navbar-expand-md navbar-dark bg-dark mb-4">
      <a class="navbar-brand" href="/">Home</a>
     
      <div>
        <ul class="navbar-nav me-auto mb-2 mb-md-0" v-if="!auth">
         <li class="nav-item">
            <a class="nav-link" aria-current="page" href="/rents">Rents</a>
          </li>
          <li class="nav-item">
            <a class="nav-link" aria-current="page" href="/login">Login</a>
          </li>
           <li class="nav-item">
            <a class="nav-link" aria-current="page" href="/register">Register</a>
          </li>
        </ul>

        <ul class="navbar-nav me-auto mb-2 mb-md-0" v-if="auth">
         <li class="nav-item">
            <a class="nav-link" aria-current="page" href="/rents">Rents</a>
          </li>
           <li class="nav-item">
            <a class="nav-link" aria-current="page" href="/addform">New add</a>
          </li>
          <li class="nav-item">
            <a class="nav-link" aria-current="page" href="/logout" @click="logout">Logout</a>
          </li>
          <li class="nav-item">
            <a style="color: yellow;">Hello {{authname}}</a>
          </li>
         
        </ul>
       
      </div>
    </nav>

</template>

<script lang="ts">
import {computed} from 'vue';
import {useStore} from "vuex";


export default {
    name: "NavComponent",
    setup() {
      const store = useStore();


      const auth = computed(()=> store.state.authentication)

      const authname = computed(()=> store.state.username)

      console.log(authname)

      const logout = async () => {

         await fetch('https://localhost:7137/logout', {
            method: 'POST',
            headers: {'Content-Type':'application/json'},
            credentials: 'include'
        });
          await store.dispatch('setAuth',false);
          sessionStorage.removeItem("accessToken");
        window.location.href = '/login';

      }

      return {
        auth,
        authname,
        logout
      }

    }
}
</script>