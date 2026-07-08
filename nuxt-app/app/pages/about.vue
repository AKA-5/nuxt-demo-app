<template>
    <div>
        <h1>About Page</h1>
        <p>This is the about page.</p>

        <button @click="goToHome">Go to Home Page</button>
    </div>

</template>

<script setup>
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
    color: white;
    padding: 10px 20px;
    border-radius: 8px;
    font-size: 16px;
    cursor: pointer;

}

button:hover{
    background-color: #0f4a12;
}

</style>
