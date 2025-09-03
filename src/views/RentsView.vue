<template>

                    <body>

    <main role="main">

     

      <div class="album py-5 bg-light">
        <div class="container">

          <div class="row">

            <div v-for="rent in listRents" :key="rent.id" class="col-md-4">
              <div class="card mb-4 box-shadow">
                <img class="card-img-top" :src="rent.img" alt="Card image cap">
                <div class="card-body">
                  <h4 class="">
                                            <a v-bind:href="'rents/' + rent.id" class="editContent">{{ rent.adres }}</a>
                                        </h4>
                  <p class="card-text">{{rent.districtId}}</p>
                  <div class="d-flex justify-content-between align-items-center">
                    <div class="btn-group">
                      <button type="button" class="btn btn-sm btn-outline-secondary">View</button>
                      <button type="button" class="btn btn-sm btn-outline-secondary">Edit</button>
                    </div>
                    <small class="text-muted">{{rent.dat}}</small>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>

    </main>
    </body>
</template>

<script lang="ts">
import {useStore} from "vuex";
import {computed} from 'vue';

 const store = useStore();

    export default {
        name: 'RentsView',
        data() {
            return {
                listRents: []            }
        },
        components: {},
        created() {
            this.loadListRents()
        
        },
        methods: {
            async loadListRents() {
                this.listRents = await fetch(`https://localhost:7137/api/contracts`).then(response => response.json())
            }
        }
    }
    
</script>