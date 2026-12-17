# Accessibility

ScrollToTop renders nothing of its own. When the location changes, it scrolls the window to the top, so a page that a link opens starts at its top, as after a full page load. The pages are the app's, so the app's own accessibility target applies to them, such as WCAG 2.2 at level AA.

## What it supports

- **A new page starts at its top.** After a navigation, the user sees the new page's start, not a part of it that happens to be at the old scroll position.
- **Reduced motion.** It scrolls at once. A smooth scroll comes only from the page's own CSS, such as `scroll-behavior: smooth` on `<html>`, which the app turns off under `prefers-reduced-motion`.

## Where it was checked

Its tests run in jsdom, which has no layout and no assistive technology. They check only that it scrolls, and when it doesn't. Nobody has checked it in a browser with a screen reader.

## Known limitations

- **It moves the scroll position, not focus.** After a navigation, keyboard focus stays where it was, or falls to the page's `<body>` when the element that had it leaves the page. A screen reader doesn't announce the new page. To announce it, the app moves focus to the new page's heading or main content.
- **Back and Forward scroll to the top too,** where the user may expect the position they left. React Router's `<ScrollRestoration>`, which needs a data router, restores it.

## Reporting a barrier

If ScrollToTop keeps someone from using your app, open an [issue](https://github.com/dimazuien/react-router-scroll-to-top/issues). Say what the user tried, what happened, and which browser and assistive technology they used.
