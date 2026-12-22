# Project guidelines

## Code

- Keep functions and components small, each with a single responsibility (SRP).
- Minimize arguments. Group related values and avoid boolean flags that switch behavior.
- Prefer arrow functions, descriptive names, and early returns.
- Allow small repetitions until a shared abstraction makes the code clearer. Prefer DRY otherwise
- Avoid comments.
- Keep changes focused and avoid unnecessary dependencies.

## Styling

- Follow the design system in `src/styles`. Use semantic tokens and existing mixins.
- Use SCSS Modules for component styles. Start mobile-first and prefer fluid sizing.
- Preserve keyboard navigation, visible focus, and contrast in both themes.

## Verification

- Run `npm run typecheck` and `npm run lint` after changes.
