# A17.Helpers.getUrlParameterByName
* v.1

## description
Returns value of a parameter from a query string

## requires
* A17.Helpers.turnQueryStringToObject

## parameters
* name - required - name of parameter value requested
* url - optional - url to check, otherwise checks current browser url

## returns
* returns value of requested parameter

## example usage:
```js
var user_name = A17.Helpers.getUrlParameterByName("user_name")
```
