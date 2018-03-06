# A17.Helpers.cookieCreate
* v.1

## description
Creates a cookie with optional expiration date

## requires
* nothing

## parameters
* name - required - name of cookie
* value - required - value of cookie
* days - optional - expiry time, in days. If non specified the cookie expires when the browser window is closed

## returns
* nothing

## example usage:
```js
A17.Helpers.cookieCreate('splash',true,1);
```

## thanks to
http://www.quirksmode.org/js/cookies.html
