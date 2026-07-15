<template>
    <div>
        <h1>About Page</h1>
        <p>This is the about page.</p>
        <p v-for="n in 5">{{ n }}: This is repeated text.</p>
        <p v-for="show in shows">{{show}}</p>
        <br><br>

        <button @click="goToHome">Go to Home Page</button><br><br>
        <button @click="changeImage">Change Image</button>
        <div>
            <img :src="currentImage" alt=" Dynamic Image" height="400px" width="500px" />
        </div>
    </div>

</template>

<script setup>
import { ref } from 'vue';
import img1 from '/ioio.jpg';
import img2 from '/john.jpg';
const currentImage = ref(img1);
const shows = ['Spiderman', 'John Wick', 'Batman Begins'];

function changeImage(){
    if(currentImage.value === img1){
        currentImage.value = img2;
    } else {
        currentImage.value = img1;
    }
}


function goToHome() {
    navigateTo('/');
}
</script>

<style scoped>
div {
    text-align: center;
    padding:20px;
    font-family: Arial, sans-serif;
}

button{
    background-color: #4CAF50;
    border: none;
    color: white;
    padding: 10px 20px;
    border-radius: 8px;
    font-size: 16px;
    cursor: pointer;

}

button:hover:not(:disabled){
    background-color: #0f4a12;
}

</style>
