# lazyLoad

## description
A A17-helperised version of: [https://github.com/area17/lazyload](https://github.com/area17/lazyload) (v2.0.0 / 2018-03-06)

## requires
* nothing

## parameters
optional settings object:
* pageUpdatedEventName - event to listen for page updated events to retrigger
* elements - string of elements to search for to lazy load in
* rootMargin - IntersectionObserver option
* threshold - IntersectionObserver option
* maxFrameCount - frequency of operation

See [https://github.com/area17/lazyload](https://github.com/area17/lazyload)

## returns
* nothing

## example usage:
```js
lazyLoad();
```

Or, with options:

```js
lazyLoad({
  pageUpdatedEventName: 'spfdone',
  elements: 'img[data-src]',
  rootMargin: '0px 0px 30% 0px'
  threshold: [0, 10, 20, 0],
  maxFrameCount: 2,
});
```
