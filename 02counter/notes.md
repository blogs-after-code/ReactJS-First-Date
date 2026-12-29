# React counter: `useState`

## Why a regular variable isn't enough

```jsx
let counter = 15;

const addValue = () => {
  counter++;
  console.log(counter);
};
```

Clicking **add** can log a new value, but changing a regular variable doesn't tell React to re-render `App`. If React renders `App` again for another reason, the local variable is initialized to `15` again.

## How `useState` helps

```jsx
const [counter, setCounter] = useState(15);
```

`counter` is the current value. `setCounter` is the function that tells React what the next value should be. When you click **add**, `setCounter(counter + 1)` updates the state from `15` to `16` and triggers a re-render. The heading and footer both show `16` because they both read `counter`. Clicking **remove** works the same way with `setCounter(counter - 1)`.

## Remember: `15` is just the starting value

React uses the initial value when `App` first renders and remembers the current state on later renders.

- `useState(15)` starts at `15`; the first **add** click makes it `16`.
- `useState(0)` starts at `0`; the first **add** click makes it `1`.
- `useState()` starts as `undefined`, so the counter is blank at first. The first **add** click gives `NaN` because `undefined + 1` isn't a number.
