# Design system

## Identity

The original transparent Paediatric Training Solutions logo is used intact. No replacement symbol, redrawn logo or new accreditation was introduced. Original brand CSS established deep purple #4A148C and lilac family colours. The refined palette adds text and surface shades, not a new identity.

| Token | Value | Use |
| --- | --- | --- |
| `--purple` | `#4A148C` | Primary actions, links, display accents |
| `--purple-dark` | `#351063` | Action hover |
| `--ink` | `#30203F` | Headings and primary text |
| `--muted` | `#69616E` | Supporting text |
| `--paper` | `#FAF9F6` | Warm editorial surfaces |
| `--lilac` | `#F1EBF6` | Supporting panels |
| `--line` | `#E4DFE6` | Dividers |

## Typography and space

Georgia display headings, sparing italic purple emphasis and Arial/Helvetica body text. Local system fonts avoid remote font requests and uncertain source font licensing. Desktop content is capped at 1280px with generous gutters. Mobile uses 20px gutters, larger practical touch areas and deliberately stacked image/copy sequences. Body copy is generally 14–15px; captions and labels use a smaller secondary scale. No meaning relies on colour alone.

Sections use approximately 80–104px desktop vertical space and 55–64px on phones. Main breakpoints: 1200, 980, 768 and 540px. Course cards change from three to two to one column. The mobile menu becomes a labelled disclosure with Escape support and focus restoration.

## Components and imagery

Buttons distinguish solid primary actions from outlined secondary actions and text navigation. All have visible focus styles. Simple 2–3px card radii retain a professional tone; the larger image corner treatment appears only in editorial imagery. Course illustrations use `contain` so original clinical artwork remains fully visible. Hero and profile images reserve dimensions and use Next Image sizing. Images below the fold load lazily; the hero image is prioritised.

## Interaction and accessibility

Native form controls, labelled required fields, inline error messages, first-error focus and a clearly announced demo result. No submission endpoint, persistence or analytics. Skip link, landmark navigation, single page h1 and descriptive image alternatives. Restrained CSS hover and one viewport reveal; reduced-motion preferences disable transitions and reveal motion. WCAG automated scan results are provided separately. The source-provided portraits and other images are not independently authenticated; owner approval remains a pre-launch content task.
