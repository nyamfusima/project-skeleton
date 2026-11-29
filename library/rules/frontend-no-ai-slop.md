# Frontend design and quality rules

## Design before components
- Identify primary user, key task, content hierarchy and desired product personality.
- Inspect the existing brand, product references and codebase before choosing a visual direction.
- Define tokens for typography, spacing, color, radii, elevation and breakpoints.
- Choose a component system deliberately; avoid mixing libraries without a reason.

## Avoid generic output
- No default purple/blue gradient hero, glowing blobs, random glass panels or dashboard card grids unless justified by the brand/product.
- No emoji in place of icons. Use a consistent icon family.
- No arbitrary spacing, inconsistent radii, excessive shadows or too many competing accent colors.
- No filler charts, fake metrics, lorem ipsum or meaningless decorative elements.
- Do not make every section a card. Use hierarchy, whitespace and typography.

## Product behavior
- Every control must work and have a clear purpose.
- Forms need labels, validation, submission state, success feedback and actionable errors.
- Include loading, empty, error, disabled and success states where relevant.
- Use semantic HTML, keyboard support, visible focus, sufficient contrast and accessible names.
- Respect reduced-motion settings. Animation must communicate state or improve comprehension.
- Design responsive layouts intentionally and test narrow screens, not only desktop.

## Component sourcing
- Prefer existing project components. Consider shadcn/ui, Radix, 21st.dev, Magic UI, Lucide and Motion when they fit.
- Inspect source, license, dependencies, accessibility, responsive behavior and bundle impact before adopting copied components.
- Adapt imported components to project tokens; do not paste a visually inconsistent component unchanged.
- Use realistic content and appropriate imagery. Avoid irrelevant stock imagery.
- Check licensing/terms and compatibility for externally sourced components; do not assume gallery code is safe or maintained.

## Final review
Compare implementation against the design brief and product journey. Check at narrow/mobile, tablet and desktop widths; cover loading, empty, error, success and disabled states; test keyboard/focus, labels, contrast, reduced motion and real interactions. Finished screens use meaningful content rather than placeholders unless explicitly required. Fix obvious inconsistencies before calling the work complete. Use `library/checklists/frontend-review.md` for QA.
