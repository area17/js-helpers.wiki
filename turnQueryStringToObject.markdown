# A17.Helpers.turnQueryStringToObject
* v.1

## description
Takes the passed url, or the current browser url and returns an object of query string parameters

## requires
* nothing

## parameters
* url - optional - if not passed, helper looks at browser url

## returns
* object of parameters, eg:

```js
{
  param1: "param1value",
  param2: "param2value"
}
```

## example usage:
```js
var params = A17.Helpers.turnQueryStringToObject();
```

## thanks to
http://stevenbenner.com/2010/03/javascript-regex-trick-parse-a-query-string-into-an-object/
