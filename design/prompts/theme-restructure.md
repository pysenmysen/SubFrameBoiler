Restructure the theme's colors. The rules are in design/TOKENS.md ("Two layers" and "Folders in Subframe"); design/theme-import.css is the target list. Don't rename any token that stays, and don't change any value except where this says so.

1. Add `input-error`: light → Semantic Red 500, dark → Semantic Red 300.

2. Delete these tokens. If anything uses one (a component or another token), point it at the replacement first:

| Delete | Replace with |
|---|---|
| ui-link-selected | ui-link-default |
| input-fill-hover, input-fill-focus, input-fill-error | input-fill-default |
| input-border-disabled | input-border-default |
| input-border-error, input-label-error, input-message-error, input-check-error | input-error |
| input-label-hover, input-label-focus, input-label-disabled | input-label-default |
| input-value-hover, input-value-focus, input-value-error | input-value-default |
| input-message-hover, input-message-focus, input-message-disabled | input-message-default |
| input-option-fill-focus, input-option-fill-error | input-option-fill-default |
| input-option-label-default, input-option-label-hover, input-option-label-focus, input-option-label-error | input-value-default |
| input-option-label-disabled | input-value-disabled |
| input-option-detail-default | input-label-default |
| input-check-default, input-check-hover, input-check-focus | ui-content-primary |
| button-primary-content-pressed | button-primary-content-default |
| button-primary-border-hover, button-primary-border-pressed | button-primary-border-default |
| button-secondary-border-hover, button-secondary-border-pressed | button-secondary-border-default |
| brand-blue-blue, brand-blue-50 | (unused) |

3. Delete Subframe's default colors (brand-primary, default-font, subtext-color, neutral-border, default-background) if Subframe allows it. If it doesn't, keep them as they are.

4. Put every color in exactly one of these folders, created in this order, and delete the folders the import made (Base, Brand, Semantic, Ui, Input, Button and the rest):

- 01 Base: base-*
- 02 Semantic: semantic-*
- 10 Ui content: ui-content-*
- 11 Ui surface: ui-background-*, ui-border-*
- 12 Ui link: ui-link-default, ui-link-hover, ui-link-pressed, ui-link-disabled
- 13 Ui breadcrumb: ui-link-breadcrumb-*
- 14 Ui status: ui-focus, ui-error, ui-warning, ui-success
- 15 Ui effects: gradient-*, overlay-*, ui-scroll-*
- 20 Button primary: button-primary-*
- 21 Button secondary: button-secondary-*
- 30 Input field: input-fill-*, input-border-*, input-label-*, input-value-*, input-message-*, input-placeholder-*, input-check-*, input-error
- 31 Input option: input-option-*
- 40 Feedback: feedback-*
- 41 Badge: badge-*
- 90 Subframe defaults: whatever is left from step 3

5. Check, and tell me the result: 22 primitives and 66 semantic colors (plus any defaults from step 3); every semantic color still points to a primitive or another semantic color, never a raw hex; dark mode still has its own values; no color is outside a folder. List anything you couldn't do and why.
