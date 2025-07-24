This project was bootstrapped with [Create React App](https://github.com/facebook/create-react-app).

## Campaign Evaluation Tree Assignment

The objective of this task is to render a tree's nodes in a
hierarchical structure using the provided JSON data. Using
3rd party libraries is allowed only for icons, CSS styles, and
animations.

The logic for loading data, searching over it, and rendering
results should be done on your own.

You can find the tree-structured data for this task in the
<b>src/tree.json</b> file:

### Requirements
1. Render nodes of the tree as a hierarchical structure. The result should
   look similar to this example:

```
- Item 1
  - Subitem 1.1
    - Sub-subitem 1.1.1
    - Sub-subitem 1.1.2
  - Subitem 1.2
- Item 2
  - Subitem 2.1
    - Sub-subitem 2.1.1
  - Subitem 2.2
- Item 3
```

2. Implement a custom hook `useLoadData` which imitates the loading of data
   from <b>tree.json</b>. Show the loading indicator while the data is loading.
   The style of loading indicator is of your choice.
3. Each node has a type - `SET` or `CAMPAIGN`, make sure to visually
   distinguish between different node types.
4. The user should be able to search through the nodes of the tree by name.
   Upon searching, a node that matches should be displayed together with its
   parent and child nodes (so that the tree hierarchy is still visible).

### Bonus tasks

1. Add some unit tests where you think the code could benefit from having
   tests. In our regular work, we write unit tests for components, hooks, and
   utilities. For components, we concentrate on what the user can see, but not
   on internal implementation. So we appreciate seeing similar tests here.
2. The solution does not need to be visually styled in any special way.
   But you can beautify the interface as you want. For example, make the tree collapsible.

<b>Good luck and please don't hesitate to ask if anything is unclear!</b>
