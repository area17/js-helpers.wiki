# A17.Helpers.fontObservers
* v.1

## description
Adds a class and to the document and writes a cookie when fonts have loaded

## requires
* fontfaceonload v0.1.6 https://github.com/zachleat/fontfaceonload
* A17.Helpers.cookieRead
* A17.Helpers.cookie_create
* A17.Helpers.triggerCustomEvent

## parameters
* fonts array, detailing fonts - see example usage

## returns
* nothing

## example usage:
```js
// usually in your main A17.onReady function
A17.Helpers.fontObservers({
  name: "caslon",
  variants: [
    {
      name: "adobe-caslon-pro",
      weight: "500"
    },
    {
      name: "adobe-caslon-pro",
      weight: "600"
    }
  ]
});
// will add "js-caslon-loaded" to the HTML class list when the fonts loaded
// and write a "A17_fonts_cookie_caslon" cookie
```

```js
// usually in your main A17.onReady function
A17.Helpers.fontObservers({
  name: "interstate",
  variants: [
    {
      name: "Interstate"
    },
    {
      name: "Interstate Light"
    }
  ]
});
// will add "js-interstate-loaded" to the HTML class list when the fonts loaded
// and write a "A17_fonts_cookie_interstate" cookie
```

You'll also want to check for this cookie with your app to stop the fonts flashing
if the fonts have likely already loaded. In RoR:
```HTML
<html class="<% if cookies[:A17_fonts_cookie_caslon] %> js-caslon-loaded<% end %>">
```
In PHP:
```HTML
<html class="<?php if (isset($_COOKIE['MO_fonts_cookie_neuzeit'])) { ?> js-caslon-loaded<?php } ?>">
```

And you'll want to set your CSS up to switch fonts when the web fonts have loaded:
```CSS
body {
  font-family: Georgia, serif;
  font-size: 16px;
  line-height: 25px;
  font-weight: normal;
}

.js-caslon-loaded body {
  font-family: Caslon, Georgia, serif;
}
```
This way the page loads, is readable and usable and then when the fonts load - looks as the designers intended
