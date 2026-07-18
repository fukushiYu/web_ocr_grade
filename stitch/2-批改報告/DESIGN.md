---
name: Linguistic Precision System
colors:
  surface: '#f9f9ff'
  surface-dim: '#d3daea'
  surface-bright: '#f9f9ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f0f3ff'
  surface-container: '#e7eefe'
  surface-container-high: '#e2e8f8'
  surface-container-highest: '#dce2f3'
  on-surface: '#151c27'
  on-surface-variant: '#424754'
  inverse-surface: '#2a313d'
  inverse-on-surface: '#ebf1ff'
  outline: '#727785'
  outline-variant: '#c2c6d6'
  surface-tint: '#005ac2'
  primary: '#0058be'
  on-primary: '#ffffff'
  primary-container: '#2170e4'
  on-primary-container: '#fefcff'
  inverse-primary: '#adc6ff'
  secondary: '#006c49'
  on-secondary: '#ffffff'
  secondary-container: '#6cf8bb'
  on-secondary-container: '#00714d'
  tertiary: '#825100'
  on-tertiary: '#ffffff'
  tertiary-container: '#a36700'
  on-tertiary-container: '#fffbff'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#d8e2ff'
  primary-fixed-dim: '#adc6ff'
  on-primary-fixed: '#001a42'
  on-primary-fixed-variant: '#004395'
  secondary-fixed: '#6ffbbe'
  secondary-fixed-dim: '#4edea3'
  on-secondary-fixed: '#002113'
  on-secondary-fixed-variant: '#005236'
  tertiary-fixed: '#ffddb8'
  tertiary-fixed-dim: '#ffb95f'
  on-tertiary-fixed: '#2a1700'
  on-tertiary-fixed-variant: '#653e00'
  background: '#f9f9ff'
  on-background: '#151c27'
  surface-variant: '#dce2f3'
typography:
  headline-lg:
    fontFamily: Inter
    fontSize: 32px
    fontWeight: '700'
    lineHeight: '1.2'
    letterSpacing: -0.02em
  headline-lg-mobile:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '700'
    lineHeight: '1.2'
  headline-md:
    fontFamily: Inter
    fontSize: 20px
    fontWeight: '600'
    lineHeight: '1.4'
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.5'
  label-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '600'
    lineHeight: '1.2'
    letterSpacing: 0.01em
  label-sm:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '500'
    lineHeight: '1.2'
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  base: 4px
  xs: 8px
  sm: 12px
  md: 16px
  lg: 24px
  xl: 32px
  container-margin: 20px
  gutter: 16px
---

## Brand & Style

The design system is anchored in the concept of **Supportive Authority**. It aims to feel like a world-class private tutor: professional and rigorous in its standards, yet encouraging and accessible in its delivery. The target audience includes students, ESL learners, and professionals who require high-confidence communication.

The visual style follows a **Modern Corporate** aesthetic with a heavy emphasis on **Minimalism**. By using vast amounts of white space and a structured grid, the interface reduces cognitive load, allowing the user to focus entirely on their writing. The UI employs subtle depth through soft shadows and a high-contrast color palette to guide the eye toward critical corrections and improvements.

## Colors

This design system utilizes a functional color palette where every hue serves a specific semantic purpose in the educational journey:

- **Primary (Education Blue):** Used for primary actions, navigation, and branding. It establishes trust and a sense of academic stability.
- **Success (Correction Green):** Reserved for resolved errors, "Correct" states, and positive reinforcement.
- **Warning (Highlight Orange):** Indicates stylistic suggestions, "could be better" moments, or passive voice alerts.
- **Danger (Error Red):** Strictly for grammatical, spelling, or punctuation errors that require immediate attention.
- **Neutral/Background:** A soft gray background ensures that white content cards "pop," creating a clear distinction between the workspace and the interface.

## Typography

The design system relies on **Inter** for its systematic, utilitarian precision. The typographic hierarchy is designed to handle long-form text editing without causing eye strain.

- **Headlines:** Use heavy weights (700) with slight negative letter-spacing to appear authoritative and modern.
- **Body Text:** Uses a generous 1.6 line-height for the `body-lg` tier, specifically optimized for reviewing and editing paragraphs of text.
- **Labels:** Used for metadata, such as word counts, readability scores, and button text.

## Layout & Spacing

The design system employs a **Fluid Grid** model optimized for mobile-first interaction. 

- **Mobile:** A 4-column layout with 20px side margins and 16px gutters.
- **Desktop:** Scales to a 12-column centered layout with a maximum content width of 1200px.
- **Spacing Rhythm:** All spacing is based on a 4px baseline grid. Components generally use `lg` (24px) padding to maintain an airy, premium feel that avoids the "cramped" look of traditional academic software.
- **Stacking:** Vertical content blocks should use `xl` (32px) spacing to clearly separate different sections of the analysis (e.g., the text editor vs. the score breakdown).

## Elevation & Depth

Visual hierarchy is managed through **Ambient Shadows** and tonal layering. Since the background is `Soft Gray`, elevation is used to signify "Work Areas" (the white cards).

- **Level 0 (Background):** Soft Gray. Used for the foundation of the app.
- **Level 1 (Cards):** White surface with a very soft, diffused shadow (Y: 4, Blur: 20, Opacity: 0.05, Color: Blue-Tinted Black). These house the editor and result lists.
- **Level 2 (Modals/Overlays):** White surface with a deeper shadow (Y: 10, Blur: 30, Opacity: 0.1). Used for correction details and "Quick Fix" popovers.
- **Tonal Layers:** In-text highlights for errors do not use elevation; instead, they use background tints (e.g., 10% opacity of Error Red) to remain flat within the text flow.

## Shapes

The design system uses **Rounded** (Level 2) geometry. This 0.5rem (8px) base radius strikes a balance between professional discipline and modern friendliness.

- **Standard Elements:** Buttons, cards, and input fields use an 8px radius.
- **Large Containers:** Feedback cards and bottom sheets use a 16px (`rounded-lg`) or 24px (`rounded-xl`) radius to feel more approachable.
- **Indicators:** Status dots and notification badges are fully rounded (pill-shaped) to distinguish them from structural UI elements.

## Components

### Buttons
Primary buttons follow a "LINE LIFF" style: large, full-width on mobile, with a height of 56px. They use the `Primary Blue` background with white text (`label-md` or `label-lg`). The corners are rounded to 8px.

### Correction Cards
Feedback is delivered via cards. Each card features:
- A colored left-border accent (Success, Warning, or Danger) to categorize the feedback.
- A "Before & After" toggle or side-by-side view.
- A prominent "Accept" button using the primary brand color.

### Text Editor & Highlights
Text highlights use a subtle background fill (10-15% opacity) of the semantic color (Red/Orange/Green) with a 2px bottom border of the same color at 100% opacity. This ensures accessibility for colorblind users while remaining visually clean.

### Data Visualization
- **Gauges:** Use a thick-stroke (12px) circular track for the overall "Writing Score."
- **Radar Charts:** Use a semi-transparent `Primary Blue` fill for the area, with a light gray grid, to visualize categories like Vocabulary, Grammar, and Flow.
- **Status Indicators:** Vibrant, solid-colored dots used next to category labels to provide an immediate at-a-glance health check of the document.

### Input Fields
Inputs are white with a 1px border (#E5E7EB). On focus, the border transitions to `Primary Blue` (2px) with a subtle outer glow. Labels are always positioned above the field using `label-sm`.