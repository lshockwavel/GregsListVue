import { Job } from "@/models/Job.js";
import { api } from "./AxiosService.js"
import { AppState } from "@/AppState.js";



class JobsService {

    async createJob(jobData) {
        const response = await api.post('api/jobs', jobData);
        console.log("📤 🏠", response.data);

        const createdJob = new Job(response.data);
        AppState.jobs.push(createdJob);
    }

    async deleteJob(jobId) {
        const response = await api.delete(`api/jobs/${jobId}`);
        console.log("💣 👷", response.data)

        const indexToRemove = AppState.jobs.findIndex(job => job.id == jobId)
        AppState.jobs.splice(indexToRemove, 1);
    }

    async getJobs() {
        const response = await api.get('api/jobs');
        console.log('💼', response.data);

        const jobs = response.data.map(jobData => new Job(jobData));
        AppState.jobs = jobs;
    }

    async updateJob(jobData) {
        const jobId = jobData.id;
        const response = await api.put(`api/jobs/${jobId}`, jobData);
        console.log("🏗️👷", response.data);

        const index = AppState.jobs.findIndex(job => job.id === jobId);
        AppState.jobs[index] = new Job(response.data);
    }

    async getJobById(jobId) {
        AppState.activeJob = null;
        if (jobId == null || !jobId) {
            console.log("Job ID is empty")
            return;
        }
        const response = await api.get(`api/jobs/${jobId}`);
        console.log("🔎🛖", response.data)
        AppState.activeJob = response.data
    }
}

export const jobsService = new JobsService()