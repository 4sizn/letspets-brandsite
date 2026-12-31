# Asset provenance

## Brand artwork

- File: `public/assets/playground.webp`; full-resolution original: `design-assets/playground-original.png`.
- Created with the built-in ImageGen tool on 2026-09-21, then converted to WebP for delivery.
- Source reference: `reference/hidee-desktop-hero.png`, used for composition only.
- This is original abstract brand imagery, not a service screenshot, product mockup, or claim of a shipped product.

### Final generation prompt

Create a single original 3D brand illustration asset for letspets, an independent one-person digital creative studio that makes playful apps and games. This is brand artwork, NOT a product screenshot, NOT a website mockup. Use the attached reference only for its edge-framing composition and blue sky negative space, do NOT copy its people, masks, branding, text, or UI. Landscape 3:2 or 16:10, high resolution. A rich soft periwinkle blue sky (#829bbd around the center) with tactile playful abstract sculptures leaning in from the edges, as if seen from below inside a world of curiosity. Upper left: a huge soft mint green inflated looping arch with subtle rubber seams entering from the frame. Upper right: a glossy chrome curving tube catching blue reflections, a small butter-yellow ball near it. Lower left: warm apricot orange pleated/ribbed rubber spring partly cropped. Lower right: lilac inflated smooth sculptural star with rounded tips, partly cropped. Bottom middle: a tiny soft cloud far below, keep it understated. Sophisticated editorial 3D rendering, materials with subtle realistic texture, warm direct sunlight, ambient occlusion, gentle film grain, playful and premium rather than children toy advertising. Keep the central 46% width and top-to-bottom 65% area mostly open calm blue for white website typography overlay. Objects at edges large and boldly cropped, depth and floating feeling. No text, no letters, no wordmarks, no logo, no phone, no device, no interface, no people, no animals. Original artwork only.

## Fonts

Self-hosted Google Fonts: Hubot Sans (400–700) and Instrument Serif (regular/italic). Instrument Serif substitutes the reference's MADE Mellow font; Korean falls back to the device's Korean sans-serif. The serif/sans contrast, palette and spacing rhythm preserve the reference direction. Source CSS: https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Hubot+Sans:wght@400;500;600;700&display=swap

## Controls

- `arrow-left.svg`: https://framerusercontent.com/images/6tTbkXggWgQCAJ4DO2QEdXXmgM.svg?arrow=left
- `arrow-right.svg`: https://framerusercontent.com/images/11KSGbIZoRSg4pjdnUoif6MKHI.svg?arrow=right
- Arrow viewBoxes were normalized around their unchanged source paths for legibility at small sizes.
- Menu lines and wordmark are native HTML/CSS; the letspets text identity preserves the current brand name.
- Favicon: original simple typographic l. monogram.

No Hidee logos, people, mask illustrations, app screenshots, or video were reused in the brand site. No unfinished letspets service images are included.

## September 21 project migration

- `public/assets/projects/*`: existing project gallery captures from `4sizn/lotus-brandsite`, commit `07cebda` (the live site's current source). These are existing app captures/presentations, not newly captured screenshots. Their existing app UI and framing are preserved; the website adds colored editorial cards around them.
- Project facts, notes, studio text, and privacy policy were migrated from the same commit. No new store availability is implied.
- Related repositories inspected: `4sizn/phoneswing-golf`, `4sizn/gardeneel-desktop`, `4sizn/lonely-candle`, `4sizn/ios-screenshot-manager`; existing local `quadra_glass_camera` and `cloud-minesweeper`.
- The installed Moa simulator app launched successfully. Native screenshot capture was blocked by missing Computer Use permissions. No fresh native capture is claimed. Godot 4.7.2 imported Swing Golf successfully; the native UI capture blocker prevented a new visual session.
- `public/app-ads.txt` is the existing public record retrieved from `https://www.letspets.co.kr/app-ads.txt`; it is not a newly generated publisher ID.

## October 20 addition: letspets:강아지장난감

- `public/assets/projects/letspets-home.png`, `letspets-fever.png`, `letspets-dex.png`: raw iPad App Store captures (2732×2048, Korean UI) from the `4sizn/letspets-touch-game` repository's `appstore/screens-ipad/` (`1-01_start`, `2-11_fever`, `5-20_dex`), resized to 1200×900. No framing or edits; no invented screens.
- The app is in App Store review (1.0 build 2, submitted 2026-10-20), so the project page carries no store link.

## December 31 update: Swing Golf

- `public/assets/projects/golf-{flight,challenge,courses,putt}-{ko,en}.webp`: real game captures from an automated desktop playthrough of the game. Cropped to the top 1310 of 1712 pixels because the lower part shows a desktop-only shot button and the version number. No other edits.
- `golf-share.png`: link preview image, cropped from the same Coral Isle capture.
- `golf-aim.png` is still used by the home card and the challenge link page.
