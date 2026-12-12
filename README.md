# Lio-Mobile-Detailing

Creation

## Final Findings, Repairs, and Retests

### Finding 1 — Responsive Navigation Breakpoint

**Problem:** During responsive testing, the Request
service navigation link began wrapping at 588px.

**Repair:** Changed the CSS media query breakpoint
from 800px to 589px.

**Justification:** The breakpoint was determined by
the space required by the navigation content rather
than a predetermined device width.

**Retest:**

- 589px: Horizontal navigation without wrapping.
- 588px: Navigation collapses to the Menu button.
- 320px: No horizontal page overflow.
- 1280px: Desktop navigation displays correctly.
- 200% zoom: Navigation remains usable.
- Longer navigation labels: Passed.

**Browser:** Brave

**Result:** PASS

### Finding 2 — JavaScript Scope Compliance

**Problem:** The request form contained JavaScript
that exceeded the permitted scope of the final
capstone assignment.

**Repair:** Removed the form submission script and
unused confirmation elements. Updated the button
and instructions to reflect native HTML validation.

**Justification:** Native HTML validation provides
error and recovery guidance without requiring
additional JavaScript.

**Retest:**

- Empty required fields: Passed.
- Invalid email validation: Passed.
- Invalid ZIP code validation: Passed.
- Corrected input validation: Passed.
- Prevention of data submission: Passed.
- JavaScript-disabled validation: Passed.
- Navigation functionality: Passed.

**Browser:** Brave

**Result:** PASS

**Limitation:** The form does not display a custom
success message or submit information.

### Finding 3 — Reduced Motion and Interaction Feedback

**Problem:** The hover color change was located inside
the reduced-motion media query. Users who preferred
reduced motion did not receive hover color feedback.

**Repair:** Moved the hover and keyboard focus color
changes outside the media query while keeping the
transition inside it.

**Justification:** All users receive visual interaction
feedback regardless of their motion preferences.
Animation is treated as an optional enhancement.

**Retest:**

- Normal motion transition duration (0.2s): Passed.
- Reduced motion transition duration (0s): Passed.
- Hover feedback with reduced motion: Passed.
- Keyboard focus feedback: Passed.
- Windows accessibility preference recognition: Passed.

**Browser:** Brave

**Result:** PASS

## Asset Credits

### Before-and-After Detailing Graphic

- File: before-after.svg
- Original artist: anisimovfedor
- Source: 123RF
- Original source URL: https://www.123rf.com/photo_140280059_dirty-and-clean-car-car-before-and-after-car-wash-vector-illustration-in-cartoon.html
- License: Free
- Editing software: Adobe Illustrator
- Modifications: Converted and edited as an SVG
  graphic for the website. Removed watermark solely for the demonstration purpose of this non-production, classroom assignment, project.
- Purpose: Meeting assignment requirements to work with an SVG, but the image on the website's purpose is to show the difference between clean and dirty.

## Technical References

- MDN — CSS Custom Properties
  https://developer.mozilla.org/en-US/docs/Web/CSS/Using_CSS_custom_properties

- MDN — CSS Media Queries
  https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_media_queries/Using_media_queries

- MDN — Prefers Reduced Motion
  https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion

- MDN — CSS Clip Path
  https://developer.mozilla.org/en-US/docs/Web/CSS/clip-path

- MDN — Client-Side Form Validation
  https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Forms/Form_validation

- MDN — Content Security Policy Form Action
  https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Content-Security-Policy/form-action

- MDN — JavaScript Guide
  https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide

## Final Cross-Browser Testing

| Test                                                    | Brave    | Chrome   |
| ------------------------------------------------------- | -------- | -------- |
| All three pages load correctly.                         | verified | verified |
| All navigation links work.                              | verified | verified |
| Current page is visually identified.                    | verified | verified |
| 320px viewport — no horizontal overflow.                | verified | verified |
| 1280px viewport — desktop layout works.                 | verified | verified |
| 200% zoom — content remains usable.                     | verified | verified |
| Keyboard Tab navigation works.                          | verified | verified |
| Keyboard focus indicators are visible.                  | verified | verified |
| Skip link works.                                        | verified | verified |
| Menu opens with Enter and Space.                        | verified | verified |
| Escape closes menu and returns focus.                   | verified | verified |
| Required fields trigger validation.                     | verified | verified |
| Invalid email and ZIP trigger validation.               | verified | verified |
| Reduced-motion preference is respected.                 | verified | verified |
| Navigation remains accessible with JavaScript disabled. | verified | verified |
| Image and SVG load correctly.                           | verified | verified |

## Final Code Validation

| File          | Validator | Result |
| ------------- | --------- | ------ |
| index.html    | W3C HTML  | PASS   |
| services.html | W3C HTML  | PASS   |
| request.html  | W3C HTML  | PASS   |
| styles.css    | W3C CSS   | PASS   |

HTML & CSS passed validators with 0 errors
