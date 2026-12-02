Rename and regroup the theme. The rules are in design/TOKENS.md ("Names", "Folders in Subframe", "Borders"), and design/theme-import.css has every token under its final name. Don't change any value or any dark value: only names, folders and the border tokens.

1. Rename these colors. Anything that uses one keeps using it under the new name:

| Now | New |
|---|---|
| ui-content-primary | content-primary |
| ui-content-secondary | content-secondary |
| ui-content-disabled | content-disabled |
| ui-background-default | background |
| ui-background-surface | background-surface |
| ui-border-default | border |
| ui-link-default | link |
| ui-link-hover | link-hover |
| ui-link-pressed | link-pressed |
| ui-link-disabled | link-disabled |
| ui-link-breadcrumb-default | breadcrumb |
| ui-link-breadcrumb-hover | breadcrumb-hover |
| ui-link-breadcrumb-pressed | breadcrumb-pressed |
| ui-link-breadcrumb-current | breadcrumb-current |
| ui-focus | focus |
| ui-error | error |
| ui-warning | warning |
| ui-success | success |
| ui-scroll-thumb | scroll-thumb |
| ui-scroll-track | scroll-track |
| button-primary-fill-default | button-primary-fill |
| button-primary-content-default | button-primary-content |
| button-primary-border-default | button-primary-border |
| button-secondary-fill-default | button-secondary-fill |
| button-secondary-content-default | button-secondary-content |
| button-secondary-border-default | button-secondary-border |
| input-fill-default | input-fill |
| input-border-default | input-border |
| input-label-default | input-label |
| input-value-default | input-value |
| input-message-default | input-message |
| input-placeholder-default | input-placeholder |
| input-option-fill-default | input-option-fill |
| input-option-border-default | input-option-border |

2. Put every color in one of these folders, in this order, and delete any other folder:

- 10 Content: content-*
- 11 Surface: background, background-surface, border
- 12 Link: link, link-*
- 13 Breadcrumb: breadcrumb, breadcrumb-*
- 14 Status: focus, error, warning, success
- 15 Effects: gradient-*, overlay-*, scroll-*
- 20 Button primary: button-primary-*
- 21 Button secondary: button-secondary-*
- 30 Input field: input-fill*, input-border*, input-label*, input-value*, input-message*, input-placeholder, input-check*, input-error
- 31 Input option: input-option-*
- 40 Feedback: feedback-*
- 41 Badge: badge-*
- 90 Base: base-*
- 91 Semantic: semantic-*
- 99 Subframe defaults: Subframe's own default colors, only if any are still there

3. Borders: delete "Custom Border" and create these, each solid, 1px, with the color token (not a hex):

| Border | Color |
|---|---|
| default | border |
| input | input-border |
| input-focus | input-border-focus |
| error | input-error |
| button-secondary | button-secondary-border |

4. Check and tell me: 22 primitives and 66 semantic colors; no color name starts with `ui-` or ends in `-default`; every semantic color still points to another color, never a raw hex, in light and dark; every color is in a folder; the five borders exist. List anything you couldn't do and why.
