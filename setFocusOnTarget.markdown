# A17.Helpers.setFocusOnTarget
* v.1

## description
Sets focus on a node

## requires
* nothing

## parameters
* node - required - DOM node to focus

## returns
* nothing

## example usage:

```js
var button = document.querySelector('button');
A17.Helpers.setFocusOnTarget(button); // the button will be focused

var h1 = document.querySelector('h1');
A17.Helpers.setFocusOnTarget(h1); // the h1 will be focused
```
