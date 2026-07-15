<template>
    <!-- Main Div -->
     <div class="outer-div">
        <div class="inner-sidebar-div">
            <div style="padding: 5px; cursor: pointer;">Logo</div>
            <!-- Add 4 menu items here -->
             <div style="padding: 5px; cursor: pointer;">Menu Item 1</div>
             <div style="padding: 5px; cursor: pointer;">Menu Item 2</div>
             <div style="padding: 5px; cursor: pointer;">Menu Item 3</div>
             <div style="padding: 5px; cursor: pointer;">Menu Item 4</div>

        </div>

        <div class="inner-main-div">
            <div class="inner-header-dashboard">
                <div class="header-left">
                    <span>☰</span>
                    <span>Dashboard</span>
                </div>
                <div class="header-right">
                    <span>🔔</span>
                    <span>UserName</span>
                    <!-- circular profile img-->
                    <span style="width: 30px; height: 30px; border-radius: 50%; background-color: orange;"></span>
                </div>
            </div>
            
            <div class="inner-content-dashboard">
                <div class="stats-row">
                    <div class="stat-card" v-for="(stat, index) in stats" :key="index">
                        <Card>
                            <template #content>
                                <div class="stat-top">
                                    <h2>{{ stat.value }}</h2>
                                    <p>{{ stat.title }}</p>
                                </div>
                                <div class="stat-icon">
                                     <i :class="'pi'  + stat.icon" />
                                </div>
                                <div>
                                    <ProgressBar :value="stat.progress"/>
                                </div>
                            </template>
                        </Card>
                    </div>
                </div>
                <!-- Charts-->
            </div>

        </div>
    </div>
</template>

<script setup>
const stats = ref([
    { title: 'Total Menus', value: 120, progress: 75 },
    { title: 'Active Users', value: 80, progress: 60 },
    { title: 'Total Orders', value: 150, progress: 80 },
    { title: 'Total Revenue', value: '$5,000', progress: 90 }
]);
</script>


<style scoped>

.stat-top{
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    gap: 5px;
}

.stat-top h2{
    margin: 0;
    font-size: 24px;
}

.stat-top p{
    margin: 0;
    font-size: 14px;
}

.stat-icon{
    font-size: 1.1rem;
    color: pink;
}

.stats-row{
    display: flex;
    gap: 10px;
    flex-direction: row;
    flex: 1;
    flex-wrap: wrap;
}

.stat-card{
    flex: 1;
    min-width: 200px;
}

.outer-div {
    display: flex;
    flex-direction: row;
    height: 100vh;
}
.inner-sidebar-div {
    width: 80px;
    background-color: red;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 10px;
}
.inner-main-div {
    flex: 1;
    background-color: blue;
}

.inner-header-dashboard {
    display: flex;
    justify-content: space-between;
    align-items: center;
    background-color: green;
    padding: 10px;
}
.header-left {
    display: flex;
    align-items: center;
    gap: 5px;
}
.header-right {
    display: flex;
    align-items: center;
    gap: 10px;
}
.inner-content-dashboard {
    background-color: yellow;
    padding: 20px;
    display: flex;
    flex-direction: column;
    gap: 10px;
}
</style>

