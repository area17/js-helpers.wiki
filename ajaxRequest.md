# A17.Helpers.ajaxRequest
* v.1.4

## description
Performs ajax requests

## requires
* A17.Helpers.turnObjectToQueryString

## parameters
settings object - required:
* url - required - url to send request to
* type - required - HTTP method to use ('POST', 'GET', 'PUT', 'DELETE')
* data - optional - data object sent as data in the request
* requestHeaders - optional - an array of request header objects with header/value pairs eg:  [{ header: 'X-Requested-With', value: 'XMLHttpRequest' }]
* onSuccess - optional - function to run on request success, returns the responseText, in whatever format that is and the status code
* onError - optional - function to run on request error, returns the responseText, if there is any, in whatever format that is and the status code

## returns
* nothing

## example usage:
```js
A17.Helpers.ajaxRequest({
  url: '/form-post.php',
  type: 'POST',
  data: {
    param1: 'param1value',
    param2: 'param2value'
  },
  requestHeaders: [
    {
      header: 'Content-Type',
      value: 'application/x-www-form-urlencoded; charset=UTF-8'
    },
    {
      header: 'X-Requested-With',
      value: 'XMLHttpRequest'
    }
  ],
  onSuccess: function(data){
    el.innerHTML = data;
  },
  onError: function(data){
    alert(data);
  }
});
```
