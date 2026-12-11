import { mount } from '@vue/test-utils'
import CloseButton from '@/components/CloseButton.vue'
import { quasarStubs, QBtnStub } from '../../helpers/quasar-stubs'

function createWrapper () {
  const store = { commit: jest.fn() }
  const wrapper = mount(CloseButton, {
    mocks: { $store: store },
    stubs: quasarStubs()
  })
  return { wrapper, store }
}

describe('CloseButton', () => {
  it('commits closeSection when the button is clicked', async () => {
    const { wrapper, store } = createWrapper()
    await wrapper.findComponent(QBtnStub).trigger('click')
    expect(store.commit).toHaveBeenCalledTimes(1)
    expect(store.commit).toHaveBeenCalledWith('closeSection')
  })

  it('matches the snapshot', () => {
    const { wrapper } = createWrapper()
    expect(wrapper.html()).toMatchSnapshot()
  })
})
