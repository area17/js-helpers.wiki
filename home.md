# A17 JS Helpers

## What?

A collection of documented vanilla JS widgets.

In the A17 Boilerplate, we use these as a dependency and install via [NPM](https://www.npmjs.com/package/@area17/a17-helpers). Alternatively you can copy the `src` folder and the `index.js` into a folder of your project and compile.

If installed via NPM, you'll want to import into your JavaScript by:

    import helpers from '@area17/a17-helpers'

or, cherry pick individual helpers:

    import { getCurrentMediaQuery, resized } from '@area17/a17-helpers'

## Available helpers

* [ajaxRequest](ajaxRequest) - Performs ajax requests
* cookieHandler - cookie helpers
  * [create](cookieHandler-create) - Creates a cookie with optional expiration date
  * [delete](cookieHandler-delete) - Deletes a named cookie
  * [read](cookieHandler-read) - Returns the value of a named cookie
* [copyTextToClipboard](copyTextToClipboard) - Copies text to clipboard
* [debounce](debounce) - Debounced function call
* [escapeString](escapeString) - Escapes and URL encodes a string
* [extend](extend) - Merges the contents of two objects together
* [focusDisplayHandler](focusDisplayHandler) - adds `data-focus-method` to `document.activeElement` which differentiates between keyboard, mouse and touch focus
* [focusTrap](focusTrap) - trap keyboard tab focus within an element
* [getCurrentMediaQuery](getCurrentMediaQuery) - Returns the current media query in use in the CSS
* [getIndex](getIndex) - Returns the index of a node in a nodeList
* [getMetaContentByName](getMetaContentByName) - Returns a metatag content by name
* [getOffset](getOffset) - Get the current coordinates of a node, relative to the document (uses `getBoundingClientRect`)
* [getUrlParameterByName](getUrlParameterByName) - Returns value of a parameter from a query string
* [keyCodes](keyCodes) - Abstraction of commonly used keycodes **NB: object not a function**
* [ios100vhFix](ios100vhFix) - stop iOS devices scaling up when rotating from portrait to landscape
* [isBreakpoint](isBreakpoint) - compare a breakpoint string against current CSS breakpoint
* [jsonpRequest](jsonpRequest) - Performs JSONP requests
* [messages](messages) - Growl like messages
* [objectifyForm](objectifyForm) - Generates a JS Object out of a form
* [orientationChangeFix](orientationChangeFix) - Stopping iOS devices scaling up when rotating from portrait to landscape
* [purgeProperties](purgeProperties) - Removes all properties from an object
* queryStringHandler
  * [toObject](queryStringHandler-toObject) - Takes the passed URL, or the current browser URL and returns an object of query string parameters
  * [fromObject](queryStringHandler-fromObject) - Takes an object and turns it into a query string
  * [updateParameter](queryStringHandler-updateParameter) - Updates a specified url parameter to a new value
* [resized](resized) - What to do on document resize, also checks if current media query has changed
* [responsiveImageUpdate](responsiveImageUpdate) - force Safari to re-asses `srcset` on resize
* [scrollToY](scrollToY) - Animated scroll to position
* [sentEventToSegmentio](sentEventToSegmentio) - Tracks site wide requests for analytics events. Catches events before segment.io is ready, stores them and tries them again when it is ready. Follows conventions from segment.io: https://segment.com/docs/libraries/analytics.js/#selecting-integrations Checks a meta tag on init for identifying the user
* [setFocusOnTarget](setFocusOnTarget) - Sets focus on target node
* [Store](Store) - Create your store with actions, mutations and an initial state

## Deprecated

* [fontLoadObserver](fontLoadObserver) - Adds a class and to the document and writes a cookie when fonts have loaded
* [forEach](forEach) - run a function on each item of an array
* [lazyLoad](lazyLoad) - Lazy load images, videos, iframes, a A17-helperised version of: [https://github.com/area17/lazyload](https://github.com/area17/lazyload)
* [manageBehaviors](manageBehaviors) - inits and manages page data-behaviors on initial load and on page update
* [triggerCustomEvent](triggerCustomEvent) - Triggers a custom event

## Developing

Feel free to add any vanilla JS helpers that will be common to many projects and save someone some time working them out in the future. The main aims are no dependencies, small elegant code and high potential sharing across sites.

### .editorconfig

Download the editor config plugin for your text editor: [http://editorconfig.org/#download](http://editorconfig.org/#download)

### no jQuery

Intentionally vanilla JS to keep this JS library agnostic.

### Tests

Written using [Mochajs](http://mochajs.org) and [Chai.js](http://chaijs.com/), currently living in `test/test.js`. To run:

    $ npm run compile
    $ npm run test

### To add/update a helper

* Make your changes
* Bump the version number
* Test it, you may need to update the tests in /test/
* Update the [wiki](https://code.area17.com/a17/a17-helpers/wikis/home) document for it if required
* Tell @fe in the developers Hipchat room
* Have an 🍦
