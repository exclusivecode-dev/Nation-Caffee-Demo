#!/bin/bash
# Coffee Nation — concept imagery generation (consistent warm editorial style)
# All images are AI-generated CONCEPT imagery for the design proposal.
# They must be replaced with Coffee Nation's official photography before any
# production use. Documented in src/content/images.ts.

OUT=/home/z/my-project/public/images
mkdir -p "$OUT"

STYLE="warm editorial specialty coffee photography, soft natural window light, warm wood tones, muted earthy palette of cream brown and caramel, subtle film grain, shallow depth of field, cozy authentic cafe atmosphere, photorealistic, high quality, detailed, no text, no logos, no watermarks"

gen() {
  local name="$1"; local size="$2"; local prompt="$3"
  if [ -s "$OUT/$name" ]; then echo "SKIP $name"; return; fi
  for attempt in 1 2 3 4; do
    if z-ai image -p "$prompt, $STYLE" -o "$OUT/$name" -s "$size" >/dev/null 2>&1 && [ -s "$OUT/$name" ]; then
      echo "OK  $name (attempt $attempt)"; sleep 4; return
    fi
    echo "RETRY $name (attempt $attempt failed)"; sleep $((attempt * 12))
  done
  echo "FAIL $name"
}

gen hero.jpg 1440x768 "cinematic barista hands pulling a rich espresso shot from a classic chrome espresso machine into a small ceramic cup, dark moody cafe counter, steam and warm backlight, dark brown espresso tones"
gen beans-macro.jpg 1440x768 "extreme close-up macro texture of glossy dark roasted coffee beans filling the whole frame, rich brown tones, soft directional light"
gen brew-pourover.jpg 864x1152 "barista slowly pouring a thin stream of hot water from a gooseneck kettle into a ceramic pour over dripper, blooming coffee, glass server below, warm side light on wooden brew bar"
gen roast-drum.jpg 1344x768 "coffee beans tumbling in the open drum of a vintage copper and steel coffee roaster, warm amber glow, light smoke, artisan roastery workshop"
gen hands-beans.jpg 864x1152 "hands cupping freshly roasted coffee beans above a wooden scoop on a rustic wooden table, scattered beans, warm window light"
gen bag-kraft.jpg 1024x1024 "plain unbranded kraft paper coffee bag with a folded top standing on a wooden counter next to a small pile of coffee beans and a brass scoop, minimal composition, warm cream background"
gen space-main.jpg 1344x768 "cozy specialty coffee shop interior with warm wooden tables, deep bookshelves full of books, hanging green plants, soft daylight through large windows, intimate atmosphere"
gen space-detail.jpg 1152x864 "open book, ceramic cup of cappuccino and small vase with dried flowers on a wooden cafe table beside a window seat with cushions, warm afternoon light, green plants blurred in background"
gen community.jpg 1344x768 "young people reading books and working on laptops at shared wooden tables in a warm cozy cafe with plants and bookshelves, candid relaxed atmosphere, soft daylight"
gen tonic.jpg 864x1152 "tall glass of iced coffee tonic with clear layers, ice cubes, a slice of dried citrus and rosemary sprig on a dark wooden bar counter, dramatic side light, dark moody background"
gen latte-art.jpg 1024x1024 "top down view of a white ceramic cup with beautiful rosetta latte art on a wooden table next to a linen napkin, warm soft light"
gen cupping.jpg 1344x768 "coffee cupping table with rows of small glass bowls of brewed coffee, metal cupping spoons and tasting notes cards on a wooden table, warm workshop light, hands of people tasting in background"
gen espresso-extract.jpg 864x1152 "close up of espresso streaming from a bottomless portafilter into a small glass, golden crema, dark cafe background with warm bokeh lights"
gen grinder.jpg 1152x864 "close up of a precision burr coffee grinder dispensing fresh ground coffee into a portafilter on a wooden counter, scattered grounds, warm ambient cafe light"
echo "ALL DONE"
