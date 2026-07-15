<script setup lang="ts">
const count = ref(0)

const restaurants = ref([
  { name: 'Spice Villa', branches: 3, bookingsToday: 24 },
  { name: 'Cafe Aroma', branches: 1, bookingsToday: 8 },
  { name: 'Granade Diner', branches: 5, bookingsToday: 41 },
])
</script>

<template>
  <div style="padding: 40px; max-width: 600px;">
    <h1>PrimeVue Test Page</h1>

    <Button label="Click me" @click="count++" />
    <p>Clicked {{ count }} times</p>

    <Card style="margin-top: 20px;">
      <template #title>Total Bookings</template>
      <template #content>1,284</template>
    </Card>

    <InputText placeholder="Restaurant name" style="margin-top: 20px;" />

    <DataTable :value="restaurants" style="margin-top: 30px;">
      <Column field="name" header="Restaurant" sortable />
      <Column field="branches" header="Branches" sortable />
      <Column field="bookingsToday" header="Bookings Today" sortable />
    </DataTable>

    <AutoComplete
      :suggestions="restaurants"
      field="name"
      placeholder="Search for a restaurant"
      style="margin-top: 20px;"
    />
  </div>
</template>