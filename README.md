# Project 1 — Responsive Frontend Interface (Taskline)

A mobile-first task manager UI built with plain HTML, CSS, and JavaScript.
No frameworks, no backend yet — data is saved to the browser's `localStorage`.

## How to run
No install needed. Just open `index.html` in any browser, or for a closer-to-real
experience serve it locally:

```bash
cd project1
python3 -m http.server 8080
# then visit http://localhost:8080
```

## What to check it does
- Resize the browser window (or use dev tools device toolbar) — layout reflows
  at 768px (tablet) and 1024px (desktop) breakpoints.
- Add a task, mark it done, delete it, filter by All / Pending / Done.
- Refresh the page — tasks persist (via `localStorage`) until cleared.

## Key requirements covered
- Semantic HTML5 (`header`, `nav`, `main`, `section`, `footer`)
- CSS Grid for the page skeleton, Flexbox for component rows
- Mobile-first media queries
- Basic JS state management + DOM updates
- Input escaping to avoid raw HTML injection from a task title
