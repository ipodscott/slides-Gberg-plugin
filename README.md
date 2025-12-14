# Presentations

A WordPress plugin that adds a fullscreen slide presentation system using ACF Gutenberg blocks.

## Requirements

- WordPress 5.0+
- [Advanced Custom Fields PRO](https://www.advancedcustomfields.com/pro/)

## Features

- Custom post type "Presentations"
- Two ACF blocks: Slide Container and Slide
- Multiple transition effects
- Keyboard, touch/swipe, and dot navigation
- Content entrance animations

## Blocks

### Slide Container

The wrapper block for your presentation. Only accepts Slide blocks as children.

| Setting | Options | Description |
|---------|---------|-------------|
| Transition | Slide, Zoom, Fade | Effect when changing slides |
| Direction | Horizontal, Vertical | Direction of slide transition (Slide only) |
| Arrow Position | Left/Right, Top/Bottom | Position of navigation arrows |
| Dot Navigation | Right, Left, Top, Bottom | Position of dot navigation |

### Slide

Individual slide content. Uses InnerBlocks for flexible content.

| Setting | Description |
|---------|-------------|
| Slide ID | Unique ID for URL hash navigation (e.g., `intro` creates `#intro`) |
| Background Color | Background color for the slide |

## Content Entrance Effects

Add these classes to any element inside a slide for entrance animations:

| Class | Effect |
|-------|--------|
| `fade-from-left` | Fades in from the left |
| `fade-from-right` | Fades in from the right |
| `fade-from-top` | Fades in from above |
| `fade-from-bottom` | Fades in from below |

Animations trigger when the element scrolls into view (Intersection Observer).

**Example with WordPress columns:**
```html
<div class="wp-block-column fade-from-left">Left content</div>
<div class="wp-block-column fade-from-right">Right content</div>
```

## Navigation

| Method | Action |
|--------|--------|
| Arrow buttons | Click to navigate |
| Dot navigation | Click to jump to slide |
| Keyboard (horizontal) | Left/Right arrows |
| Keyboard (vertical) | Up/Down arrows (respects scroll) |
| Keyboard | Home/End for first/last slide |
| Touch | Swipe to navigate |
| URL hash | Load directly to slide via `#slide-id` |

## File Structure

```
presentations/
├── presentations.php       # Main plugin file
├── css/
│   └── slides.css          # Frontend styles
├── js/
│   └── slides.js           # Slides controller
├── active/                 # Active blocks
│   ├── slide-container/
│   └── slide/
└── inactive/               # Disabled blocks
```

## Adding/Removing Blocks

Move block folders between `active/` and `inactive/` to enable or disable them.

## License

GPLv2 or later
