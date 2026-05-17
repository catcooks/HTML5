# CSS GUIDE

## Basic CSS Syntax

CSS uses a property and value pair inside a rule set:

```css
selector {
  property: value;
}
```

- `selector` targets the HTML element(s).
- `property` is the CSS feature being set.
- `value` is the setting for that property.

## Common Beginner Syntax Patterns

### 1. Box Model Shorthand

- `margin: top right bottom left;`
  - sets the space outside an element.
- `padding: top right bottom left;`
  - sets the space inside an element.
- `border: width style color;`
  - defines the border width, style, and color.

Example:
```css
.box {
  margin: 10px 20px 10px 20px;
  padding: 5px 10px 5px 10px;
  border: 2px solid #000;
}
```

### 2. Text and Font

- `color: value;`
  - sets text color.
- `font-size: value;`
  - sets text size.
- `font-family: family1, family2, generic;`
  - sets the font stack.
- `text-align: left | right | center | justify;`
  - aligns inline text.

Example:
```css
.text {
  color: #333;
  font-size: 16px;
  font-family: Arial, "Helvetica Neue", sans-serif;
  text-align: center;
}
```

### 3. Backgrounds
- `background: color image position/size repetition behavior;`
  - sets any background properties in one line
- `background-color: value;`
  - sets the element background color.
- `background-image: url(path);`
  - sets an image as background.
- `background-repeat: repeat | no-repeat | repeat-x | repeat-y;`
  - controls how a background image repeats.
- `background-position: x y;`
  - sets the image start position.

Example:
```css
.hero {
  background: #1a1a1a url('pattern.png') center/cover no-repeat fixed;
  background-color: #f8f8f8;
  background-image: url("hero.jpg");
  background-repeat: no-repeat;
  background-position: center top;
}
```

### 4. Layout and Display

- `display: block | inline | inline-block | flex | grid | none;`
  - changes how an element behaves in layout.
- `width: value;`
  - sets the element width.
- `height: value;`
  - sets the element height.
- `max-width: value;`
  - limits the maximum width.
- `min-height: value;`
  - sets the minimum height.

Example:
```css
.container {
  display: block;
  width: 100%;
  max-width: 1200px;
}
```

### 5. Positioning

- `position: static | relative | absolute | fixed | sticky;`
  - controls how the element is positioned.
- `top: value;`
  - distance from the top edge when positioned.
- `right: value;`
  - distance from the right edge when positioned.
- `bottom: value;`
  - distance from the bottom edge when positioned.
- `left: value;`
  - distance from the left edge when positioned.

Example:
```css
.popup {
  position: absolute;
  top: 20px;
  left: 50px;
}
```

### 6. Flexbox Basics

- `display: flex;`
  - enables a flex container.
- `justify-content: flex-start | center | flex-end | space-between | space-around;`
  - aligns items horizontally.
- `align-items: stretch | flex-start | center | flex-end;`
  - aligns items vertically.
- `flex-direction: row | row-reverse | column | column-reverse;`
  - sets the main axis direction.

Example:
```css
.row {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
```

### 7. Animation and Transition

- `animation: name duration timing-function delay iteration-count direction fill-mode;`
  - shorthand for animations.
- `transition: property duration timing-function delay;`
  - animates changes to a property.

Example:
```css
.button {
  transition: background-color 0.3s ease;
}

@keyframes fade {
  from { opacity: 0; }
  to { opacity: 1; }
}

.fade-in {
  animation: fade 1s ease-in-out 0s 1 normal forwards;
}
```

### 8. Color Syntax

- `color: #hex;`
  - uses hexadecimal colors.
- `color: rgb(r, g, b);`
  - uses red/green/blue values.
- `color: rgba(r, g, b, a);`
  - includes transparency.
- `color: hsl(h, s%, l%);`
  - uses hue, saturation, and lightness.

Example:
```css
.heading {
  color: rgb(34, 34, 34);
}
```

## Quick Syntax Keywords

Use the same nested shorthand style for beginner-friendly reference:

- `margin: top right bottom left;`
  - top, right, bottom, left spacing.
- `padding: top right bottom left;`
  - inside spacing around content.
- `border: width style color;`
  - border width, style, and color.
- `font-family: family1, family2, generic;`
  - preferred fonts list.
- `background: color image repeat position size attachment clip origin;`
  - compact background shorthand.
- `transition: property duration timing-function delay;`
  - animate property changes.
- `animation: name duration timing-function delay iteration-count direction fill-mode;`
  - animate using keyframes.

## What Each Part Means

- `selector` identifies the HTML element(s) to style.
- `property` names the style detail.
- `value` defines how the style is applied.
- `shorthand` values combine multiple related settings into one line.
- `keywords` like `center`, `solid`, `block`, and `flex` are predefined CSS options.

## Example Full Rule

```css
.card {
  display: inline-block;
  width: 300px;
  padding: 20px;
  margin: 10px;
  border: 1px solid #ccc;
  background-color: #fff;
  color: #111;
  font-family: "Segoe UI", sans-serif;
}
```

This guide uses beginner-friendly nested syntax and short keywords so you can read CSS as a set of patterns and meanings.



# JAVASCRIPT GUIDE
```Javascript
//where.addEventListener("when", (what) => {How})
TargetElement.addEventListener("TriggerWord", (eventData) => {
  // The robot's instructions go here!
});
```