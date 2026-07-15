<template>
    <div>
        <h1>Home Page</h1>
        <div class="container">
            <p>My Shows</p>
            <p>Total shows: {{shows.length}} & Computed Total ({{factor}}): {{total_count}}</p>
            <div class="add-section">
                <input type="text"
                v-model="newShowName"
                placeholder="Enter show name"
                />
                <button :disabled="!textEmpty" @click="addShow" class="add-button">Add Show</button>
            </div>

            <div class ="list-section">
                <p v-if="shows.length === 0">No shows added yet.</p>
                <div v-for="show in filteredShows()" :key="show.id" class="show-item">
                    <input type="checkbox" v-model="show.done" />
                    <span :class="{ done: show.done }">{{ show.name }}</span>
                    <button @click="removeShow(show.id)" class="remove-button"><span color="red" class="span-text">X</span></button>
                </div>
            </div>
        </div>

    <button @click="goToAbout">Go to About Page</button>
    </div>
    <div>
        <p>First: {{ first }}</p>
        <p>Last: {{ last }}</p>
        <button @click="first = 'Jane'">Change First</button>
        <button @click="last = 'Doe'">Change Last</button>
    </div>
    <div>
        <childComp @update="update" :msg="msg"/>
    </div>

</template>

<script setup>
import { ref, computed, watch } from 'vue';
import childComp from './childComp.vue'

const first = ref('John');
const last = ref('Smith');
// multiple values
watch([first,last], ([newFirst, newLast], [oldFirst, oldLast]) => {
    console.log(`First changed from ${oldFirst} to ${newFirst}`);
    console.log(`Last changed from ${oldLast} to ${newLast}`);
});

const shows =ref([])
const newShowName = ref('')
const textEmpty = computed(() => newShowName.value.trim() !== '')
const factor = ref(10)
const total_count = computed(() => shows.value.length * factor.value)
const msg = ref("Hello from the parent component!");
function update(newMessage) {
    msg.value = newMessage;
}
function addShow()
{
    if(newShowName.value.trim() !== '') {
        shows.value.push({ id: Date.now(), name: newShowName.value.trim(), done: false });
        newShowName.value = '';
    }
}

function filteredShows() {
    return shows.value;
}

function removeShow(showId) {
    shows.value = shows.value.filter(show => show.id !== showId);
}


function goToAbout() {
    navigateTo('/about');
}
</script>

<style scoped>

.done{
    text-decoration: line-through;
}

.add-button{
    background-color: #a5a5a5;
}

input{
    padding: 8px;
    border-radius: 4px;
    border: 1px solid #ccc;
    font-size: 14px;
}

.remove-button{
    border-radius: 32px;
    padding: 4px 8px;
    background-color: #a5a5a5;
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
    border: none;
    color: white;
    padding: 10px 20px;
    border-radius: 8px;
    font-size: 12px;
    cursor: pointer;
    margin: 8px
}

button:hover:not(disabled){
    background-color: #217421;
}

button:disabled{
    background-color: #a5a5a5;
    cursor: not-allowed;
}

button:disabled:hover{
    background-color: #a5a5a5;
    cursor: not-allowed;
}

</style>