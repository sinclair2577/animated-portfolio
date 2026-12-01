---
title: Build a Mini React — React Fundamentals
author: Sinclair
date: 2026-03-22
hero_image: https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg?auto=compress&cs=tinysrgb&w=1600
---

# Build a Mini React — React Fundamentals

While learning React, we often encounter core concepts such as `JSX` and `ReactElement`. These concepts remain relevant throughout our learning. Even when our daily work focuses on application features, understanding the underlying implementation helps us see how React is designed. This series breaks down React fundamentals by building a miniature React implementation in plain `JavaScript`.

## JSX and React.createElement

The following three lines are often our first introduction to React.

```javascript
const element = <div className="foo">Hello World</div>
const container = document.getElementById('root')
ReactDOM.render(element, container)
```

The first line defines a React element. The second gets the DOM container with the ID `root`. The third uses `ReactDOM.render` to render the element inside that container. The HTML-like structure in the first line is JSX (JavaScript XML). JSX is syntactic sugar that needs to be compiled into JavaScript by a tool such as `Babel`. The result calls `React.createElement()` to produce a virtual object, `ReactElement`, that describes the DOM.

```javascript
const element = React.createElement('div', {className: 'foo'}, 'Hello World')
```

## The ReactElement Object

The call to `React.createElement()` returns an object.

```javascript
const element = {
    type: 'div',
    props: {
        className: 'foo',
        children: 'Hello World'
    }
}
```

We can create a DOM element with `document.createElement(element.type)`. Here, `element.type` specifies the element type. When we introduce function components later, it can also be a component function. The `props` object holds the element attributes, with `children` representing its child nodes. Nested parents and children form a tree.

## Implementing Render

React uses `render` to update the DOM by mapping a `ReactElement` object to actual DOM nodes. We begin by creating a DOM node and assigning its properties.

```javascript
const node = document.createElement(element.type)
node.className= element.props.class
```

Next, we create the child DOM node. Since the child is text, we create a text node.

```javascript
const text = document.createTextNode("")
text["nodeValue"] = element.props.children
```

Finally, append the text node to its parent, then append the parent to the container.

```javascript
node.appendChild(text)
container.appendChild(node)
```

Using plain JavaScript, we now have the basic structure of a miniature React implementation.

## Summary

This article introduced React fundamentals, including JSX syntax, the `ReactElement` object structure, and a basic implementation of `render`. Understanding these concepts helps when reading React source code and writing efficient React applications. Later articles in this series will explore more of React's core features.