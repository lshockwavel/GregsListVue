<script setup>
import { jobsService } from '@/services/JobsService.js';
import { Pop } from '@/utils/Pop.js';
import { Modal } from 'bootstrap';
import { ref } from 'vue';


const formData = ref({
    description: '',
    jobTitle: '',
    rate: null,
    hours: null,
    company: ''
})

async function createJob() {
    try {
        await jobsService.createJob(formData.value)
        Modal.getOrCreateInstance('#job-form').hide();
    } catch (error) {
        Pop.toast('Could not create Job', 'error');
        console.error(error)
    }
}

</script>


<template>
    <form @submit.prevent="createJob()" class="row">
        <div class="col-6">
            <label for="Job-company">Company</label>
            <input type="text" v-model="formData.company" class="form-control" min="0" required id="Job-company" name="company">
        </div>
        <div class="col-6">
            <label for="Job-jobTitle">Title</label>
            <input type="text" v-model="formData.jobTitle" class="form-control" minlength="1" required id="Job-jobTitle" name="jobTitle">
        </div>
        <div class="col-6">
            <label for="Job-hours">Hours</label>
            <input type="number" v-model="formData.hours" class="form-control" min="1" required id="Job-hours" name="hours">
        </div>
        <div class="col-6">
            <label for="Job-rate">Rate</label>
            <input type="number" v-model="formData.rate" class="form-control" min="1" required id="Job-rate" name="rate">
        </div>
        <div class="col-12">
            <label for="Job-description">Description</label>
            <input type="text" v-model="formData.description" class="form-control">
        </div>
        <div class="col-12 text-end">
            <button class="btn btn-primary">Submit <i class="mdi mdi-home-plus-outline"></i></button>
        </div>
    </form>
</template>


<style lang="scss" scoped>

</style>