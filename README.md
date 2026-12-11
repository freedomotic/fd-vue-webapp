# fd-vue-webapp

A Vue.js client for [Freedomotic](https://www.freedomotic-platform.com) framework.

---

[![Build Status](https://travis-ci.org/freedomotic/fd-vue-webapp.svg?branch=master)](https://travis-ci.org/freedomotic/fd-vue-webapp)
[![Code Triagers Badge](https://www.codetriage.com/freedomotic/fd-vue-webapp/badges/users.svg)](https://www.codetriage.com/freedomotic/fd-vue-webapp)

## Scope of the project

This repository contains the implementation of a front end client for [Freedomotic](https://www.freedomotic-platform.com).
The aim of this project is to reproduce all features already integrated in our Java frontend, that's available [here](https://github.com/freedomotic/freedomotic/tree/master/plugins/devices/frontend-java).

To have a broad idea about its features you can have a look at our [YouTube channel](https://www.youtube.com/freedomotic).

## Screenshoot

### Dashboard Page
![Dashboard page](/img/fd-vue-dashboard1.png)
![Dashboard page with environment menu open](/img/fd-vue-dashboard2.png)

### Things Panel

![Things Panel](/img/fd-vue-things-panel.png)

### Plugins Panel

![Plugins Panel](/img/fd-vue-plugins-panel.png)

### Automations Panel

![Automations Panel](/img/fd-vue-automations-panel.png)

### Mobile

![Mobile home page](/img/fd-vue-mobile-home.png)
![Mobile things page](/img/fd-vue-mobile-things.png)
![Mobile plugins page](/img/fd-vue-mobile-plugins.png)
![Mobile automations page](/img/fd-vue-mobile-automations.png)

## Pre-requirements

In order to execute this `fd-vue-webapp` client locally, first you need to download and launch an instance of Freedomotic on your machine.
Freedomotic is a framework built in Java, so the only pre-requirement to make it running is to have a Jre8 installation on your machine.

### Download and launch the latest build of the framework

You can download the latest available daily build available [here](http://teamcity.jetbrains.com/guestAuth/repository/download/bt1177/.lastSuccessful/freedomotic-5.6.0-%7Bbuild.number%7D.zip)

The zipped version of this daily build contains a jar file, named `freedomotic.jar` that you can run by executing the following command:

```java
java -jar freedomotic.jar
```

### Freedomotic RESTful endpoints

Once launched, a local setup of Freedomotic RESTful APIs will be available at `localhost:9111`.

### Freedomotic Polymer client, an inspiration

Some time ago we developed a first client prototype using Polymer (here it is a [brief video](https://www.youtube.com/watch?v=0pN-8mbNuQk) showing its features).
Polymer client source code is hosted [here](https://github.com/freedomotic/fd-polymer-webapp) on GitHub: maybe you can look at it to have some inspiration.

**WARNING**: At the moment that project is deprecated.


### Technical notes

This project uses Vue.js and [Quasar](https://quasar.dev/) framework.

### How to launch it

Clone or fork this repository, then follows the following set of commands:

``` bash
# install dependencies
npm install

# serve with hot reload at localhost:8080
npm run serve

# create a production build
npm run build
```

### Configuring the Freedomotic API endpoint

The REST (and websocket) endpoint is configured through the
`VUE_APP_FD_API_URL` environment variable (Vue CLI only embeds
`VUE_APP_*` variables, and does so at build time — see
[Vue CLI mode and env variables](https://cli.vuejs.org/guide/mode-and-env.html)).
There is no deployment-specific host hardcoded in `src/` any more; the
endpoint is resolved in `src/utils/config.js`, which is used by both
`src/utils/fd-axios.js` and `src/utils/websocket.js`.

* `.env.development` / `.env.production` — leave `VUE_APP_FD_API_URL`
  unset (the default) to talk to Freedomotic at
  `http://<hostname-of-the-webapp>:9111/v3`, which works for local
  development over both `localhost` and LAN addresses.
* `.env.test` — demo deployment, points at
  `http://165.227.172.191:9111/v3`.
* To use a different Freedomotic instance, copy `.env.example` to
  `.env.local` (git-ignored) or export the variable in your shell,
  e.g. `VUE_APP_FD_API_URL=http://localhost:9111/v3 npm run build`,
  then rebuild/restart the app.

On Heroku, set the `NODE_ENV` config variable to `test` and invoke
`npm run start`. The start script builds the app with
`--mode ${NODE_ENV:-production}` (so it loads `.env.test`) and then
serves `dist/` via `server.js`:

``` bash
heroku config:set NODE_ENV=test
npm run start   # or, locally: NODE_ENV=test npm run start
# equivalently, without serving: npm run build:test
```

# Contributing

If you like to contribute to this project, please follow our guidelines, available [here](https://github.com/freedomotic/fd-vue-webapp/blob/master/CONTRIBUTING.md).


# Partners

This project is supported by:

<img src="https://opensource.nyc3.cdn.digitaloceanspaces.com/attribution/assets/SVG/DO_Logo_horizontal_blue.svg" width="201px">
