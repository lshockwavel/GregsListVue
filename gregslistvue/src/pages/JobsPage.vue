<script setup>
import { AppState } from '@/AppState.js';
import JobCard from '@/components/JobCard.vue';
import JobCreateForm from '@/components/JobCreateForm.vue';
import JobUpdateForm from '@/components/JobUpdateForm.vue';
import ModalWrapper from '@/components/ModalWrapper.vue';
import { jobsService } from '@/services/JobsService.js';
import { Pop } from '@/utils/Pop.js';
import { Modal } from 'bootstrap';
import { computed, nextTick, onMounted, onUnmounted, ref } from 'vue';

const jobs = computed(() => AppState.jobs);
const user = computed(() => AppState.account)


onMounted(() => {
    getJobs()
    const modalEl = document.getElementById('job-update-form');
    console.log("mounted", modalEl);
    if (modalEl) {
        modalEl.addEventListener('hidden.bs.modal', clearSelectedJob);
    }
});

onUnmounted(() => {
  const modalEl = document.getElementById('job-update-form');
  console.log("unMounted", modalEl);
  if (modalEl) {
    modalEl.removeEventListener('hidden.bs.modal', clearSelectedJob);
  }
});

function clearSelectedJob() {
  selectedJob.value = null;
}

// Hopefully this will work?
const selectedJob = ref(null);


function openUpdateModal(job) {
  selectedJob.value = job;
  nextTick(() => {
    Modal.getOrCreateInstance('#job-update-form').show();
  });
}



async function getJobs() {
    try {
        await jobsService.getJobs();
    }
    catch (error) {
      Pop.toast("could not get Jobs", error);
      console.error(error);
    }
}
</script>


<template>
    <div class="container">
        <button class="btn btn-primary fab-btn" data-bs-toggle="modal" data-bs-target="#job-form">List your
            Job</button>
        <ModalWrapper modalId="job-form">
            <h2>List a Job</h2>
            <JobCreateForm />
        </ModalWrapper>
        <section class="row">
            <!-- <article v-for="Job in Jobs" :key="Job.id" class="col-md-4">
                <JobCard :Job="Job" />
            </article> -->
            <JobCard v-for="job in jobs" :key="job.id" :job="job" @update="openUpdateModal" class="col-md-4" data-bs-toggle="modal" data-bs-target="#job-update-form"/>
            <ModalWrapper modalId="job-update-form" v-if="selectedJob">
                <h3>Update Job</h3>
                <JobUpdateForm :job="selectedJob" />
            </ModalWrapper>
        </section>
    </div>
</template>


<style lang="scss" scoped>

</style>