import { mount } from '@vue/test-utils'
import AppInfo from '@/components/AppInfo.vue'
import { quasarStubs } from '../../helpers/quasar-stubs'

// Exercises the $q / $t / $store injection contract used throughout the
// app (see src/main.js) without booting Quasar or vuex-i18n.
function createWrapper (isDesktop) {
  const store = { dispatch: jest.fn() }
  const wrapper = mount(AppInfo, {
    mocks: {
      $store: store,
      $t: key => key,
      $q: { platform: { is: { desktop: isDesktop } } }
    },
    stubs: quasarStubs()
  })
  return { wrapper, store }
}

describe('AppInfo', () => {
  it('requests system info on mount', () => {
    const { store } = createWrapper(true)
    expect(store.dispatch).toHaveBeenCalledWith('getSystemInfo')
  })

  it('renders the desktop information panels', () => {
    const { wrapper } = createWrapper(true)
    expect(wrapper.find('#info-area').exists()).toBe(true)
    expect(wrapper.text()).toContain('Freedomotic Vue Dashboard')
    expect(wrapper.text()).toContain('freedomotic_information')
  })

  it('renders the compact text on non-desktop platforms', () => {
    const { wrapper } = createWrapper(false)
    expect(wrapper.find('#info-area').exists()).toBe(false)
    expect(wrapper.text()).toContain('INFO')
  })

  it('matches the desktop snapshot', () => {
    const { wrapper } = createWrapper(true)
    expect(wrapper.html()).toMatchSnapshot()
  })
})
