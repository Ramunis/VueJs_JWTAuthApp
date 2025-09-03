<template>

    <form @submit.prevent="submit">
        <h3>Размещение объявления</h3>

        <label for="district">Выберите район</label>
        <select v-model="data.district" id="district" name="district">
            <option value="1">Ленинский район</option>
            <option value="2">Фрунзенский район</option>
            <option value="3">Первомайский район</option>
            <option value="4">Первореченский район</option>
            <option value="5">Советский район</option>
            <option value="6">Остров Русский</option>
            <option value="7">г Артём</option>
        </select>

        <label for="service">Выберите услугу</label>
        <select v-model="data.servic" id="service" name="service">
            <option value="1">Кракосрочная аренда</option>
            <option value="2">Аренда</option>
        </select>

        <p>
            <label>Введите Адрес</label><br />
            <input v-model="data.adres" type="text"/>
        </p>
        <p>
            <label>Введите Площадь</label><br />
            <input v-model="data.sq" type="number" />
        </p>
        <p>
            <label>Введите Этаж</label><br />
            <input v-model="data.level" type="number" />
        </p>
        <p>
            <label>Введите Срок</label><br />
            <input v-model="data.term" type="number"/>
        </p>
        <p>
            <label>Введите Цену</label><br />
            <input v-model="data.price" type="number"/>
        </p>
        <p>
            <label>Введите Изображение</label><br />
            <input v-model="data.img" type="text" />
        </p>
        <input type="submit" id="saveBtn" value="Добавить" />
    </form>

</template>

<script lang="ts">
import {onMounted, ref} from 'vue';
import {reactive} from 'vue';
import {useRouter} from "vue-router";

export default {
    name: "AddformView",
    setup() {
      const data= reactive({
        district: '',
        servic: '',
        adres: '',
        sq: '',
        level: '',
        term: '',
        price: '',
        img: ''
     });

     
        onMounted(async () => {
            var tokenKey = "accessToken";
            const token = sessionStorage.getItem(tokenKey);

            if (token==null) {
                alert("Access Denied!");
                 window.location.href = '/login';
            }
        });

     const router = useRouter()

     const submit = async () => {

        var tokenKey = "accessToken";
        const token = sessionStorage.getItem(tokenKey);
        if (token == null) {
            alert('Access Denied!');
        }
        else
         {
        console.log(data);
        const response = await fetch('https://localhost:7137/api/add', {
            method: 'POST',
            headers: {
            "Accept": "application/json",
            "Content-Type": "application/json",
            "Authorization": "Bearer " + token  // передача токена в заголовке
         },
             credentials: 'include',
            body: JSON.stringify({
                    districtId: data.district,
                    servicId: data.servic,
                    adres: data.adres,
                    sq: data.sq,
                    level: data.level,
                    term: data.term,
                    price: data.price,
                    img: data.img
                })
            });
        
         if (response.ok === true) 
         {
         // получаем данные
         const data = await response.json();

         await router.push('/rents');
         }
         else
         {
            alert(response.status);
         }

        }
               
     } 

     return {
        data,
        submit
     }
}
}
</script>

<style scoped>

</style>