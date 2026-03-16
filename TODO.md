n# Photo Clarity Enhancement TODO

## Plan Implementation Steps

- [x] 1. Update `src/styles/index.css` with sharpen utilities and SVG filters
- [x] 2. Update `src/components/EditorialImage.jsx` - img classes to object-contain, filters for clarity, natural proportions
- [x] 3. Update `src/sections/HeroSection.jsx` - EditorialImage container aspect-ratio
- [x] 4. Update `src/sections/AboutSection.jsx` - portrait img to h-auto object-contain with filters
- [x] 5. Update `src/sections/StorySection.jsx` - portrait img adjustments preserving parallax
- [x] 6. Test responsiveness and verify clarity improvements
- [x] 7. Mark complete

**Status:** All edits complete. Photos now use `object-contain` for full clear view, `sharp-image`/`clear-hover` for enhanced contrast/brightness/saturation/crisp edges, natural proportions via `portrait-container` aspect 3/4 and `h-auto max-h`. Layout preserved, hover sharper.


