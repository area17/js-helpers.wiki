# forEach

## description
Run a function on each item of an array. You may way to consider the native [Array.forEach](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/forEach) but remember, if using HTML node collections to convert the collection to an Array.

## requires
* nothing

## parameters
* array - required - array to loop over
* callback - required - function to run on each item in the array
* scope - optional - scope of `this` inside the callback function

## returns
* index and item for each item in the array

## example usage:
```js
forEach(document.querySelectorAll('a[rel=external'], function(index, link) {
  link.setAttribute('target','_blank');
});
```

### No scope:

```js
var arr = ['one','two','three'];
var func = function(i, item) {
  console.log(this, i, item);
}

forEach(arr, func);
```

Which will log out:

```
window 0 "one"
window 1 "two"
window 2 "three"
```

### With scope:

```js
var arr = ['one','two','three'];
var scope = document.createElement('span');
var func = function(i, item) {
  console.log(this, i, item);
}

forEach(arr, func, scope);
```

Which will log out:

```
<span></span> 0 "one"
<span></span> 1 "two"
<span></span> 2 "three"
```
