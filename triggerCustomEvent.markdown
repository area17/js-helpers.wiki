# A17.Helpers.triggerCustomEvent
* v.1

## description
Triggers a custom event

**NB: if using a library you might not need this**

## requires
* nothing

## parameters
* el - required - the node the event is attached to
* type - required - the type, or name of your event
* data - optional - any data that lives with your event

## returns
* object of parameters, eg:
{
  param1: "param1value",
  param2: "param2value"
}

## example usage:
```js
A17.Helpers.triggerCustomEvent(document,"session_open",{
  verified:true
});
```
