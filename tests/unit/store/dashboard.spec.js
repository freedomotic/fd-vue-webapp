import baseState from '@/store/dashboard/state'
import * as mutations from '@/store/dashboard/mutations'
import * as actions from '@/store/dashboard/actions'

function freshState () {
  return { ...baseState }
}

describe('dashboard mutations', () => {
  it('showInfo opens only the info display and toggles blur', () => {
    const state = freshState()
    mutations.showSetup(state)
    mutations.showInfo(state)
    expect(state.displaySettings).toBe(false)
    expect(state.displayInfo).toBe(true)
    // showSetup toggled blur on, showInfo toggles it again
    expect(state.blur).toBe(false)
  })

  it('closeSection hides every display and clears blur', () => {
    const state = freshState()
    mutations.showLogout(state)
    mutations.showAutomationsPanel(state)
    mutations.closeSection(state)
    expect(state.displayLogout).toBe(false)
    expect(state.automationsOpen).toBe(false)
    expect(state.blur).toBe(false)
  })

  it('showPluginsPanel opens the plugins settings panel exclusively', () => {
    const state = freshState()
    mutations.showSystemPanel(state)
    mutations.showPluginsPanel(state)
    expect(state.systemOpen).toBe(false)
    expect(state.pluginsOpen).toBe(true)
  })

  it('setMobileSection and setAdvancedMode update their flags', () => {
    const state = freshState()
    mutations.setMobileSection(state, 'things')
    mutations.setAdvancedMode(state)
    expect(state.mobileSection).toBe('things')
    expect(state.advancedMode).toBe(true)
  })
})

describe('dashboard actions', () => {
  it('openAutomations closes the current section, then opens the panel', () => {
    const commit = jest.fn()
    actions.openAutomations({ commit })
    expect(commit.mock.calls).toEqual([
      ['closeSection'],
      ['showAutomationsPanel']
    ])
  })

  it('openPlugins closes the current section, then opens the panel', () => {
    const commit = jest.fn()
    actions.openPlugins({ commit })
    expect(commit.mock.calls).toEqual([
      ['closeSection'],
      ['showPluginsPanel']
    ])
  })

  it('setMobileSection forwards the section to the mutation', () => {
    const commit = jest.fn()
    actions.setMobileSection({ commit }, 'settings')
    expect(commit).toHaveBeenCalledWith('setMobileSection', 'settings')
  })
})
