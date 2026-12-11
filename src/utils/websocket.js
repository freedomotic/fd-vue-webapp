import EventBus from '@/utils/event-bus'
import { FD_EVENT_WS_URL } from './config'
import store from '../store'

var eventWS = null

export default {

  openWebSockets () {
    console.log('Opening websockets ' + FD_EVENT_WS_URL)
    eventWS = new WebSocket(FD_EVENT_WS_URL)
    eventWS.addEventListener('open', function (e) {
      console.log('event websocket opened', e)
    })
    eventWS.onmessage = function (event) {
      if (store.isMobile) {
        console.log('mobile')
      } else {
        console.log('desktop')
      }
      // Process incoming messages
      var data = event.data.split('|').pop()
      data = data.split('#')
      var messageType = data[0]
      var payload = data[1]
      switch (messageType) {
        case 'message-callout':
            EventBus.$emit('notifyMessage', 'info', JSON.parse(payload).message)
          break
        case 'plugin-started':
          store.dispatch('updatePluginFromWS', JSON.parse(payload))
          // store.dispatch('getPluginsList')
          break
        case 'plugin-stopped':
          store.dispatch('updatePluginFromWS', JSON.parse(payload))
          // store.dispatch('getPluginsList')
          break
        case 'object-changed':
          // store.dispatch('updateThingFromWS', JSON.parse(payload))
          store.dispatch('getThingsList')
          break
      }
    }
    eventWS.onerror = function () {
     // notify user about connection error
      console.log('websocket error')
    }
  },
  closeWebSockets () {
    console.log('Closing messageCalloutWS')
    if (eventWS !== null) {
      eventWS.close()
    }
  }
}
