# AvaSlider

A lightweight JavaScript slider inspired by A lightweight JavaScript slider inspired by [FerroSlider](https://github.com/HenriTiny/ferroslider-by-alessandro-ferrini), a jQuery plugin by Alessandro Ferrini.

AvaSlider is a modern JavaScript rewrite of an abandoned jQuery slider that I originally used as inspiration for its distinctive navigation effect.

The goal is simple: move between panels positioned on a two-dimensional grid instead of using the traditional horizontal or vertical slider approach.

## Features

- Pure modern JavaScript (ES modules)
- No jQuery dependency
- 2D grid-based panel layout
- Smooth viewport displacement
- Custom starting panel
- Navigation links
- MiniMap navigation
- Responsive resizing using `ResizeObserver`
- Configurable animation duration
- Configurable easing function
- Lightweight and dependency-free

## Demo

AvaSlider is designed for portfolio websites, personal websites and other interfaces where a traditional slider does not provide enough freedom.

[View the live demo](https://henritiny.github.io/AvaSlider/)

## Installation

Clone the repository:

```bash
git clone https://github.com/henritiny/AvaSlider.git
```

Then include the JavaScript module in your project:

```html
<script type="module" src="./src/AvaSlider.js"></script>
```

Include the default stylesheet:

```html
<link rel="stylesheet" href="./src/avaSlider.css" />
```

## Basic usage

HTML:

```html
<div id="slider">
  <div class="ava-panel" id="about" data-title="About">About</div>

  <div class="ava-panel" id="works" data-title="Works">Works</div>

  <div class="ava-panel" id="home" data-title="Home">Home</div>

  <div class="ava-panel" id="service" data-title="Services">Services</div>

  <div class="ava-panel" id="contact" data-title="Contact">Contact</div>
</div>
```

JavaScript:

```js
import AvaSlider from "./src/AvaSlider.js";

const layout = [
  [{ active: 0 }, { active: 1 }, { active: 0 }],
  [{ active: 1 }, { active: 1, start: 1 }, { active: 1 }],
  [{ active: 0 }, { active: 1 }, { active: 0 }],
];

const slider = new AvaSlider("#slider", {
  layout,
  navigation: true,
  minimap: true,
});
```

### Container

AvaSlider uses the parent element of the slider as its visible container.

For example:

```html
<div id="app">
  <div id="slider">...</div>
</div>
```

The dimensions of the container are defined by the user:

```css
#app {
  width: 600px;
  height: 300px;
}
```

AvaSlider automatically adapts the viewport and panels when the container is resized.

### Layout

The layout defines the two-dimensional grid used by AvaSlider.

Each cell can be active or inactive:

```js
const layout = [
  [{ active: 0 }, { active: 1 }, { active: 0 }],
  [{ active: 1 }, { active: 1, start: 1 }, { active: 1 }],
  [{ active: 0 }, { active: 1 }, { active: 0 }],
];
```

`active: 1` means that the cell can contain a panel.

`active: 0` means that the cell is inactive.

One cell can be marked as the starting position:

```js
{ active: 1, start: 1 }
```

#### Example

The layout above produces a grid like this:

```
┌─────────┬─────────┬─────────┐
│         │  Panel  │         │
├─────────┼─────────┼─────────┤
│ Panel   │  START  │ Panel   │
├─────────┼─────────┼─────────┤
│         │  Panel  │         │
└─────────┴─────────┴─────────┘
```

## Options

AvaSlider provides the following options:

| Option       | Type    |                        Default | Description                        |
| ------------ | ------- | -----------------------------: | ---------------------------------- |
| `layout`     | Array   |                              — | Defines the 2D grid                |
| `navigation` | Boolean |                         `true` | Enables navigation links           |
| `minimap`    | Boolean |                         `true` | Enables the MiniMap                |
| `time`       | Number  |                          `800` | Animation duration in milliseconds |
| `easing`     | String  | `"cubic-bezier(.4, 0, .2, 1)"` | CSS easing function                |

Example:

```js
new AvaSlider("#slider", {
  layout,
  navigation: false,
  minimap: true,
  time: 1200,
  easing: "ease-in-out",
});
```

### Navigation

When enabled, AvaSlider automatically creates navigation links based on the panels' `data-title` attributes.

```html
<div id="about" class="ava-panel" data-title="About">About</div>
```

The panel id is used to identify the panel, while `data-title` is used as its navigation label.

If `data-title` is empty, the panel ID can be used as a fallback label.

### MiniMap

The MiniMap provides a visual representation of the grid.

Each active cell is represented by a link corresponding to its panel.

The active MiniMap link is updated automatically when the current panel changes.

### Browser support

AvaSlider uses modern browser APIs and JavaScript features including:

- ES modules
- Classes
- `ResizeObserver`
- `querySelector`
- `getBoundingClientRect()`
- CSS transforms and transitions

Modern browsers are recommended.

### Roadmap

#### V1

- 2D grid layout
- Panel management
- Viewport
- Smooth animation
- Navigation
- MiniMap
- Starting panel
- Responsive resizing
- Configurable animation options

#### V2

Possible future features:

- Horizontal/vertical sequential transitions
- Keyboard navigation
- Touch navigation
- Browser history support
- Additional animation controls
- Improved animation handling during resize

#### V3

The roadmap may evolve depending on the needs of the project and user feedback.
