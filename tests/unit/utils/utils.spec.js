import utils from '@/utils/utils'

const trigger = { name: 'Motion detected', uuid: 'trigger-1' }
const commands = [
  { name: 'Turn on light', uuid: 'cmd-1' },
  { name: 'Send alarm', uuid: 'cmd-2' }
]

describe('utils.generateAutomation', () => {
  it('builds the description for a single command', () => {
    const automation = utils.generateAutomation(trigger, [commands[0]])
    expect(automation.shortDescription).toBe('WHEN  [Motion detected]  THEN (Turn on light)')
  })

  it('appends AFTER THAT clauses for additional commands', () => {
    const automation = utils.generateAutomation(trigger, commands)
    expect(automation.shortDescription).toBe(
      'WHEN  [Motion detected]  THEN (Turn on light) AFTER THAT (Send alarm)')
  })

  it('links the trigger and every command by uuid/uri', () => {
    const automation = utils.generateAutomation(trigger, commands)
    expect(automation.triggerURI).toBe('triggers/trigger-1')
    expect(automation.triggerUuid).toBe('trigger-1')
    expect(automation.commands).toEqual([
      { uuid: 'cmd-1', uri: 'commands/user/cmd-1' },
      { uuid: 'cmd-2', uri: 'commands/user/cmd-2' }
    ])
    expect(automation.conditions).toEqual([])
  })
})
