<template>
    <div class="search-container">
        <div class="search-box">
            <AutoComplete 
                v-model="selectedAirport" 
                :suggestions="filteredSuggestions" 
                @complete="filterSuggestions"
                placeholder="Search..."
                optionLabel="name"
                :minLength="0"
                :delay="300"
                >
                
                <template #header>
                    <span><b>Popular Airports</b></span>
                </template>

                <template #option="slotProps">
                    <div class="main-item">                        
                        <img :src="airportIcon" alt="Airport Icon" class="airport-icon">
                            
                        <div class="airport-details">                    
                            
                            <div class="airport-name">
                               <span><strong>{{ slotProps.option.code }}</strong> - <strong>{{ slotProps.option.name }}</strong></span>
                            </div>

                            <div class="airport-city">
                                <small>{{ slotProps.option.city }}</small>
                            </div>

                        </div>                        
                    </div>
                </template>
            </AutoComplete>
            <div v-if="selectedAirport" class="selected-airport">
                <p>Selected Airport: {{ selectedAirport.name }}</p>
                <p>City: {{ selectedAirport.city }}</p>
                <p>Code: {{ selectedAirport.code }}</p>
            </div>
            <div v-else class="no-selection">
                <p>No airport selected.</p>
            </div>
        </div>
        <div class="search-results">
        </div>
    </div>
</template>

<script setup>
import { ref } from 'vue';
import airportIcon from '/airport-icon.png'; 
const selectedAirport = ref(null);
const filteredSuggestions = ref([]);
const suggestions = ref([
    { code: 'KHI', name: 'Jinnah International Airport', city: 'Karachi, Pakistan' },
    { code: 'LHE', name: 'Allama Iqbal International Airport', city: 'Lahore, Pakistan' },
    { code: 'ISB', name: 'Islamabad International Airport', city: 'Islamabad, Pakistan' },
    { code: 'MUX', name: 'Multan Airport', city: 'Multan, Pakistan' },
]);

const filterSuggestions = (event) => {
    const query = event.query.toLowerCase();
    console.log('Event:', event); 
    console.log('Query:', event.query);
    filteredSuggestions.value = [];

    if (!query) {
        filteredSuggestions.value = [];
        return;
    }
    filteredSuggestions.value = suggestions.value.filter(suggestion => 
        suggestion.name.toLowerCase().includes(query) || 
        suggestion.city.toLowerCase().includes(query) || 
        suggestion.code.toLowerCase().includes(query)
    );
};


</script>

<style scoped>
.search-container {
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 20px;
}

.search-box {
    width: 100%;
    max-width: 600px;
    margin-bottom: 20px;
}

.no-selection {
    color: red;
}

.airport-icon {
    width: 24px;
    height: 24px;
    margin-right: 10px;
}

.airport-details {
    display: flex;
    flex-direction: column;
}

.airport-name {
    font-weight: bold;
}

.airport-city {
    color: #888;
}

</style>