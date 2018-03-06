# A17.Helpers.getOffset
* v.1.1

## description
Get the current coordinates of a node, relative to the document.

## requires
* nothing

## parameters
* node - required

## returns
* object:
```js
{
  top: 100,
  left: 200
}
```

## example usage:
```js
var node = document.getElementById("foo");
var offset = A17.Helpers.getOffset(node); // object
var offset_top = A17.Helpers.getOffset(node).top; // number
```
