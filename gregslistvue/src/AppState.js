import { reactive } from 'vue'
import { House } from './models/House.js'
import { Job } from './models/Job.js'

// NOTE AppState is a reactive object to contain app level data
export const AppState = reactive({

  secretMessage: "",

  /**@type {House[]} */
  houses: [],

  /**@type {House} */
  activeHouse: null,

  /**@type {Job[]} */
  jobs: [],

  /**@type {Job} */
  activeJob: null,

  /**@type {import('@bcwdev/auth0provider-client').Identity} */
  identity: null,
  /** @type {import('./models/Account.js').Account} user info from the database*/
  account: null
})

