<template>
{{message}}

 <body class="bg-light">

    <main role="main" class="container">

      <div  v-if="auth" class="my-3 p-3 bg-white rounded box-shadow">
        <h6 class="border-bottom border-gray pb-2 mb-0">Personal account</h6>
        <div class="media text-muted pt-3">
          <img data-src="holder.js/32x32?theme=thumb&bg=007bff&fg=007bff&size=1" alt="" class="mr-2 rounded">
          <p class="media-body pb-3 mb-0 small lh-125 border-bottom border-gray">
            <strong class="d-block text-gray-dark">Username</strong>
             {{un}}          </p>
        </div>
        <div class="media text-muted pt-3">
          <img data-src="holder.js/32x32?theme=thumb&bg=e83e8c&fg=e83e8c&size=1" alt="" class="mr-2 rounded">
          <p class="media-body pb-3 mb-0 small lh-125 border-bottom border-gray">
            <strong class="d-block text-gray-dark">Name</strong>
              {{name}}          </p>
        </div>
        <div class="media text-muted pt-3">
          <img data-src="holder.js/32x32?theme=thumb&bg=6f42c1&fg=6f42c1&size=1" alt="" class="mr-2 rounded">
          <p class="media-body pb-3 mb-0 small lh-125 border-bottom border-gray">
            <strong class="d-block text-gray-dark">Surname</strong>
               {{surname}}
          </p>
        </div>
         <div class="media text-muted pt-3">
          <img data-src="holder.js/32x32?theme=thumb&bg=6f42c1&fg=6f42c1&size=1" alt="" class="mr-2 rounded">
          <p class="media-body pb-3 mb-0 small lh-125 border-bottom border-gray">
            <strong class="d-block text-gray-dark">City</strong>
               {{city}}
          </p>
        </div>
         <div class="media text-muted pt-3">
          <img data-src="holder.js/32x32?theme=thumb&bg=6f42c1&fg=6f42c1&size=1" alt="" class="mr-2 rounded">
          <p class="media-body pb-3 mb-0 small lh-125 border-bottom border-gray">
            <strong class="d-block text-gray-dark">Email</strong>
               {{email}}
          </p>
        </div>
         <div class="media text-muted pt-3">
          <img data-src="holder.js/32x32?theme=thumb&bg=6f42c1&fg=6f42c1&size=1" alt="" class="mr-2 rounded">
          <p class="media-body pb-3 mb-0 small lh-125 border-bottom border-gray">
            <strong class="d-block text-gray-dark">Phone</strong>
               {{phone}}
          </p>
        </div>
        <small class="d-block text-right mt-3">
        </small>
      </div>
  
    </main>
    </body>



</template>

<script lang="ts">
import {onMounted, ref} from 'vue';
import {useStore} from "vuex";
import {reactive} from 'vue';
import {computed} from 'vue';
import {useRouter} from "vue-router";


export default {
    name: "HomeView",
    setup() {

        const message = ref('You are not auth!');
        const store = useStore();
        const auth = computed(()=> store.state.isauth)
        let un = computed(()=> store.state.username)
        let name = computed(()=> store.state.name)
        let surname = computed(()=> store.state.surname)
        let city = computed(()=> store.state.city)
        let email = computed(()=> store.state.email)
        let phone = computed(()=> store.state.phone)

         const router = useRouter()

        onMounted(async () => {
            var tokenKey = "accessToken";
            const token = sessionStorage.getItem(tokenKey);

            try {
              const response = await fetch('https://localhost:7137/api/data', {
            headers: {
           "Accept": "application/json",
            "Authorization": "Bearer " + token  // передача токена в заголовке
         },
            credentials: 'include'
        });

        const content = await response.json();


        message.value = "Welcome " +content.username;




        await store.dispatch('setAuth',true);
        store.commit('SET_USERNAME', content.username);
        store.commit('SET_NAME', content.name);
        store.commit('SET_SURNAME', content.surname);
        store.commit('SET_CITY', content.city);
        store.commit('SET_EMAIL', content.email);
        store.commit('SET_PHONE', content.phone);

            } catch (e) {
               await store.dispatch('setAuth',false);
            }

        });

        return {
            message,
            auth,
            un,
            name,
            surname,
            city,
            email,
            phone
        }
    }
}
</script>