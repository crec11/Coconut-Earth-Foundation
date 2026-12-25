# Repository guide

## Commands

- Use Yarn as the package manager for dependency installation and project scripts; do not substitute npm or pnpm.
- Use Vite for development and production builds.
- The production build pre-renders every route to static HTML so search engines can read the content without running JavaScript. `yarn build` clears the previous output, builds the client into the repository root, builds `src/entry-server.tsx` into `.ssr/`, and runs `scripts/prerender.mjs`. That script writes one HTML file per route, plus `404.html`, `robots.txt` and `sitemap.xml`.
- GitHub Pages serves the `main` branch from the repository root, so commit the build output (`index.html`, `404.html`, `assets/`, one folder per page such as `meet-the-team/`, `robots.txt`, `sitemap.xml`) along with source changes. Every generated path must be listed in `scripts/build-outputs.json` so the next build clears it.
- Use real paths for routes (browser routing), never hash routes. Pages are listed in `src/features/site/sectionList.ts`; `src/app/seo.ts` turns them into pre-rendered pages with titles and descriptions. Link between pages with `Link`/`NavLink` rather than buttons so search engines can follow them.
- Use the project's ESLint configuration to lint changes. Fix lint errors rather than suppressing or bypassing rules.
- Follow the repository's formatting configuration strictly. Format changed files and do not bypass formatting rules.
- Before running a command, check the project scripts and configuration for the correct command rather than guessing script names.

## Project layout

Use a feature-oriented structure for the React application. Keep shared application setup and reusable code separate from feature-specific code, and avoid creating empty or unnecessary directories.

```text
.
├── src/
│   ├── index.html         # Vite HTML entry point
│   ├── app/                # App shell, routing, and top-level providers
│   ├── assets/             # Imported images, fonts, and other assets
│   ├── components/
│   │   └── ui/             # Reusable, feature-independent UI components
│   ├── features/
│   │   └── <feature>/      # Feature components, hooks, API, types, and tests/
│   ├── hooks/              # Shared React hooks
│   ├── lib/                # Shared utilities and integrations
│   ├── styles/             # Global styles, theme, and design tokens
│   ├── entry-server.tsx    # Server entry used only for pre-rendering
│   └── main.tsx            # Browser entry point (hydrates the pre-rendered HTML)
├── scripts/                # Build scripts (clean-build.mjs, prerender.mjs)
├── index.html, 404.html    # Generated pre-rendered pages (committed for GitHub Pages)
├── assets/, <page>/        # Generated scripts, styles, images and one folder per page (committed)
├── robots.txt, sitemap.xml # Generated (committed)
├── vite.config.ts
├── eslint.config.js
├── package.json
├── tsconfig.json
└── yarn.lock
```

- Keep feature-specific components and logic inside that feature's directory; promote code to shared folders only when it is genuinely reused.
- Keep tests in a dedicated `tests/` subdirectory within the feature or code area they cover (for example, `src/features/profile/tests/ProfileCard.test.tsx`). Do not put tests beside the application source files or in one repository-wide test directory.
- Page addresses end in a slash (`/meet-the-team/`): GitHub Pages serves each page from a folder and redirects the address without it. Build links with `sectionPath()` and never strip the slash.
- Videos live in `media/videos/`, committed and served as they are. The copies in `src/assets/*.mp4` keep old links working because GitHub Pages cannot redirect files; do not delete them.
- Videos with speech need a reviewed `<name>.en.vtt` beside the .mp4; the page's transcript is read from it. Every video needs a poster frame taken from its own footage in `src/assets/`, set in `src/features/site/videos.ts`.
- `_config.yml` keeps repository internals out of the published site. Add new internal files and folders there.
- The wide-screen navigation groups are in `src/features/site/navigation.ts`; add every new page to one.
- Run `yarn build && yarn test:e2e` for browser tests (layout, keyboard, accessibility) of the built site. `yarn serve:pages` serves the build the way GitHub Pages does.
- After a release, run `yarn check:live` to check addresses, redirects, videos and downloads on the live site.
- Import other static assets from `src/assets/` so Vite emits them as fingerprinted files that search engines can index; do not add files to a Vite `public/` directory. Give images descriptive file names and alt text.
- Keep Vite, TypeScript, ESLint, and package-manager configuration at the repository root.

## Website Design Guidelines

The site uses the Roots design system. Where the general guidance below differs, Roots wins. Read
`docs/design/roots.md` before changing how anything looks: values live in `src/styles/tokens.css`,
shared styles in `src/styles/components.css`, and shared components in `src/components/ui/`. Do not
write colours, fonts or one-off button and card styles in page-level code; a test checks this.

### Design Philosophy

Build polished, modern, production-quality interfaces. Prioritize clarity, consistency, usability, and visual hierarchy over decoration.

The interface should feel grounded, thoughtful and trustworthy: an editorial site for a foundation, not a corporate product or a generic dashboard.

### Visual Design

- Use a consistent 4px or 8px spacing system.
- Establish a clear typography hierarchy with defined sizes, weights, and line heights.
- Use a restrained color palette with semantic colors for success, warning, error, and information.
- Maintain consistent border radii, shadows, borders, and component dimensions.
- Use whitespace to establish hierarchy without wasting screen space.
- Avoid excessive gradients, glassmorphism, oversized cards, and unnecessary decorative elements.

### Layout

- Use responsive grid and flex layouts.
- Align components consistently.
- Prefer information-dense but readable layouts for desktop applications.
- Use consistent navigation and page structures.
- Avoid horizontal scrolling except where appropriate for data tables.

### Components

- Build reusable components with consistent variants and interaction states.
- Every interactive element must support hover, focus, disabled, and loading states where applicable.
- Forms must have clear labels, validation, and error feedback.
- Tables should support appropriate sorting, filtering, and empty states.
- Use established interaction patterns instead of inventing unconventional controls.

### Accessibility

- Target WCAG 2.2 AA.
- Support keyboard navigation and visible focus indicators.
- Use semantic HTML.
- Ensure sufficient text and interface contrast.
- Respect reduced-motion preferences.

### Interaction Design

- Provide immediate feedback for user actions.
- Use subtle animations only when they communicate state or improve comprehension.
- Avoid unnecessary modals and interruptions.
- Preserve user input during errors.
- Make destructive actions clear and appropriately confirmable.

### Agent Workflow

1. Review these guidelines before designing a page.
2. Identify the page's primary user goal.
3. Establish the information hierarchy and layout.
4. Reuse existing design tokens and components.
5. Implement responsive behavior and interaction states.
6. Validate the result visually at desktop and mobile sizes.
7. Check accessibility and consistency before declaring completion.

### Reference Systems

- IBM Carbon: https://carbondesignsystem.com/
- Atlassian Design: https://atlassian.design/
- Nielsen Norman Group: https://www.nngroup.com/
- shadcn/ui: https://ui.shadcn.com/

Do not blindly copy reference websites. Extract their underlying principles and apply them consistently to the application's requirements.

## Coding conventions

- Use TypeScript and `.tsx` for React components; avoid `any` and model component props, state, and API data with explicit types.
- Write function components and use React hooks for stateful behavior. Call hooks only at the top level of components or custom hooks.
- Use PascalCase for component names and component files, and `use`-prefixed camelCase names for custom hooks. Keep a component's filename aligned with its exported component.
- Prefer named exports for application components and utilities. Keep default exports for entry points or integrations that require them.
- Keep components focused. Extract a component or custom hook when it improves reuse, readability, or separation of responsibility; avoid premature abstractions.
- Keep feature-specific UI, state, and data-access logic in that feature's directory. Keep shared components independent of feature-specific business logic.
- Avoid duplicating derived state; calculate values from existing props or state where practical. Use effects to synchronize with external systems, not to compute values that can be derived during render.
- Give rendered collections stable, data-based keys. Do not use array indexes as keys when items can be reordered, inserted, or removed.
- Handle loading, empty, and error states in asynchronous UI, and clean up subscriptions, timers, and other external resources when their effects end.
- Use semantic HTML and accessible names for controls; prefer native elements over custom interactive elements when possible.
- Follow the existing styling approach and design tokens. Do not introduce a new styling library or convention without a clear need.
- Add comments only when they clarify non-obvious intent; keep code and names self-explanatory where possible.

## Verification

- Create or update tests for every task; tests are required, not optional.
- Run the relevant tests and wait for them to finish. A task is not complete until the tests pass.
- Also run the applicable ESLint, formatting, and Vite production-build checks for the changes. Verify that the production build writes an HTML file for every route in `sitePages`, with the page content in the markup.
- If a required check cannot be run or fails, report that clearly; do not mark the task complete.
