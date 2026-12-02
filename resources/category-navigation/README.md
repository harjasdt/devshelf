# Build Category Navigation That Works With a Keyboard

A resource catalog may have a clear visual layout while still making it hard for someone using a keyboard or a screen reader to tell which category is open. This tutorial builds a small, three-page example with ordinary links, a named navigation landmark, and a visible current-page indicator. The example is independent: it does not describe or modify any production website.

## What You Will Build

The accompanying `accessible-demo` folder contains `index.html`, `ai.html`, and `learning.html`. Each page has the same three links, a heading, a short list of illustrative entries, and a skip link. Open the files through a local static server, for example:

```bash
python -m http.server 8000 --directory accessible-demo
```

Visit `http://127.0.0.1:8000/` in a browser. This command serves the examples from your own computer; stop it with Ctrl+C when finished. The examples do not include real downloadable resources.

## Start With Real Links

Each category has its own page, so use an anchor for each destination. On the AI page, the navigation looks like this:

```html
<nav aria-label="Resource categories">
  <a href="index.html">All resources</a>
  <a href="ai.html" aria-current="page">AI and programming</a>
  <a href="learning.html">Learning and exams</a>
</nav>
```

An anchor exposes a destination that can be opened, copied, or followed with a keyboard. The `nav` element identifies a navigation region; its label helps distinguish this set from other navigation regions on a larger page. The `aria-current` value identifies the page represented by one item in this set. It should move to the matching link on each page. See the [MDN reference for aria-current](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Attributes/aria-current) for the available values.

If your catalog uses a server-rendered template, derive the current link from the route rather than hard-coding it as the first item on every page. If you use a client-side router, keep the URL, heading and current indication in sync after navigation. A link should not say “current page” when it takes the visitor somewhere else.

## Make Focus and Current State Visible

The demo uses an underline and heavier text for the current item, plus a separate outline for keyboard focus:

```css
a:focus-visible {
  outline: 3px solid #004c99;
  outline-offset: 3px;
}
[aria-current="page"] {
  font-weight: 700;
  text-decoration: underline;
  text-decoration-thickness: .2em;
}
```

Current state and keyboard focus are different. A user may focus the Learning link while still viewing the AI page, so both indicators need to remain understandable. The sample also changes the focus outline when the browser reports a preference for more contrast. Verify the actual contrast and focus appearance in your design; the sample CSS alone is not proof of compliance. W3C explains the need for an observable keyboard focus indicator in its [focus-visible guidance](https://www.w3.org/WAI/WCAG22/Understanding/focus-visible.html).

## Check Each Page, Not Just the Default

1. Load the All resources page, follow the AI link, and confirm the heading matches the active category.
2. Refresh the AI page and open its address in a new tab. The same link should still be marked current.
3. Navigate with Tab, Shift+Tab and Enter. Check that focus remains visible and that the skip link reaches the main content.
4. Repeat the checks at a narrow viewport and with enlarged text. The flex layout should wrap instead of hiding links.
5. With an available screen reader, use its landmark navigation and confirm the named region and current item are announced as expected.

For a page that filters a list without changing the URL, first decide whether links, buttons, or form controls match the interaction. A tab widget has its own keyboard and selection pattern; do not add tab roles merely to make a link look highlighted. If filtering updates results asynchronously, consider an appropriate status message for the result count while preserving ordinary list markup.

## What Was Checked

A local HTTP and HTML parsing check returned 200 for all three example pages. It found one named navigation region and exactly one current-page link per page, pointing to that page. A real keyboard session and screen-reader test have **not** been performed for this draft; those checks remain necessary before claiming the example meets an accessibility standard. The sample entries and routes are illustrative, not evidence about files offered by any catalog.

Further reading: [W3C navigation landmarks](https://www.w3.org/WAI/ARIA/apg/patterns/landmarks/examples/navigation.html) and [MDN aria-current](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Attributes/aria-current).

Author disclosure: Prepared with AI assistance for Jake Tao, operator of [Resource Planet](https://resources.packscena.com/), a Chinese-language learning and creative-materials directory. Individual resources may lead to Quark or Baidu cloud shares, where access requirements can vary.
