# isBreakpoint

## description
Checks if the current breakpoint matches the passed breakpoint. Breakpoints are hardcoded to the common A17 Boilerplate sizes - xsmall, small, medium, large, xlarge, xxlarge. It supports querying with or without the +/- modifiers. 

Returns the current media query in use by looking at the font-family of the head of the document and text in pseudo content on the body. Useful for running JS functions at certain breakpoints without holding breakpoint size information in CSS and JS.

## requires
* [getCurrentMediaQuery](getCurrentMediaQuery)

## parameters
* bp - required - the breakpoint to match current breakpoint against

## returns
* boolean

## example usage:
```js
// returns true (if viewport is 'medium' size)
var isMediumViewport = isBreakpoint('medium');

// returns true (if viewport is large or larger than the 'large' size)
var isLargerViewport = isBreakpoint('large+');

// returns true (if viewport is small or smaller than the 'small' size)
var isSmallerViewport = isBreakpoint('small-');
```
