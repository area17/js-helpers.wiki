## description
Introduced `3.1.0`

Add event listeners to node lists instead of singular nodes.
(applies `addEventListener` to a `NodeList`)

## requires
* nothing

## parameters
* nodes - required - DOM NodeList to attach event listeners to
* func - required - the function to attach
* options - optional - event listener options

## returns
* nothing

## example usage:
```js
function handler() {};

listeners.add(document.querySelectorAll('btn'), handler);
```

With `options` set:

```js
function handler() {};

listeners.add(document.querySelectorAll('btn'), handler, { passive: true, once: true });
```

**Note** Remember, if you want to remove event listeners, you need to specify the same function reference and same options when removing as when adding.
