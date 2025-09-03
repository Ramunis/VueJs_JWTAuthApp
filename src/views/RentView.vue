<template>

    

       <body class="bg-light">

    <main role="main" class="container">

 <div v-for="rent in listRent" :key="rent.id" class="col-md-4 product-men">
       <h2>Объявление № {{ id }}</h2>

       <div class="my-3 p-3 bg-white rounded box-shadow">
         <div class="men-thumb-item">
                                        <img :src="rent.img" class="img-fluid" alt="">
                                    </div>
        <div class="media text-muted pt-3">
          <img data-src="holder.js/32x32?theme=thumb&bg=007bff&fg=007bff&size=1" alt="" class="mr-2 rounded">
          <p class="media-body pb-3 mb-0 small lh-125 border-bottom border-gray">
            <strong class="d-block text-gray-dark">Adres</strong>
            {{ rent.adres }}          </p>
        </div>
        <div class="media text-muted pt-3">
          <img data-src="holder.js/32x32?theme=thumb&bg=e83e8c&fg=e83e8c&size=1" alt="" class="mr-2 rounded">
          <p class="media-body pb-3 mb-0 small lh-125 border-bottom border-gray">
            <strong class="d-block text-gray-dark">District</strong>
               {{ rent.districtId }}        </p>
        </div>
        <div class="media text-muted pt-3">
          <img data-src="holder.js/32x32?theme=thumb&bg=6f42c1&fg=6f42c1&size=1" alt="" class="mr-2 rounded">
          <p class="media-body pb-3 mb-0 small lh-125 border-bottom border-gray">
            <strong class="d-block text-gray-dark">Service</strong>
              {{ rent.servicId }} 
          </p>
        </div>
         <div class="media text-muted pt-3">
          <img data-src="holder.js/32x32?theme=thumb&bg=6f42c1&fg=6f42c1&size=1" alt="" class="mr-2 rounded">
          <p class="media-body pb-3 mb-0 small lh-125 border-bottom border-gray">
            <strong class="d-block text-gray-dark">Data</strong>
              {{ rent.dat }}
          </p>
        </div>
         <div class="media text-muted pt-3">
          <img data-src="holder.js/32x32?theme=thumb&bg=6f42c1&fg=6f42c1&size=1" alt="" class="mr-2 rounded">
          <p class="media-body pb-3 mb-0 small lh-125 border-bottom border-gray">
            <strong class="d-block text-gray-dark">Owner</strong>
              {{ rent.ownerId }}
          </p>
        </div>
         <div class="media text-muted pt-3">
          <img data-src="holder.js/32x32?theme=thumb&bg=6f42c1&fg=6f42c1&size=1" alt="" class="mr-2 rounded">
          <p class="media-body pb-3 mb-0 small lh-125 border-bottom border-gray">
            <strong class="d-block text-gray-dark">Square</strong>
              {{ rent.sq }}
          </p>
        </div>
         <div class="media text-muted pt-3">
          <img data-src="holder.js/32x32?theme=thumb&bg=6f42c1&fg=6f42c1&size=1" alt="" class="mr-2 rounded">
          <p class="media-body pb-3 mb-0 small lh-125 border-bottom border-gray">
            <strong class="d-block text-gray-dark">Level</strong>
               {{ rent.level }}
          </p>
        </div>
         <div class="media text-muted pt-3">
          <img data-src="holder.js/32x32?theme=thumb&bg=6f42c1&fg=6f42c1&size=1" alt="" class="mr-2 rounded">
          <p class="media-body pb-3 mb-0 small lh-125 border-bottom border-gray">
            <strong class="d-block text-gray-dark">Term</strong>
               {{ rent.term }}
          </p>
        </div>
         <div class="media text-muted pt-3">
          <img data-src="holder.js/32x32?theme=thumb&bg=6f42c1&fg=6f42c1&size=1" alt="" class="mr-2 rounded">
          <p class="media-body pb-3 mb-0 small lh-125 border-bottom border-gray">
            <strong class="d-block text-gray-dark">Price</strong>
               {{ rent.price }}
          </p>
        </div>
        <small class="d-block text-right mt-3">
        </small>
      </div>

      </div>
  
    </main>
    </body>


</template>

<script>
import {useRouter} from "vue-router";

         const router = useRouter()

    export default {
        name: 'RentView',
       props: ['id'],
        data() {
            return {
                listRent: null,
            }
        },
        components: {},
        created() {
            this.loadListRent()
        },
        methods: {
            async loadListRent() {
                this.listRent = await fetch(`https://localhost:7137/api/contracts/${this.id}`).then(response => response.json())
            }
        }
    }
    
</script>