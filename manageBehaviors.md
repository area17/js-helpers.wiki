# A17.Helpers.manageBehaviors
* v.1

## description
Hunts through the page to set up any `data-behaviors`, listens for new content and page updated events to init any new `data-behaviors` and destroy any `data-behaviors` on elements that have been removed.

## requires
* nothing

## parameters
* none

## returns
* nothing

## example usage:

In `A17.onReady` or a similar `DOMContentLoaded` function:

```js
A17.Helpers.manageBehaviors();
```

The default init listens for event `page:updated`:

```js
A17.Helpers.triggerCustomEvent(document,'page:updated');
```

Which will look at the list of `A17.activeBehaviors` and check the related elements are still in the document. If not, it triggers the behaviors' destroy functions. And then it checks for new `data-behaviors` and inits them.

**IMPORTANT** Don't insert content with `node.innerHTML += newHTML` - use `appendChild` or `insertAdjacentHTML`. These methods insert new DOM nodes or insert new HTML where as `innerHTML` rewrites and replaces all the DOM nodes with in node, which will break tracking active behaviors.

Alternatively if you're working with [spf.js](https://github.com/youtube/spfjs), you slightly change how you init manageBehaviors:

```js
A17.Helpers.manageBehaviors({pageUpdatedEventName:'spfdone'});
```

Or, with [pjax](https://github.com/defunkt/jquery-pjax):

```js
A17.Helpers.manageBehaviors({pageUpdatedEventName:'pjax:end'});
```

It also listens for `content:updated`:

```js
A17.Helpers.triggerCustomEvent(document, 'content:updated');
```

This just looks at the page for new `data-behaviors` and inits them - it doesn't trigger any destroy methods.

You can also specify where it should look:

```js
A17.Helpers.triggerCustomEvent(document, 'content:updated', { el: node });
```

Where `node` is the element into which new content has been dropped.
