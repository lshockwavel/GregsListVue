<script setup>
import { AppState } from '@/AppState.js';
import { House } from '@/models/House.js';
import { housesService } from '@/services/HousesService.js';
import { Pop } from '@/utils/Pop.js';
import { computed } from 'vue';
import ModalWrapper from './ModalWrapper.vue';
import HouseUpdateForm from './HouseUpdateForm.vue';


const user = computed(() => AppState.account)

const props = defineProps({house: {type: House, required: true}})

async function deleteHouse() {
    try {
        const confirm = await Pop.confirm(`Are you want to burn this house for insurance money? They will only pay out $${props.house.price / 10}`)
        if(confirm) {
            await housesService.deleteHouse(props.house.id);
        }
        else { return }
    } catch (error) {
        Pop.toast(`Could not delete this house: ${props.house.description}`, 'error');
        console.error(error)
    }
}

</script>


<template>
    <div class="card">
        <img :src="house.imgUrl" alt="House">
        <div class="card-body">
            <h5 class="card-title">{{ house.description }}</h5>
            <p><span class="fw-bold">Floors:</span> {{ house.levels }}  <span class="fw-bold">Year: </span> {{ house.year }}</p>
            <p><span class="fw-bold">Bedrooms:</span>{{ house.bedrooms }}  <span class="fw-bold">Bathrooms:</span> {{ house.bathrooms }}</p>
            <div class="text-end">
                <span> <i class="mdi mdi-currency-usd"></i> {{ house.priceFormat }}</span>
            </div>
        </div>
        <button type="button" @click="deleteHouse()" v-if="house.creatorId == user?.id" class="btn btn-danger">Burn House</button>
        <!-- <button type="button" class="btn btn-primary" v-if="house.creatorId == user?.id" data-bs-toggle="modal" data-bs-target="#house-update-form">Update House</button>
        <ModalWrapper modalId="house-update-form">
            <h3>Update House</h3>
            <HouseUpdateForm :house="house"/>
        </ModalWrapper> -->
        <button type="button" @click.stop="$emit('update', house)" v-if="house.creatorId == user?.id" class="btn btn-primary">Update House</button>
    </div>
</template>


<style lang="scss" scoped>

</style>