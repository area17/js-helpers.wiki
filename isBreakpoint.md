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
var isLargeViewport = isBreakpoint('large+'); // returns true (if viewport as large or larger than the 'large' size)
```
