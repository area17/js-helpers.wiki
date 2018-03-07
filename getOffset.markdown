# getOffset

## description
Get the current coordinates of a node, relative to the document, corrected by scroll. Uses `getBoundingClientRect`

## requires
* nothing

## parameters
* node - required

## returns
* object:
```js
{
  top: 100,
  left: 200,
  bottom: 300,
  right: 400,
  width: 500,
  height: 600
}
```

## example usage:
```js
var node = document.getElementById('foo');
var offset = getOffset(node); // object
var offsetTop = getOffset(node).top; // number
```
