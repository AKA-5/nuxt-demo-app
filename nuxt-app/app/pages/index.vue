<template>
    <div>
        <h1>Home Page</h1>
        <div class="container">
            <p>My Shows</p>
            <p>Total shows: {{shows.length}}</p>
            <div class="add-section">
                <input type="text"
                v-model="newShowName"
                placeholder="Enter show name"
                />
                <button :disabled="!textEmpty" @click="addShow">Add Show</button>
            </div>

            <div class ="list-section">
                <p v-if="shows.length === 0">No shows added yet.</p>
                <div v-for="show in shows" :key="show.id" class="show-item">
                    <span>{{ show.name }}</span>
                    <button @click="removeShow(show.id)" class="remove-button"><span color="red" class="span-text">X</span></button>
                </div>
            </div>
        </div>

    <button @click="goToAbout">Go to About Page</button>
    </div>
</template>

<script setup>
import { ref } from 'vue';

const shows =ref([])
const newShowName = ref('')
const textEmpty = computed(() => newShowName.value.trim() !== '')

function addShow()
{
    if(newShowName.value.trim() !== '') {
        shows.value.push({ id: Date.now(), name: newShowName.value.trim() });
        newShowName.value = '';
    }
}

function removeShow(showId) {
    shows.value = shows.value.filter(show => show.id !== showId);
}


function goToAbout() {
    navigateTo('/about');
}
</script>

<style scoped>

input{
    padding: 8px;
    border-radius: 4px;
    border: 1px solid #ccc;
    font-size: 14px;
}

.remove-button{
    border-radius: 32px;
    padding: 4px 8px;
    background-color: #e0dddc;
}

.span-text {
    color: red;
    font-weight: bold;
    font-size: 16px;
}
.container {
    text-align: center;
    padding: 20px;
    font-family: Arial, sans-serif;
}

.list-section {
    margin-top: 5px;
}

.show-item {
    display: flex;
    text-align: center;
    align-items: center;
}

div {
    text-align: center;
    align-items: center;
    font-family: Arial, sans-serif;
}

button{
    background-color: #4CAF50;
    color: white;
    padding: 10px 20px;
    border-radius: 8px;
    font-size: 12px;
    cursor: pointer;
    margin: 8px
}

button:hover{
    background-color: #217421;
}

</style>