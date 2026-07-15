<template>
    <div class="card">
        <TabMenu :model="items" class="center-tabmenu">
        </TabMenu>
    </div>
</template>

<script setup>
import { ref } from 'vue';

const items = ref([
    { label: 'Events', icon: 'pi pi-calendar' },
    { label: 'Umrah', icon: 'pi pi-star' },
    { label: 'Tours', icon: 'pi pi-map' },
    { label: 'Visit Saudia', icon: 'pi pi-flag' },
    { label: 'Visa', icon: 'pi pi-id-card' },
    { label: 'Insurance', icon: 'pi pi-shield' },
    { label: 'Movies', icon: 'pi pi-video' }
]);


</script>

<style scoped>
@import 'primeicons/primeicons.css';

.center-tabmenu {
    display: flex;
    justify-content: center;
    margin-top: 5px;
}


</style>