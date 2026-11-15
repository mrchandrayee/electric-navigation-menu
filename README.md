# Electric Navigation Menu

[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-blue?style=for-the-badge&logo=github)](https://mrchandrayee.github.io/electric-navigation-menu/)
[![HTML](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org) [![CSS](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org) [![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org)
[![License: MIT](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](./LICENSE)

A complete runnable recreation of the 19.97-second screen recording.

## What the video shows

- Heading: **Electric Navigation Menu**
- Black background and a bright orange rectangular demo frame.
- Dark navy rounded navigation bar.
- Five navigation items: Home, About, Services, Portfolio, Contact.
- Cyan electric light streak rotates around the active / hovered menu item.
- Active item uses a subtle cyan background and glow.
- CSS editor in the video displays the electric animation keyframes and active-state rules.

## CSS transcribed from visible code in the video

### Navigation container

```css
.navbar {
  display: flex;
  gap: 12px;
  padding: 15px;
  background: #10151f;
  border-radius: 18px;
  box-shadow: 0 10px 40px rgba(0,0,0,.5);
}
```

### Navigation item

```css
.nav-item {
  position: relative;
  padding: 14px 25px;
  color: #aeb7c8;
  text-decoration: none;
  font-size: 15px;
  font-weight: 600;
  border-radius: 10px;
  overflow: hidden;
  transition: .35s ease;
}
```

### Electric animation

```css
@keyframes electric {
  from {
    transform: rotate(0deg);
  }

  to {
    transform: rotate(360deg);
  }
}
```

### Active state

```css
.nav-item.active {
  color: #fff;
  background: rgba(0,234,255,.08);
}

.nav-item.active::before {
  opacity: 1;
}
```

The recording also shows a conic gradient with cyan and white highlights, plus `opacity: 0` on the inactive pseudo-element and `opacity: 1` on hover / active.

## Features implemented

- Five clickable navigation links.
- Electric cyan rotating border effect on hover and active item.
- Active navigation state updates on click.
- Matching content panel changes with navigation.
- Responsive navigation for mobile.
- Keyboard-accessible native links.
- Reduced-motion support.
- No dependencies or build step.

## Run locally

```bash
python -m http.server 8000
```

Open http://localhost:8000

## Project structure

```text
electric-navigation-menu/
├── index.html
├── style.css
├── script.js
└── README.md
```

## Accuracy note

The navigation labels, visible CSS declarations, keyframes and colour values above are transcribed from the screen recording where legible. The complete HTML, remaining styles, electric pseudo-element construction and content switching are reconstructed as a working project; this is not the original creator's verbatim source repository.

## 👨‍💻 Author

**mrchandrayee** · [GitHub](https://github.com/mrchandrayee)

## 📄 License

[MIT License](./LICENSE)
