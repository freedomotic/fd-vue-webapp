import Vue from 'vue'
import Vuex from 'vuex'
import dashboardState from '../../src/store/dashboard/state'
import * as dashboardMutations from '../../src/store/dashboard/mutations'
import * as dashboardActions from '../../src/store/dashboard/actions'

Vue.use(Vuex)

// Builds a real Vuex store from the dashboard module, with a fresh
// copy of the (flat) state object so tests cannot leak into each other
// through the module-level singleton exported by state.js.
export function createDashboardStore () {
  return new Vuex.Store({
    state: { ...dashboardState },
    mutations: dashboardMutations,
    actions: dashboardActions
  })
}
