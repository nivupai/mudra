# Reference photo shot list

Goal: one consistent, clearly correct set of reference photos for every hasta,
replacing the mixed green-screen dataset images. 54 entries in total: 30 single
(the 28 Asamyuta hastas, with Katakamukha's three variants) and 24 double.
Samdamsha, Dola, Utsanga and Avahittha currently have no photos at all.

## Setup (same for every shot)

- **Background:** plain, matte, one colour that contrasts with skin
  (a dark maroon or charcoal cloth works well with the site's colours). No green screen.
- **Light:** soft daylight from one side, or a lamp bounced off a wall. No harsh shadows
  across the fingers.
- **Framing:** square crop, hand(s) filling about 70% of the frame, wrist visible.
  The script crops to a centred square, so keep the hand centred.
- **Angle:** camera at hand height, facing the palm (or the side that shows the
  finger positions best). Same distance every time.
- **Hands:** same person, no rings or bangles that hide fingers, nails clean.
- **Shots per hasta:** 3. Front view first (this becomes the card image), then a
  three-quarter view, then a performance view (hasta held as it is used in dance).

## Naming

```
my-photos/
  pathaka/      1-front.jpg  2-angle.jpg  3-performance.jpg
  tripathaka/   1-front.jpg  2-angle.jpg  3-performance.jpg
  ...
```

Folder names must match the slugs below. Then run:

```
python3 scripts/process_mudra_photos.py my-photos
```

## Checklist

### Asamyuta (single hand)
- [ ] pathaka
- [ ] tripathaka
- [ ] ardhapathaka
- [ ] katrimukha
- [ ] mayura
- [ ] ardhachandran
- [ ] aralam
- [ ] shukatundam
- [ ] mushti
- [ ] sikharam
- [ ] kapith
- [ ] katakamukha-1
- [ ] katakamukha-2
- [ ] katakamukha-3
- [ ] suchi
- [ ] chandrakala
- [ ] padmakosha
- [ ] sarpasirsha
- [ ] mrigasirsha
- [ ] simhamukham
- [ ] kangulam
- [ ] alapadmam
- [ ] chaturam
- [ ] bramaram
- [ ] hamsasyam
- [ ] hamsapaksha (check: current dataset photos are hard to read)
- [ ] samdamsha (no photos yet; consider a 2-frame open/close pair)
- [ ] mukulam
- [ ] tamarachudam
- [ ] trishulam (check: current dataset photos are hard to read)

### Samyuta (double hand)
- [ ] anjali
- [ ] kapotham
- [ ] karkatta
- [ ] swastikam
- [ ] dola (no photos yet; needs a wider, standing shot)
- [ ] pushpaputa
- [ ] utsanga (no photos yet; needs a chest-level shot)
- [ ] shivalinga
- [ ] katakavardhana
- [ ] kartariswastika
- [ ] sakata
- [ ] shanka
- [ ] chakra
- [ ] samputa
- [ ] pasha
- [ ] kilaka
- [ ] matsya
- [ ] kurma
- [ ] varaha
- [ ] garuda
- [ ] nagabandha
- [ ] khatva
- [ ] berunda
- [ ] avahittha (no photos yet; chest-level shot)

## Head, eye and neck movements

These are movements, so short looping clips (2-3 s, muted MP4 or WebP) will teach
them far better than stills. If you shoot them, use the same background, frame
head-and-shoulders, and name them by the names in `src/data/abhinaya.js`.
The Abhinaya page doesn't show media yet; adding a `media` field per item is the
next step once clips exist.
