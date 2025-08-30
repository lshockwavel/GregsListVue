<script setup>
import { AppState } from '@/AppState.js';
import { Job } from '@/models/Job.js';
import { jobsService } from '@/services/JobsService.js';
import { Pop } from '@/utils/Pop.js';
import { Modal } from 'bootstrap';
import { onMounted, onUnmounted, ref, watch } from 'vue';


const formData = ref({
    description: '',
    jobTitle: '',
    rate: null,
    hours: null,
    company: ''
})

const props = defineProps({ job: {type: Job}})


onMounted(() => {
    getJobById();
    console.log("job details for update form:", AppState.activeJob)
});

onUnmounted(() => {
    AppState.activeJob = null;
    console.log("leaving and clearing out active form", AppState.activeJob)
})

watch(() => props.job, (newJob) => {
    if(!newJob) return
    Object.assign(formData.value, props.job)

    console.log("Job on updateForm:", newJob);
}, {immediate: true });

function submitForm(){
    if(props.job){
        updateJob()
    } else {
        createJog()
    }
}

async function createJog() {
    console.log('CREATING')
}

async function updateJob() {
    try {
        await jobsService.updateJob(formData.value)
        Modal.getOrCreateInstance('#job-update-form').hide();
    } catch (error) {
        Pop.toast('Could not update Job', 'error');
        console.error(error)
    }
}

async function getJobById() {
    if(!props.job || !props.job?.id) return;
    try {
        await jobsService.getJobById(props.job.id)
    } catch(error) {
        Pop.toast(`Could not get back job id of ${props.job.id}`, 'error')
        console.log(error)
    }
}

</script>


<template>
    <form @submit.prevent="updateJob()" class="row">
        <section>{{AppState.secretMessage}}</section>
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