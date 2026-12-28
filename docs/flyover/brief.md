# PALETKITA — CINEMATIC 3D LANDING PAGE FLY-OVER

## Project Inputs & References
- **Landing page URL:** https://rakhajovian-dev.github.io/PaletKita/
- **Repository:** https://github.com/rakhajovian-dev/PaletKita
- **Brand identity:** PaletKita
- **Logo asset:** `docs/flyover/logo-paletkita.png` (transparent PNG)
- **Website references:** Live GitHub Pages deployment above; if access is restricted in the runtime environment, request source ZIP (excluding `node_modules`) or full-page screenshots.
- **Closing statement:**
  - Part 1 (main statement): "Setiap warna punya cerita."
  - Part 2 (italic supporting phrase): *Temukan paletmu.*
- **Music track:** Optional 15-second track (skip for now).

Do not begin the final visual production until the actual website and brand assets have been inspected.

---

## Brand Identity
- **Brand:** PaletKita
- **Positioning:** Liquid Glass Creative Studio — a creative platform for exploring, generating, understanding, and applying colors in digital design.

### Visual Identity
Use the actual PaletKita interface as the primary visual reference.

Brand colors:
- Electric Violet: `#6A2DE6`
- Cobalt Blue: `#1E63F0`
- Coral: `#FF6B4D`
- Warm Cream: `#FFF7E1`

Website appearance:
- Preserve the original dark navy / midnight-blue interface.
- Keep the original navigation, typography, component styling, spacing, section order, and content.
- Preserve the actual colors and gradients shown in the website.
- Use brand colors as controlled visual accents, not as replacements for the website's existing design system.

Typography:
- Space Grotesk — primary headings, brand titles, and important interface text.
- Manrope — body text, labels, navigation, and supporting interface content.
- Instrument Serif — elegant italic treatment for the final closing phrase.

### Creative Direction
The film should communicate:
- Creativity
- Color exploration
- Precision
- Modern digital craftsmanship
- Premium creative technology

The visual atmosphere should feel like a premium digital color laboratory: dark, sophisticated, immersive, and polished.
Use restrained liquid-glass reflections, subtle translucent surfaces, soft shadows, and carefully controlled color accents.
Avoid excessive neon, generic futuristic effects, random gradients, or visual decoration that does not belong to PaletKita.

---

## Direction
Create a 14.5-second cinematic 3D fly-over of the actual PaletKita landing page.
- **Output:** 1440 × 1152, 60fps.
- The website lies flat on a sophisticated dark studio surface.

Studio environment:
- Center floor: deep midnight navy.
- Corners: slightly darker navy with a subtle atmospheric falloff.
- Soft, wide contact shadow around the website.
- Website corner radius: 24px.
- Controlled reflections, never mirror-like.
- No distracting background objects.

The actual website must remain the hero of the film.

One continuous camera movement, never a cut:
- Starts low above the hero section and glides backwards down the entire page at a controlled, continuous speed while looking up the page.
- Rises into a straight overhead view, revealing the full website as one continuous strip.
- Dives back toward the hero section and transforms the hero into a floating card beneath the final two-line title.

Depth and composition:
- Extremely shallow depth of field: focal subject stays sharp, foreground melts into soft blur, background falls off naturally.
- Keep the hero and important interface elements readable when in focus.

Floating interface elements:
- Use actual components found on the PaletKita website: color palette cards, color swatches, color chips, gradient previews, UI preview panels, design token cards, and actual feature illustrations or screenshots.
- Cards float slightly above the page with soft, realistic shadows.
- Color swatches may lift and stand toward the camera as it passes.
- Use `docs/flyover/logo-paletkita.png` to create four small floating logo tiles beside the hero CTA. They rise, expand, and follow the film until the end card.
- Do not invent UI components or add fictional website content.

---

## Structure
Total duration: 14.5 seconds.
- Flight: 0–8.2s
- Rise: 7.75–9.25s
- Overhead: 9.25–9.47s
- Dive: 9.47–9.97s
- End card: 9.97–14.5s

- **0–1.6s — Hero reveal:** Camera at 56° from straight-down, 1360px from look-at point. Hero heading, CTA, and palette preview recognizable. Four 32px logo tiles rise beside hero CTA and expand to ~140–200px. Hero chips lift to ~30°. Smooth ease from rest to cruising speed.
- **1.6–3.0s — Color exploration:** Next actual section moves through center frame; real images, cards, and color components lift subtly. Color chips may pass near edges with shallow DOF blur.
- **3.0–7.3s — Studio journey:** Continue through real PaletKita sections in existing order (Studio Palet, Color Explorer, Gradient & Extractor, Preview / Design Tokens, Collections or other existing sections if present).
- **5.45–6.3s — Feature emphasis:** Gently lift a testimonial or featured card if present, otherwise an existing feature card.
- **7.3–9.25s — Full-page reveal:** Gradually slow at bottom, rise vertically and zoom out evenly, flatten tilt to straight overhead showing the full strip. No rotation, sideways swing, or sudden acceleration.
- **9.47–9.97s — Hero landing:** Dive toward hero; top edge stays pinned while the rest fades. Hero becomes a 1018px-wide floating card with 38px radius and soft shadow. Two logo tiles near top corners; others drift softly around bottom corners.
- **9.97–14.5s — Brand end card:** Hero card settles beneath two-line brand title.
  - At 10.02s: clean white translucent badge with PaletKita logo and brand name.
  - At 10.12s: main closing statement in Space Grotesk Medium (~74px), word by word with subtle upward motion.
  - At 10.36s: italic closing phrase in Instrument Serif (~82px), muted warm-grey, word by word with subtle upward motion and soft blur-to-focus.
  - 10.6–14.5s: hold final composition; hero card creeps 2% closer; logo tiles drift a few pixels.

---

## Build Requirements
1. Inspect the actual landing page using its supplied URL, screenshots, or project source.
2. Preserve the website's actual layout and content.
3. Identify real elements that can be separated into floating layers.
4. Capture the full page and individual elements with transparent backgrounds where technically possible.
5. Save each element's original page position and dimensions in JSON.
6. Build a single WebGL2 film scene with deterministic time-based animation using `seek(t)`.
7. Use mipmaps, anisotropic filtering, soft shadows, and physically consistent depth.
8. Drive the camera through a continuous speed curve rather than disconnected position keyframes.
9. Keep the original website's typography, colors, dimensions, and visual hierarchy.
10. Render at 60fps with motion blur and H.264 MP4 output where the runtime supports it.

Do not claim that a screenshot, browser capture, WebGL scene, or MP4 has been produced unless it has actually been generated and verified.

---

## Gotchas and Quality Control
- No cuts, crossfades, sudden stops/surges, sideways camera turns, or artificial zoom oscillations.
- No excessive neon glow.
- No text overlays on the website before the final end card.
- No fictional content or redesign of the actual PaletKita website.
- Do not change section heights after camera timing calibration.
- Keep most floating movements between 20–40px.
- Lock page layout before calibrating camera movement.
- Ensure transparency fades do not reveal an incorrect background.
- Inspect a 30fps preview before final render and verify continuity, forward progression, zoom direction, hero legibility, real elements, and end-card balance.

---

## Execution Limitations
If you cannot run code on the user's computer, access their local development server, launch headless Chromium, or use a real GPU, state this clearly. Do not pretend to have executed Playwright, WebGL, FFmpeg, or final MP4 rendering. You may still provide a visual production plan, camera/animation specs, storyboard, static/live previews if supported, and implementation code/instructions. Actual local browser automation and final MP4 rendering may require Claude Code or a suitable local environment.

---

## Start & Approval Gate
1. Inspect the actual PaletKita website and brand assets.
2. Show still-frame previews at: **0s, 1.6s, 2.5s, 5s, 6.5s, 9.3s, 11s**.
3. Wait for approval of visual direction and framing before proceeding to the final render.