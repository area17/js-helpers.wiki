# triggerCustomEvent

**🚨Deprecation notice🚨**

Q3 of 2019 this will be removed from a17-helpers. 
Consider using [CustomEvent](https://developer.mozilla.org/en-US/docs/Web/API/CustomEvent/) instead. BP v6.0.3+ has a polyfill for CustomEvent for IE11's lack of `new` constructor.

## description
Triggers a custom event

## requires
* nothing

## parameters
* el - required - the node the event is attached to
* type - required - the type, or name of your event
* data - optional - any data that lives with your event

## returns
* nothing

## example usage:
```js
triggerCustomEvent(document,'session_open',{
  verified:true
});
```
