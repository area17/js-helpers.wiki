# JS Helpers

## What?

A collection of documented vanilla JS widgets.

In the A17 Boilerplate, we use these as a dependency and install via [NPM](https://www.npmjs.com/package/@area17/a17-helpers). Alternatively you can copy the `src` folder and the `index.js` into a folder of your project and compile.

If installed via NPM, you'll want to import into your JavaScript by:

    import helpers from '@area17/a17-helpers'

or, cherry pick individual helpers:

    import { getCurrentMediaQuery, resized } from '@area17/a17-helpers'

## Available helpers

* [ajaxRequest](/area17/js-helpers/wiki/ajaxRequest) - Performs ajax requests
* cookieHandler - cookie helpers
  * [create](/area17/js-helpers/wiki/cookieHandler-create) - Creates a cookie with optional expiration date
  * [delete](/area17/js-helpers/wiki/cookieHandler-delete) - Deletes a named cookie
  * [read](/area17/js-helpers/wiki/cookieHandler-read) - Returns the value of a named cookie
* [copyTextToClipboard](/area17/js-helpers/wiki/copyTextToClipboard) - Copies text to clipboard
* [debounce](/area17/js-helpers/wiki/debounce) - Debounced function call
* [escapeString](/area17/js-helpers/wiki/escapeString) - Escapes and URL encodes a string
* [extend](/area17/js-helpers/wiki/extend) - Merges the contents of two objects together
* [focusDisplayHandler](/area17/js-helpers/wiki/focusDisplayHandler) - adds `data-focus-method` to `document.activeElement` which differentiates between keyboard, mouse and touch focus
* [focusTrap](/area17/js-helpers/wiki/focusTrap) - trap keyboard tab focus within an element
* [generateCsv](/area17/js-helpers/wiki/generateCsv) - generates a CSV string from a data array
* [getCurrentMediaQuery](/area17/js-helpers/wiki/getCurrentMediaQuery) - Returns the current media query in use in the CSS
* [getFocusableElements](/area17/js-helpers/wiki/getFocusableElements) - `3.1.0` - Returns a list of focusable elements from within a target
* [getIndex](/area17/js-helpers/wiki/getIndex) - Returns the index of a node in a nodeList
* [getMetaContentByName](/area17/js-helpers/wiki/getMetaContentByName) - Returns a metatag content by name
* [getOffset](/area17/js-helpers/wiki/getOffset) - Get the current coordinates of a node, relative to the document (uses `getBoundingClientRect`)
* [getUrlParameterByName](/area17/js-helpers/wiki/getUrlParameterByName) - Returns value of a parameter from a query string
* [keyCodes](/area17/js-helpers/wiki/keyCodes) - Abstraction of commonly used keycodes **NB: object not a function**
* [ios100vhFix](/area17/js-helpers/wiki/ios100vhFix) - stop iOS devices scaling up when rotating from portrait to landscape
* [isBreakpoint](/area17/js-helpers/wiki/isBreakpoint) - compare a breakpoint string against current CSS breakpoint
* [isVisible](/area17/js-helpers/wiki/isVisible) - `3.1.0` - reports if an element is visible or not
* [jsonpRequest](/area17/js-helpers/wiki/jsonpRequest) - Performs JSONP requests
* listeners - `3.1.0`
  * [addListener](/area17/js-helpers/wiki/addListener) - Add event listeners to node lists
  * [removeListener](/area17/js-helpers/wiki/removeListener) - Remove event listeners from node lists
* [messages](/area17/js-helpers/wiki/messages) - Growl like messages
* [nl2br](/area17/js-helpers/wiki/nl2br) - `3.1.0` - Inserts HTML line breaks (`<br>`) before all newlines in a string
* [objectifyForm](/area17/js-helpers/wiki/objectifyForm) - Generates a JS Object out of a form
* [orientationChangeFix](/area17/js-helpers/wiki/orientationChangeFix) - Stopping iOS devices scaling up when rotating from portrait to landscape
* [purgeProperties](/area17/js-helpers/wiki/purgeProperties) - Removes all properties from an object
* queryStringHandler
  * [toObject](/area17/js-helpers/wiki/queryStringHandler-toObject) - Takes the passed URL, or the current browser URL and returns an object of query string parameters
  * [fromObject](/area17/js-helpers/wiki/queryStringHandler-fromObject) - Takes an object and turns it into a query string
  * [updateParameter](/area17/js-helpers/wiki/queryStringHandler-updateParameter) - Updates a specified url parameter to a new value
* [removeEmoji](/area17/js-helpers/wiki/removeEmoji) - `3.1.0` - Remove Emoji from strings
* [removeHTMLentities](/area17/js-helpers/wiki/removeHTMLentities) - `3.1.0` - Remove or replace HTML entities from strings
* [removeNoneASCIICharacters](/area17/js-helpers/wiki/removeNoneASCIICharacters) - `3.1.0` - Removes non ASCII characters from a string
* [removeNonePrintableCharacters](/area17/js-helpers/wiki/removeNonePrintableCharacters) - `3.1.0` - Remove or replace non printable characters from a string
* [replaceAccentedCharacters](/area17/js-helpers/wiki/replaceAccentedCharacters) - `3.1.0` - Replace accented characters (Diacritics) with regular ASCII characters
* [resized](/area17/js-helpers/wiki/resized) - What to do on document resize, also checks if current media query has changed
* [responsiveImageSizes](/area17/js-helpers/wiki/responsiveImageSizes) - `3.2.0` - generates HTML `sizes` string
* [responsiveImageSrcset](/area17/js-helpers/wiki/responsiveImageSrcset) - `3.2.0` - generates HTML `srcset` string
* [responsiveImageUpdate](/area17/js-helpers/wiki/responsiveImageUpdate) - force Safari to re-asses `srcset` on resize
* [scrollToY](/area17/js-helpers/wiki/scrollToY) - Animated scroll to position
* [sentEventToSegmentio](/area17/js-helpers/wiki/sentEventToSegmentio) - Tracks site wide requests for analytics events. Catches events before segment.io is ready, stores them and tries them again when it is ready. Follows conventions from segment.io: https://segment.com/docs/libraries/analytics.js/#selecting-integrations Checks a meta tag on init for identifying the user
* [setFocusOnTarget](/area17/js-helpers/wiki/setFocusOnTarget) - Sets focus on target node
* [Store](/area17/js-helpers/wiki/Store) - Create your store with actions, mutations and an initial state

## Deprecated

* [fontLoadObserver](/area17/js-helpers/wiki/fontLoadObserver) - Adds a class and to the document and writes a cookie when fonts have loaded
* [forEach](/area17/js-helpers/wiki/forEach) - run a function on each item of an array
* [lazyLoad](/area17/js-helpers/wiki/lazyLoad) - Lazy load images, videos, iframes, a A17-helperised version of: [https://github.com/area17/lazyload](https://github.com/area17/lazyload)
* [manageBehaviors](/area17/js-helpers/wiki/manageBehaviors) - inits and manages page data-behaviors on initial load and on page update
* [triggerCustomEvent](/area17/js-helpers/wiki/triggerCustomEvent) - Triggers a custom event

## Developing

Feel free to add any vanilla JS helpers that will be common to many projects and save someone some time working them out in the future. The main aims are no dependencies, small elegant code and high potential sharing across sites.

### .editorconfig

Download the editor config plugin for your text editor: [http://editorconfig.org/#download](http://editorconfig.org/#download)

### no jQuery

Intentionally vanilla JS to keep this JS library agnostic.

### Tests

Written using [Jest](https://jestjs.io/) with tests in `/test/`.
To run:

```Shell
$ npm run test
```

### To add/update a helper

* Make your changes
* Bump the version number
* Test it, you may need to update the tests in `/test/`
* Update the [wiki](https://github.com/area17/js-helpers/wiki) document for it if required
