# AvaSlider

A lightweight JavaScript slider inspired by [FerroSlider](https://github.com/HenriTiny/ferroslider-by-alessandro-ferrini), a jQuery plugin by Alessandro Ferrini.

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
- External navigation controls
- Public `goTo()` method for programmatic navigation
- Optional loader during initialization
- Horizontal and vertical sequential transitions
- Browser history support
- Responsive resizing using `ResizeObserver`
- Configurable animation duration and easing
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

## Container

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

## Layout

The layout defines the two-dimensional grid used by AvaSlider.

Each cell can be active or inactive:

```js
const layout = [
  [{ active: 0 }, { active: 1 }, { active: 0 }],
  [{ active: 1 }, { active: 1, start: 1 }, { active: 1 }],
  [{ active: 0 }, { active: 1 }, { active: 0 }],
];
```

- `active: 1` means that the cell can contain a panel.
- `active: 0` means that the cell is inactive.

One cell can be marked as the starting position:

```js
{ active: 1, start: 1 }
```

### Example

The layout above produces a grid like this:

```text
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

| Option       | Type             |                        Default | Description                                   |
| ------------ | ---------------- | -----------------------------: | --------------------------------------------- |
| `layout`     | Array            |                              — | Defines the 2D grid                           |
| `loader`     | Boolean          |                         `true` | Enables or disables the initialization loader |
| `navigation` | Boolean          |                         `true` | Enables navigation links                      |
| `minimap`    | Boolean          |                         `true` | Enables the MiniMap                           |
| `history`    | Boolean          |                        `false` | Enables browser history support               |
| `transition` | String or `null` |                         `null` | Selects the transition mode                   |
| `time`       | Number           |                          `800` | Animation duration in milliseconds            |
| `easing`     | String           | `"cubic-bezier(.4, 0, .2, 1)"` | CSS easing function                           |

Example:

```js
new AvaSlider("#slider", {
  layout,
  loader: true,
  navigation: false,
  minimap: true,
  history: false,
  transition: "xy",
  time: 1200,
  easing: "ease-in-out",
});
```

### Transition modes

The `transition` option controls how the viewport moves between panels:

- `null`: horizontal and vertical movement happen simultaneously.
- `"xy"`: horizontal movement happens first, followed by vertical movement.
- `"yx"`: vertical movement happens first, followed by horizontal movement.

When a sequential transition is enabled, the configured `time` is divided between the two movement phases.

## Navigation

### Navigation links

When enabled, AvaSlider automatically creates navigation links based on the panels' `data-title` attributes.

```html
<div id="about" class="ava-panel" data-title="About">About</div>
```

The panel ID identifies the panel, while `data-title` provides its navigation label.

If `data-title` is empty, the panel ID can be used as a fallback label.

### Programmatic navigation

Use the public `goTo()` method to navigate to a panel by its ID:

```js
slider.goTo("about");
```

Pass `false` as the second argument to navigate without animation:

```js
slider.goTo("about", false);
```

### External navigation controls

A button can navigate to a panel in the AvaSlider instance that contains it:

```html
<button data-ava-target="about">About</button>
```

To target a specific slider instance, add `data-ava-slider` with the ID of the slider root:

```html
<button data-ava-target="about" data-ava-slider="mySlider">About</button>
```

This explicit target can be used by a button located inside or outside an AvaSlider instance. The target panel must exist in the selected slider.

External navigation uses delegated click handling, so dynamically added controls can also be used.

### MiniMap

The MiniMap provides a visual representation of the grid.

Each active cell is represented by a link corresponding to its panel. The active MiniMap link is updated automatically when the current panel changes.

## Browser history

Enable browser history with `history: true`:

```js
const slider = new AvaSlider("#slider", {
  layout,
  history: true,
});
```

When enabled, AvaSlider uses the panel ID as the URL fragment. Navigating to a panel updates the URL and adds an entry to the browser history.

For example:

```text
#home → #about → #contact
```

The browser's Back and Forward buttons restore the corresponding panel. AvaSlider also opens the panel when the page is loaded with a fragment that matches one of its panel IDs.

A fragment that does not match a panel is ignored.

Browser history is disabled by default. Multiple AvaSlider instances can enable `history: true`; each instance responds to history navigation when the current fragment matches one of its panel IDs. To avoid ambiguity, use unique panel IDs across instances that share browser history.

## Browser support

AvaSlider uses modern browser APIs and JavaScript features, including:

- ES modules
- Classes
- `ResizeObserver`
- `querySelector`
- `getBoundingClientRect()`
- CSS transforms and transitions
- History API

Modern browsers are recommended.

## Roadmap

### V1

- 2D grid layout
- Panel management
- Viewport
- Smooth animation
- Navigation
- MiniMap
- Starting panel
- Responsive resizing
- Configurable animation options

### V2

- Initialization loader
- Horizontal and vertical sequential transitions
- External navigation controls
- Programmatic navigation with `goTo()`
- Browser history support

### Future ideas

The roadmap may evolve depending on the needs of the project and user feedback.

- Keyboard navigation
- Touch navigation
- Additional animation controls
- Improved animation handling during resize
