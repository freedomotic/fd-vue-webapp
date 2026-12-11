// Minimal Quasar stubs for unit tests.
//
// In the real app Quasar components (q-btn, q-card, q-icon, ...) are
// registered globally via src/quasar.js. Booting the full Quasar plugin
// in Jest is unnecessary for component logic tests: these stubs render
// the slot inside a plain element and, for q-btn, re-emit `click` so
// `@click` handlers on the component under test fire on DOM clicks.
export const QBtnStub = {
  name: 'QBtn',
  render (h) {
    return h('button', {
      staticClass: 'q-btn-stub',
      on: {
        click: () => this.$emit('click')
      }
    }, this.$slots.default)
  }
}

export const QIconStub = {
  name: 'QIcon',
  props: ['name', 'size', 'color'],
  render (h) {
    return h('i', {
      staticClass: 'q-icon-stub',
      attrs: { 'data-icon': this.name }
    }, this.$slots.default)
  }
}

export const QTooltipStub = {
  name: 'QTooltip',
  render (h) {
    return h('span', { staticClass: 'q-tooltip-stub' }, this.$slots.default)
  }
}

function passthrough (name, tag) {
  return {
    name,
    render (h) {
      return h(tag, { staticClass: `${name.toLowerCase()}-stub` }, this.$slots.default)
    }
  }
}

export const QCardStub = passthrough('QCard', 'div')
export const QCardSectionStub = passthrough('QCardSection', 'div')

export function quasarStubs () {
  return {
    'q-btn': QBtnStub,
    'q-icon': QIconStub,
    'q-tooltip': QTooltipStub,
    'q-card': QCardStub,
    'q-card-section': QCardSectionStub
  }
}
