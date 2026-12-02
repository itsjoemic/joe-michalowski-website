Joe Michalowski is a one-person content consultancy for early-stage B2B tech. This brand book is the foundation everything else is designed from: the website, LinkedIn, proposals, decks. It says who the brand is and how that looks. It doesn't dictate any particular page layout.

## Who it's for

First marketing hires and founders at early-stage startups. Most have hired a writer before and got generic, forgettable work back. They're skeptical of content as a category and wary of contractors. They don't need to be dazzled. They need to believe this will be different, and that working together will be easy.

## What it stands for

**Real thought leadership comes from people who've lived the problem.** The subject-matter expert is the founder or early exec with first-hand experience of the problem their company solves. The work is getting what's in their head onto the page, in their voice. It's about capturing their ideas, not scale. Nobody here is one-shotting SEO pages with AI.

That makes this an **editorial brand**: closer to a writer's notebook than a marketing agency.

## Personality

- **Reliable.** Does what he says, when he says. The design should feel steady and well-made, never flashy.
- **Direct.** No-nonsense advice, zero politics. Say the thing.
- **Dry, and likeable.** The humour is understated: a deadpan line, a raised eyebrow. Never a punchline that begs for a laugh.
- **A bit of an odd duck.** Not trying to look like other consultants or agencies, and not trying to look unlike them either.
- **Handmade.** Pencils, notebooks, a daily journal. Ideas get captured by hand before they're polished.

## Design principles

1. **Deadpan design, funny details.** The overall look is plain, calm and understated, which reads as senior and trustworthy. The personality lives in small things people discover: a margin note, the grin in a footer, a sharp line of copy. If a page feels like it's trying to be fun, pull back.
2. **A notebook, not a billboard.** Paper ground, ink type, dot-grid texture, pencil notes, a highlighter. Every visual device should be something you could plausibly do in a Field Notes notebook with a Blackwing and a marker.
3. **Their words first.** Content is the hero. Type and space do most of the work; decoration supports the writing and never competes with it.
4. **One idea per screen.** Generous whitespace, one clear action, nothing extra. Restraint is part of the voice.
5. **The emblem is the signature, not the show.** The grinning emblem carries the warmth so nothing else has to. Use it like a signature: nav, footer, avatar, sign-off. It's not a hero illustration or a repeated decoration.

## Voice

- Write like you talk to a founder on a call: plain words, short sentences, second person to the reader, first person singular ("I", never "we"). It's one person, and that's the point.
- Say the useful thing first. Cut throat-clearing, hype and buzzwords ("unlock", "leverage", "elevate", "game-changing").
- Dry beats cute. One understated line per section, at most. If you're unsure whether a joke lands, cut it.
- Specific beats impressive. Concrete details, real examples, plain numbers over adjectives.
- Sentence case everywhere: headings, buttons, nav. No exclamation marks, no emoji.
- Show skepticism of generic content by being the opposite, not by sneering at it.

## The notebook toolkit

Three hand-made gestures carry the brand. Each one has a job, and they're used sparingly.

| Gesture | Looks like | Job | Limit |
|---|---|---|---|
| **Highlighter** (`.jm-mark`) | Mint marker swipe behind a phrase | Flags the one claim that matters in a headline | One per heading, two per screen |
| **Margin note** (`.jm-note`) | Handwritten aside in `graphite`, with a pencil arrow | A dry aside, a "this is the part that matters", or a caption on a video or photo ("get to know me a bit"). The human voice beside the polished one | Two or three per page |
| **Dot grid** (`.jm-pat-dots`) | Field Notes-style dotted page | The brand's default texture | Background only, never behind long body text |

## Colour

Two signature colours from the emblem, a deep night, a paper ground, pencil grey and one warm spark.

| Role | Token | Use it for |
|---|---|---|
| Signature violet | `brand-violet` #4C3491 | Primary buttons, links, eyebrows, sticker shadows |
| Signature mint | `brand-mint` #40DBB2 | Highlighter, photo disc, primary button on Night. A fill, never text on light grounds |
| Night | `brand-night` #17112E | Dark sections, footer, text on mint |
| Paper | `surface` #FAF7F2 | Page ground |
| Graphite | `graphite` #4A4A58 | Margin notes and pencil marks only |
| Mint soft | `mint-soft` #D4F6EA | Quote and callout panels |
| Mist | `brand-mist` #DAD9E2 | Hairlines and dot grid only |
| Marigold | `brand-marigold` #FFC94A | One spark per screen at most, often none |

Rough proportions: 70% paper and white, 15% ink text, 10% violet, 5% mint. Mint is strongest when it's scarce.

Build with the semantic tokens (`surface`, `ink`, `ink-muted`, `graphite`, `accent`, `action`, `on-action`, `highlight`, `line`, `line-strong`) so the Night theme works for free. Every text token's usage note lists the grounds it passes WCAG AA on in both themes.

**Never:** mint text on Paper or white (1.9:1), violet text on Night (use `accent`), `brand-mist` for anything that must be seen to be used, or a mint→violet gradient.

## Typography

Three families, each with a clear role:

- **Fraunces** (`display`): headlines, quotes, big numbers. A soft, slightly bookish serif that says "editorial". Always set `font-variation-settings: "SOFT" 100` so the curves round off to match the emblem. Weight 600 for headings, 400 italic for quotes.
- **Instrument Sans** (`sans`): body copy, UI, buttons, eyebrows. Clean and quiet, so it stays out of the way.
- **Reenie Beanie** (`hand`): margin notes and captions only. Pencil handwriting. Always `graphite`, at least 28px (it runs small), 2–10 words. Never for headings, buttons, or anything someone has to read to use the page.

All three are free and open-source (SIL Open Font License); the files live in `fonts/`.

Scale: `display-xl` 72 → `display-l` 56 → `heading-1` 40 → `heading-2` 30 → `heading-3` 22 → `lead` 21 → `body` 17 → `small` 15 → `eyebrow` 13, plus `note` 34 and `note-l` 48. Body measure 60–72 characters. On mobile, step every display size down one rung.

## Patterns

The two patterns split the brand in half: **dots are for the work, the grin is for the people.**

- **Dot grid** marks thinking, process and writing. Use it for process sections, notes-style panels, article and resource pages, and slide backgrounds.
- **Grin** marks the relationship. People choosing to work with Joe because they like working with him is the core selling point, and the grin flags the places that are about that: the about and "working with me" sections, testimonials and client stories, the closing invitation to get in touch, the LinkedIn banner, proposal and deck covers, newsletter headers, the 404 page. Use it as a real section ground, a full-width band, not a sliver. One grin section per page; always low contrast; content sits on a solid card or panel over it, never long body copy straight on the pattern.
- **Grin mark** is a single smile arc used on its own: list bullets, section dividers (`.jm-grin-rule`), the sign-off at the end of a page or email.
- **Photo disc** is the emblem's mint circle, used as a frame behind Joe's headshot (bios, LinkedIn avatar, speaker one-sheets). It's the only place the disc appears.

One pattern per section. A page can have a dots section and a grin section; that's the most it needs.

## Gradients

Gradients stay within one hue family: **Mint wash**, **Dusk**, **Morning**, **Glow**. They're optional; plain paper is the default. One gradient section per page at most, and never mint blended into violet.

## Layout and spacing

- 8px rhythm (`space-1` … `space-10`). Section padding `space-9` desktop / `space-8` mobile. Card padding `space-6` / `space-5`.
- Text columns cap at ~680px. Leave room beside important text for margin notes on wide screens; on mobile, notes drop inline below the paragraph they annotate.
- Radii: `radius-md` buttons, `radius-lg` cards and photos, `radius-pill` tags. No sharp corners; the emblem has none.

## Depth

- `shadow-soft` is the default lift for cards.
- `shadow-sticker` (hard 4px offset, no blur, like the emblem's die-cut outline) marks the one or two things per screen that matter most: primary buttons on hover, a featured card.
- No glassmorphism, no blurred glows on Paper.

## Imagery and iconography

- **Photography:** real, warm, candid. Joe at work, notebooks, pencils, handwritten pages, a whiteboard mid-session. Natural light. No stock handshakes, no glowing-brain AI art.
- **Scans of real handwriting** (journal pages, interview notes, edited drafts) are on-brand and encouraged, especially for process and case-study content. Blur anything confidential.
- **Icons:** simple 2px-stroke line icons with round caps and joins, in `accent` (Lucide or Phosphor "regular" both match). No filled or multicolour sets, no emoji as icons.
- **Client logos:** single colour, `ink-muted`, equal visual weight.

## Motion

Small and physical. Buttons lift 2px into their sticker shadow on hover (120ms), arrows nudge 3px. Nothing bounces, nothing autoplays, patterns never move. Respect `prefers-reduced-motion`.

## Building with it

Load the fonts in `project/fonts/`, `project/tokens.css` for the variables, and `project/components/bundle.css` for the `.jm-*` classes. Components are static HTML and CSS (no JS bundle); copy markup from each component's preview. The **Examples** group shows the system applied with sample copy. Those are illustrations, not page templates. The emblem (`assets/Logos/emblem.svg`) and pattern tiles are in `assets/Logos` and `assets/Patterns`.
