<script setup>
import { AppState } from '@/AppState.js';
import { House } from '@/models/House.js';
import { housesService } from '@/services/HousesService.js';
import { Pop } from '@/utils/Pop.js';
import { Modal } from 'bootstrap';
import { onMounted, ref, watch } from 'vue';

const formData = ref({
    description: '',
    bathrooms: null,
    bedrooms: null,
    year: null,
    price: null,
    imgUrl: '',
    levels: null
})

const props = defineProps({ house: {type: House, required: true}})

// const props2 = defineProps()

onMounted(() => {
  getHouseById();
  console.log("house details for update:", AppState.activeHouse)
});

watch(() => props.house, (newHouse) => {
  Object.assign(formData.value, newHouse);
  console.log("House on updateForm:", formData.value);
}, { immediate: true });

// If the house prop can change after mount, add a watcher:
// watch(() => props.house, (newHouse) => {
//   Object.assign(formData.value, newHouse);
//   console.log("House on updateForm:", formData.value)
//   console.log("update receiving Data:", props.house)
// }, { immediate: true });

async function updateHouse() {
    try {
        await housesService.updateHouse(formData.value);
        Modal.getOrCreateInstance('#house-update-form').hide();
    } catch (error) {
        Pop.toast("Could not update the House Details", 'error')
        console.error(error)
    }
}

async function getHouseById() {
    if (!props.house || !props.house.id) return;
    try {
        await housesService.getHouseById(props.house.id)
    } catch(error) {
        Pop.toast(`Could not get back house id of ${props.house.id}`, 'error')
        console.log(error)
    }
}

</script>


<template>
    <form @submit.prevent="updateHouse()" class="row">
        <div class="col-6">
            <label for="house-price">Price</label>
            <input type="number" v-model="formData.price" class="form-control" min="0" required id="house-price" name="price" >
        </div>
        <div class="col-6">
            <label for="house-year">Year</label>
            <input type="number" v-model="formData.year" class="form-control" min="0" max="2030" required id="house-year" name="year">
        </div>
        <div class="col-4">
            <label for="house-bathrooms">Bathrooms</label>
            <input type="number" v-model="formData.bathrooms" class="form-control" min="1" required id="house-bathrooms" name="bathrooms">
        </div>
        <div class="col-4">
            <label for="house-bedrooms">Bedrooms</label>
            <input type="number" v-model="formData.bedrooms" class="form-control" min="1" required id="house-bedrooms" name="bedrooms">
        </div>
        <div class="col-4">
            <label for="house-levels">Levels</label>
            <input type="number" v-model="formData.levels" class="form-control" min="1" required id="house-levels" name="levels">
        </div>
        <div class="col-12">
            <label for="house-description">Description</label>
            <input type="text" v-model="formData.description" class="form-control">
        </div>
        <div class="col-12">
            <label for="house-imgUrl">Image</label>
            <input type="url" name="image" id="house-imgUrl" v-model="formData.imgUrl" class="form-control">
        </div>
        <div class="col-12">
            <label for="house-imgUrl">Preview</label>
            <img :src="formData.imgUrl" alt="House Preview" class="preview">
        </div>
        <div class="col-12 text-end">
            <button class="btn btn-primary">Submit <i class="mdi mdi-home-plus-outline"></i></button>
        </div>
    </form>
</template>


<style lang="scss" scoped>

.preview {
    max-height: 10em;
    width: 100%;
    object-fit: contain;
}

</style>