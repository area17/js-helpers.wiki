# purgeProperties

## description
Removes all properties from an object, useful in cleaning up when destroying a method

## requires
* nothing

## parameters
* none

## returns
* nothing

## example usage:
```js
this.destroy = function() {
  // remove specific event handlers
  container.removeEventListener('click', _handleClicks);

  // remove properties of this behavior
  purgeProperties(this);
};
```
