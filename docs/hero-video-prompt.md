# Scroll video — reference analysis + Google Flow prompt (3D animation style)

## 1. Reference site (Triport Logistics) — what it actually does

- **Hero is not a video.** It is a live WebGL 3D scene on a `<canvas>` (low-poly van driving through a toy-like
  town, headlight beams, green pins on the route). A dark scrim sits over it, headline + CTA on top.
- **Stack:** GSAP 3.12 + ScrollTrigger + Lenis smooth scroll.
- **Scroll effects:** hero text drifts up and fades; statement paragraph lights up word by word; sticky story
  (pinned image + numbered steps); pinned Services section with tabs; cards rise in with a small rotate.

## 2. Our version (Sakshi Taxi Service)

A **stylized 3D animated journey** (clean, toy-like, low-poly — NOT realistic) that the user drives with the
scroll: Ludhiana city → Punjab highway → Himachal mountains → airport at sunset.

Implementation after you share the video:
1. Convert to ~150–200 WebP frames (desktop 1920px + mobile 1080px) with ffmpeg.
2. Pinned hero `<canvas>`; GSAP ScrollTrigger maps scroll → frame (smooth on iPhone too).
3. 4 text chapters on top, one per shot. Lenis smooth scroll, poster frame for fast load, static image for
   reduced-motion users.

| Shot | Scroll part | Text chapter on top |
|---|---|---|
| 1. City | 0–25% (hero) | "Outstation taxi from Ludhiana" + Book button |
| 2. Highway | 25–50% | One-way & round trips, clean AC cars |
| 3. Mountains | 50–75% | Shimla, Manali, Dharamshala, Amritsar… |
| 4. Airport sunset | 75–100% | Airport transfers + "Book on WhatsApp" |

## 3. Google Flow — how to generate

- Model: Veo (highest quality). **16:9**, 1080p. Later a **9:16** version for mobile.
- **4 clips × 8 s.** Make shot 1, then use **Extend / frames-to-video** from the last frame for shots 2, 3, 4
  → one continuous 32 s journey, no cuts.
- Audio off. Generate 2–4 variants per shot, keep the steadiest one with the same car.
- Tip: if the car keeps changing, first generate ONE still image of the car (prompt below), then use it as the
  **ingredient / reference image** in every shot.

### Style + rules block (paste at the end of EVERY shot)

```
Style: stylized 3D animation, clean low-poly / soft clay look like a premium mobile-game or Pixar-style
miniature world, smooth simple shapes, soft global illumination, gentle ambient occlusion, matte materials,
tilt-shift miniature feel. NOT photorealistic, no real people, no film grain.
Colour palette: warm mustard yellow (#F4B400), deep charcoal asphalt (#17191E), soft cream (#F6F0E2), fresh
greens, sky blue, small orange accents (#FF5A1F). Bright, friendly, premium.
Camera: single continuous shot, no cuts, no transitions, no fades. Smooth steady camera at constant speed,
like a slow drone glide. No shaking, no fast pans, no sudden zoom, almost no motion blur.
No text, no letters, no logos, no number plates, no signboards with writing, no watermark. 16:9, 1080p.
```

### Car reference image (optional, generate first as an image)

```
A cute stylized 3D low-poly taxi car, compact premium sedan, glossy mustard-yellow body (#F4B400) with a black
roof stripe and black wheels, small orange taxi light on the roof, soft rounded shapes, clean matte finish,
three-quarter front view on a plain cream background, soft studio lighting. No text, no logos.
```

### Shot 1 — City morning (hero)

```
High isometric drone view slowly gliding down over a small, tidy miniature North Indian Punjab town in the
morning: low colourful flat-roof houses, a few trees, small shops with blank awnings, a clean charcoal road with
white lane dashes. The same yellow low-poly taxi drives out of the town toward the edge, where bright yellow
mustard fields begin. The camera ends low and behind the taxi, following it onto the open road.
[+ style + rules block]
```

### Shot 2 — Highway (extend from shot 1's last frame)

```
Continue the same shot: the same yellow low-poly taxi cruises steadily on a wide, smooth charcoal highway with
white lane dashes, through bright yellow mustard fields and green wheat fields, rows of rounded low-poly trees,
a few tiny trucks far away, soft white clouds. The camera slowly rises and moves to a side three-quarter view,
keeping the taxi in the lower-middle of the frame.
[+ style + rules block]
```

### Shot 3 — Mountains (extend from shot 2's last frame)

```
Continue the same journey: the road climbs into stylized low-poly Himalayan hills, layered blue-green mountains,
cone-shaped pine trees, puffy clouds below the road, a yellow-and-black striped safety barrier on the curves.
The same yellow taxi drives around a wide hairpin bend while the camera rises smoothly above it, revealing the
valley.
[+ style + rules block]
```

### Shot 4 — Airport sunset (extend from shot 3's last frame)

```
Continue the same shot: the road comes down to a small clean stylized airport at golden sunset, a toy-like
terminal building with blank glass, a tiny airplane taking off softly in the background. The same yellow taxi
pulls up at the drop-off and stops, headlights glowing warm. The camera glides slowly forward and up to a wide,
calm final view of the warm orange-pink sky, holding still for the last two seconds.
[+ style + rules block]
```

### Mobile (9:16) version

Same prompts, add: `Vertical 9:16 framing, taxi kept in the lower third of the frame, empty sky at the top for
text.`

### Checklist before sending me the files

- Same yellow taxi in all 4 clips.
- Looks like a clean 3D animation, not realistic.
- No visible text, logos or number plates.
- Camera never jumps between clips.
- Send the full-quality MP4 downloads (not screen recordings).
