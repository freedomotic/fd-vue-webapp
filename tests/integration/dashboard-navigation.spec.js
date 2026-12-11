import { mount } from '@vue/test-utils'
import InfoBox from '@/components/InfoBox.vue'
import CloseButton from '@/components/CloseButton.vue'
import { quasarStubs, QBtnStub } from '../helpers/quasar-stubs'
import { createDashboardStore } from '../helpers/create-dashboard-store'

// Integration tests: real components wired to a real Vuex store built
// from the dashboard module, exercising the same dispatch/commit flow
// the app uses (InfoBox -> open<Action> action -> mutations -> state,
// CloseButton -> closeSection mutation).
describe('dashboard navigation (integration)', () => {
  function mountInfoBox (store, action) {
    return mount(InfoBox, {
      store,
      propsData: { color: '444444', action, icon: 'dashboard', title: action },
      stubs: quasarStubs()
    })
  }

  it('clicking an InfoBox opens its panel in the store', async () => {
    const store = createDashboardStore()
    const wrapper = mountInfoBox(store, 'Automations')

    await wrapper.trigger('click')

    expect(store.state.automationsOpen).toBe(true)
    expect(store.state.displaySettings).toBe(false)
    expect(store.state.blur).toBe(false)
  })

  it('clicking a second InfoBox replaces the open panel', async () => {
    const store = createDashboardStore()
    await mountInfoBox(store, 'Automations').trigger('click')
    expect(store.state.automationsOpen).toBe(true)

    await mountInfoBox(store, 'Plugins').trigger('click')

    expect(store.state.pluginsOpen).toBe(true)
    expect(store.state.automationsOpen).toBe(false)
  })

  it('CloseButton closes the panel opened via InfoBox', async () => {
    const store = createDashboardStore()
    await mountInfoBox(store, 'Users').trigger('click')
    expect(store.state.usersOpen).toBe(true)

    const closeButton = mount(CloseButton, { store, stubs: quasarStubs() })
    await closeButton.findComponent(QBtnStub).trigger('click')

    expect(store.state.usersOpen).toBe(false)
    expect(store.state.blur).toBe(false)
  })

  it('the mobile section action updates store state end-to-end', async () => {
    const store = createDashboardStore()
    await store.dispatch('setMobileSection', 'things')
    expect(store.state.mobileSection).toBe('things')
  })
})
