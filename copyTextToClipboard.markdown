# A17.Helpers.copyTextToClipboard
* v.1

## description
Copies a string to the clipboard, if successful shows an alert with a message

## requires
* nothing

## parameters
* textToCopy - required - string of text to copy
* successMsg - required - string of text to display in the alert if successful

## returns
* nothing

## example usage:
```js
var stringToCopy = "Hello World";
A17.Helpers.copyTextToClipboard(stringToCopy);
```
