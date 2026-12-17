# Manual test checklist

Automated tests cover the logic. These checks need a real browser.

## Layout
- [ ] Phone (about 375px wide): nav wraps, no sideways scrolling, text readable
- [ ] Tablet (about 768px): entrance and grids reflow cleanly
- [ ] Desktop (1280px or wider): content stays centred and readable

## Keyboard
- [ ] Tab reaches every control in a sensible order; the skip link works
- [ ] Focus ring is visible on every control
- [ ] Rooms, cabinet slots, exhibition slots, decorations and collections are fully usable without a mouse

## Screen reader
- [ ] Rooms announce their locked state and unlock hint
- [ ] A new discovery and milestones are announced
- [ ] Placeholder and artwork images have meaningful descriptions
- [ ] Comparison table headers are read with each cell

## Motion and text
- [ ] With OS reduced motion on, nothing animates
- [ ] Settings "Reduce motion" stops animations without OS setting
- [ ] Extra large text size keeps every page usable

## Data
- [ ] Refresh keeps discoveries, notes, collections, exhibitions, cabinets and decorations
- [ ] Export, then Reset, then Import restores everything
- [ ] Importing a broken or non-JSON file shows a message and changes nothing
- [ ] With storage blocked (private mode on some browsers) the warning appears

## Artwork
- [ ] A missing image shows the labelled placeholder
- [ ] Transparent object PNGs show no white box on the paper background
