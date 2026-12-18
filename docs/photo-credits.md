# Vehicle photo credits

Real photos under licences that allow commercial use and changes. The licence of each was checked on its source
page on 18 December 2026; for the two that come from YouTube videos, the licence was also checked on the video page.
The same details are shown to visitors under "Photo credits" on `/fleet/` and come from `imageCredit` in
`content/fleet.json`. Keep both in step, and remove a credit only when its photo is replaced.

All files are 1200 x 750 WebP in `public/images/fleet/`. CC BY-SA photos, with the edits below, stay under the same
CC BY-SA licence.

| File | Vehicle shown | Author | Licence | Source | Changes made |
|---|---|---|---|---|---|
| `hatchback.webp` | Maruti Suzuki WagonR VXi (O), 2020, India | Riding Hub | [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/) | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:2020_Maruti_Suzuki_Wagon_R_VXi_%28O%29_%28India%29_front_view.png), from [this video](https://www.youtube.com/watch?v=5i3gCbwDXHM) | Cropped and resized |
| `sedan.webp` | Maruti Suzuki Dzire VXi, 2017 generation, India | Biswarup Ganguly | [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/) | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Maruti_Suzuki_Dzire_VXi_VVT_-_Subcompact_Car_-_Kolkata_2018-01-17_7574.JPG) | Cropped and resized; number plate blurred; delivery ribbons and windscreen notices removed |
| `ertiga.webp` | Maruti Suzuki Ertiga LXi, 2022, India | Ramakrishna Mission Vidyapith | [Public domain](https://creativecommons.org/publicdomain/mark/1.0/) | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:2022_Maruti_Suzuki_Ertiga_LXi.jpg), from [this Flickr photo](https://www.flickr.com/photos/rkmvidyapith/52753337808/) | Cropped and resized; sponsor banner on the bonnet removed |
| `kia-carens.webp` | Kia Carens 1.4 Luxury Plus, 2022, India | Kannada DriveSpark | [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/) | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:2022_Kia_Carens_1.4_Luxury_Plus_%28India%29_front_view_02.jpg), from [this video](https://www.youtube.com/watch?v=XinCkOAI-0M) | Cropped and resized; number plate blurred |
| `innova-crysta.webp` | Toyota Innova Crysta 2.4 Z, 2016, India | Premnath Kudva | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Toyota_Innova_Crysta_2.4_Z_front_right.jpg) | Cropped and resized; number plate blurred |
| `innova-hycross.webp` | Toyota Innova Zenix 2.0 Q HEV (same car as the Innova Hycross hybrid), Philippines | Ethan Llamas | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Toyota_Zenix_MAGH10_2.0_Q_HEV_Platinum_White_Pearl_Mica_03.jpg) | Cropped and resized; windscreen sticker blurred. Photographed abroad, where this car is sold as the Innova Zenix |
| `tempo-traveller.webp` | Force Traveller (3350 mm wheelbase), India | वंपायर and Mr.choppers | [CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0/) | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Force_Traveller_Luxury.jpg), from [this Flickr photo](https://www.flickr.com/photos/c0t0s0d0/4649554159/) | Cropped and resized; number plates blurred; colours toned down |

Retouching was done with ordinary filters (crop, blur, and filling small areas from the surrounding colour). No AI
tools were used.

## Still an illustration

**Force Urbania** (`urbania.svg`): no photo with a suitable licence was found on Wikimedia Commons, Unsplash or Pexels.
Two that were once on Commons were deleted there as copyright violations, so do not use copies of them.

## Using your own photos

Photos of your own vehicles are the best choice. Save each one as a 1200 x 750 `.webp` in `public/images/fleet/`, set
`image` and `imageAlt` in `content/fleet.json`, then delete that vehicle's `imageCredit` and its row above.
