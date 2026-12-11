import { mount } from '@vue/test-utils'
import InfoBox from '@/components/InfoBox.vue'
import { quasarStubs } from '../../helpers/quasar-stubs'

function createWrapper (propsData = {}) {
  const store = { dispatch: jest.fn() }
  const wrapper = mount(InfoBox, {
    propsData: {
      color: '444444',
      action: 'Automations',
      icon: 'schedule',
      title: 'Automations',
      ...propsData
    },
    mocks: { $store: store },
    stubs: quasarStubs()
  })
  return { wrapper, store }
}

describe('InfoBox', () => {
  it('renders the title and builds the style from the color prop', () => {
    const { wrapper } = createWrapper()
    expect(wrapper.text()).toContain('Automations')
    expect(wrapper.vm.dataColor).toBe('color: #444444')
  })

  it('dispatches open<Action> on the store when clicked', async () => {
    const { wrapper, store } = createWrapper()
    await wrapper.trigger('click')
    expect(store.dispatch).toHaveBeenCalledWith('openAutomations')
  })

  it('derives the dispatched action name from the action prop', async () => {
    const { wrapper, store } = createWrapper({ action: 'Plugins' })
    await wrapper.trigger('click')
    expect(store.dispatch).toHaveBeenCalledWith('openPlugins')
  })

  it('matches the snapshot', () => {
    const { wrapper } = createWrapper()
    expect(wrapper.html()).toMatchSnapshot()
  })
})
