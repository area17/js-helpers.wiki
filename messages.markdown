# A17.Helpers.messages
* v.2

## description
Tracks site wide requests for messaging and displays a message on screen for a short amount of time

## demo
[http://a17-js-helpers.dev.area17.com/messages.php](http://a17-js-helpers.dev.area17.com/messages.php)

## requires
* some method of triggering custom events, jQuery, min.js, cash.js or A17.Helpers.triggerCustomEvent
* an element in the DOM with the attribute "data-message-target" to append the messages to
* CSS to style messages

## parameters
* target - optional - target node for appending message, otherwise appends to body

## returns
* nothing

## set up
```html
<body>
  <div id="a17" data-message-target>
```

```js
A17.Helpers.messages(); // (inset in your application js on DOM ready)
```

## example usage
* 1 - "Logged in message"
```js
$(document).trigger("message",{
  message: "Logged In"
});
// inserts
// <div class="message message--hide"><span>Logged In</span></div>
```

* 1 - Show a message for a longer time
```js
$(document).trigger("message",{
  message: "Logged In",
  time: 5000 // time defined in ms
});
// inserts
// <div class="message message--hide"><span>Logged In</span></div>
```

* 3 - custom type, "error message"
```js
$(document).trigger("message",{
  message: "Could not add to favorites",
  type: "error"
});
// inserts
// <div class="message message--error message--hide"><span>Could not add to favorites</span></div>
```
Includes a helper class of "message--TYPE"

* 4 - on load message
```html
<body>
  <div id="a17" data-message-target data-message="On load message">
```

* 4 - on load message, with type
```html
<body>
  <div id="a17" data-message-target data-message="On load message" data-message-type="error">
```

## required CSS
Styling and positioning of message, alternative types and hiding of the message with message--hide.

## breakdown of process
On message event trigger, markup is inserted with hide class. Hide class is removed to reveal the message. After 3 seconds, hide class is added to hide message and then 250ms later the message is removed from the DOM.
