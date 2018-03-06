# A17.Helpers.updateParameter
* v.1

## description
Updates a specified key's value in a query string

## requires
* nothing

## parameters
* url - required
* key - required
* value - required

## returns
* new url string with updated parameter

## example usage:
```js
var initialURL = 'http://a17-js-helpers.com?test=ok&fun=no';
var newURL = A17.Helpers.updateParameter(initialURL, 'fun', 'yes'); // returns http://a17-js-helpers.com?test=ok&fun=yes
```
