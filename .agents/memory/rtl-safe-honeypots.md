---
name: RTL-safe honeypots
description: Why off-screen form fields must use direction-neutral hiding on localized RTL pages.
---

Avoid hiding honeypot or accessibility-only fields with a large negative physical `left` offset when the same page supports RTL. Use in-place visually hidden styling that does not expand or shift the horizontal layout.

**Why:** In an RTL document, a field positioned thousands of pixels to the physical left caused Chromium to open the localized booking page on an empty area of the expanded canvas even though the DOM rendered correctly.

**How to apply:** For forms on localized pages, use tiny transparent, non-interactive, direction-neutral positioning. Visually verify at least one RTL route after adding any off-screen element.