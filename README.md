# FAQ accordion

My solution to the [FAQ accordion](https://www.frontendmentor.io/challenges/faq-accordion-wyfFdeBwBz)
challenge on Frontend Mentor.

![](./screenshot.webp)

- Live: https://faq-accordion.abdelrhman-ahmed8881.workers.dev
- Code: https://github.com/MrBlackvanta/faq-accordion

## Built with

- Next.js 16, App Router, static
- React 19 and TypeScript
- Tailwind CSS v4
- Work Sans via `next/font`

## Notes

The accordion is native `<details>` / `<summary>`, so there's no state and no JS. The
browser handles keyboard, focus and screen reader announcements. The work is styling:
hide the default marker, keep a real `<h2>` inside the `<summary>` so heading navigation
still works, and mark the icons `aria-hidden` since the element already exposes its
open state.

Animating to `height: auto` needs two things that have to line up:

```css
html {
  interpolate-size: allow-keywords;
}

details::details-content {
  transition:
    height 0.5s ease,
    content-visibility 0.5s allow-discrete;
}
```

Without `interpolate-size` the height snaps. Without `allow-discrete` the content
vanishes at the start of the close instead of going with the height. The transition has
to target `::details-content`, not `<details>`.

`overflow: hidden` on the `<details>` clipped the focus ring on the summary, since the
summary sits flush at the top of its parent and the outline extends past it. Moving the
clip onto `::details-content`, which is the part that actually animates, fixed it.

One hydration warning turned out to be a browser extension stamping an attribute on
`<body>` between the response arriving and React hydrating. Confirmed in incognito
before touching anything.

## Author

- [LinkedIn](https://www.linkedin.com/in/abdelrhman-vanta/)
- [UpWork](https://www.upwork.com/freelancers/mrblackvanta)
- [Frontend Mentor](https://www.frontendmentor.io/profile/MrBlackvanta)
