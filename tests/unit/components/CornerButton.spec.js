import { mount } from '@vue/test-utils'
import CornerButton from '@/components/CornerButton.vue'
import { quasarStubs, QIconStub } from '../../helpers/quasar-stubs'

function createWrapper (propsData = {}) {
  return mount(CornerButton, {
    propsData: { tooltip: 'Settings', icon: 'settings', ...propsData },
    stubs: quasarStubs()
  })
}

describe('CornerButton', () => {
  it('renders the icon passed as a prop', () => {
    const wrapper = createWrapper()
    const icon = wrapper.findComponent(QIconStub)
    expect(icon.exists()).toBe(true)
    expect(icon.props().name).toBe('settings')
  })

  it('renders the tooltip text', () => {
    const wrapper = createWrapper({ tooltip: 'User account', icon: 'account_box' })
    expect(wrapper.text()).toContain('User account')
    expect(wrapper.findComponent(QIconStub).props().name).toBe('account_box')
  })

  it('matches the snapshot', () => {
    const wrapper = createWrapper()
    expect(wrapper.html()).toMatchSnapshot()
  })
})
