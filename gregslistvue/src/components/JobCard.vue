<script setup>
import { AppState } from '@/AppState.js';
import { Job} from '@/models/Job.js';
import { jobsService } from '@/services/JobsService.js';
import { Pop } from '@/utils/Pop.js';
import { computed } from 'vue';
import ModalWrapper from './ModalWrapper.vue';
import JobUpdateForm from './JobUpdateForm.vue';


const user = computed(() => AppState.account)

const props = defineProps({job: {type: Job, required: true}})

const emit = defineEmits(['update'])

async function deleteJob() {
    try {
        const confirm = await Pop.confirm('Has this role been "Filled"?')
        if(confirm) {
            await jobsService.deleteJob(props.job.id);
        }
        else { return }
    } catch (error) {
        Pop.toast(`Could not delete this Job: ${props.job.description}`, 'error');
        console.error(error)
    }
}

</script>


<template>
    <div class="card">
        <div class="card-body">
            <h5 class="card-title">{{ job.jobTitle }} at {{ job.company }}</h5>
            <p><span class="fw-bold">Rate:</span> {{ job.rate }}  <span class="fw-bold">Hours: </span> {{ job.hours }}</p>
            <p><span class="fw-bold">Description:</span>{{ job.description }}</p>
        </div>
        <button type="button" @click="deleteJob()" v-if="job.creatorId == user?.id" class="btn btn-danger">Delete Job</button>
        <!-- <button type="button" class="btn btn-primary" v-if="Job.creatorId == user?.id" data-bs-toggle="modal" data-bs-target="#Job-update-form">Update Job</button>
        <ModalWrapper modalId="Job-update-form">
            <h3>Update Job</h3>
            <JobUpdateForm :Job="Job"/>
        </ModalWrapper> -->
        <button type="button" @click="emit('update', job, 'seomthing')" class="btn btn-primary" v-if="job.creatorId == user?.id">Update Job</button>
        <button @click="AppState.secretMessage = job.description">click me</button>
    </div>
</template>


<style lang="scss" scoped>

</style>