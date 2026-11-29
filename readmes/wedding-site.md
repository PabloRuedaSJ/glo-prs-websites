#  Wedding site - Teresa & Pablo

## Context
Personal website for my wedding with information for the guests. It is structured to resemble a novel, with references to chapters, bookmarks, etc.

Built with [Astro 7](https://astro.build) and TypeScript, with no UI frameworks: `.astro` components, component-scoped CSS and minimal client-side scripts.

## Why it exists

1. **Need**: gather all the wedding information in one place.
2. **Learning**: refresh my front-end knowledge and see what the state of the art is.
3. **Practicing with AI**: take a small project from start to finish with the help of AI (Claude).

## How it was made

**Choosing the framework.**
- I researched different frameworks on Reddit, Stack Overflow and YouTube: Astro, React, Gatsby, etc.
- Although in 2021 I learned the basics of React + Gatsby, I'm rusty since I don't work in front-end.
- Also, back then I noticed that performance was slow.
- Decision - Astro: good performance, a gentle learning curve and, being a personal project, I didn't mind investing time in learning it; AI fills in the gaps.
- Hosting with Netlify: I already used it in 2021 and it hasn't changed much since then.

**Process.**
1. I followed the [Net Ninja Astro tutorial](https://www.youtube.com/playlist?list=PL4cUxeGkcC9hXL99yOeCcUrdUee8u36s3) to get a foundation.
2. I brainstormed ideas based on my previous websites and the wedding's literary theme: a book cover, the book's "genre", a bookmark-style navigation bar and easter eggs.
3. I defined the structure (sections, components and functionality) and let Claude write the first version of the code.
4. The result wasn't what I expected and had bugs that I fixed by hand. I made a section template and a Claude skill to apply it, and regenerated the code on that basis.
5. The result was cleaner. Since then I've only made minor tweaks.


## Content

| Chapter | Content |
| --- | --- |
| Cover | Book cover with a "genre" stamp that changes when clicked |
| I · Nosotros | Our story |
| II · Fecha y lugar | Where and when |
| III · Agenda | Schedule for the day |
| IV · Regalos | How to give us a gift |
| V · Dudas razonables | Frequently asked questions |
| VI · Asistencia | RSVP |
| Colophon | Credits and secret page |

The old routes (`/details`, `/agenda`, `/gifts`, `/faq`, `/rsvp`) redirect to their chapter (`/#cap2` … `/#cap6`).

**Easter eggs** for guests: the drop cap changes when clicked, typing `teresa` triggers a shower of hearts, typing `fin` or clicking the acorn in the colophon unlocks a secret page, and the tab title changes if you switch to another tab.

## Structure

```text
src/
├── content/constants.ts   # all the site's text and data
├── content/pics/          # images
├── components/<chapter>/  # one component per chapter and its pieces
├── components/ui/         # shared components
├── components/layout/     # header and bookmark ribbon
├── scripts/               # interactions (scroll, easter eggs, ribbon)
└── styles/global.css      # palette, fonts and variables
```

To change text, edit `constants.ts`, not the `.astro` files.
