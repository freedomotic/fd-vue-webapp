import { mount } from '@vue/test-utils'
import GridContainer from '@/components/common/GridContainer.vue'

describe('GridContainer', () => {
  it('renders the default slot inside the parent box', () => {
    const wrapper = mount(GridContainer, {
      slots: { default: '<div class="item">one</div><div class="item">two</div>' }
    })
    expect(wrapper.classes()).toContain('parent-box')
    expect(wrapper.findAll('.item')).toHaveLength(2)
    expect(wrapper.text()).toContain('one')
    expect(wrapper.text()).toContain('two')
  })

  it('renders an empty parent box without slot content', () => {
    const wrapper = mount(GridContainer)
    expect(wrapper.classes()).toContain('parent-box')
    expect(wrapper.text()).toBe('')
  })

  it('matches the snapshot', () => {
    const wrapper = mount(GridContainer, {
      slots: { default: '<div class="item">one</div>' }
    })
    expect(wrapper.html()).toMatchSnapshot()
  })
})
