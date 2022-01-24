# oritentationChangeFix

## description
Stopping iOS devices scaling up when rotating from portrait to landscape

## requires
* nothing

## parameters
* none

## returns
* nothing

## example usage:
```js
import { oritentationChangeFix } from '@area17/a17-helpers';

document.addEventListener("DOMContentLoaded", () => {
  oritentationChangeFix();
});
```

## thanks to
http://stackoverflow.com/questions/5434656/ipad-layout-scales-up-when-rotating-from-portrait-to-landcape
