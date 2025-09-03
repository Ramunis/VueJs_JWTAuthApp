<template>

<form @submit.prevent="submit">
     <h3>Регистрация в системе</h3>
  <p>
      <label>Введите username</label><br />
      <input v-model="data.username" type="text">
  </p>
  <p>
      <label>Введите пароль</label><br />
      <input v-model="data.password" type="password"/>
  </p>

  <p>
      <label>Повторите пароль</label><br />
      <input v-model="data.repeatpassword" type="password"/>
  </p>

  <p>
      <label>Введите Имя</label><br />
      <input v-model="data.name" type="text"/>
  </p>
  <p>
      <label>Введите Фамилию</label><br />
      <input v-model="data.surname" type="text"/>
  </p>
  <p>
      <label>Введите Город</label><br />
      <input v-model="data.city" type="text"/>
  </p>
  <p>
      <label>Введите email</label><br />
      <input v-model="data.email" type="email"/>
  </p>
  <p>
      <label>Введите телефон</label><br />
      <input v-model="data.phone" type="text"/>
  </p>
  <input type="submit" id="submitRegister" value="Зарегистрироваться" />
</form>

</template>

<script lang="ts">
import {reactive} from 'vue';
import {useRouter} from "vue-router";

export default {
    name: "RegisterView",
    setup() {
      const data= reactive({
        username: '',
        password: '',
        repeatpassword: '',
        name: '',
        surname: '',
        city: '',
        email: '',
        phone: ''
     });
     const router = useRouter()

     const submit = async () => {

        if (data.password != data.repeatpassword) {
            alert('Пароли не совпадают!');
        }
        else
        {
        //alert(data);
        const response = await fetch('https://localhost:7137/api/reg', {
            method: 'POST',
            headers: {"Accept": "application/json", "Content-Type": "application/json" },
            body: JSON.stringify(data)
        });
        
         if (response.ok === true) 
         {
         // получаем данные
         const data = await response.json();
         //alert(data.status+";"+data.username);
         await router.push('/login');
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