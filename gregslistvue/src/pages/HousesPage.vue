<script setup>
import { AppState } from '@/AppState.js';
import HouseCard from '@/components/HouseCard.vue';
import HouseCreateForm from '@/components/HouseCreateForm.vue';
import HouseUpdateForm from '@/components/HouseUpdateForm.vue';
import ModalWrapper from '@/components/ModalWrapper.vue';
import { housesService } from '@/services/HousesService.js';
import { Pop } from '@/utils/Pop.js';
import { Modal } from 'bootstrap';
import { computed, nextTick, onMounted, ref } from 'vue';

const houses = computed(() => AppState.houses);


onMounted(() => {
    getHouses()
})

// Hopefully this will work?
const selectedHouse = ref(null);

function openUpdateModal(house) {
  selectedHouse.value = house;
  nextTick(() => {
    Modal.getOrCreateInstance('#house-update-form').show();
  });
}

async function getHouses() {
    try {
        await housesService.getHouses();
    }
    catch (error) {
      Pop.toast("could not get houses", error);
      console.error(error);
    }
}
</script>


<template>
    <div class="container">
        <button class="btn btn-primary fab-btn" data-bs-toggle="modal" data-bs-target="#house-form">List your
            House</button>
        <ModalWrapper modalId="house-form">
            <h2>List a House</h2>
            <HouseCreateForm />
        </ModalWrapper>
        <section class="row">
            <!-- <article v-for="house in houses" :key="house.id" class="col-md-4">
                <HouseCard :house="house" />
            </article> -->
            <HouseCard v-for="house in houses" :key="house.id" :house="house" @update="openUpdateModal" class="col-md-4" data-bs-toggle="modal" data-bs-target="#house-update-form"/>
            <ModalWrapper modalId="house-update-form" v-if="selectedHouse">
                <h3>Update House</h3>
                <HouseUpdateForm :house="selectedHouse" />
            </ModalWrapper>
        </section>
    </div>
</template>


<style lang="scss" scoped>

</style>