# A17.Helpers.keyCodes
* v.1

## description
Abstraction of commonly used key codes.

**NB: object not a function**

## requires
* nothing

## parameters
* none

## returns
* nothing

## example usage:
```js
document.addEventListener('keydown', function(e) {
  if (e.keyCode == A17.Helpers.keyCodes.esc) {
    console.log('Escape key pressed');
  }
});
```

## keycodes

* tab
* enter
* esc
* space
* left
* up
* right
* down
