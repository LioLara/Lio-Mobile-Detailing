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
