 ▐▛███▛█   Claude Code v2.1.333
▝▜██████▀  Opus 5.5 · Claude Team
 ▝▝   ▝▝   ~/Documents/GitHub/freelancer-quote-calculator


❯ Establish the visual identity, design direction and permanent UI              
  implementation rules for this project.                                        
                                                                                
  Document the approved rules in CLAUDE.md so that they apply to all future     
  implementation tickets.                                                       
                                                                                
  Do not implement Ticket 02 or modify the application's functionality.         
                                                                                
  1. First understand the product                                               
                                                                                
  Read:                                                                         
                                                                                
  assignment.md                                                                 
                                                                                
  CLAUDE.md                                                                     
                                                                                
  CONTEXT.md                                                                    
                                                                                
  docs/specification.md                                                         
                                                                                
  The existing implementation, particularly Ticket 01.                          
                                                                                
  The product roles, jobs and user stories.                                     
                                                                                
  Understand who the product is for, what problem it solves and how the         
  calculator is expected to work.                                               
                                                                                
  This is a freelance quoting tool, not a generic analytics dashboard or an     
  enterprise administration platform.                                           
                                                                                
  The design must reflect the actual product and its users.                     
                                                                                
  2. Establish the visual direction                                             
                                                                                
  I want a modern, refined, professional SaaS aesthetic.                        
                                                                                
  The interface should feel:                                                    
                                                                                
  Trustworthy, particularly because users are calculating prices and preparing  
  client quotes.                                                                
                                                                                
  Clean and uncluttered.                                                        
                                                                                
  Modern without chasing unnecessary design trends.                             
                                                                                
  Premium and thoughtfully composed.                                            
                                                                                
  Friendly and approachable for independent freelancers.                        
                                                                                
  Easy to understand without requiring instructions.                            
                                                                                
  Avoid:                                                                        
                                                                                
  Generic AI-generated dashboard aesthetics.                                    
                                                                                
  Excessive gradients and glowing effects.                                      
                                                                                
  Unnecessary illustrations and decorative elements.                            
                                                                                
  Excessive cards, borders and shadows.                                         
                                                                                
  Oversized headings that waste screen space.                                   
                                                                                
  Inconsistent spacing and typography.                                          
                                                                                
  Making a relatively simple calculator look like complicated enterprise        
  software.                                                                     
                                                                                
  3. Define the design tokens                                                   
                                                                                
  Establish a consistent design system covering:                                
                                                                                
  Colors                                                                        
                                                                                
  Primary and secondary colors.                                                 
                                                                                
  Background and surface colors.                                                
                                                                                
  Text hierarchy.                                                               
                                                                                
  Borders and separators.                                                       
                                                                                
  Interactive states.                                                           
                                                                                
  Success, warning and error colors.                                            
                                                                                
  Consider the psychological requirements of a financial quoting product. The   
  interface should communicate clarity, confidence and trust.                   
                                                                                
  Typography                                                                    
                                                                                
  Select an appropriate font family.                                            
                                                                                
  Define heading, body, label and supporting text scales.                       
                                                                                
  Define font weights and line heights.                                         
                                                                                
  Consider tabular or numerically aligned figures for financial values.         
                                                                                
  Ensure numbers and currency values are easy to scan.                          
                                                                                
  Spacing and layout                                                            
                                                                                
  Establish a consistent spacing scale.                                         
                                                                                
  Define content width and page structure.                                      
                                                                                
  Define component sizing and density.                                          
                                                                                
  Define responsive breakpoints and layout behavior.                            
                                                                                
  Other tokens                                                                  
                                                                                
  Border radius.                                                                
                                                                                
  Border widths.                                                                
                                                                                
  Shadows, used sparingly.                                                      
                                                                                
  Focus rings.                                                                  
                                                                                
  Transitions and interaction timing.                                           
                                                                                
  Do not select values arbitrarily. Explain the reasoning behind the visual     
  direction.                                                                    
                                                                                
  4. Component library and architecture                                         
                                                                                
  I specifically want to use shadcn's React Aria components.                    
                                                                                
  Inspect the current dependencies and determine the appropriate way to use the 
  React Aria-based shadcn component collection.                                 
                                                                                
  Important:                                                                    
                                                                                
  Do not assume every shadcn component is React Aria-based.                     
                                                                                
  Verify the actual installed packages and their APIs.                          
                                                                                
  Do not mix incompatible component primitives.                                 
                                                                                
  Prefer reusable, accessible components.                                       
                                                                                
  Avoid adding dependencies without a clear reason.                             
                                                                                
  Establish rules for:                                                          
                                                                                
  Buttons.                                                                      
                                                                                
  Text inputs and numeric inputs.                                               
                                                                                
  Labels and descriptions.                                                      
                                                                                
  Form validation.                                                              
                                                                                
  Task rows.                                                                    
                                                                                
  Calculation breakdowns.                                                       
                                                                                
  Summary and total sections.                                                   
                                                                                
  Dialogs and confirmation interactions, if required by future tickets.         
                                                                                
  Tooltips and accessible feedback.                                             
                                                                                
  Components should feel like parts of one coherent product.                    
                                                                                
  5. Product-specific UX principles                                             
                                                                                
  Think about how a freelancer actually uses this calculator.                   
                                                                                
  Establish principles for:                                                     
                                                                                
  Making the hourly rate easy to enter and understand.                          
                                                                                
  Making task entry fast and intuitive.                                         
                                                                                
  Displaying estimated hours and monetary amounts clearly.                      
                                                                                
  Giving the final quote appropriate visual prominence.                         
                                                                                
  Handling invalid and incomplete inputs without confusing the user.            
                                                                                
  Communicating validation errors close to the relevant fields.                 
                                                                                
  Avoiding unnecessary confirmation steps.                                      
                                                                                
  Making the calculation breakdown easy to scan.                                
                                                                                
  Keeping the experience responsive and usable on mobile.                       
                                                                                
  Do not invent features or change approved product behavior. These are design  
  principles for presenting the functionality already specified.                
                                                                                
  6. Accessibility                                                              
                                                                                
  Set permanent standards for:                                                  
                                                                                
  Keyboard navigation.                                                          
                                                                                
  Visible focus states.                                                         
                                                                                
  Accessible labels.                                                            
                                                                                
  Screen-reader announcements.                                                  
                                                                                
  Error identification and descriptions.                                        
                                                                                
  Color contrast.                                                               
                                                                                
  Appropriate semantic HTML.                                                    
                                                                                
  Accessible interactive controls.                                              
                                                                                
  Use React Aria capabilities wherever appropriate rather than reinventing      
  accessibility behavior.                                                       
                                                                                
  7. Engineering rules                                                          
                                                                                
  Establish permanent UI engineering standards:                                 
                                                                                
  Keep business logic separate from presentation.                               
                                                                                
  Reuse components and design tokens.                                           
                                                                                
  Avoid unnecessary component abstractions.                                     
                                                                                
  Keep TypeScript types explicit.                                               
                                                                                
  Avoid any.                                                                    
                                                                                
  Avoid duplicated styling values.                                              
                                                                                
  Keep responsive behavior consistent.                                          
                                                                                
  Do not sacrifice acceptance criteria or correctness for visual polish.        
                                                                                
  8. Update CLAUDE.md                                                           
                                                                                
  Once you have researched the existing project and developed the proposed      
  design direction, prepare the permanent design rules for CLAUDE.md.           
                                                                                
  Do not blindly overwrite existing instructions. Preserve all existing product 
  and engineering rules and integrate the new design standards without          
  contradictions.                                                               
                                                                                
  If the new design system requires changes to existing dependencies, explain   
  them first. Do not install packages or make application changes without       
  approval.                                                                     
                                                                                
  9. Present your proposal for review                                           
                                                                                
  Before making changes, show me:                                               
                                                                                
  The proposed visual direction.                                                
                                                                                
  Color palette with actual color values.                                       
                                                                                
  Typography choices and type scale.                                            
                                                                                
  Spacing and layout system.                                                    
                                                                                
  Component library approach.                                                   
                                                                                
  Product-specific UX principles.                                               
                                                                                
  Accessibility standards.                                                      
                                                                                
  What you intend to add to CLAUDE.md.                                          
                                                                                
  Any conflicts with existing project decisions.                                
                                                                                
  Wait for my approval before modifying CLAUDE.md.                              

⏺ I'll start by reading the project docs and the current implementation.

  Searched for 1 pattern, read 1 file, listed 2 directories, ran 3 shell commands (ctrl+o to expand)

⏺ Nothing UI-related is installed yet (only React 18, Vite, Vitest), so I'll
  check what "shadcn's React Aria components" currently means before I propose
  anything.

⏺ Web Search("shadcn React Aria components registry")
  ⎿  Did 1 search in 5s

⏺ Web Search("ui.shadcn.com react aria base "aria" style components.json
            changelog")
  ⎿  Did 1 search in 4s

⏺ Official support exists. Let me read the primary pages for the exact setup and
  requirements.

⏺ web-fetch(Read shadcn React Aria docs)
  ⎿  Received 148 bytes

› Message from web-fetch
  Report on the four shadcn/ui pages. Only partly answered: a, e and g are
  answered; b, c, d and f are not, because the pages I read do not cover them.

  Pages read (all HTTP 200):
  - https://ui.shadcn.com/docs/changelog/2026-07-react-aria
  - https://ui.shadcn.com/docs/installation/vite
  - https://ui.shadcn.com/docs/components-json
  - https://ui.shadcn.com/docs/theming
  - https://ui.shadcn.com/docs/installation
  - https://ui.shadcn.com/docs/cli (truncated after the init section)

  a) Init and components.json
  - Changelog command: `pnpm dlx shadcn@latest init --base aria` (npm, yarn and
  bun variants also listed).
  - Init flags (CLI page): `-t, --template` (next, vite, start, react-router,
  laravel, astro); `-b, --base <base>` (base, radix, aria); `-p, --preset
  [name]`; `-d, --defaults` (`--template=next --preset=nova`); `--css-variables`
  / `--no-css-variables`; `--monorepo`; `--rtl`; `--pointer`; `-c, --cwd`.
  - Vite preset flow: `pnpm dlx shadcn@latest init --preset [CODE] --template
  vite`. The generated command can include `--base`.
  - Style value format: the pages show `"style": "base-nova"` (theming page) and
  `"style": "new-york"` (components.json page, which calls `default`
  deprecated). I found no `aria-nova` value, so that guess is not confirmed. The
  style value for the aria base is not stated.
  - Theming page example:
    {
      "style": "base-nova",
      "rsc": true,
      "tailwind": { "config": "", "css": "app/globals.css", "baseColor":
  "neutral", "cssVariables": true }
    }
  - Style cannot be changed after init. `aliases` (components, ui, lib, hooks,
  utils) are required by the CLI.

  b) npm dependencies and Tailwind
  - Not stated on any page read. The changelog says the CLI "handles the
  dependencies" without listing them.
  - Docs use Tailwind v4: `@import "tailwindcss";` and the `@tailwindcss/vite`
  plugin. The eject section shows `@import "tw-animate-css";` and `@import
  "shadcn/tailwind.css";`. The CLI page says the `migrate cn` migration applies
  to "Tailwind CSS v4" projects and that Tailwind v3 projects should stay on
  `tailwind-merge` v2. Whether v4 is required for the aria base specifically is
  not stated.
  - Not mentioned on these pages: react-aria-components,
  class-variance-authority, clsx, tailwind-merge, lucide-react.

  c) React version
  - Not stated. Cannot say whether React 18.3 is supported.

  d) Components
  - No aria-specific component list was found. The sidebar links to
  /docs/components/base/... for all bases.
  - Nav entries relevant to your list: Alert Dialog, Button, Card, Dialog,
  Field, Input, Label, Select, Separator, Toast, Tooltip.
  - Not in that nav: NumberField, TextField, Modal, Sonner. Whether these exist
  for the aria base is unknown.
  - The changelog says React Aria has "dedicated installation, usage,
  composition, examples, and API reference sections," but no URLs for them were
  on the pages read. Radix/Base-only status is unanswered.

  e) Theme tokens (theming page)
  - Tokens: --background, --foreground, --primary, --primary-foreground, --card,
  --popover, --secondary, --muted, --accent, --destructive, --border, --input,
  --ring, --chart-1 to --chart-5, --sidebar-* variants, --radius.
  - Values are oklch, e.g. `--primary: oklch(0.205 0 0);`; `--radius:
  0.625rem;`.
  - Dark mode overrides the same tokens under `.dark`. Includes `@custom-variant
  dark (&:is(.dark *));`.
  - `@theme inline` maps tokens to colors (`--color-primary: var(--primary);`)
  and radius (`--radius-lg: var(--radius);`, `--radius-md: calc(var(--radius) *
  0.8);`).

  f) Styles
  - Changelog: all eight styles (Vega, Nova, Maia, Lyra, Mira, Luma, Rhea, Sera)
  work with React Aria. No descriptions or density/spacing differences found.
  Unanswered.

  g) Vite setup (installation/vite page)
  - `pnpm add tailwindcss @tailwindcss/vite`; replace src/index.css with
  `@import "tailwindcss";`.
  - tsconfig.json and tsconfig.app.json: add `"baseUrl": "."` and `"paths": {
  "@/*": ["./src/*"] }` under compilerOptions (the page uses project
  references).
  - `pnpm add -D @types/node`.
  - vite.config.ts:
    import path from "path"
    import tailwindcss from "@tailwindcss/vite"
    import react from "@vitejs/plugin-react"
    import { defineConfig } from "vite"
    export default defineConfig({
      plugins: [react(), tailwindcss()],
      resolve: { alias: { "@": path.resolve(__dirname, "./src") } },
    })
  - Then `pnpm dlx shadcn@latest init` and `pnpm dlx shadcn@latest add button`.

  Suggested next pages for the gaps: the aria component docs under
  /docs/components/ (exact URL not known; use the changelog's linked sections or
  the components index), and any Aria-specific installation page.

⏺ The docs pages leave the React version and component list open. I'll query the
  registry and npm directly.

  Ran 5 shell commands (ctrl+o to expand)

⏺ Next I'll check which candidate fonts actually ship tabular figures, since
  that's central to how the amounts will look.

  Ran 3 shell commands (ctrl+o to expand)

⏺ Figtree, Public Sans, Instrument Sans and Geist have tabular figures, so
  Hanken Grotesk is out. I'm checking contrast on the draft palette next. 
  · summary

  Ran 1 shell command (ctrl+o to expand)

⏺ I've finished the research. Here is the proposal. I haven't changed anything
  yet.

  Design proposal: Freelance Quote Calculator

  What I verified first

  Product. There is one user, the Freelancer, who builds a Quote for a Client.
  The page has inputs on the left and a live breakdown on the right, and the
  Quote Total appears only when every entry is valid. Trust comes from the total
  being correct and from the app refusing to show one it can't stand behind.
  The design should make that refusal feel helpful rather than like a penalty.

  Dependencies. No UI libraries are installed. The project has React 18.3.1,
  Vite 5, TypeScript and Vitest, plus a hand-written styles.css.

  shadcn's React Aria components. These are official. shadcn added React Aria as
  a third component base in July 2026, alongside Base UI and Radix, using
  shadcn init --base aria. I checked the live registry
  (ui.shadcn.com/r/styles/aria-*/…):

  ┌──────────────────────────┬──────────────────────────────┬──────────────┐
  │        Component         │      React Aria based?       │   Use it?    │
  ├──────────────────────────┼──────────────────────────────┼──────────────┤
  │ button, input, label,    │                              │              │
  │ select, dialog,          │ Yes, wraps                   │ Yes          │
  │ alert-dialog, tooltip,   │ react-aria-components        │              │
  │ input-group              │                              │              │
  ├──────────────────────────┼──────────────────────────────┼──────────────┤
  │ separator                │ Yes                          │ Yes,         │
  │                          │                              │ sparingly    │
  ├──────────────────────────┼──────────────────────────────┼──────────────┤
  │ card                     │ Plain div                    │ Only for the │
  │                          │                              │  breakdown   │
  ├──────────────────────────┼──────────────────────────────┼──────────────┤
  │                          │ No. Plain divs, and          │              │
  │ field (FieldError,       │ FieldError uses role="alert" │ No, see      │
  │ FieldDescription)        │  without linking to its      │ conflict 2   │
  │                          │ input                        │              │
  ├──────────────────────────┼──────────────────────────────┼──────────────┤
  │ sonner (toast)           │ No. Adds sonner and          │ No           │
  │                          │ next-themes                  │              │
  ├──────────────────────────┼──────────────────────────────┼──────────────┤
  │                          │                              │ Use React    │
  │ number-field, text-field │ Not in the registry          │ Aria's       │
  │                          │                              │ TextField    │
  │                          │                              │ directly     │
  └──────────────────────────┴──────────────────────────────┴──────────────┘

  The base dependencies are react-aria-components, class-variance-authority,
  lucide-react, the cn helper (clsx + tailwind-merge), tw-animate-css and shadcn
  (its CSS). It needs Tailwind CSS v4. react-aria-components 1.22 works with
  React 18 or 19.

  1. Visual direction: a quiet tool with one prominent total

  The idea is a calm workspace on the left and a single, clearly finished quote
  on the right.

  - Only one card on the page: the breakdown. Input sections sit on the page
    background, separated by spacing and section headings rather than boxes. The
    breakdown is the only raised white surface. This removes card clutter and
    gives the eye one destination.
  - Warm neutrals instead of cold grey. A slight warmth (stone, not slate) makes
    it feel friendly and less like enterprise software.
  - One accent colour, a deep green-teal ("ledger green"). It suggests money and
    steadiness without being a bright "success" green. It's also not the
    default indigo/violet that makes UIs look AI-generated. It's used for
    primary actions, focus and the completed-total area, and nowhere else.
  - Numbers are the main visual content. Use tabular figures everywhere,
    right-align values, and keep a clear size jump only for the Quote Total.
  - No gradients, glows, illustrations, empty-state art or decorative icons.
    Icons appear only where they help recognition: + on Add buttons and the
    chevron on the select.
  - Light theme only. Dark mode isn't in the spec, and adding it would double
    the contrast work for no requirement. shadcn's .dark tokens will be removed.

  2. Colour palette

  All text pairs below are measured against WCAG.

  Token (shadcn name): --background
  Hex: #F7F7F5
  OKLCH: oklch(0.976 0.003 106.4)
  Use: Page
  Contrast: n/a
  ────────────────────────────────────────
  Token (shadcn name): --card / --popover
  Hex: #FFFFFF
  OKLCH: oklch(1 0 0)
  Use: Breakdown, dialog, inputs
  Contrast: n/a
  ────────────────────────────────────────
  Token (shadcn name): --muted
  Hex: #F1F0EC
  OKLCH: oklch(0.955 0.005 95.1)
  Use: Subtle fills, hover on ghost buttons
  Contrast: n/a
  ────────────────────────────────────────
  Token (shadcn name): --border
  Hex: #E3E1DC
  OKLCH: oklch(0.910 0.007 88.6)
  Use: Dividers only (decorative)
  Contrast: 1.3:1, decorative only
  ────────────────────────────────────────
  Token (shadcn name): --input
  Hex: #8C887F
  OKLCH: oklch(0.628 0.014 86.9)
  Use: Input and outline-button borders
  Contrast: 3.5:1 (meets the 3:1 non-text rule)
  ────────────────────────────────────────
  Token (shadcn name): --foreground
  Hex: #1C1B18
  OKLCH: oklch(0.222 0.006 91.6)
  Use: Primary text, amounts
  Contrast: 17.2:1
  ────────────────────────────────────────
  Token (shadcn name): secondary text
  Hex: #4F4C46
  OKLCH: oklch(0.417 0.011 84.6)
  Use: Labels, breakdown line names
  Contrast: 8.6:1
  ────────────────────────────────────────
  Token (shadcn name): --muted-foreground
  Hex: #6B675F
  OKLCH: oklch(0.515 0.013 84.6)
  Use: Helper text, "Unnamed Task", "—", placeholders
  Contrast: 5.6:1 on white, 4.9:1 on muted
  ────────────────────────────────────────
  Token (shadcn name): --primary / --ring
  Hex: #0E6B5C
  OKLCH: oklch(0.474 0.083 178.1)
  Use: Primary button, focus, links
  Contrast: white on it: 6.4:1
  ────────────────────────────────────────
  Token (shadcn name): primary hover
  Hex: #0A5A4D
  OKLCH: oklch(0.420 0.074 178.0)
  Use: Primary hover and pressed
  Contrast: 8.1:1
  ────────────────────────────────────────
  Token (shadcn name): --accent
  Hex: #E8F3EF
  OKLCH: oklch(0.955 0.013 172.4)
  Use: Completed-total panel background
  Contrast: n/a
  ────────────────────────────────────────
  Token (shadcn name): --accent-foreground
  Hex: #0A4F44
  OKLCH: oklch(0.385 0.066 178.7)
  Use: Text on accent
  Contrast: 8.4:1
  ────────────────────────────────────────
  Token (shadcn name): --destructive
  Hex: #B42318
  OKLCH: oklch(0.500 0.182 29.5)
  Use: Field errors, invalid borders
  Contrast: 6.6:1
  ────────────────────────────────────────
  Token (shadcn name): destructive surface
  Hex: #FEF3F2
  OKLCH: oklch(0.972 0.012 23.7)
  Use: (rarely) error-summary background
  Contrast: 6.1:1 with text
  ────────────────────────────────────────
  Token (shadcn name): warning
  Hex: #8A4B06 on #FFF7E8
  OKLCH: oklch(0.479 0.111 58.9)
  Use: "Can't save" notice (S-7.3)
  Contrast: 6.4:1
  ────────────────────────────────────────
  Token (shadcn name): success
  Hex: #157F3D
  OKLCH: oklch(0.524 0.136 150.2)
  Use: "Copied" confirmation only
  Contrast: 5.1:1

  Colour is never the only signal. Errors also have a text message and a red
  border. The incomplete state also has words, and "—" also carries a
  screen-reader label.

  3. Typography

  - Family: Figtree (variable). It's friendly and slightly geometric, feels
    premium, and is more distinctive than Inter or Geist without being quirky. I
    checked the font file: it has tnum (tabular figures). Public Sans and
    Instrument Sans also qualified as fallbacks; Hanken Grotesk doesn't have
    tnum, so it's out. It will be self-hosted via @fontsource-variable/figtree,
    so there's no Google Fonts request and a reviewer can run the app offline.
  - Numbers: font-variant-numeric: tabular-nums on every amount, hours value and
    numeric input, so digits line up in columns.
  - Weights: 400, 500 and 600 only.

  ┌─────────────────────┬─────────────────────────────────────┬────────────┐
  │        Role         │         Size / line height          │   Weight   │
  ├─────────────────────┼─────────────────────────────────────┼────────────┤
  │ Page title (h1)     │ 20 / 28px, tracking −0.01em         │ 600        │
  ├─────────────────────┼─────────────────────────────────────┼────────────┤
  │ Section heading     │ 16 / 24px                           │ 600        │
  │ (h2)                │                                     │            │
  ├─────────────────────┼─────────────────────────────────────┼────────────┤
  │ Body, inputs,       │ 14 / 20px (inputs are 16px below md │            │
  │ breakdown lines     │  to stop iOS zoom; shadcn already   │ 400        │
  │                     │ does this)                          │            │
  ├─────────────────────┼─────────────────────────────────────┼────────────┤
  │ Labels              │ 14 / 20px                           │ 500        │
  ├─────────────────────┼─────────────────────────────────────┼────────────┤
  │ Helper, error,      │                                     │ 400        │
  │ "Often forgotten:"  │ 13 / 18px                           │ (errors    │
  │                     │                                     │ 500)       │
  ├─────────────────────┼─────────────────────────────────────┼────────────┤
  │ Quote Total label   │ 13 / 18px                           │ 500        │
  ├─────────────────────┼─────────────────────────────────────┼────────────┤
  │ Quote Total amount  │ 30 / 36px, tabular                  │ 600        │
  └─────────────────────┴─────────────────────────────────────┴────────────┘

  The title stays small because it's a working tool, not a landing page. The
  Quote Total is the only large type on screen.

  4. Spacing, layout and density

  - Scale: Tailwind's 4px base, limited to 1, 1.5, 2, 3, 4, 6, 8 and 12
    (4–48px). No arbitrary pixel values.
    - Label to input: 6px. Input to help or error: 6px.
    - Between fields: 16px. Between sections: 32px. Breakdown card padding: 24px
      (16px on mobile).
  - Density: the shadcn style aria-vega (classic shadcn). Inputs are 36px tall
    (h-9) with radius ≈6px. I compared the styles: Nova and Lyra are 32px and
    Mira is 28px, which is too small for touch. Maia and Luma use pill radii,
    which is too playful for prices.
  - Page: max width 1120px, centred, 16px side gutter on mobile and 24px from
    sm.
  - Breakpoints:
    - < 640px: Task and Expense rows wrap. Name is full width, then Hours/Amount
      and Remove go on the next line.
    - ≥ 640px: each row sits on one line.
    - ≥ 1024px: two columns (inputs 1fr, breakdown 24rem), with the breakdown
      sticky top-6.
    - Below 1024px the breakdown sits under the inputs, as the spec requires.
      I'm moving the switch from the current 768px to 1024px because at tablet
      width the input column gets too narrow for rows.
  - Radius: --radius: 0.5rem, giving inputs/buttons ≈6px, the card 12px and the
    dialog 12px.
  - Borders: 1px everywhere. Focus rings are 2px.
  - Shadows: three uses only: the breakdown card (shadow-xs), the select popover
    (shadow-md) and the dialog (shadow-lg).
  - Motion: 150ms ease-out for colour and border, 200ms in / 150ms out for the
    dialog and popover. Numbers never animate. No count-ups or fades on amounts,
    because a total that visibly rolls looks unreliable. Respect
    prefers-reduced-motion.

  5. Component approach

  Stack: shadcn aria-vega components, copied into src/components/ui/, plus React
  Aria Components directly where shadcn has no wrapper. Base UI and Radix are
  never mixed in.

  Element: Buttons
  Rule: Four variants only. default (primary) is Copy Quote, at most one per
    view. outline is Add Task, Add Expense and New Quote. ghost is Remove and
    the Reminder chips. destructive isn't used, because New Quote isn't
    destructive in the danger sense (rate and currency are kept). Disabled
    buttons stay readable and explain why nearby (Copy Quote shows the
    attention summary).
  ────────────────────────────────────────
  Element: Text and number fields
  Rule: One local composite, TextField, made of React Aria TextField, shadcn
    Label and Input, React Aria Text slot="description" and React Aria
    FieldError. React Aria wires up aria-describedby and aria-invalid
    automatically. Numbers use the same component with inputMode="decimal",
    never NumberField (conflict 3). validationBehavior="aria", so native
    browser bubbles are off.
  ────────────────────────────────────────
  Element: Hourly Rate / Contingency
  Rule: shadcn input-group: currency symbol before the value, "/h" or "%"
    after it. The affixes are visual only, and the unit is given in an
    accessible description.
  ────────────────────────────────────────
  Element: Labels and descriptions
  Rule: Every input has a visible label. Helper text sits under the input in
    muted 13px. The Contingency text (S-3.1) is the only helper text in the
    spec.
  ────────────────────────────────────────
  Element: Validation
  Rule: The Quote module decides the message. The screen decides only whether
    to show it, following the spec's When errors are shown rules. Show it by
    passing isInvalid and the message to React Aria FieldError. No icons and
    no shake.
  ────────────────────────────────────────
  Element: Task and Expense rows
  Rule: Each row is a role="group" labelled "Task 1" and so on. Fields are
    labelled Name and Hours (or Amount) with a ghost Remove button whose
    accessible name includes the row ("Remove Task 2: Homepage design", as
    now). New rows appear without animation, and focus moves as each ticket
    specifies.
  ────────────────────────────────────────
  Element: Reminders
  Rule: Small ghost or outline chips after the muted "Often forgotten:" text.
    An unavailable chip uses isDisabled plus the "already added" accessible
    label the spec requires. No tooltips.
  ────────────────────────────────────────
  Element: Breakdown
  Rule: The single card. Each line is a name (left, secondary text) and a
    value (right, tabular, foreground). Totals rows (Total Estimated Hours,
    Labour Cost, Total Expenses) are 500 weight with a hairline separator
    above. "—" is muted with sr-only "not calculated". "Unnamed Task" is
    muted. Semantic <dl> / <ul> as now.
  ────────────────────────────────────────
  Element: Summary / Quote Total
  Rule: The bottom of the card. Complete: --accent panel, small label "Quote
    Total (excluding tax)", 30px amount, Copy Quote beneath. Incomplete:
    neutral muted panel with the prompt and attention lines in plain text (not
    red, which matches D-12 "not hostile"), plus "Show what needs attention"
    as a link-style button. The live region is this area only.
  ────────────────────────────────────────
  Element: Dialogs
  Rule: shadcn alert-dialog (React Aria Modal) for New Quote, with
    isDismissable so that clicking outside cancels (S-7.5 requires this).
    Focus goes to Cancel on open and returns to New Quote on close. No other
    confirmations anywhere.
  ────────────────────────────────────────
  Element: Select
  Rule: shadcn select (React Aria) for Currency, showing the code and symbol,
    e.g. "USD ($)".
  ────────────────────────────────────────
  Element: Tooltips
  Rule: Not needed by any ticket. If one is ever added, use the React Aria
    tooltip, only for supplementary info on a control that also has an
    accessible name. Never put essential info in a tooltip, because they don't
    work on touch.
  ────────────────────────────────────────
  Element: Feedback
  Rule: No toasts. Copy results (ticket 06) appear as inline text next to the
    button in a polite live region.

  6. UX principles for this product

  1. The rate is entered once, with clear context. It goes first and is always
     visible, with the symbol before it and "/h" after it, so "60" can't be
     misread.
  2. Task entry is fast from the keyboard. Add Task puts the cursor in the name
     field, and Tab order runs name, hours, remove. Reminders put the cursor
     where the empty value is. Nothing gets in the way of typing.
  3. Hours and money look different. Hours always show " h", and money always
     shows the currency symbol and two decimals. Both use tabular figures and
     are right-aligned in the breakdown.
  4. The total is earned and prominent. When the Quote is complete, the Total is
     the largest element on the page. When it isn't, the space holds a calm
     explanation, not an empty box or a red banner.
  5. Errors sit next to their field and never jump ahead. Messages appear under
     the field and in the spec's words. No error summary at the top, and nothing
     ever clears or reformats what the user typed.
  6. No stale numbers. A value changes instantly or becomes "—". No animation
     suggests a number is "settling".
  7. Confirm only where data is lost. That means New Quote only. Remove is
     immediate (spec D-11).
  8. The breakdown reads top to bottom like the copied text, in the same order
     and wording, so the Freelancer recognises what they'll send.
  9. Mobile is a single column without horizontal scrolling. Touch targets are ≥
     36px, numeric fields bring up the decimal keypad, and inputs are 16px so
     the browser doesn't zoom.

  7. Accessibility standards (permanent)

  - Target WCAG 2.2 AA. Text contrast ≥ 4.5:1. Input borders, focus indicators
    and control boundaries ≥ 3:1.
  - Semantic HTML: one h1, an h2 per section, main/header, section with
    aria-labelledby, real <button>s, and lists or <dl> in the breakdown.
  - Use React Aria for focus, keyboard, labelling and overlay behaviour. Don't
    hand-roll ARIA it already provides.
  - Focus must be visible on every variant. Inputs show a solid --ring border
    plus a halo. Buttons get a 2px solid ring with an offset. (Vega's default
    50%-alpha halo is invisible on the primary button, so the button classes get
    this one adjustment.)
  - Errors: aria-invalid plus a linked description, no role="alert", because
    errors appear while typing and would interrupt the user on every keystroke.
    The summary area is the only aria-live="polite" region, plus the copy-status
    message later.
  - Every control is reachable and usable by keyboard. The dialog traps and
    returns focus, and Escape closes it.
  - Disabled Reminders keep the spec's "already added" label. Don't rely on
    aria-disabled alone.

  8. Engineering rules

  - All rules, parsing, rounding and formatting live in the Quote module.
    Components render its output and never compute or format money.
  - Design values exist only as tokens in src/styles.css (:root plus @theme 
    inline). Components use Tailwind token classes (bg-primary,
    text-muted-foreground). No hex values, arbitrary [...] values or inline
    styles in components.
  - src/components/ui/ holds shadcn-generated files. Edit them only to apply
    these rules (focus ring, density), and keep them otherwise as the CLI
    produced them.
  - Add a local abstraction only when it's used at least three times or removes
    duplicated accessibility wiring. TextField qualifies; a Section wrapper
    probably doesn't.
  - Strict TypeScript, no any, explicit prop types. Use cn() for conditional
    classes.
  - One breakpoint system (Tailwind sm / lg).
  - If polish conflicts with an acceptance criterion, the criterion wins. Raise
    the conflict with the product owner.

  9. Conflicts and decisions for you

  1. React 18 and refs (needs a decision). shadcn's React Aria wrappers are
     plain function components without forwardRef. On React 18, a ref passed to
     <Input> is silently dropped. Ticket 01's "focus the new Task's name" relies
     on refs, and tickets 04 and 08 need focus control too.
     - My recommendation: upgrade to React 19.2 (plus matching @types/react and
       @types/react-dom). It's a small app and @vitejs/plugin-react 4.3.4
       supports it.
     - Alternative: stay on 18 and use React Aria's autoFocus for newly added
       rows.
  2. shadcn Field / FieldError doesn't meet the spec. It isn't linked to the
     input and uses role="alert". The spec requires errors "linked to it for
     screen readers". I'll use React Aria FieldError instead, as described
     above.
  3. NumberField can't be used. React Aria's NumberField parses, rejects
     characters and reformats input. That breaks "what I typed is never cleared
     or changed" and the 1,5 and 1e3 messages. Numeric inputs are text fields
     with inputMode="decimal".
  4. Toasts are out. Sonner isn't React Aria-based and adds two dependencies.
  5. New dependencies (nothing is installed until you approve):

  | Type    | Packages

     |
  |---------|-------------------------------------------------------------------
  ------------------------------------------------------------------------------
  ----|
  | Runtime | react-aria-components, class-variance-authority, clsx,
  tailwind-merge, lucide-react, @fontsource-variable/figtree
                |
  | Dev     | tailwindcss@4, @tailwindcss/vite, tw-animate-css, shadcn,
  @types/node
             |
  | Config  | @/ path alias in tsconfig.json and vite.config.ts, plus
  components.json with style aria-vega and base colour removed in favour of the
  custom tokens |

  6. When to apply it. You asked me not to implement Ticket 02. I suggest a
     separate "design foundation" step before 02: install the dependencies, set
     the tokens and restyle the existing Ticket 01 screen with no behaviour 
     change, verified by npm test and a browser check. The alternative is
     folding it into 02.

  10. What goes into CLAUDE.md

  Everything already in CLAUDE.md stays unchanged. I'll add one new section, "UI
  and design rules", placed after "Sources of truth", containing:

  - a short statement of the direction (section 1, condensed);
  - the token table (section 2) and the type scale (section 3), noting that
    after setup src/styles.css is the source of truth for the values;
  - the spacing, layout and breakpoint rules (section 4);
  - the component table and the four "don't" rules: no Field/FieldError, no
    NumberField, no toasts, no Radix/Base UI (sections 5 and 9);
  - the UX principles, accessibility standards and engineering rules as short
    imperative bullets (sections 6–8);
  - one line making the existing order of authority explicit: the spec and
    acceptance criteria win over design rules.

  The goal is to keep it to roughly 120 lines of instructions an agent can act
  on, not this essay.

  Please confirm:
  - (a) Approve this direction, or name the changes you want.
  - (b) React 19 upgrade or autoFocus on React 18.
  - (c) A separate design-foundation step, or fold it into Ticket 02.

  I'll then write the CLAUDE.md section. I can also publish this proposal as a
  page with live colour swatches and type samples if that would help you review
  it.

  Sources:
  - shadcn/ui changelog: July 2026, React Aria
  - shadcn/ui Vite installation
  - shadcn/ui theming
  - shadcn/ui components.json
  - Shadcnblocks: React Aria support
  - JollyUI and other React Aria registries (shadcn.io)
  - Registry JSON checked directly at
    ui.shadcn.com/r/styles/aria-{vega,nova,…}/*.json; npm checked for
    react-aria-components peer dependencies; font features read from the Google 
    Fonts repository.

✻ Worked for 5m 22s · done 5:09 AM

❯  (a) Approved. Proceed with the proposed direction as described. Keep the new 
  section concise, actionable, and approximately 120 lines. Preserve            
  everything currently in CLAUDE.md unchanged, and add only the new "UI and     
  design rules" section after "Sources of truth". The specification and ticket  
  acceptance criteria must remain authoritative over design rules.              
                                                                                
  (b) Stay on React 18. Do not upgrade React just for autofocus. Use the React  
  18-compatible autofocus approach.                                             
                                                                                
  (c) Keep the design-foundation step separate from Ticket 02. Establish and    
  document the design system first. Do not implement Ticket 02 or make          
  unrelated application changes.                                                
                                                                                
  Please write the new CLAUDE.md section and then show me the exact changes for 
  review.                                                                       

⏺ Skill(mattpocock-skills:writing-for-agents)
  ⎿  Loaded skill

  Read 1 file (ctrl+o to expand)

⏺ Update(CLAUDE.md)
  ⎿  Added 124 lines
       10 
       11  Changes to product decisions come from the product owner. When
            the code and the spec disagree, raise it with them before cho
           osing one.
       12 
       13 +## UI and design rules                                        
       14 +                                                              
       15 +Apply these rules to every screen change. The spec and the tic
          +ket acceptance criteria take precedence over them. If a design
          + rule conflicts with either, follow the spec and raise the con
          +flict with the product owner.                                 
       16 +                                                              
       17 +### Direction                                                 
       18 +                                                              
       19 +A calm workspace with one finished quote. Input sections sit o
          +n the page background and are separated by spacing and heading
          +s. The breakdown is the only card. Use warm neutrals and one a
          +ccent colour (ledger green) for primary actions, focus and the
          + completed-total panel. Numbers are the main content. Leave ou
          +t gradients, glows, illustrations and decorative icons. Use ic
          +ons only where they help recognition (`+` on Add buttons, the 
          +select chevron). The theme is light only.                     
       20 +                                                              
       21 +### Tokens                                                    
       22 +                                                              
       23 +The values live as CSS variables in `src/styles.css` (`:root` 
          +plus `@theme inline`), which is their single source of truth o
          +nce the design foundation is in place. Components use Tailwind
          + token classes (`bg-primary`, `text-muted-foreground`). Hex va
          +lues, arbitrary `[...]` values and inline styles belong only i
          +n `src/styles.css`.                                           
       24 +                                                              
       25 +| Token | Value | Use |                                       
       26 +|---|---|---|                                                 
       27 +| `--background` | `#F7F7F5` | Page |                         
       28 +| `--card`, `--popover` | `#FFFFFF` | Breakdown, dialog, input
          +s |                                                           
       29 +| `--muted` | `#F1F0EC` | Subtle fills, ghost hover, incomplet
          +e summary panel |                                             
       30 +| `--border` | `#E3E1DC` | Decorative dividers only |         
       31 +| `--input` | `#8C887F` | Input and outline-button borders (3.
          +5:1) |                                                        
       32 +| `--foreground` | `#1C1B18` | Primary text, amounts |        
       33 +| `--secondary-foreground` | `#4F4C46` | Labels, breakdown lin
          +e names |                                                     
       34 +| `--muted-foreground` | `#6B675F` | Helper text, placeholders
          +, "—", "Unnamed Task" |                                       
       35 +| `--primary`, `--ring` | `#0E6B5C` (hover `#0A5A4D`) | Primar
          +y button, focus, links |                                      
       36 +| `--accent` / `--accent-foreground` | `#E8F3EF` / `#0A4F44` |
          + Completed Quote Total panel |                                
       37 +| `--destructive` | `#B42318` | Field errors, invalid borders 
          +|                                                             
       38 +| `--warning` / `--warning-surface` | `#8A4B06` / `#FFF7E8` | 
          +Storage notice (S-7.3) |                                      
       39 +| `--success` | `#157F3D` | Copy confirmation only |          
       40 +                                                              
       41 +- Contrast: text ≥ 4.5:1. Input borders, control boundaries an
          +d focus indicators ≥ 3:1. Re-measure any new colour pair befor
          +e using it.                                                   
       42 +- Pair every colour signal with text: errors have a message, t
          +he incomplete state has words, and "—" has an sr-only "not cal
          +culated".                                                     
       43 +- Radius: `--radius: 0.5rem`. Inputs and buttons use `rounded-
          +md`, the card and dialog use `rounded-xl`.                    
       44 +- Borders are 1px. Focus rings are 2px.                       
       45 +- Shadows appear in three places only: breakdown card `shadow-
          +xs`, select popover `shadow-md`, dialog `shadow-lg`.          
       46 +- Motion: colour and border transitions are 150ms ease-out. Ov
          +erlays enter in 200ms and leave in 150ms. Respect `prefers-red
          +uced-motion`. Numbers update instantly and never animate.     
       47 +                                                              
       48 +### Typography                                                
       49 +                                                              
       50 +- Use Figtree (variable), self-hosted via `@fontsource-variabl
          +e/figtree`, in weights 400, 500 and 600.                      
       51 +- Apply `tabular-nums` to every amount, hours value and numeri
          +c input.                                                      
       52 +                                                              
       53 +| Role | Size / line height | Weight |                        
       54 +|---|---|---|                                                 
       55 +| Page title (h1) | 20/28px, tracking −0.01em | 600 |         
       56 +| Section heading (h2) | 16/24px | 600 |                      
       57 +| Body, inputs, breakdown lines | 14/20px (inputs 16px below `
          +md`) | 400 |                                                  
       58 +| Labels | 14/20px | 500 |                                    
       59 +| Helper, error, Reminder lead-in | 13/18px | 400 (errors 500)
          + |                                                            
       60 +| Quote Total label | 13/18px | 500 |                         
       61 +| Quote Total amount | 30/36px | 600 |                        
       62 +                                                              
       63 +The Quote Total amount is the only large type on the page.    
       64 +                                                              
       65 +### Spacing and layout                                        
       66 +                                                              
       67 +- Spacing uses the Tailwind 4px scale, steps 1, 1.5, 2, 3, 4, 
          +6, 8 and 12:                                                  
       68 +  - 6px from label to input and from input to helper or error 
          +text;                                                         
       69 +  - 16px between fields and 32px between sections;            
       70 +  - card padding 24px (16px below `sm`).                      
       71 +- The page is centred with a 1120px max width and a 16px side 
          +gutter (24px from `sm`).                                      
       72 +- Breakpoints:                                                
       73 +  - below `sm` (640px): Task and Expense rows wrap, with Name 
          +full width and Hours/Amount plus Remove on the next line;     
       74 +  - from `sm`: each row sits on one line;                     
       75 +  - from `lg` (1024px): two columns, `1fr` inputs and a `24rem
          +` breakdown held with `sticky top-6`.                         
       76 +  - Below `lg` the breakdown follows the inputs, and nothing s
          +crolls horizontally at any width.                             
       77 +- Controls are 36px tall (shadcn `aria-vega` density) and touc
          +h targets are at least 36px.                                  
       78 +                                                              
       79 +### Components                                                
       80 +                                                              
       81 +The stack is shadcn's React Aria base (`components.json` style
          + `aria-vega`) in `src/components/ui/`, plus `react-aria-compon
          +ents` used directly where shadcn has no wrapper. Every primiti
          +ve comes from React Aria. Edit the generated `ui/` files only 
          +to apply these rules.                                         
       82 +                                                              
       83 +- **Buttons:**                                                
       84 +  - `default` for the single primary action (Copy Quote);     
       85 +  - `outline` for Add Task, Add Expense and New Quote;        
       86 +  - `ghost` for Remove and Reminders.                         
       87 +  - Every button has a 2px solid `ring` with an offset on focu
          +s.                                                            
       88 +- **Text and number fields:** use the local `TextField` compos
          +ite, built from React Aria `TextField`, shadcn `Label` and `In
          +put`, React Aria `Text slot="description"` and React Aria `Fie
          +ldError`.                                                     
       89 +  - Set `validationBehavior="aria"`.                          
       90 +  - Numeric fields are text fields with `inputMode="decimal"` 
          +so the value stays exactly as typed.                          
       91 +  - Field errors are React Aria `FieldError` rather than shadc
          +n's `Field`/`FieldError` (those are unlinked `role="alert"` di
          +vs).                                                          
       92 +  - Use text fields rather than React Aria `NumberField`, whic
          +h reformats input.                                            
       93 +- **Affixes:** the Hourly Rate and Contingency use shadcn `inp
          +ut-group`, with the currency symbol before and "/h" or "%" aft
          +er. Affixes are `aria-hidden`, and the unit is given in the fi
          +eld's description.                                            
       94 +- **Validation display:** the Quote module supplies the messag
          +e. The screen decides only when to show it, following *When er
          +rors are shown*, and passes `isInvalid` plus the message to `F
          +ieldError`.                                                   
       95 +- **Task and Expense rows:**                                  
       96 +  - each row is a `role="group"` labelled "Task N" or "Expense
          + N", with visible Name and Hours/Amount labels;               
       97 +  - the Remove button's accessible name includes the row ("Rem
          +ove Task 2: Homepage design").                                
       98 +- **Focus after adding:** move focus with React Aria `autoFocu
          +s`, set only on the target input of the row just added. The pr
          +oject stays on React 18, where the shadcn wrappers drop refs, 
          +so all focus control goes through `autoFocus` or React Aria.  
       99 +- **Reminders:** small ghost chips after a muted lead-in. An u
          +navailable chip uses `isDisabled` plus the spec's "already add
          +ed" accessible label.                                         
      100 +- **Breakdown:** the single card. Each line puts the name on t
          +he left in secondary text and the value on the right in tabula
          +r foreground. Totals rows are 500 weight with a hairline divid
          +er above. Use `<ul>` and `<dl>` semantics, and keep the same o
          +rder and wording as the copy text.                            
      101 +- **Summary area:** the bottom of the breakdown, and the page'
          +s `aria-live="polite"` region.                                
      102 +  - Complete: an `--accent` panel showing the label, the 30px 
          +amount and Copy Quote.                                        
      103 +  - Incomplete: a `--muted` panel with the prompt and the atte
          +ntion line in plain foreground text, plus "Show what needs att
          +ention" as a link-style button.                               
      104 +- **Dialog:** New Quote uses the shadcn `alert-dialog` with `i
          +sDismissable`, so Escape and clicking outside both cancel. Foc
          +us starts on Cancel and returns to New Quote. It is the only c
          +onfirmation in the app.                                       
      105 +- **Currency:** the shadcn `select`, with options shown as "US
          +D ($)".                                                       
      106 +- **Feedback:** show copy results as inline text beside the bu
          +tton in a polite live region. Toasts (`sonner`) are out becaus
          +e they are not React Aria based.                              
      107 +- **Tooltips:** only the React Aria `tooltip`, and only for su
          +pplementary text on a control that already has an accessible n
          +ame.                                                          
      108 +- **Base UI and Radix are out:** neither is installed, and the
          +ir primitives stay out of the codebase.                       
      109 +                                                              
      110 +### UX principles                                             
      111 +                                                              
      112 +1. The Hourly Rate comes first and always shows its currency a
          +nd "/h".                                                      
      113 +2. Adding an entry puts the cursor where the user types next. 
          +Tab order runs Name, Hours/Amount, Remove.                    
      114 +3. Hours always end in " h", and money always shows its symbol
          + and two decimals. Values are right-aligned.                  
      115 +4. A complete Quote Total is the most prominent element. An in
          +complete one is a calm explanation in the same place.         
      116 +5. Each error sits directly under its field in the spec's word
          +s. The input keeps exactly what was typed.                    
      117 +6. A value is either current or "—". Nothing suggests a number
          + is settling.                                                 
      118 +7. Remove acts immediately. Only New Quote asks for confirmati
          +on.                                                           
      119 +                                                              
      120 +### Accessibility                                             
      121 +                                                              
      122 +- Target WCAG 2.2 AA.                                         
      123 +- Use semantic HTML: one `h1`, an `h2` per section, `header`, 
          +`main`, `section` with `aria-labelledby`, and real `<button>` 
          +elements.                                                     
      124 +- Use React Aria for labelling, keyboard, focus and overlay be
          +haviour rather than hand-written ARIA.                        
      125 +- Field errors are linked through `aria-invalid` and `aria-des
          +cribedby` (React Aria does this). Errors appear while the user
          + types, so they carry no `role="alert"`.                      
      126 +- Live regions are limited to the summary area and the copy st
          +atus.                                                         
      127 +- Every control works by keyboard, with a visible focus indica
          +tor at ≥ 3:1. The dialog traps focus and returns it when it cl
          +oses.                                                         
      128 +- Check each screen change by keyboard in a browser before mar
          +king the work done.                                           
      129 +                                                              
      130 +### Engineering                                               
      131 +                                                              
      132 +- All rules, parsing, rounding and formatting live in the Quot
          +e module. Components render its output and never compute or fo
          +rmat values themselves.                                       
      133 +- Create a local component only when it is used three or more 
          +times or it removes duplicated accessibility wiring.          
      134 +- Use strict TypeScript with explicit prop types and no `any`,
          + and `cn()` for conditional classes.                          
      135 +- New dependencies need the product owner's approval before th
          +ey are installed.                                             
      136 +                                                              
      137  ## Pre-submission checklist
      138 
      139  Present this checklist proactively once implementation and tes
           ting are finished, and whenever the user talks about submittin
           g. The assignment is ready only when every item is done:

  Ran 1 shell command (ctrl+o to expand)

⏺ I've added the "UI and design rules" section to CLAUDE.md, directly after
  "Sources of truth". It's 124 lines. All 124 changes are additions; no existing
  line was changed or removed. Nothing else in the project was touched: no
  packages installed, no app code changed, and Ticket 02 not started.

  What changed from the proposal

  - React 18 focus: new rows get focus through React Aria autoFocus, set only on
    the input of the row just added. The section explains why: on React 18 the
    shadcn wrappers silently drop refs.
  - The spec wins: the section opens by saying the spec and ticket acceptance
    criteria take precedence over the design rules, and that any conflict goes
    to the product owner.

  Exact change (git diff CLAUDE.md)

  @@ line 11, after "Changes to product decisions come from the product owner…"
  +
  +## UI and design rules
  +
  +Apply these rules to every screen change. The spec and the ticket acceptance 
  criteria take precedence over them. If a design rule conflicts with either, 
  follow the spec and raise the conflict with the product owner.
  +
  +### Direction
  +
  +A calm workspace with one finished quote. Input sections sit on the page 
  background and are separated by spacing and headings. The breakdown is the 
  only card. Use warm neutrals and one accent colour (ledger green) for primary 
  actions, focus and the completed-total panel. Numbers are the main content. 
  Leave out gradients, glows, illustrations and decorative icons. Use icons only
  where they help recognition (`+` on Add buttons, the select chevron). The 
  theme is light only.
  +
  +### Tokens
  +
  +The values live as CSS variables in `src/styles.css` (`:root` plus `@theme 
  inline`), which is their single source of truth once the design foundation is 
  in place. Components use Tailwind token classes (`bg-primary`, 
  `text-muted-foreground`). Hex values, arbitrary `[...]` values and inline 
  styles belong only in `src/styles.css`.
  +
  +| Token | Value | Use |
  +|---|---|---|
  +| `--background` | `#F7F7F5` | Page |
  +| `--card`, `--popover` | `#FFFFFF` | Breakdown, dialog, inputs |
  +| `--muted` | `#F1F0EC` | Subtle fills, ghost hover, incomplete summary panel
  |
  +| `--border` | `#E3E1DC` | Decorative dividers only |
  +| `--input` | `#8C887F` | Input and outline-button borders (3.5:1) |
  +| `--foreground` | `#1C1B18` | Primary text, amounts |
  +| `--secondary-foreground` | `#4F4C46` | Labels, breakdown line names |
  +| `--muted-foreground` | `#6B675F` | Helper text, placeholders, "—", "Unnamed
  Task" |
  +| `--primary`, `--ring` | `#0E6B5C` (hover `#0A5A4D`) | Primary button, 
  focus, links |
  +| `--accent` / `--accent-foreground` | `#E8F3EF` / `#0A4F44` | Completed 
  Quote Total panel |
  +| `--destructive` | `#B42318` | Field errors, invalid borders |
  +| `--warning` / `--warning-surface` | `#8A4B06` / `#FFF7E8` | Storage notice 
  (S-7.3) |
  +| `--success` | `#157F3D` | Copy confirmation only |
  +
  +- Contrast: text ≥ 4.5:1. Input borders, control boundaries and focus 
  indicators ≥ 3:1. Re-measure any new colour pair before using it.
  +- Pair every colour signal with text: errors have a message, the incomplete 
  state has words, and "—" has an sr-only "not calculated".
  +- Radius: `--radius: 0.5rem`. Inputs and buttons use `rounded-md`, the card 
  and dialog use `rounded-xl`.
  +- Borders are 1px. Focus rings are 2px.
  +- Shadows appear in three places only: breakdown card `shadow-xs`, select 
  popover `shadow-md`, dialog `shadow-lg`.
  +- Motion: colour and border transitions are 150ms ease-out. Overlays enter in
  200ms and leave in 150ms. Respect `prefers-reduced-motion`. Numbers update 
  instantly and never animate.
  +
  +### Typography
  +
  +- Use Figtree (variable), self-hosted via `@fontsource-variable/figtree`, in 
  weights 400, 500 and 600.
  +- Apply `tabular-nums` to every amount, hours value and numeric input.
  +
  +| Role | Size / line height | Weight |
  +|---|---|---|
  +| Page title (h1) | 20/28px, tracking −0.01em | 600 |
  +| Section heading (h2) | 16/24px | 600 |
  +| Body, inputs, breakdown lines | 14/20px (inputs 16px below `md`) | 400 |
  +| Labels | 14/20px | 500 |
  +| Helper, error, Reminder lead-in | 13/18px | 400 (errors 500) |
  +| Quote Total label | 13/18px | 500 |
  +| Quote Total amount | 30/36px | 600 |
  +
  +The Quote Total amount is the only large type on the page.
  +
  +### Spacing and layout
  +
  +- Spacing uses the Tailwind 4px scale, steps 1, 1.5, 2, 3, 4, 6, 8 and 12:
  +  - 6px from label to input and from input to helper or error text;
  +  - 16px between fields and 32px between sections;
  +  - card padding 24px (16px below `sm`).
  +- The page is centred with a 1120px max width and a 16px side gutter (24px 
  from `sm`).
  +- Breakpoints:
  +  - below `sm` (640px): Task and Expense rows wrap, with Name full width and 
  Hours/Amount plus Remove on the next line;
  +  - from `sm`: each row sits on one line;
  +  - from `lg` (1024px): two columns, `1fr` inputs and a `24rem` breakdown 
  held with `sticky top-6`.
  +  - Below `lg` the breakdown follows the inputs, and nothing scrolls 
  horizontally at any width.
  +- Controls are 36px tall (shadcn `aria-vega` density) and touch targets are 
  at least 36px.
  +
  +### Components
  +
  +The stack is shadcn's React Aria base (`components.json` style `aria-vega`) 
  in `src/components/ui/`, plus `react-aria-components` used directly where 
  shadcn has no wrapper. Every primitive comes from React Aria. Edit the 
  generated `ui/` files only to apply these rules.
  +
  +- **Buttons:**
  +  - `default` for the single primary action (Copy Quote);
  +  - `outline` for Add Task, Add Expense and New Quote;
  +  - `ghost` for Remove and Reminders.
  +  - Every button has a 2px solid `ring` with an offset on focus.
  +- **Text and number fields:** use the local `TextField` composite, built from
  React Aria `TextField`, shadcn `Label` and `Input`, React Aria `Text 
  slot="description"` and React Aria `FieldError`.
  +  - Set `validationBehavior="aria"`.
  +  - Numeric fields are text fields with `inputMode="decimal"` so the value 
  stays exactly as typed.
  +  - Field errors are React Aria `FieldError` rather than shadcn's 
  `Field`/`FieldError` (those are unlinked `role="alert"` divs).
  +  - Use text fields rather than React Aria `NumberField`, which reformats 
  input.
  +- **Affixes:** the Hourly Rate and Contingency use shadcn `input-group`, with
  the currency symbol before and "/h" or "%" after. Affixes are `aria-hidden`, 
  and the unit is given in the field's description.
  +- **Validation display:** the Quote module supplies the message. The screen 
  decides only when to show it, following *When errors are shown*, and passes 
  `isInvalid` plus the message to `FieldError`.
  +- **Task and Expense rows:**
  +  - each row is a `role="group"` labelled "Task N" or "Expense N", with 
  visible Name and Hours/Amount labels;
  +  - the Remove button's accessible name includes the row ("Remove Task 2: 
  Homepage design").
  +- **Focus after adding:** move focus with React Aria `autoFocus`, set only on
  the target input of the row just added. The project stays on React 18, where 
  the shadcn wrappers drop refs, so all focus control goes through `autoFocus` 
  or React Aria.
  +- **Reminders:** small ghost chips after a muted lead-in. An unavailable chip
  uses `isDisabled` plus the spec's "already added" accessible label.
  +- **Breakdown:** the single card. Each line puts the name on the left in 
  secondary text and the value on the right in tabular foreground. Totals rows 
  are 500 weight with a hairline divider above. Use `<ul>` and `<dl>` semantics,
  and keep the same order and wording as the copy text.
  +- **Summary area:** the bottom of the breakdown, and the page's 
  `aria-live="polite"` region.
  +  - Complete: an `--accent` panel showing the label, the 30px amount and Copy
  Quote.
  +  - Incomplete: a `--muted` panel with the prompt and the attention line in 
  plain foreground text, plus "Show what needs attention" as a link-style 
  button.
  +- **Dialog:** New Quote uses the shadcn `alert-dialog` with `isDismissable`, 
  so Escape and clicking outside both cancel. Focus starts on Cancel and returns
  to New Quote. It is the only confirmation in the app.
  +- **Currency:** the shadcn `select`, with options shown as "USD ($)".
  +- **Feedback:** show copy results as inline text beside the button in a 
  polite live region. Toasts (`sonner`) are out because they are not React Aria 
  based.
  +- **Tooltips:** only the React Aria `tooltip`, and only for supplementary 
  text on a control that already has an accessible name.
  +- **Base UI and Radix are out:** neither is installed, and their primitives 
  stay out of the codebase.
  +
  +### UX principles
  +
  +1. The Hourly Rate comes first and always shows its currency and "/h".
  +2. Adding an entry puts the cursor where the user types next. Tab order runs 
  Name, Hours/Amount, Remove.
  +3. Hours always end in " h", and money always shows its symbol and two 
  decimals. Values are right-aligned.
  +4. A complete Quote Total is the most prominent element. An incomplete one is
  a calm explanation in the same place.
  +5. Each error sits directly under its field in the spec's words. The input 
  keeps exactly what was typed.
  +6. A value is either current or "—". Nothing suggests a number is settling.
  +7. Remove acts immediately. Only New Quote asks for confirmation.
  +
  +### Accessibility
  +
  +- Target WCAG 2.2 AA.
  +- Use semantic HTML: one `h1`, an `h2` per section, `header`, `main`, 
  `section` with `aria-labelledby`, and real `<button>` elements.
  +- Use React Aria for labelling, keyboard, focus and overlay behaviour rather 
  than hand-written ARIA.
  +- Field errors are linked through `aria-invalid` and `aria-describedby` 
  (React Aria does this). Errors appear while the user types, so they carry no 
  `role="alert"`.
  +- Live regions are limited to the summary area and the copy status.
  +- Every control works by keyboard, with a visible focus indicator at ≥ 3:1. 
  The dialog traps focus and returns it when it closes.
  +- Check each screen change by keyboard in a browser before marking the work 
  done.
  +
  +### Engineering
  +
  +- All rules, parsing, rounding and formatting live in the Quote module. 
  Components render its output and never compute or format values themselves.
  +- Create a local component only when it is used three or more times or it 
  removes duplicated accessibility wiring.
  +- Use strict TypeScript with explicit prop types and no `any`, and `cn()` for
  conditional classes.
  +- New dependencies need the product owner's approval before they are 
  installed.

  Points to check

  - Secondary text token: it reuses shadcn's --secondary-foreground name. That's
    safe because the rules never use the secondary button variant. If you'd
    prefer a separate custom name such as --label, I can change it.
  - Custom tokens: --warning, --warning-surface and --success aren't part of
    shadcn's set. The design-foundation step will add them to @theme inline.
  - Dependency approval: the last rule makes new dependencies need your
    approval. Ticket 02 itself needs no new packages, but any later dependency
    will wait for your approval.

  Next step: the separate design-foundation step. It installs the approved
  packages, adds the tokens and the font, and restyles the current Ticket 01
  screen with no change in behaviour, checked with npm test and a browser check.
  I'll wait for your go-ahead before starting it.

✻ Baked for 1m 13s · done 5:11 AM