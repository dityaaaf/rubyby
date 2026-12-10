# Project memory

## Product intent & audience

- One-page romantic proposal website ("confess") asking "Ruby" to become the user's girlfriend.
- Audience: a single viewer — Ruby. Personal, emotional, playful; not a public product.
- Page flow:
  1. Envelope intro: "for ruby" title, "click to open".
  2. Confession page: long personal confession revealed in animated segments; key-shaped button to continue.
  3. Question page: "Will you be mine" with "Iya, mau" and the runaway "Enggak" button (final label cycles to "Gamauu 🥺").
  4. Celebration finale: photo collage of Ruby with heart decorations plus closing text.
- Back-navigation: arrow button top-left on every page after the envelope.
- Answer persistence via Supabase (Iya/Enggak); guestbook UI removed.

## Brand personality & voice

- Warm, romantic, playful, informal — casual tone matching the user's speech; humor defuses tension (runaway button).
- Voice notes: user refers to himself as "aku" (not "gua") in on-site copy.
- Copy language direction: confession and finale are now in English (user supplied Indonesian source text and asked for translation to English).
  - Confession (English): opens with Ruby knowing he struggles to communicate feelings and isn't very romantic; he's pushing out of his comfort zone; he loves her and wants a more serious stage; he likes talkative people for clear communication and problem-solving; he's noticed she picks up on small cues (like when he's angry); closes asking her to be ready for an official relationship.
  - Finale text: "makasih by, labyu" (kept casual, not translated to formal English).

## Visual design & UX direction

- Concept: "digital love letter" — sequential storytelling through distinct screens.
- Envelope with heart wax seal (tap to open); heart motif for seals/logos; italic stylized title font for intro.
- Confession page: message segments appear one by one with entrance animations; lucide key icon styled as a button to advance.
- Finale: three-photo romantic collage with heart accents; specific photo order matters to the user — middle frame = first photo he sent, right frame = second photo he sent, left frame unchanged.
- No decorative line/dash elements anywhere; no stars, no card grids or forms on finale. Keep existing backgrounds; favor minimal, personal imagery.
- Tailwind + lucide-react per project stack.

## Decisions, constraints & rationale

- Stack: Vite + React (JSX), Tailwind, lucide-react only — no extra UI packages (per `.bolt/prompt`); modules imported via `@/` alias.
- Single main file contains the whole experience so content edits stay simple.
- User iterates heavily on copy and photo placement in the finale; treat photos as specific user-supplied assets with designated frame positions.
- Supabase: table records the partner's answer; message persistence moot since guestbook was removed.

## Open questions & assumptions

- Supabase frontend credentials not populated in preview; answer saving unverified — confirm and fix.
- "Iya, mau" / runaway "Enggak" button labels still Indonesian while confession/finale copy is English — confirm if user wants consistency.
- Confession text and photo-to-frame assignments treated as final, not placeholder.
- Exact finale styling for the new "makasih by, labyu" text assumed to match prior "Thank you, Ruby" treatment.