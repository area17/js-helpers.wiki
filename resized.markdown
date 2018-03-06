# A17.Helpers.resized
* v.2.1

## description
Debounces window resize, also checks if current media query has changed

## requires
* A17.Helpers.get_media_query_in_use
* global variable of: A17.media_query_in_use
* A17.Helpers.trigger_custom_event

## parameters
* none

## returns
* sets A17.media_query_in_use to new value
* fires events to tell application about resize and media query update

## example usage:
```js
// usually in your main A17.onReady function
A17.Helpers.resized();
```
