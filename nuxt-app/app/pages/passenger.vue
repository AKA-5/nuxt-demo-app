<template>
    <div class="passenger-container">
        <div class="passenger-card">
            <div class="passenger-header">
                <h3>Select Passengers</h3>
            </div>

            <div class="passenger-body">
                <div class="passenger-type">
                    <span><strong>Adults</strong></span> <span style="font-size: 14px;">(12 years & above)</span>
                    <Button text rounded size="small" @click="passengers.adults = Math.max(1, passengers.adults - 1)">-</Button>
                    <span class="span-space">{{ passengers.adults }}</span>
                    <Button text rounded size="small" @click="passengers.adults++">+</Button>
                </div>
                <div class="passenger-type">
                    <span><strong>Children</strong></span> <span style="font-size: 14px;">(2-11 years)</span>
                    <Button text rounded size="small" @click="passengers.children = Math.max(0, passengers.children - 1)">-</Button>
                    <span class="span-space">{{ passengers.children }}</span>
                    <Button text rounded size="small" @click="passengers.children++">+</Button>
                </div>
                <div class="passenger-type">
                    <span><strong>Infants</strong></span> <span style="font-size: 14px;">(under 2 years)</span>
                    <Button text rounded size="small" @click="passengers.infants = Math.max(0, passengers.infants - 1)">-</Button>
                    <span class="span-space">{{ passengers.infants }}</span>
                    <Button text rounded size="small" @click="passengers.infants++">+</Button>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref } from 'vue';
const passengers = ref({
    adults: 1,
    children: 0,
    infants: 0
});
</script>

<style scoped>

Button{
    background-color: green;
    color: white;
    border-radius: 5px;
    border: none;   
    padding: 5px 10px;
    margin: 0 5px;
}

Button:Hover{
    background-color: black;
}

.passenger-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.span-space {
    margin: 0 10px;
    font-size: 16px;
}

.passenger-type {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 5px;
}

.passenger-container {
    display: flex;
    height: 100vh;
}

.passenger-card {
    margin: auto;
    padding: 20px;
    border: 1px solid #ccc;
    border-radius: 8px;
    width: auto;
    background-color: black;
}
</style>