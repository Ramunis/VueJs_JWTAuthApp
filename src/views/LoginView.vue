<template>
 <form class="form-signin" @submit.prevent="submit">
      <img class="mb-4" src="https://getbootstrap.com/docs/4.0/assets/brand/bootstrap-solid.svg" alt="" width="72" height="72">
      <h1 class="h3 mb-3 font-weight-normal">Please sign in</h1>
      <label for="username" class="sr-only">Username</label>
      <input type="username" v-model="data.username" class="form-control" placeholder="Username" required autofocus>
      <label for="password" class="sr-only">Password</label>
      <input type="password" v-model="data.password" class="form-control" placeholder="Password" required>
      
      <button class="btn btn-lg btn-primary btn-block" type="submit">Sign in</button>
      <p class="mt-5 mb-3 text-muted">&copy; 2021-2025</p>
    </form>
</template>

<script lang="ts">
import {onMounted, ref} from 'vue';
import {useStore} from "vuex";
import {reactive} from 'vue';
import {computed} from 'vue';
import {useRouter} from "vue-router";

export default {
    name: "LoginView",
    setup() {
      const data = reactive({
         username: '',
         password: ''
      });
      const router = useRouter();

      const submit = async () => {
        const response = await fetch('https://localhost:7137/api/login', {
            method: 'POST',
            headers: {"Accept": "application/json", "Content-Type": "application/json"},
            credentials: 'include',
            body: JSON.stringify(data)
        });

        if (response.ok === true) 
         {
          var tokenKey = "accessToken";
         // получаем данные
         const data = await response.json();
         //alert(data.username);
          localStorage.setItem(tokenKey, data.access_token);

         

        await router.push('/');
         }
         else
         {
            alert(response.status);
         }
      }

      return {
        data,
        submit
       }
    }
}
</script>