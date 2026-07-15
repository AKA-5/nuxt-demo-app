<script setup>
const props = defineProps({
    msg: {
        type: String,
        required: true
    }
})

const emit = defineEmits(['update'])

function sendMessage() {
    emit('update', 'Hello from the child component!');
}

</script>

<template>
    <h1>{{ msg  || 'No message yet from Parent Component!'}}</h1>
    <button @click="sendMessage">Update Message</button>
</template>