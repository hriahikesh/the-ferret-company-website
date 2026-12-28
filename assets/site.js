/* THE FERRET COMPANY — site script (consolidated from index.html, order preserved) */
/* Product photos live in assets/ next to this file — upload both together */
var IMG={};
["tee-abstract-face-beige","tee-abstract-face-maroon","tee-abstract-face-olive","tee-abstract-face-sage","tee-abstract-face-white","tee-abstract-face","tee-alpine-travel-beige","tee-alpine-travel-maroon","tee-alpine-travel-olive","tee-alpine-travel-sage","tee-alpine-travel-white","tee-alpine-travel","tee-cat-detail-beige","tee-cat-detail-maroon","tee-cat-detail-olive","tee-cat-detail-sage","tee-cat-detail-white","tee-cat-detail","tee-cat-sidecar-beige","tee-cat-sidecar-maroon","tee-cat-sidecar-olive","tee-cat-sidecar-sage","tee-cat-sidecar-white","tee-cat-sidecar","tee-front-beige","tee-front-maroon","tee-front-olive","tee-front-sage","tee-front-white","tee-front","tee-geometric-tiger-beige","tee-geometric-tiger-maroon","tee-geometric-tiger-olive","tee-geometric-tiger-sage","tee-geometric-tiger-white","tee-geometric-tiger","tee-geometry-astronaut-beige","tee-geometry-astronaut-maroon","tee-geometry-astronaut-olive","tee-geometry-astronaut-sage","tee-geometry-astronaut-white","tee-geometry-astronaut","tee-geometry-butterfly-beige","tee-geometry-butterfly-maroon","tee-geometry-butterfly-olive","tee-geometry-butterfly-sage","tee-geometry-butterfly-white","tee-geometry-butterfly","tee-geometry-meditation-beige","tee-geometry-meditation-maroon","tee-geometry-meditation-olive","tee-geometry-meditation-sage","tee-geometry-meditation-white","tee-geometry-meditation","tee-geometry-owl-beige","tee-geometry-owl-maroon","tee-geometry-owl-olive","tee-geometry-owl-sage","tee-geometry-owl-white","tee-geometry-owl","tee-geometry-ribcage-beige","tee-geometry-ribcage-maroon","tee-geometry-ribcage-olive","tee-geometry-ribcage-sage","tee-geometry-ribcage-white","tee-geometry-ribcage","tee-geometry-snake-beige","tee-geometry-snake-maroon","tee-geometry-snake-olive","tee-geometry-snake-sage","tee-geometry-snake-white","tee-geometry-snake","tee-geometry-temple-beige","tee-geometry-temple-maroon","tee-geometry-temple-olive","tee-geometry-temple-sage","tee-geometry-temple-white","tee-geometry-temple","tee-geometry-tiger-beige","tee-geometry-tiger-maroon","tee-geometry-tiger-olive","tee-geometry-tiger-sage","tee-geometry-tiger-white","tee-geometry-tiger","tee-geometry-wave-beige","tee-geometry-wave-maroon","tee-geometry-wave-olive","tee-geometry-wave-sage","tee-geometry-wave-white","tee-geometry-wave","tee-moon-phases-beige","tee-moon-phases-maroon","tee-moon-phases-olive","tee-moon-phases-sage","tee-moon-phases-white","tee-moon-phases","tee-pet-biker-beige","tee-pet-biker-maroon","tee-pet-biker-olive","tee-pet-biker-sage","tee-pet-biker-white","tee-pet-biker","tee-retro-sunset-wave-beige","tee-retro-sunset-wave-maroon","tee-retro-sunset-wave-olive","tee-retro-sunset-wave-sage","tee-retro-sunset-wave-white","tee-retro-sunset-wave","tee-sacred-geometry-colour-beige","tee-sacred-geometry-colour-maroon","tee-sacred-geometry-colour-olive","tee-sacred-geometry-colour-sage","tee-sacred-geometry-colour-white","tee-sacred-geometry-colour","tee-samurai-ink-beige","tee-samurai-ink-maroon","tee-samurai-ink-olive","tee-samurai-ink-sage","tee-samurai-ink-white","tee-samurai-ink","tee-samurai-sample-beige","tee-samurai-sample-maroon","tee-samurai-sample-olive","tee-samurai-sample-sage","tee-samurai-sample-white","tee-samurai-sample","tee-vintage-film-tokyo-beige","tee-vintage-film-tokyo-maroon","tee-vintage-film-tokyo-olive","tee-vintage-film-tokyo-sage","tee-vintage-film-tokyo-white","tee-vintage-film-tokyo","hero-samurai-sample","hero-samurai-sample-white","hero-samurai-sample-beige","hero-samurai-sample-olive","hero-samurai-sample-maroon","hero-samurai-sample-sage","hero-geometric-tiger","hero-geometric-tiger-white","hero-geometric-tiger-beige","hero-geometric-tiger-olive","hero-geometric-tiger-maroon","hero-geometric-tiger-sage","hero-moon-phases","hero-moon-phases-white","hero-moon-phases-beige","hero-moon-phases-olive","hero-moon-phases-maroon","hero-moon-phases-sage","hero-cat-sidecar","hero-cat-sidecar-white","hero-cat-sidecar-beige","hero-cat-sidecar-olive","hero-cat-sidecar-maroon","hero-cat-sidecar-sage","sacred-geometry-colour","vintage-film-tokyo","samurai-ink","geometric-tiger","retro-sunset-wave","moon-phases","abstract-face","alpine-travel","pet-biker","geometry-meditation","geometry-tiger","geometry-owl","geometry-astronaut","geometry-wave","geometry-ribcage","geometry-butterfly","geometry-temple","geometry-snake","samurai-artwork","cat-sidecar","tee-zodiac-aries","tee-zodiac-aries-white","tee-zodiac-aries-beige","tee-zodiac-aries-olive","tee-zodiac-aries-maroon","tee-zodiac-aries-sage","zodiac-aries","tee-zodiac-taurus","tee-zodiac-taurus-white","tee-zodiac-taurus-beige","tee-zodiac-taurus-olive","tee-zodiac-taurus-maroon","tee-zodiac-taurus-sage","zodiac-taurus","tee-zodiac-gemini","tee-zodiac-gemini-white","tee-zodiac-gemini-beige","tee-zodiac-gemini-olive","tee-zodiac-gemini-maroon","tee-zodiac-gemini-sage","zodiac-gemini","tee-zodiac-cancer","tee-zodiac-cancer-white","tee-zodiac-cancer-beige","tee-zodiac-cancer-olive","tee-zodiac-cancer-maroon","tee-zodiac-cancer-sage","zodiac-cancer","tee-zodiac-leo","tee-zodiac-leo-white","tee-zodiac-leo-beige","tee-zodiac-leo-olive","tee-zodiac-leo-maroon","tee-zodiac-leo-sage","zodiac-leo","tee-zodiac-virgo","tee-zodiac-virgo-white","tee-zodiac-virgo-beige","tee-zodiac-virgo-olive","tee-zodiac-virgo-maroon","tee-zodiac-virgo-sage","zodiac-virgo","tee-zodiac-libra","tee-zodiac-libra-white","tee-zodiac-libra-beige","tee-zodiac-libra-olive","tee-zodiac-libra-maroon","tee-zodiac-libra-sage","zodiac-libra","tee-zodiac-scorpio","tee-zodiac-scorpio-white","tee-zodiac-scorpio-beige","tee-zodiac-scorpio-olive","tee-zodiac-scorpio-maroon","tee-zodiac-scorpio-sage","zodiac-scorpio","tee-zodiac-sagittarius","tee-zodiac-sagittarius-white","tee-zodiac-sagittarius-beige","tee-zodiac-sagittarius-olive","tee-zodiac-sagittarius-maroon","tee-zodiac-sagittarius-sage","zodiac-sagittarius","tee-zodiac-capricorn","tee-zodiac-capricorn-white","tee-zodiac-capricorn-beige","tee-zodiac-capricorn-olive","tee-zodiac-capricorn-maroon","tee-zodiac-capricorn-sage","zodiac-capricorn","tee-zodiac-aquarius","tee-zodiac-aquarius-white","tee-zodiac-aquarius-beige","tee-zodiac-aquarius-olive","tee-zodiac-aquarius-maroon","tee-zodiac-aquarius-sage","zodiac-aquarius","tee-zodiac-pisces","tee-zodiac-pisces-white","tee-zodiac-pisces-beige","tee-zodiac-pisces-olive","tee-zodiac-pisces-maroon","tee-zodiac-pisces-sage","zodiac-pisces","tee-zodiac-colour-aries","tee-zodiac-colour-aries-white","tee-zodiac-colour-aries-beige","tee-zodiac-colour-aries-olive","tee-zodiac-colour-aries-maroon","tee-zodiac-colour-aries-sage","zodiac-colour-aries","tee-zodiac-colour-taurus","tee-zodiac-colour-taurus-white","tee-zodiac-colour-taurus-beige","tee-zodiac-colour-taurus-olive","tee-zodiac-colour-taurus-maroon","tee-zodiac-colour-taurus-sage","zodiac-colour-taurus","tee-zodiac-colour-gemini","tee-zodiac-colour-gemini-white","tee-zodiac-colour-gemini-beige","tee-zodiac-colour-gemini-olive","tee-zodiac-colour-gemini-maroon","tee-zodiac-colour-gemini-sage","zodiac-colour-gemini","tee-zodiac-colour-cancer","tee-zodiac-colour-cancer-white","tee-zodiac-colour-cancer-beige","tee-zodiac-colour-cancer-olive","tee-zodiac-colour-cancer-maroon","tee-zodiac-colour-cancer-sage","zodiac-colour-cancer","tee-zodiac-colour-leo","tee-zodiac-colour-leo-white","tee-zodiac-colour-leo-beige","tee-zodiac-colour-leo-olive","tee-zodiac-colour-leo-maroon","tee-zodiac-colour-leo-sage","zodiac-colour-leo","tee-zodiac-colour-virgo","tee-zodiac-colour-virgo-white","tee-zodiac-colour-virgo-beige","tee-zodiac-colour-virgo-olive","tee-zodiac-colour-virgo-maroon","tee-zodiac-colour-virgo-sage","zodiac-colour-virgo","tee-zodiac-colour-capricorn","tee-zodiac-colour-capricorn-white","tee-zodiac-colour-capricorn-beige","tee-zodiac-colour-capricorn-olive","tee-zodiac-colour-capricorn-maroon","tee-zodiac-colour-capricorn-sage","zodiac-colour-capricorn","tee-zodiac-colour-aquarius","tee-zodiac-colour-aquarius-white","tee-zodiac-colour-aquarius-beige","tee-zodiac-colour-aquarius-olive","tee-zodiac-colour-aquarius-maroon","tee-zodiac-colour-aquarius-sage","zodiac-colour-aquarius","tee-zodiac-colour-pisces","tee-zodiac-colour-pisces-white","tee-zodiac-colour-pisces-beige","tee-zodiac-colour-pisces-olive","tee-zodiac-colour-pisces-maroon","tee-zodiac-colour-pisces-sage","zodiac-colour-pisces","tee-zodiac-colour-libra","tee-zodiac-colour-libra-white","tee-zodiac-colour-libra-beige","tee-zodiac-colour-libra-olive","tee-zodiac-colour-libra-maroon","tee-zodiac-colour-libra-sage","zodiac-colour-libra","tee-zodiac-colour-scorpio","tee-zodiac-colour-scorpio-white","tee-zodiac-colour-scorpio-beige","tee-zodiac-colour-scorpio-olive","tee-zodiac-colour-scorpio-maroon","tee-zodiac-colour-scorpio-sage","zodiac-colour-scorpio","tee-zodiac-colour-sagittarius","tee-zodiac-colour-sagittarius-white","tee-zodiac-colour-sagittarius-beige","tee-zodiac-colour-sagittarius-olive","tee-zodiac-colour-sagittarius-maroon","tee-zodiac-colour-sagittarius-sage","zodiac-colour-sagittarius","tee-ferret-gear-eye","tee-ferret-gear-eye-white","tee-ferret-gear-eye-beige","tee-ferret-gear-eye-olive","tee-ferret-gear-eye-maroon","tee-ferret-gear-eye-sage","tee-mechanical-feather","tee-mechanical-feather-white","tee-mechanical-feather-beige","tee-mechanical-feather-olive","tee-mechanical-feather-maroon","tee-mechanical-feather-sage","tee-tiny-robot-balloon","tee-tiny-robot-balloon-white","tee-tiny-robot-balloon-beige","tee-tiny-robot-balloon-olive","tee-tiny-robot-balloon-maroon","tee-tiny-robot-balloon-sage","tee-owl-gear-face","tee-owl-gear-face-white","tee-owl-gear-face-beige","tee-owl-gear-face-olive","tee-owl-gear-face-maroon","tee-owl-gear-face-sage","tee-paper-plane-stars","tee-paper-plane-stars-white","tee-paper-plane-stars-beige","tee-paper-plane-stars-olive","tee-paper-plane-stars-maroon","tee-paper-plane-stars-sage","tee-cat-moon","tee-cat-moon-white","tee-cat-moon-beige","tee-cat-moon-olive","tee-cat-moon-maroon","tee-cat-moon-sage","tee-ferret-burrow-peek","tee-ferret-burrow-peek-white","tee-ferret-burrow-peek-beige","tee-ferret-burrow-peek-olive","tee-ferret-burrow-peek-maroon","tee-ferret-burrow-peek-sage","tee-mountain-tent","tee-mountain-tent-white","tee-mountain-tent-beige","tee-mountain-tent-olive","tee-mountain-tent-maroon","tee-mountain-tent-sage","tee-mechanical-butterfly","tee-mechanical-butterfly-white","tee-mechanical-butterfly-beige","tee-mechanical-butterfly-olive","tee-mechanical-butterfly-maroon","tee-mechanical-butterfly-sage","tee-lighthouse","tee-lighthouse-white","tee-lighthouse-beige","tee-lighthouse-olive","tee-lighthouse-maroon","tee-lighthouse-sage","tee-paper-boat-moon","tee-paper-boat-moon-white","tee-paper-boat-moon-beige","tee-paper-boat-moon-olive","tee-paper-boat-moon-maroon","tee-paper-boat-moon-sage","tee-wave-boat","tee-wave-boat-white","tee-wave-boat-beige","tee-wave-boat-olive","tee-wave-boat-maroon","tee-wave-boat-sage"].forEach(function(k){IMG[k]="assets/"+k+".webp?v=44";});

function icon(n){
  var p={
    menu:'<path d="M4 7h16M4 12h16M4 17h16"/>',
    search:'<circle cx="11" cy="11" r="7"/><path d="m20 20-3.8-3.8"/>',
    user:'<circle cx="12" cy="8" r="4"/><path d="M4.5 20.5a7.5 7.5 0 0 1 15 0"/>',
    bag:'<path d="M5 8h14l-1.2 12.5H6.2L5 8Z"/><path d="M8.5 10.5V6.5a3.5 3.5 0 0 1 7 0v4"/>',
    heart:'<path d="M12 20.5C7 16.5 3.5 13.3 3.5 9.6A4.6 4.6 0 0 1 8.1 5c1.6 0 3 .8 3.9 2A4.7 4.7 0 0 1 15.9 5a4.6 4.6 0 0 1 4.6 4.6c0 3.7-3.5 6.9-8.5 10.9Z"/>',
    close:'<path d="M6 6l12 12M18 6L6 18"/>',
    truck:'<path d="M3 7h11v9H3zM14 10h4l3 3v3h-7z"/><circle cx="7" cy="18" r="1.8"/><circle cx="17" cy="18" r="1.8"/>',
    refresh:'<path d="M20 12a8 8 0 1 1-2.3-5.6M20 3v4h-4"/>',
    shield:'<path d="M12 3.5 5 6v6c0 4.4 3 7.4 7 8.5 4-1.1 7-4.1 7-8.5V6l-7-2.5Z"/><path d="m9 11.5 2.2 2.2L15.5 9.5"/>',
    cash:'<rect x="3" y="6.5" width="18" height="11" rx="2"/><circle cx="12" cy="12" r="2.8"/><path d="M6.5 9.5h.01M17.5 14.5h.01"/>',
    layers:'<path d="m12 4 9 5-9 5-9-5 9-5Z"/><path d="m3 14 9 5 9-5"/>',
    star:'<path d="m12 3.6 2.5 5.2 5.7.8-4.1 4 1 5.7-5.1-2.7-5.1 2.7 1-5.7-4.1-4 5.7-.8L12 3.6Z"/>',
    insta:'<rect x="3.5" y="3.5" width="17" height="17" rx="4.5"/><circle cx="12" cy="12" r="4"/><path d="M17.2 6.8h.01"/>',
    check:'<path d="m4.5 12.5 5 5L19.5 7"/>'
  };
  return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" '
    +'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(p[n]||"")+'</svg>';
}

/* Approved designs only — every photo shows the design on the tee */
var PRODUCTS=[
 {id:"sacred-geometry-colour",price:1299,name:"Sacred Geometry Oversized Tee",cat:"sacred",
  desc:"A meditating figure inside gold, rust and teal geometry. The design that started the whole collection."},
 {id:"vintage-film-tokyo",price:999,name:"Vintage Film Tokyo Oversized Tee",cat:"creative",
  desc:"A candid street frame from Tokyo, 1997 — film borders, warm light, no posing."},
 {id:"samurai-ink",price:1099,name:"Samurai Ink Oversized Tee",cat:"creative",
  desc:"Hand-drawn anime ink, a lone swordsman under a brushed circle. Quiet, sharp, unmistakable."},
 {id:"geometric-tiger",price:1299,name:"Geometric Tiger Oversized Tee",cat:"creative",
  desc:"A tiger built from shards of rust, teal and gold. Wild, but make it geometry."},
 {id:"retro-sunset-wave",price:899,name:"Retro Sunset Wave Oversized Tee",cat:"creative",
  desc:"An '82 sunset over a rolling wave, palms on the side. A postcard you can wear."},
 {id:"moon-phases",price:899,name:"Moon Phases Oversized Tee",cat:"creative",
  desc:"The moon, phase by phase, down the centre of the back. The quietest design in the drop."},
 {id:"abstract-face",price:999,name:"Abstract Face Oversized Tee",cat:"creative",
  desc:"Colour brushwork and dripping paint — a face that refuses to sit still."},
 {id:"alpine-travel",price:899,name:"Alpine Travel Oversized Tee",cat:"creative",
  desc:"A vintage national-park poster: peaks, pines and one still lake. Est. 1972, explore more."},
 {id:"pet-biker",price:899,name:"Pet Biker Oversized Tee",cat:"creative",
  desc:"Helmet on, paws on the handlebar. For riders whose favourite co-pilot has whiskers."},
 {id:"geometry-meditation",price:1099,name:"Meditation Geometry Oversized Tee",cat:"sacred",
  desc:"Fine-line meditation inside concentric sacred circles, chakras drawn down the spine."},
 {id:"geometry-tiger",price:1099,name:"Tiger Geometry Oversized Tee",cat:"sacred",
  desc:"A tiger's face mapped in compass lines and triangles — symmetry with teeth."},
 {id:"geometry-owl",price:999,name:"Owl Geometry Oversized Tee",cat:"sacred",
  desc:"An owl under twin moons, leaves below, every feather measured in fine line."},
 {id:"geometry-astronaut",price:1099,name:"Astronaut Geometry Oversized Tee",cat:"sacred",
  desc:"An astronaut drifting through orbital geometry — planets, moons and one long tether."},
 {id:"geometry-wave",price:999,name:"Wave Geometry Oversized Tee",cat:"sacred",
  desc:"A great wave drawn in contour lines under a rising sun. Calm, then not calm."},
 {id:"geometry-ribcage",price:1299,name:"Ribcage Geometry Oversized Tee",cat:"sacred",
  desc:"Ribs and spine inside a geometric frame — anatomy as architecture."},
 {id:"geometry-butterfly",price:999,name:"Butterfly Geometry Oversized Tee",cat:"sacred",
  desc:"Wings full of eyes and constellations, perfectly mirrored down the middle."},
 {id:"geometry-temple",price:1099,name:"Temple Geometry Oversized Tee",cat:"sacred",
  desc:"A temple at sunrise, rays and steps drawn like a blueprint for devotion."},
 {id:"geometry-snake",price:999,name:"Snake Geometry Oversized Tee",cat:"sacred",
  desc:"A serpent coiled through circles and a crescent moon — old symbol, fine lines."},
 {id:"samurai-sample",price:1299,name:"Samurai Full-Back Oversized Tee",cat:"creative",
  desc:"The samurai at full-back size, edge to edge with no box around the art."},
 {id:"cat-sidecar",price:899,name:"Cat Sidecar Chest-Print Tee",cat:"creative",
  desc:"Goggles on, scarf flying — the cat rides in the sidecar as a small chest print, with the tail mark on the other side."},
 {id:"zodiac-aries",price:999,badge:"Zodiac Line",name:"Aries Zodiac Line Oversized Tee",cat:"zodiac",
  desc:"Mar 21 – Apr 19 · Fire sign. The ram in full spiral horns inside a sacred-geometry wheel — first spark of the zodiac, for people who start things."},
 {id:"zodiac-colour-aries",price:1299,badge:"Premium Colour",name:"Aries Zodiac Premium Colour Oversized Tee",cat:"zodiac",
  desc:"Mar 21 – Apr 19 · Fire sign. The ram in rust and gold, spiral horns inside a navy sacred-geometry medallion — the Premium Colour edition of the first sign."},
 {id:"zodiac-taurus",price:999,badge:"Zodiac Line",name:"Taurus Zodiac Line Oversized Tee",cat:"zodiac",
  desc:"Apr 20 – May 20 · Earth sign. The bull, nose ring and all, calm and immovable inside the wheel — steady hands, stubborn heart."},
 {id:"zodiac-colour-taurus",price:1299,badge:"Premium Colour",name:"Taurus Zodiac Premium Colour Oversized Tee",cat:"zodiac",
  desc:"Apr 20 – May 20 · Earth sign. The bull in olive and bronze with flowers at its feet and a gold nose ring — the Premium Colour edition, calm and immovable."},
 {id:"zodiac-gemini",price:999,badge:"Zodiac Line",name:"Gemini Zodiac Line Oversized Tee",cat:"zodiac",
  desc:"May 21 – Jun 20 · Air sign. Twin faces mirrored in a sea of stars — two minds, one tee, zero boring conversations."},
 {id:"zodiac-colour-gemini",price:1299,badge:"Premium Colour",name:"Gemini Zodiac Premium Colour Oversized Tee",cat:"zodiac",
  desc:"May 21 – Jun 20 · Air sign. Twin profiles in teal and rust, back to back under the stars — the Premium Colour edition for two minds in one tee."},
 {id:"zodiac-cancer",price:999,badge:"Zodiac Line",name:"Cancer Zodiac Line Oversized Tee",cat:"zodiac",
  desc:"Jun 21 – Jul 22 · Water sign. The crab over rolling waves under a crescent moon — home is wherever the shell is."},
 {id:"zodiac-colour-cancer",price:1299,badge:"Premium Colour",name:"Cancer Zodiac Premium Colour Oversized Tee",cat:"zodiac",
  desc:"Jun 21 – Jul 22 · Water sign. The crab in teal and navy over gold waves — the Premium Colour edition, home carried on its back."},
 {id:"zodiac-leo",price:999,badge:"Zodiac Line",name:"Leo Zodiac Line Oversized Tee",cat:"zodiac",
  desc:"Jul 23 – Aug 22 · Fire sign. The lion with a mane like sun rays — walks in like the room was waiting."},
 {id:"zodiac-colour-leo",price:1299,badge:"Premium Colour",name:"Leo Zodiac Premium Colour Oversized Tee",cat:"zodiac",
  desc:"Jul 23 – Aug 22 · Fire sign. The lion in profile, mane in rust, copper and maroon — the Premium Colour edition, walking in like the room was waiting."},
 {id:"zodiac-virgo",price:999,badge:"Zodiac Line",name:"Virgo Zodiac Line Oversized Tee",cat:"zodiac",
  desc:"Aug 23 – Sep 22 · Earth sign. The maiden with wheat woven through her hair — quiet detail, everything in its place."},
 {id:"zodiac-colour-virgo",price:1299,badge:"Premium Colour",name:"Virgo Zodiac Premium Colour Oversized Tee",cat:"zodiac",
  desc:"Aug 23 – Sep 22 · Earth sign. The maiden in olive and gold, flowers and wheat woven through her hair — the Premium Colour edition, every detail in place."},
 {id:"zodiac-libra",price:999,badge:"Zodiac Line",name:"Libra Zodiac Line Oversized Tee",cat:"zodiac",
  desc:"Sep 23 – Oct 22 · Air sign. Sun on one pan, moon on the other, perfectly balanced — the diplomat of the zodiac."},
 {id:"zodiac-colour-libra",price:1299,badge:"Premium Colour",name:"Libra Zodiac Premium Colour Oversized Tee",cat:"zodiac",
  desc:"Sep 23 – Oct 22 · Air sign. Gold balance scales inside a sacred-geometry medallion with a teal and olive wreath — the Premium Colour edition, perfectly balanced."},
 {id:"zodiac-scorpio",price:999,badge:"Zodiac Line",name:"Scorpio Zodiac Line Oversized Tee",cat:"zodiac",
  desc:"Oct 23 – Nov 21 · Water sign. The scorpion, tail up and claws open — still water, serious sting."},
 {id:"zodiac-colour-scorpio",price:1299,badge:"Premium Colour",name:"Scorpio Zodiac Premium Colour Oversized Tee",cat:"zodiac",
  desc:"Oct 23 – Nov 21 · Water sign. The scorpion in rust and maroon, tail up and claws open inside the gold medallion — the Premium Colour edition, still water, serious sting."},
 {id:"zodiac-sagittarius",price:999,badge:"Zodiac Line",name:"Sagittarius Zodiac Line Oversized Tee",cat:"zodiac",
  desc:"Nov 22 – Dec 21 · Fire sign. The centaur archer aiming at the stars — always halfway to the next horizon."},
 {id:"zodiac-colour-sagittarius",price:1299,badge:"Premium Colour",name:"Sagittarius Zodiac Premium Colour Oversized Tee",cat:"zodiac",
  desc:"Nov 22 – Dec 21 · Fire sign. The centaur archer in teal and navy drawing a gold bow inside the medallion — the Premium Colour edition, aiming at the stars."},
 {id:"zodiac-capricorn",price:999,badge:"Zodiac Line",name:"Capricorn Zodiac Line Oversized Tee",cat:"zodiac",
  desc:"Dec 22 – Jan 19 · Earth sign. The sea-goat climbing out of the waves — half mountain, half ocean, all ambition."},
 {id:"zodiac-colour-capricorn",price:1299,badge:"Premium Colour",name:"Capricorn Zodiac Premium Colour Oversized Tee",cat:"zodiac",
  desc:"Dec 22 – Jan 19 · Earth sign. The sea-goat in teal and navy curling out of the waves — the Premium Colour edition, half mountain, half ocean."},
 {id:"zodiac-aquarius",price:999,badge:"Zodiac Line",name:"Aquarius Zodiac Line Oversized Tee",cat:"zodiac",
  desc:"Jan 20 – Feb 18 · Air sign. The water bearer pouring stars from an amphora — ideas first, rules later."},
 {id:"zodiac-colour-aquarius",price:1299,badge:"Premium Colour",name:"Aquarius Zodiac Premium Colour Oversized Tee",cat:"zodiac",
  desc:"Jan 20 – Feb 18 · Air sign. The water bearer in flowing teal, pouring stars into the waves — the Premium Colour edition, ideas first."},
 {id:"zodiac-pisces",price:999,badge:"Zodiac Line",name:"Pisces Zodiac Line Oversized Tee",cat:"zodiac",
  desc:"Feb 19 – Mar 20 · Water sign. Two koi circling head to tail — dreamers, drifters, deep-water hearts."},
 {id:"zodiac-colour-pisces",price:1299,badge:"Premium Colour",name:"Pisces Zodiac Premium Colour Oversized Tee",cat:"zodiac",
  desc:"Feb 19 – Mar 20 · Water sign. Two koi in rust and teal circling head to tail — the Premium Colour edition for deep-water hearts."},
 {id:"ferret-gear-eye",price:899,name:"Ferret Gear Eye Oversized Tee",cat:"quiet",
  desc:"A ferret in fine hand ink, one eye a rust-and-teal gear. Curious, obviously."},
 {id:"mechanical-feather",price:899,name:"Mechanical Feather Oversized Tee",cat:"quiet",
  desc:"A feather with gears for barbs, drawn in teal, rust and mustard. Light, but engineered."},
 {id:"tiny-robot-balloon",price:899,name:"Tiny Robot Balloon Oversized Tee",cat:"quiet",
  desc:"A very small robot holding a very red balloon. Big feelings, small print."},
 {id:"owl-gear-face",price:899,name:"Owl Gear Face Oversized Tee",cat:"quiet",
  desc:"An owl whose eyes are gears, sketched in cream and rust. Watching, quietly."},
 {id:"paper-plane-stars",price:899,name:"Paper Plane Stars Oversized Tee",cat:"quiet",
  desc:"A paper plane trailing a dashed line through mustard stars. Send it somewhere good."},
 {id:"cat-moon",price:899,name:"Cat Moon Oversized Tee",cat:"quiet",
  desc:"A cat sitting on a crescent moon in one quiet line. Night-shift approved."},
 {id:"ferret-burrow-peek",price:899,name:"Ferret Burrow Peek Oversized Tee",cat:"quiet",
  desc:"A ferret peeking out of its burrow between rust and mustard flowers. Home, with a view."},
 {id:"mountain-tent",price:899,name:"Mountain Tent Oversized Tee",cat:"quiet",
  desc:"One line for the mountain, a tiny tent and a crescent moon. Camp wherever you land."},
 {id:"mechanical-butterfly",price:899,name:"Mechanical Butterfly Oversized Tee",cat:"quiet",
  desc:"A butterfly with gear-work wings in rust and teal. Delicate, with moving parts."},
 {id:"lighthouse",price:899,name:"Lighthouse Oversized Tee",cat:"quiet",
  desc:"A small lighthouse throwing a dotted beam across the back. For finding your way home."},
 {id:"paper-boat-moon",price:899,name:"Paper Boat Moon Oversized Tee",cat:"quiet",
  desc:"A paper boat on dotted waves under a crescent moon. Sail small, dream big."},
 {id:"wave-boat",price:899,name:"Wave Boat Oversized Tee",cat:"quiet",
  desc:"A single-line wave, a tiny sailboat and a mustard sun. The sea, simplified."}
];
var CATS={all:"All Oversized Tees",creative:"Creative Variety",sacred:"Sacred Geometry",zodiac:"Zodiac",quiet:"Quiet Lines"};
/* dynamic pricing: every design carries its own price (₹899 / ₹999 / ₹1,099 / ₹1,299) */
function priceOf(p){return (p&&p.price)||999;}
var SIZES=["S","M","L","XL","XXL"];
var COLOURS=[
 {name:"Black",hex:"#232323"},{name:"White",hex:"#ffffff"},
 {name:"Beige",hex:"#d8c3a5"},{name:"Olive",hex:"#6b7043"},
 {name:"Maroon",hex:"#6e2434"},{name:"Sage",hex:"#a9bfa8"}
];
/* cards open in a mix of colours, not a wall of black */
/* fine white-line designs open on dark tees so the original artwork reads as drawn */
var DEFAULT_COLOURS=["Black","Maroon","White","Olive","Sage","Black","Maroon","Sage",
 "Black","Olive","Black","Maroon","Black","Maroon","Olive","Black","Olive","Maroon","Maroon","Black",
 "Black","Olive","Maroon","Sage","Maroon","White","Black","Black","Maroon","Olive","Sage","Sage",
 "Black","Olive","Maroon","Black","Maroon","White","Olive","Black","Sage","Black","Maroon","Olive",
 "Black","White","Beige","Olive","Maroon","Sage","Black","White","Beige","Olive","Maroon","Sage"];
function defaultColour(p){var i=PRODUCTS.indexOf(p);
  return DEFAULT_COLOURS[((i%DEFAULT_COLOURS.length)+DEFAULT_COLOURS.length)%DEFAULT_COLOURS.length];}
function cardColourOf(p){return cardColour[p.id]||state.fColour||defaultColour(p);}
var cart=[], wishlist=[], cardColour={}, cardSize={}, preloaded={}, promoCode="", promoMsgText="",
    STORE_KEY="tfco_preview_v1";
function saveStore(){
  try{localStorage.setItem(STORE_KEY,JSON.stringify(
    {cart:cart,wishlist:wishlist,promo:{code:promoCode,msg:promoMsgText}}));}catch(e){}
}
function loadStore(){
  try{
    var d=JSON.parse(localStorage.getItem(STORE_KEY)||"null");
    if(!d)return;
    if(d.promo){promoCode=String(d.promo.code||"").slice(0,40);
      promoMsgText=String(d.promo.msg||"").slice(0,240);}
    if(Array.isArray(d.cart))cart=d.cart.map(function(i){
      if(!i||typeof i!=="object")return null;
      var p=byId(i.id); if(!p)return null;
      var q=parseInt(i.qty,10);
      return {id:i.id,
        size:SIZES.indexOf(i.size)>-1?i.size:"M",
        qty:isFinite(q)?Math.max(1,Math.min(10,q)):1,
        colour:COLOURS.some(function(c){return c.name===i.colour;})?i.colour:defaultColour(p)};
    }).filter(Boolean);
    if(Array.isArray(d.wishlist))wishlist=d.wishlist.map(function(w){
      if(typeof w==="string")w={id:w,colour:"",size:"M"};
      if(!w||typeof w!=="object")return null;
      var p=byId(w.id); if(!p)return null;
      return {id:w.id,
        colour:COLOURS.some(function(c){return c.name===w.colour;})?w.colour:defaultColour(p),
        size:SIZES.indexOf(w.size)>-1?w.size:"M"};
    }).filter(Boolean);
  }catch(e){}
}
var state={size:"M",qty:1,sort:"featured",colour:"Black",view:"main",fColour:"",fSize:""};
/* every design is shown ghost-mannequin style in all six colours: tee-<id>.webp is black,
   tee-<id>-white.webp etc. are the same design on that colour */
function variantImg(base,colour){
  var key=colour==="Black" ? base : base+"-"+colour.toLowerCase();
  return IMG[key]||IMG[base]||"";
}
PRODUCTS.forEach(function(p){p.img=productImg(p,defaultColour(p));});
function productImg(p,colour){return variantImg("tee-"+p.id,colour);}
/* hero uses the same ghost-mannequin photos, whole garment in frame,
   light cream background — no model, both sleeves clear, no halo */
function heroImg(p,colour){return variantImg("hero-"+p.id,colour);}
function preloadHeroColours(id){
  COLOURS.forEach(function(c){var i=new Image();i.src=variantImg("hero-"+id,c.name);});
}
function preloadColours(base){
  if(preloaded[base])return; preloaded[base]=true;
  COLOURS.forEach(function(c){var i=new Image();i.src=variantImg(base,c.name);});
}
function byId(id){var r=null;PRODUCTS.forEach(function(p){if(p.id===id)r=p;});return r;}
function wishEntry(id){var r=null;wishlist.forEach(function(w){if(w.id===id)r=w;});return r;}
function money(n){return "₹"+n.toLocaleString("en-IN");}
function esc(t){return String(t).replace(/[&<>"']/g,function(c){
  return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];});}
function shortName(p){return p.name.replace(" Oversized Tee","").replace(" Chest-Print Tee","");}
function altText(p,colour){
  colour=(colour||"Black").toLowerCase();
  return p.id==="cat-sidecar"
    ? p.name+" — small chest print on a "+colour+" oversized T-shirt, front view"
    : p.cat==="quiet" ? p.name+" — small-to-medium back print on a "+colour+" oversized T-shirt"
    : p.name+" — full-back print on a "+colour+" oversized T-shirt";
}
function priceRow(p,colour){
  return '<div class="price-row"><p class="price">'+money(priceOf(p))+'</p>'
    +'<span class="card__colour-name" data-card-colour-name="'+p.id+'">'+colour+'</span></div>';
}
function cardHTML(p,rank,opts){
  var wished=!!wishEntry(p.id), colour=cardColourOf(p);
  return '<div class="card">'
    +'<div class="card__media">'
    +'<a href="#/product/'+p.id+'" aria-label="'+p.name+'">'
    +(p.badge?'<span class="badge'+(p.badge==="Premium Colour"?" premium":p.badge==="Zodiac Line"?" line":"")+'">'+p.badge+'</span>':"")
    +'<img data-card-img="'+p.id+'" data-colour="'+colour+'" src="'+productImg(p,colour)+'" alt="'+altText(p,colour)+'" width="1600" height="2000">'
    +(rank?'<span class="rank">'+rank+'</span>':"")
    +'</a>'
    +'<button class="wish-btn'+(wished?" on":"")+'" data-wish="'+p.id+'" '
    +'aria-label="'+(wished?"Remove ":"Add ")+shortName(p)+(wished?" from":" to")+' wishlist" '
    +'aria-pressed="'+wished+'">'+icon("heart")+'</button>'
    +'</div>'
    +'<div class="card__info">'
    +'<h3 class="card__title"><a href="#/product/'+p.id+'">'+shortName(p)+'</a></h3>'
    +'<div class="card__colours" role="group" aria-label="Choose a colour for '+shortName(p)+'">'
    + COLOURS.map(function(c){
        return '<button type="button" class="card__swatch'+(colour===c.name?" on":"")+'" '
          +'data-card-colour="'+c.name+'" data-card-id="'+p.id+'" '
          +'aria-label="See '+shortName(p)+' in '+c.name+'" title="'+c.name+'" '
          +'aria-pressed="'+(colour===c.name)+'"><i style="background:'+c.hex+'"></i></button>';
      }).join("")
    +'</div>'
    + priceRow(p,colour)
    +((opts&&opts.simple)?""
    :'<div class="quick"><div class="quick__sizes" role="group" aria-label="Select a size for '+shortName(p)+'">'
    + SIZES.map(function(s){
        var sel=(cardSize[p.id]||state.fSize||"M")===s;
        return '<button type="button" data-quick="'+p.id+'" data-qsize="'+s+'"'
          +(sel?' class="on"':"")+' aria-pressed="'+sel+'"'
          +' aria-label="Select size '+s+' for '+shortName(p)+'">'+s+'</button>';
      }).join("")
    +'</div>'
    +'<button type="button" class="card-add-btn" data-card-add="'+p.id+'">Add to cart</button>'
    +'</div>')+'</div></div>';
}
var TAIL='<svg class="tail-ic" viewBox="0 0 24 24" fill="none" aria-hidden="true">'
  +'<path d="M20.5 3.5c-6.5.6-12 4.6-13.4 10.2-.9 3.6 1.6 6.8 5.2 6.8 3 0 5.2-2.2 5.2-4.9 0-2.4-1.8-4.1-4-4.1-1.9 0-3.4 1.4-3.4 3.2"'
  +' stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>';
function secHead(kicker,title,sub,linkHref,linkText){
  return '<div class="sec-head"><div><p class="kicker">'+TAIL+kicker+'</p><h2>'+title+'</h2>'
    +(sub?'<p>'+sub+'</p>':"")+'</div>'
    +(linkHref?'<a class="view-all" href="'+linkHref+'">'+linkText+'</a>':"")
    +'</div>';
}
function tilesHTML(){
  var cols=[
    {key:"creative",n:"10 designs",img:IMG["tee-geometric-tiger-maroon"],name:"Creative Variety",
     text:"Colour, film, ink — a samurai, and one cat with a driving licence."},
    {key:"sacred",n:"10 designs",img:IMG["tee-geometry-owl-olive"],name:"Sacred Geometry",
     text:"Fine lines, compasses and quiet cosmic energy."},
    {key:"zodiac",n:"24 designs · ₹999–₹1,299",img:IMG["tee-zodiac-colour-leo"],name:"Zodiac",
     text:"All twelve signs, two ways — plain Zodiac Line at ₹999, Premium Colour at ₹1,299."},
    {key:"quiet",n:"12 designs · ₹899",img:IMG["tee-cat-moon-sage"],name:"Quiet Lines",
     text:"Simple hand-ink drawings in rust, teal and mustard — a smaller print, a softer story."}
  ];
  return '<div class="tiles">'+cols.map(function(c){
    return '<a class="tile" href="#/shop/'+c.key+'">'
      +'<img src="'+c.img+'" alt="'+c.name+' collection — oversized T-shirt" width="1600" height="2000">'
      +'<span class="tile__body"><small>'+c.n+'</small><h3>'+c.name+'</h3>'
      +'<p>'+c.text+'</p><span class="tile__cta">Take a look</span></span></a>';
  }).join("")+'</div>';
}
var ARTICLES=[
 {id:"fresh-drops",date:"December 2026",img:IMG["tee-sacred-geometry-colour"],
  title:"Fresh T-Shirt Drops Every Month: What's New at T.F.Co",
  excerpt:"New ideas. New graphics. New T-shirts. Every month. Fashion moves fast — we decided to move with it, one board at a time.",
  body:["Drop 01 is now fifty-six designs across four boards: creative variety in colour, sacred geometry in fine white line, one Zodiac collection holding all twelve signs two ways — plain Zodiac Line at ₹999 and Premium Colour in rust, gold and teal at ₹1,299 — and Quiet Lines, twelve simple hand-ink drawings at ₹899 each. Prices move with the artwork — ₹899, ₹999, ₹1,099 or ₹1,299. It is a lot for a first drop, and that is the point — a ferret never sits in one corner.",
        "After launch, the plan is simple: a fresh board every month. Some months colour, some months line work, some months a theme nobody saw coming. Each design stays on the same heavyweight 240 GSM oversized tee, so your size never changes — only the art does.",
        "Join the burrow list in the footer and you will hear about each drop before it opens."]},
 {id:"why-we-wear-art",date:"December 2026",img:IMG["tee-geometry-meditation-sage"],
  title:"Why We Wear Art on Our Backs",
  excerpt:"The front of the tee whispers. The back does the talking. On quiet logos, loud artwork, and why we put the story behind you.",
  body:["Most logos shout from the chest. Ours is a small tail curled into a C, sitting quietly on the right side. The artwork gets the back — big and centred inside the print area, with no box around it.",
        "There is something honest about art you cannot see while wearing it. You chose it, you carry it, and it speaks to everyone walking behind you. Sacred geometry, samurai ink, a cat in a sidecar — the back is where the story lives.",
        "That is the whole idea of THE FERRET COMPANY: subtle in front, curious at the back."]},
 {id:"wash-test",date:"December 2026",img:IMG["tee-samurai-sample-maroon"],
  title:"Before We Sell a Single Tee: The Wash Test",
  excerpt:"A big print on a thin tee is a one-wash story. So the Samurai and Cat Sidecar samples get washed, worn and checked before Drop 01 opens.",
  body:["Quality first is easy to say. The wash test is where we prove it. The Samurai full-back sample and the Cat Sidecar chest sample go through repeated washes, and we check three things: does the 240 GSM cotton hold its shape, does the print crack or fade, and does the oversized fall stay clean.",
        "If anything fails, the drop waits until it passes. We would rather launch late than sell a tee you stop wearing after two washes.",
        "When the samples pass, checkout opens and the burrow list hears first."]}
];
ARTICLES[0].gallery=[
 ["tee-sacred-geometry-colour","Sacred Geometry — board one of Drop 01","Sacred Geometry full-back print on a black oversized T-shirt"],
 ["tee-geometric-tiger-maroon","Geometric Tiger — colour board","Geometric Tiger full-back print on a maroon oversized T-shirt"],
 ["tee-cat-sidecar-sage","Cat Sidecar — the small chest print","Cat Sidecar small chest print on a sage oversized T-shirt"],
 ["tee-zodiac-colour-leo","Leo — Premium Colour, in the Zodiac collection","Leo Zodiac Premium Colour full-back print on a black oversized T-shirt"]];
ARTICLES[1].gallery=[
 ["tee-geometry-meditation-sage","Meditation Geometry — art on the back","Meditation Geometry full-back print on a sage oversized T-shirt"],
 ["tee-front-maroon","Front: small tail-C mark, right chest","Front of the maroon oversized T-shirt with the small tail-C chest mark"],
 ["tee-samurai-ink","Samurai Ink — quiet in front, story behind","Samurai Ink full-back print on a black oversized T-shirt"],
 ["tee-sacred-geometry-colour","Sacred Geometry — the design that started it","Sacred Geometry full-back print on a black oversized T-shirt"]];
ARTICLES[2].gallery=[
 ["tee-samurai-sample-maroon","Samurai Full-Back — no box around the art","Samurai full-back sample print on a maroon oversized T-shirt"],
 ["tee-cat-sidecar-sage","Cat Sidecar — the small chest print","Cat Sidecar small chest print on a sage oversized T-shirt"],
 ["tee-front-olive","The tee itself — heavyweight cotton front","Front of the olive oversized T-shirt with the small tail-C chest mark"],
 ["tee-moon-phases","Moon Phases — print checked wash after wash","Moon Phases full-back print on a black oversized T-shirt"]];
function articleCard(a){
  return '<a class="article" href="#/journal/'+a.id+'">'
    +'<img src="'+a.img+'" alt="" loading="lazy" decoding="async" width="1600" height="2000">'
    +'<span class="article__body"><time>'+a.date+'</time><h3>'+a.title+'</h3>'
    +'<p>'+a.excerpt+'</p><span class="read-more">Read article →</span></span></a>';
}

/* ================= PAGES ================= */
function carouselArrows(n){
  return '<button type="button" class="car-btn car-btn--prev" data-car-prev aria-label="Previous picture">‹</button>'
    +'<button type="button" class="car-btn car-btn--next" data-car-next aria-label="Next picture">›</button>'
    +'<span class="car-counter" data-car-counter>1 / '+n+'</span>';
}
function carouselDots(n){
  var out='<div class="carousel__bar" role="group" aria-label="Choose picture">';
  for(var i=0;i<n;i++)out+='<button type="button" class="car-dot'+(i===0?" on":"")
    +'" data-car-dot="'+i+'" aria-label="Go to picture '+(i+1)+' of '+n+'"'
    +(i===0?' aria-current="true"':"")+'></button>';
  return out+'</div>';
}
function trustStrip(){
  var items=[
    ["layers","240 GSM Heavyweight","Thick cotton, clean oversized fall — no see-through nonsense"],
    ["check","6 Colours · S–XXL","Black to sage, sized for every burrow"],
    ["shield","Small Front, Big Back","A tiny tail on the chest, the whole story behind"],
    ["truck","Shipping at Launch","Free shipping and COD planned, India-wide"]
  ];
  return '<section class="trust"><div class="wrap trust__grid">'
    +items.map(function(t){
      return '<div class="trust__item">'+icon(t[0])+'<div><b>'+t[1]+'</b><span>'+t[2]+'</span></div></div>';
    }).join("")+'</div></section>';
}

function tickerHTML(){
  var words=["Curious by nature","Small tail, big back","240 GSM heavyweight",
             "Drop 01 · 56 designs","₹899–₹1,299","Zodiac: plain ₹999 · Premium Colour ₹1,299","Made in India"];
  var run=words.map(function(w){return '<span>'+w+'</span><i aria-hidden="true">✦</i>';}).join("");
  return '<div class="ticker" aria-hidden="true"><div class="ticker__track">'
    +'<div class="ticker__run">'+run+'</div><div class="ticker__run">'+run+'</div>'
    +'</div></div>';
}
function pageHome(){
  var heroSlides=[
    {id:"samurai-sample",theme:"ink",tag:"Creative Variety · Full-back",
     cta:"Shop Samurai",head:'Samurai<br><span class="accent">Full-Back</span>',
     sub:"Ink and ember across the whole back, edge to edge, no box around the art. The ferret approves. Quietly."},
    {id:"geometric-tiger",theme:"rust",tag:"Creative Variety",
     cta:"Shop Tiger",head:'Geometric<br><span class="outline">Tiger</span>',
     sub:"A tiger built from shards of rust, teal and gold. It does the staring, so you don't have to."},
    {id:"moon-phases",theme:"midnight",tag:"Creative Variety",
     cta:"Shop Moon",head:'Moon<br><span class="accent">Phases</span>',
     sub:"The moon, phase by phase, down the centre of the back — for night owls and other nocturnal creatures."},
    {id:"cat-sidecar",theme:"cream",tag:"Creative Variety · Chest print",
     cta:"Shop Cat",head:'Cat<br><span class="accent">Sidecar</span>',
     sub:"Goggles on, scarf flying. A cat, a sidecar, zero explanation — small on the chest, big on charm."}
  ];
  var newDrops=["samurai-sample","zodiac-colour-leo","sacred-geometry-colour","geometric-tiger",
                "zodiac-colour-aries","cat-sidecar","geometry-owl","zodiac-colour-pisces"].map(byId);
  var zodiacAll=PRODUCTS.filter(function(p){return p.cat==="zodiac";});
  var quietAll=PRODUCTS.filter(function(p){return p.cat==="quiet";});
  return ''
  +'<section class="hero">'
  +'<div class="carousel hero-carousel" id="heroCarousel" tabindex="0" role="region" '
  +'aria-roledescription="carousel" aria-label="Featured tees — swipe, drag, or use arrow keys. Slides change automatically; use the pause button to stop them.">'
  +'<div class="carousel__track hero-track">'
  + heroSlides.map(function(h,i){
      var prod=byId(h.id);
      return '<div class="carousel__slide hero-slide hero-slide--'+h.theme+'" '
        +'role="group" aria-roledescription="slide" aria-label="'+(i+1)+' of '+heroSlides.length+': '+shortName(prod)+'">'
        +'<div class="hero-slide__copy">'
        +'<span class="hero-slide__tag">'+h.tag+'</span>'
        +(i===0?'<h1 class="display">':'<h2 class="display">')+h.head+(i===0?'</h1>':'</h2>')
        +'<p class="hero-slide__sub">'+h.sub+'</p>'
        +'<div class="hero-slide__ctas"><a class="btn" href="#/product/'+prod.id+'">'+h.cta+'</a>'
        +'<a class="btn btn--outline" href="#/shop">See all 56</a></div>'
        +'</div>'
        +'<div class="hero-slide__media"><img data-hero-img="'+prod.id+'" data-colour="Black" src="'
        +heroImg(prod,"Black")+'" alt="'+altText(prod,"Black")+'" width="1600" height="2000"'
        +(i===0?' fetchpriority="high"':'')+' decoding="async"></div>'
        +'</div>';
    }).join("")
  +'</div>'+carouselArrows(heroSlides.length)+carouselDots(heroSlides.length)
  +'<button type="button" class="car-pause" data-hero-pause aria-pressed="false" '
  +'aria-label="Pause automatic hero slides"><span aria-hidden="true">❚❚</span></button>'
  +'<div class="hero-colours hero-colours--overlay"><span>Hero tee in</span>'
  + COLOURS.map(function(c){
      return '<button type="button" class="hero-swatch'+(c.name==="Black"?" on":"")+'" data-hero-colour="'+c.name+'" '
        +'aria-label="See hero tee in '+c.name+'" title="'+c.name+'"><i style="background:'+c.hex+'"></i></button>';
    }).join("")
  +'<span class="heroColourName">Black</span></div>'
  +'</div></section>'

  + tickerHTML()
  +'<section class="section"><div class="wrap">'
  + secHead("Four boards, one burrow","Pick your corner",
      "Every design lives on the same heavy tee — only the art and the price change, ₹899 to ₹1,299.",null,"")
  + tilesHTML()+'</div></section>'

  +'<section class="section section--soft"><div class="wrap">'
  + secHead("12 designs · ₹899 each","Quiet Lines",
      "The simple ones: hand-ink line drawings in rust, teal, mustard and cream, printed small-to-medium on the back. A ferret with a gear eye, a cat on the moon, a paper boat — quiet art that works on every tee colour.",
      "#/shop/quiet","Shop Quiet Lines")
  +'<div class="grid">'+quietAll.map(function(p){return cardHTML(p,null,{simple:true});}).join("")+'</div>'
  +'</div></section>'

  +'<section class="section"><div class="wrap">'
  + secHead("Fresh from the burrow","Eight to start with",
      "Tap a colour dot to see each tee in that colour. Fair warning: ferrets hoard.",
      "#/shop","View all 56")
  +'<div class="grid">'+newDrops.map(function(p){return cardHTML(p);}).join("")+'</div>'
  +'</div></section>'

  +'<section class="section section--soft"><div class="wrap">'
  + secHead("24 designs · plain ₹999 · Premium Colour ₹1,299","Zodiac",
      "All twelve signs in one place, two ways: plain Zodiac Line in fine line at ₹999, and Premium Colour in rust, gold and teal at ₹1,299. Every card is labelled — tap a colour dot to see your sign in that colour.",
      "#/shop/zodiac","Shop Zodiac")
  +'<div class="grid">'+zodiacAll.map(function(p){return cardHTML(p,null,{simple:true});}).join("")+'</div>'
  +'</div></section>'

  + trustStrip()

  +'<section class="section"><div class="wrap fit">'
  +'<figure class="fit__media" style="margin:0">'
  +'<img src="'+IMG["tee-front-maroon"]+'" alt="Front of the maroon oversized T-shirt with the small cream tail-C mark on the right chest">'
  +'<figcaption>Front: one small tail, right chest — the rest is a surprise</figcaption></figure>'
  +'<div><p class="kicker" style="font-size:13px;font-weight:500;letter-spacing:.14em;text-transform:uppercase;color:var(--rust-d);margin:0 0 8px">Anatomy of a Ferret tee</p>'
    +'<h2 class="display" style="font-size:clamp(38px,4.6vw,56px)">Heavy fabric.<br>Clean fall.</h2>'
  +'<p class="fit__lede">Built like a burrow: sturdy outside, comfortable inside. '
  +'One small tail up front, the whole personality round the back.</p>'
  +'<div class="spec-list">'
  +'<div><b>Fabric</b><span>240 GSM heavyweight cotton</span></div>'
  +'<div><b>Fit</b><span>Oversized drop shoulder, boxy body, wide sleeves</span></div>'
  +'<div><b>Front</b><span>One small tail-C, right chest. That\'s it. That\'s the logo.</span></div>'
  +'<div><b>Colours</b><span>Black · White · Beige · Olive · Maroon · Sage</span></div>'
  +'<div><b>Back</b><span>Big centred artwork, collar to hem, no box, no apologies</span></div>'
  +'<div><b>Sizes</b><span>S · M · L · XL · XXL</span></div>'
  +'</div>'
  +'<button class="btn btn--outline" data-size-guide type="button">Size guide</button>'
  +'</div></div></section>';
}

function pageShop(filter){
  filter=CATS[filter]?filter:"all";
  var shown=PRODUCTS.filter(function(p){return filter==="all"||p.cat===filter;});
  /* every design is made in all six colours and S-XXL, so colour/size
     filters preview that variant rather than hiding designs */
  if(state.sort==="az")shown=shown.slice().sort(function(a,b){return a.name.localeCompare(b.name);});
  if(state.sort==="za")shown=shown.slice().sort(function(a,b){return b.name.localeCompare(a.name);});
  if(state.sort==="price-asc")shown=shown.slice().sort(function(a,b){return priceOf(a)-priceOf(b);});
  if(state.sort==="price-desc")shown=shown.slice().sort(function(a,b){return priceOf(b)-priceOf(a);});
  var counts={all:PRODUCTS.length};
  PRODUCTS.forEach(function(p){counts[p.cat]=(counts[p.cat]||0)+1;});
  var active=state.fColour||state.fSize;
  return '<div class="wrap">'
  +'<div class="page-head"><p class="kicker">Oversized tees</p>'
  +'<h1>'+CATS[filter]+'</h1>'
  +'<p>'+(filter==="zodiac"
      ?"All twelve signs, two ways in one collection: plain Zodiac Line in fine line at ₹999, and Premium Colour in rust, gold and teal at ₹1,299. Every design is labelled. Six colours, sizes S–XXL."
      :filter==="quiet"
      ?"Twelve simple hand-ink designs at ₹899 each — rust, teal, mustard and cream, printed small-to-medium on the back, made to sit well on all six tee colours. Sizes S–XXL."
      :"Six colours, sizes S–XXL, priced by design from ₹899 to ₹1,299. Small tail on the chest, full art on the back — pick your personality.")
  +'</p></div>'
  +'<div class="toolbar">'
  + Object.keys(CATS).map(function(k){
      return '<button class="filter-btn'+(filter===k?" on":"")+'" data-filter="'+k+'">'
        +CATS[k]+' · '+counts[k]+'</button>';
    }).join("")
  +'<span class="count">'+shown.length+' of '+counts[filter]+' designs</span>'
  +'<label style="font-size:14px;color:var(--grey);font-weight:500">Sort by '
  +'<select id="sortSel" aria-label="Sort products">'
  +'<option value="featured"'+(state.sort==="featured"?" selected":"")+'>Featured</option>'
  +'<option value="az"'+(state.sort==="az"?" selected":"")+'>Name, A–Z</option>'
  +'<option value="za"'+(state.sort==="za"?" selected":"")+'>Name, Z–A</option>'
  +'<option value="price-asc"'+(state.sort==="price-asc"?" selected":"")+'>Price, low to high</option>'
  +'<option value="price-desc"'+(state.sort==="price-desc"?" selected":"")+'>Price, high to low</option>'
  +'</select></label></div>'
  +'<button type="button" class="filters-toggle" id="filtersToggle" aria-expanded="false" aria-controls="shopFilters">'
  +'<span>Filters</span><span class="filters-summary">'
  +(active?[(state.fColour?"Colour: "+state.fColour:""),(state.fSize?"Size: "+state.fSize:"")].filter(Boolean).join(" · ")
          :"Colour &amp; size")
  +'</span><span class="filters-arrow" aria-hidden="true">▾</span></button>'
  +'<div class="filters" id="shopFilters">'
  +'<fieldset class="fgroup" style="border:0;margin:0;padding:0"><legend class="flabel">Colour preview</legend><div class="fchips">'
  + COLOURS.map(function(c){
      return '<button type="button" class="fswatch'+(state.fColour===c.name?" on":"")+'" data-fcolour="'+c.name+'" '
        +'aria-label="Preview all in '+c.name+'" title="'+c.name+'" aria-pressed="'+(state.fColour===c.name)+'">'
        +'<i style="background:'+c.hex+'"></i></button>';
    }).join("")+'</div></fieldset>'
  +'<fieldset class="fgroup" style="border:0;margin:0;padding:0"><legend class="flabel">Your size</legend><div class="fchips">'
  + SIZES.map(function(z){
      return '<button type="button" class="fchip'+(state.fSize===z?" on":"")+'" data-fsize="'+z+'" '
        +'aria-pressed="'+(state.fSize===z)+'">'+z+'</button>';
    }).join("")+'</div></fieldset>'
  +(active?'<button type="button" class="clear-filters" id="clearFilters">Clear filters</button>':"")
  +'</div>'
  +'<p class="shop-note">'+icon("shield")
  +'<span>Preview only — checkout opens at launch. Quick-add a size to plan your drop.</span></p>'
  +(shown.length
    ? '<div class="grid grid--page">'
      +shown.map(function(p){return cardHTML(p);}).join("")+'</div>'
    : '<div class="empty-state"><h2>Nothing here yet</h2>'
      +'<p>Clear the filters to see all '+counts[filter]+' designs here.</p>'
      +'<button type="button" class="btn" id="clearFilters2">Clear filters</button></div>')
  +'</div>';
}

function searchHits(q){
  q=(q||"").trim().toLowerCase();
  if(!q)return [];
  return PRODUCTS.filter(function(p){
    return (p.name+" "+CATS[p.cat]+" "+p.desc).toLowerCase().indexOf(q)>-1;
  });
}
function safeDecode(t){try{return decodeURIComponent(t||"");}catch(e){return t||"";}}
function pageSearch(q){
  q=q||"";
  var hits=searchHits(q);
  var suggest=["quiet","zodiac","leo","samurai","tiger","geometry","cat","moon"].map(function(w){
    return '<a href="#/search/'+w+'">'+w+'</a>';}).join("");
  if(!q.trim()){
    return '<div class="wrap"><div class="empty-state"><h2>Search the drop</h2>'
      +'<p>Type a design name in the search box, or start with one of these:</p>'
      +'<div class="suggest">'+suggest+'</div></div></div>';
  }
  if(!hits.length){
    return '<div class="wrap"><div class="empty-state"><h2>No results for “'+esc(q)+'”</h2>'
      +'<p>No design in the drop matches that. Check the spelling, or try one of these:</p>'
      +'<div class="suggest">'+suggest+'</div>'
      +'<p style="margin-top:24px"><a class="btn btn--outline" href="#/shop">See all 56 designs</a></p>'
      +'</div></div>';
  }
  return '<div class="wrap"><div class="page-head"><p class="kicker">Search</p>'
    +'<h1>Results for “'+esc(q)+'”</h1><p>'+hits.length+' design'+(hits.length===1?"":"s")+' found.</p></div>'
    +'<div class="grid grid--page">'
    +hits.map(function(p){return cardHTML(p);}).join("")+'</div></div>';
}
function pageNotFound(what){
  return '<div class="wrap"><div class="empty-state"><h2>Page not found</h2>'
    +'<p>'+esc(what||"That page does not exist.")+' The drop is still here though.</p>'
    +'<p><a class="btn" href="#/shop">See all 56 designs</a> '
    +'<a class="btn btn--outline" href="#/home">Go home</a></p></div></div>';
}
var FAQ_ITEMS=[
 ["When does the store open?","After the Samurai and Cat Sidecar samples pass their wash test. Until then this site is a preview — you can browse every design and colour, and plan a cart, but checkout is closed. Join the burrow list in the footer to hear first."],
 ["What will a tee cost?","Prices are dynamic by design: ₹899, ₹999, ₹1,099 or ₹1,299 depending on the artwork — in the Zodiac collection the plain Zodiac Line is ₹999 each and Premium Colour is ₹1,299 each, and every Quiet Lines design is ₹899, sizes S–XXL. Same 240 GSM tee at every price. Final prices are confirmed when checkout opens."],
 ["What colours and sizes?","Black, white, beige, olive, maroon and sage, in S, M, L, XL and XXL. Tap a colour dot on any card or product page to see that exact tee in that colour."],
 ["What is on the front?","Only the small tail-C mark on the right chest. The artwork sits centred on the back with no box around it — big on most designs, small-to-medium on Quiet Lines. The one exception is Cat Sidecar, a small chest print with the tail mark on the other side."],
 ["How do I pick a size?","Take your usual size for the intended oversized fall, or one size down for a neater fit. The size guide on each product page has indicative measurements; the final chart is confirmed with the approved sample."],
 ["How should I wash it?","Turn inside out, machine wash cold with like colours, gentle cycle. Do not bleach, do not iron directly on the print, and dry in shade. The wash test checks exactly this before we sell a single tee."],
 ["Shipping and delivery?","Shipping across India is planned from launch, with free shipping and cash on delivery intended — both confirmed at checkout when the store opens. Use the pincode checker on a product page for the planned delivery window."],
 ["Returns and size exchange?","Easy size exchange is part of the launch plan; the exact window and steps will be published on the Returns page before checkout opens. Damaged or misprinted items will be replaced or refunded."],
 ["How do I track an order?","Orders are not open yet, so there is nothing to track. Once the store launches, every order gets a tracking link by email and WhatsApp."],
 ["Only T-shirts?","Tees first, then hoodies, zipper hoodies, sweatshirts, French-terry shorts, acid-wash tees, polos and kids tees — see the Collections page. Joggers and full lowers are not in our print partner\u2019s catalogue yet."],
 ["How do I contact you?","Our inbox and Instagram handle are announced at launch. Until then, use the Contact page to copy a message ready to send, and join the burrow list for launch news."]
];
function pageFaq(){
  return '<div class="wrap"><div class="page-head"><p class="kicker">Good questions</p>'
    +'<h1>FAQ</h1><p>Everything about Drop 01, sizing, washing, shipping and launch.</p></div>'
    +'<section class="section section--tight"><div style="max-width:820px;margin:0 auto">'
    +'<div class="accordion">'+FAQ_ITEMS.map(function(f){
        return '<details><summary>'+f[0]+'</summary><p>'+f[1]+'</p></details>';
      }).join("")+'</div>'
    +'<p style="margin-top:32px;text-align:center"><a class="btn btn--outline" href="#/contact">Contact us</a></p>'
    +'</div></section></div>';
}
function pageTrack(){
  return '<div class="wrap"><div class="empty-state"><h2>Track your order</h2>'
    +'<p>Checkout has not opened yet, so no orders exist to track. '
    +'When Drop 01 launches, your tracking link will arrive by email and WhatsApp as soon as your tee ships.</p>'
    +'<p><a class="btn" href="#/shop">Shop tees</a> '
    +'<a class="btn btn--outline" href="#/faq">Read the FAQ</a></p></div></div>';
}

function pageCollections(){
  var coming=[["Hoodies","440 GSM heavyweight oversized and 320 GSM pullovers — same designs, winter edition, big back art."],
    ["Zipper hoodies","320 GSM zip-ups with the tail mark on the chest and the story on the back."],
    ["Sweatshirts","320 GSM crewnecks for the in-between weather."],
    ["Shorts","240 GSM French-terry shorts, relaxed fit — our first bottom wear, made to pair with the tees."],
    ["Acid-wash tees","The oversized tee in a 240 GSM acid wash — every piece a little different."],
    ["Polo tees","220 GSM piqué polos with a small tail mark, for days that ask for a collar."],
    ["Kids tees","Infant, toddler and kids sizes — the cat in the sidecar was made for this."],
    ["Classic-fit tees","A lighter 180 GSM everyday fit for the same designs."]];
  return '<div class="wrap">'
  +'<div class="page-head"><p class="kicker">Shop by collection</p><h1>Collections</h1>'
  +'<p>Four boards, one story — colourful, different and connected, ₹899 to ₹1,299 by design.</p></div>'
  +'<section class="section section--tight"><nav class="collection-index" aria-label="Collections">'
  +[["creative","Creative Variety","10 designs · ₹899–₹1,299"],["sacred","Sacred Geometry","10 designs · ₹999–₹1,299"],["zodiac","Zodiac","24 designs · plain ₹999 · Premium Colour ₹1,299"],["quiet","Quiet Lines","12 designs · ₹899 each"]]
    .map(function(c){return '<a href="#/shop/'+c[0]+'"><span><b>'+c[1]+'</b><small>'+c[2]+'</small></span><span aria-hidden="true">→</span></a>';}).join("")
  +'</nav></section>'
  +'<section class="section section--flush">'
  + secHead("Coming later","Then, everything else",
      "Same designs, more silhouettes — each category below gets its own shelf when it is ready.","","")
  +'<div class="coming">'+coming.map(function(c){
      return '<div class="coming-card"><h3>'+c[0]+'</h3><p>'+c[1]+'</p><span>Coming soon</span></div>';
    }).join("")+'</div>'
  +'<p class="colour-note" style="margin-top:20px">Looking for joggers or full lowers? '
  +'Our print partner does not make them yet — French-terry shorts are the bottom-wear pick for now, '
  +'and joggers are first on the list the moment they land.</p></section></div>';
}

function pageAbout(){
  return '<div class="wrap">'
  +'<div class="page-head"><p class="kicker">Hello, we are</p><h1>About us</h1>'
  +'<p>A ferret never sits in one corner. Neither do we.</p></div>'
  +'<section class="section"><div class="split">'
  +'<img src="'+IMG["tee-sacred-geometry-colour"]+'" alt="Sacred Geometry full-back print on a black oversized T-shirt">'
  +'<div class="rte"><p class="kicker" style="font-size:13px;font-weight:500;letter-spacing:.14em;text-transform:uppercase;color:var(--rust-d)">THE FERRET COMPANY · T.F.Co</p>'
  +'<h2 class="display" style="font-size:clamp(36px,4.4vw,52px);margin:8px 0 16px">Every kind of art, one heavy tee</h2>'
  +'<p>THE FERRET COMPANY is built on curiosity. One collection holds sacred geometry, a Tokyo film frame, '
  +'samurai ink and a cat on a bike — because that is how taste actually works: every kind, all connected '
  +'by one heavyweight tee and a small tail mark.</p>'
  +'<p>The brand whispers on the chest; the art speaks on the back. No giant logos — just the tail, '
  +'curled into a C.</p>'
  +'<p>Drop 01 now holds 56 designs across Creative Variety, Sacred Geometry, one Zodiac collection — all twelve signs as plain Zodiac Line (₹999) and Premium Colour (₹1,299) — and Quiet Lines, twelve simple hand-ink drawings at ₹899 each, priced ₹899 to ₹1,299 by design overall. It opens after the sample passes its wash test. After that, fresh designs every month, '
  +'and new categories — hoodies, sweatshirts, shorts and more — as the store grows.</p>'
  +'<a class="btn" href="#/shop" style="margin-top:8px">Shop tees</a></div>'
  +'</div></section>'
  +'<section class="section section--flush"><div class="split">'
  +'<div>'+secHead("The tee itself","Fabric, fit & sizing","","","")
  +'<table class="spec-table">'
  +'<tr><th>Fabric</th><td>240 GSM heavyweight cotton — thick enough to hold its shape and drape clean</td></tr>'
  +'<tr><th>Fit</th><td>Oversized, drop shoulder, boxy body, sleeves past the elbow</td></tr>'
  +'<tr><th>Front</th><td>Small tail-C mark, right chest</td></tr>'
  +'<tr><th>Colours</th><td>Black, white, beige, olive, maroon and sage — pick yours on each product page</td></tr>'
  +'<tr><th>Back</th><td>Artwork centred on the back with no visible box around it — big and full on most designs, small-to-medium on Quiet Lines</td></tr>'
  +'<tr><th>Sizes</th><td>S, M, L, XL, XXL — take your usual size for the oversized fall, one down for a neater fit</td></tr>'
  +'<tr><th>Price</th><td>₹899–₹1,299 by design — Zodiac plain Line ₹999 each and Premium Colour ₹1,299 each, same heavy tee at every price</td></tr>'
  +'</table>'
  +'<p style="color:var(--grey);margin-top:16px;font-weight:500">Final measurements ship with the sample-approved size chart.</p>'
  +'<button class="btn btn--outline" data-size-guide type="button" style="margin-top:12px">Open size guide</button></div>'
  +'<img src="'+IMG["tee-front-olive"]+'" alt="Front of the olive oversized T-shirt with the small tail-C chest mark" decoding="async">'
  +'</div></section></div>'+trustStrip();
}

function pageContact(){
  var faqs=[
    ["When does the store open?","First the Samurai and Cat Sidecar samples arrive, then the wash test. If fabric and print both pass, checkout opens. Join the burrow list in the footer to hear first."],
    ["What will it cost?","Preview prices run ₹899 to ₹1,299 by design (Zodiac plain Line ₹999 each, Premium Colour ₹1,299 each) — 240 GSM heavyweight cotton, oversized fit, S–XXL. Free shipping and COD are planned at launch and confirmed at checkout."],
    ["Only T-shirts?","Tees first, then hoodies, zipper hoodies, sweatshirts, French-terry shorts, acid-wash tees, polos and kids tees. See the Collections page. Joggers and full lowers are not in our print partner\u2019s catalogue yet."],
    ["Will there be more designs?","Yes — a fresh board every month after launch. If a style is on your mind, tell us in the form."],
    ["How do I pick a size?","Your usual size for the oversized fall, one down for a neater fit. The final size chart lands on the About page once the sample is approved."]
  ];
  return '<div class="wrap">'
  +'<div class="page-head"><p class="kicker">Say hello</p><h1>Contact us</h1>'
  +'<p>A design idea, a size question, or first news of the launch — write to the burrow.</p></div>'
  +'<section class="section"><div class="split" style="align-items:start">'
  +'<form id="contactForm"><div class="form-grid">'
  +'<div class="field"><label for="cfName">Name</label><input id="cfName" autocomplete="name" placeholder="Your name"></div>'
  +'<div class="field"><label for="cfEmail">Email</label><input id="cfEmail" type="email" autocomplete="email" placeholder="you@example.com"></div>'
  +'<div class="field full"><label for="cfMsg">Message</label>'
  +'<textarea id="cfMsg">Hello T.F.Co! I would love first news when Drop 01 launches.</textarea></div>'
  +'</div><button class="btn" type="submit" style="margin-top:16px">Copy message</button>'
  +'<p class="form-msg form-msg--dark" id="contactMsg" role="status" aria-live="polite"></p>'
  +'<p style="color:var(--grey);font-size:14px;margin-top:12px;font-weight:500">Our inbox opens with the store — copy your message now and send it the day we launch.</p></form>'
  +'<div class="contact-info">'
  +'<div class="contact-status"><h3>Preview status</h3>'
  +'<p>No public email, phone or WhatsApp yet — contact details publish here at launch. '
  +'Until then, do not send payments to anyone claiming to sell T.F.Co tees.</p></div>'
  +'<div><h3>Instagram</h3><p>Designs, sample updates and launch news, first. The official handle is announced at launch — no account is live yet.</p></div>'
  +'<div><h3>WhatsApp</h3><p>Order and size questions on chat, from launch. No number is published yet.</p></div>'
  +'<div><h3>Email</h3><p>Collaborations, bulk orders and longer letters — the inbox opens with the store, so copy your message now and send it at launch.</p></div>'
  +'</div></div></section>'
  +'<section class="section section--flush"><div style="max-width:820px;margin:0 auto">'
  +'<div class="sec-head" style="justify-content:center;text-align:center"><div>'
  +'<p class="kicker">Good questions</p><h2>Frequently asked</h2></div></div>'
  +'<div class="accordion">'+faqs.map(function(f){
      return '<details><summary>'+f[0]+'</summary><p>'+f[1]+'</p></details>';
    }).join("")+'</div></div></section></div>';
}

function productViews(p){
  var isCat=p.id==="cat-sidecar";
  var defs=isCat?[
    {key:"main",base:"tee-cat-sidecar",label:"Front",
     caption:"Front — small chest print"},
    {key:"detail",base:"tee-cat-detail",label:"Chest detail",crop:[1.3,"50% 26%"],
     caption:"Chest detail — cat print + tail mark"},
    {key:"fabric",base:"tee-front",label:"Fabric",crop:[2.2,"63% 29%"],
     caption:"Fabric close-up — ribbed collar, heavyweight cotton"},
    {key:"fit",base:"tee-front",label:"Fit",crop:[1.15,"50% 30%"],
     caption:"Fit — oversized drop shoulder, usual size"}
  ]:[    {key:"main",base:"tee-"+p.id,label:"Back",
     caption:p.cat==="quiet"?"Back — small-to-medium print, centred, no box":"Back — full artwork, centred, no box"},
    {key:"second",base:"tee-front",label:"Front",
     caption:"Front — small tail-C, right chest"},
    {key:"detail",base:"tee-"+p.id,label:"Artwork",
     caption:p.cat==="quiet"?"Artwork detail — hand-ink design, centred on the back":"Artwork detail — full design, centred on the back"},
    {key:"fabric",base:"tee-front",label:"Fabric",crop:[2.2,"63% 29%"],
     caption:"Fabric close-up — ribbed collar, heavyweight cotton"},
    {key:"fit",base:"tee-front",label:"Fit",crop:[1.15,"50% 30%"],
     caption:"Fit — oversized drop shoulder, usual size"}
  ];
  defs.forEach(function(v){
    v.alt=v.key==="detail" ? "Artwork detail — "+altText(p,state.colour)
      : v.key==="main" ? altText(p,state.colour)
      : v.key==="fabric" ? "Close-up of the "+state.colour.toLowerCase()+" 240 GSM cotton fabric and hem"
      : v.key==="fit" ? "Front of the "+state.colour.toLowerCase()+" oversized tee showing the drop-shoulder fit"
      : (isCat ? "Close-up of the Cat Sidecar chest print and tail mark on a "+state.colour.toLowerCase()+" tee"
               : "Front of the "+state.colour.toLowerCase()+" tee with the small tail-C chest mark");
  });
  return defs;
}
function pageProduct(id){
  var p=byId(id); if(!p)return pageNotFound("That design does not exist.");
  var related=PRODUCTS.filter(function(x){return x.id!==p.id&&x.cat===p.cat;}).slice(0,4);
  if(related.length<4)PRODUCTS.forEach(function(x){
    if(related.length<4&&x.id!==p.id&&related.indexOf(x)===-1)related.push(x);});
  var isCat=p.id==="cat-sidecar";
  var views=productViews(p);
  var wished=!!wishEntry(p.id);
  return '<div class="wrap">'
  +'<button type="button" class="back-btn" data-back data-fallback="#/shop/'+p.cat+'" aria-label="Go back">\u2190 Back</button>'
  +'<nav class="breadcrumb" aria-label="Breadcrumb"><a href="#/home">Home</a> / '
  +'<a href="#/shop">Oversized Tees</a> / <a href="#/shop/'+p.cat+'">'+CATS[p.cat]+'</a> / '+shortName(p)+'</nav>'
  +'<div class="product">'
  +'<div class="product__media">'
  +'<div class="carousel product-carousel'+(p.id==="moon-phases"?" is-moon":"")+'" id="productCarousel" tabindex="0" role="region" aria-roledescription="carousel" aria-label="Product photos — swipe, tap arrows, or use arrow keys. Tap a photo to zoom.">'
  +'<div class="carousel__track">'
  + views.map(function(v){
      return '<div class="carousel__slide view-'+v.key+'">'
        +'<img data-slide-img="'+v.key+'" data-colour="'+state.colour+'" src="'
        +variantImg(v.base,state.colour)+'" alt="'+v.alt+'" decoding="async"></div>';
    }).join("")
  +'</div>'+carouselArrows(views.length)
  +'<span class="view-caption" id="viewCaption">'+views[0].caption+'</span>'
  +'<span class="zoom-hint">Swipe · tap to zoom</span></div>'
  + carouselDots(views.length)
  +'<div class="thumbs'+(p.id==="moon-phases"?" is-moon":"")+'">'
  + views.map(function(v){
      return '<button class="thumb'+(v.key==="main"?" on":"")+'" data-view="'+v.key+'" aria-pressed="'+(v.key==="main")+'">'
        +'<span class="thumb__img view-'+v.key+'"><img data-thumb-img="'+v.key+'" src="'+variantImg(v.base,state.colour)+'" alt="" decoding="async"></span>'
        +'<span class="thumb__label">'+v.label+'</span></button>';
    }).join("")
  +'</div>'
  +'<p class="colour-note" style="margin-top:12px">Ghost-mannequin photos in every colour show the placement — the final print is checked on the physical sample before launch. '
  +(isCat?'Cat Sidecar sits small on the left chest, tail mark on the right. '
         :p.cat==="quiet"?'Front carries only the small tail-C on the right chest; the Quiet Lines art sits small-to-medium, centred on the back. '
         :'Front carries only the small tail-C on the right chest; the art is centred on the back. ')
  +'On-body photos come with the sample shoot before launch.</p>'
  +'</div>'
  +'<div><p class="vendor">'+CATS[p.cat]+'</p><h1>'+p.name+'</h1>'
  +'<p class="previewing" id="previewingLabel">Previewing: '+state.colour+' · Size '+state.size+'</p>'
  +'<div class="product__price"><p class="price">'+money(priceOf(p))+'</p>'
  +'<span class="preview-note">'+(p.cat==="zodiac"?(p.id.indexOf("zodiac-colour-")===0?"Zodiac · Premium Colour · ₹1,299":"Zodiac · Zodiac Line · ₹999"):p.cat==="quiet"?"Quiet Lines · ₹899 · small-to-medium back print":"priced by design · ₹899–₹1,299 across the drop")+'</span></div>'
  +'<p class="tax-note">Final price and taxes confirmed when checkout opens.</p>'
  +'<p class="stock-line"><span class="stock-dot" aria-hidden="true"></span>'
  +'<span><b>Not on sale yet.</b> Planned: sizes S–XXL in 6 colours. '
  +'Live stock will show here at launch.</span></p>'
  +'<p class="product__desc">'+p.desc+'</p>'
  +'<p class="field-label">Colour <span id="colourHint">— '+state.colour+' selected</span></p>'
  +'<div class="colours">'+COLOURS.map(function(c){
      return '<button class="colour-btn'+(state.colour===c.name?" on":"")+'" data-colour="'+c.name+'" '
        +'style="background:'+c.hex+'" aria-label="Colour '+c.name+'" title="'+c.name+'" '
        +'aria-pressed="'+(state.colour===c.name)+'"></button>';
    }).join("")+'</div>'
  +'<p class="colour-note">Tap a colour — the back and front photos change to that colour.</p>'
  +'<p class="field-label field-label--row"><span>Select size <span id="sizeHint">— '+(state.size?state.size+" selected":"pick a size")+'</span></span>'
  +'<button class="size-guide-btn" data-size-guide type="button">Size guide</button></p>'
  +'<div class="sizes">'+SIZES.map(function(z){
      return '<button class="size-btn'+(state.size===z?" on":"")+'" data-size="'+z+'" aria-pressed="'+(state.size===z)+'">'+z+'</button>';
    }).join("")+'</div>'
  +'<p class="field-label">Quantity</p>'
  +'<div class="buy-row">'
  +'<div class="qty"><button data-qty="-1" aria-label="Decrease quantity">−</button>'
  +'<output id="qtyOut">'+state.qty+'</output>'
  +'<button data-qty="1" aria-label="Increase quantity">+</button></div>'
  +'<button class="btn" id="addToCart">Add to cart</button>'
  +'<button class="wish-big'+(wished?" on":"")+'" data-wish="'+p.id+'" aria-label="'+(wished?"Remove ":"Add ")+shortName(p)+(wished?" from":" to")+' wishlist" aria-pressed="'+wished+'">'+icon("heart")+'</button>'
  +'</div>'
  +'<button class="btn btn--outline btn--full" id="buyNow" style="margin-top:8px">Add &amp; review cart</button>'
  +'<button class="btn btn--outline btn--small" id="downloadCard" type="button" style="margin-top:12px">'
  +'Download design card</button>'
  +'<p class="buy-note">Preview cart, saved in this browser.</p>'
  +'<div style="margin-top:24px"><p class="field-label">Delivery pincode</p>'
  +'<div class="pin-row"><input id="pinInput" inputmode="numeric" pattern="[0-9]*" maxlength="6" placeholder="Enter 6-digit pincode" aria-label="Delivery pincode" autocomplete="postal-code">'
  +'<button class="btn btn--outline" id="pinCheck" type="button" style="min-height:50px">Check</button></div>'
  +'<p class="pin-msg" id="pinMsg" role="status"></p></div>'
  +'<div class="offer-box" style="margin-top:24px"><b>Planned at launch</b>'
  +'<p>Free shipping across India, cash on delivery and easy size exchange are planned for launch '
  +'and will be confirmed at checkout. Nothing is charged or shipped during this preview.</p></div>'
  +'<div class="accordion">'
  +'<details open><summary>Product details</summary><p>240 GSM heavyweight cotton, oversized drop-shoulder fit, boxy body, wide sleeves. '
  +(isCat
    ? 'Cat Sidecar printed small on the left chest, tail-C mark on the right. Sizes S–XXL, six colours.'
    : p.cat==="quiet"
    ? 'Only the small tail-C mark on the right chest. Simple hand-ink artwork in rust, teal, mustard and cream, printed small-to-medium and centred on the back with no visible box around it. Same placement in all six colours, sizes S–XXL.'
    : 'Only the small tail-C mark on the right chest. Big artwork centred on the back, starting below the collar and running toward the hem, with no visible box around it. Same placement in all six colours, sizes S–XXL.')
  +'</p></details>'
  +'<details><summary>Fabric &amp; wash care</summary><p>Turn inside out, machine wash cold with like colours on a gentle cycle. '
  +'Do not bleach. Do not iron directly on the print. Dry in shade. The sample wash test checks shape, print cracking and fade before launch.</p></details>'
  +'<details><summary>Size &amp; fit</summary><p>Take your usual size for the intended oversized fall; size down for a neater fit. '
  +'Indicative measurements are in the size guide; the final chart ships with the sample-approved measurements.</p></details>'
  +'<details><summary>Shipping, returns &amp; exchange</summary><p>Shipping across India, free shipping, cash on delivery and easy size exchange are planned from launch, '
  +'Exact timelines and the exchange window will be published on the policy pages before checkout opens.</p></details>'
  +'<details><summary>Manufacturer &amp; origin</summary><p>Made in India. Manufacturer name and address, country of origin and care-label details will be printed on the garment label '
  +'and published here before checkout opens, as required for sale in India.</p></details>'
  +'</div></div></div></div>'
  +'<section class="section section--soft"><div class="wrap">'
  + secHead("Keep browsing","You may also like","","#/shop/"+p.cat,"More "+CATS[p.cat])
  +'<div class="grid">'+related.map(function(x){return cardHTML(x,null,{simple:true});}).join("")+'</div>'
  +'</div></section>'
  +'<div class="sticky-spacer"></div>'
  +'<div class="sticky-buy"><div><p class="price">'+money(priceOf(p))+'</p><small id="stickyMeta">'+state.colour+' · Size '+state.size+'</small></div>'
  +'<button class="btn" id="stickyAdd">Add to cart</button></div>';
}

function pageJournal(id){
  if(!id){
    return '<div class="wrap"><div class="page-head"><p class="kicker">Notes from the burrow</p>'
      +'<h1>Journal</h1><p>Drops, design stories and the road to launch.</p></div>'
      +'<section class="section"><div class="journal">'
      +ARTICLES.map(articleCard).join("")+'</div></section></div>';
  }
  var a=null;ARTICLES.forEach(function(x){if(x.id===id)a=x;});
  if(!a)return pageNotFound("That journal article does not exist.");
  return '<div class="wrap"><section class="section"><article class="prose">'
    +'<button type="button" class="back-btn" data-back data-fallback="#/journal" aria-label="Go back">\u2190 Back</button>'
    +'<nav class="breadcrumb" style="padding:0 0 24px"><a href="#/home">Home</a> / <a href="#/journal">Journal</a></nav>'
    +'<h1 style="font-size:clamp(30px,4.4vw,44px);font-weight:600;margin-bottom:8px;line-height:1.15">'+a.title+'</h1>'
    +'<p class="meta">'+a.date+' · THE FERRET COMPANY</p>'
    +'<div class="carousel journal-carousel" id="journalCarousel" tabindex="0" role="region" aria-roledescription="carousel" aria-label="Article photos — swipe or use arrow keys. Tap a photo to zoom.">'
    +'<div class="carousel__track">'
    + a.gallery.map(function(g){
        return '<div class="carousel__slide" data-caption="'+esc(g[1])+'">'
          +'<img src="'+IMG[g[0]]+'" alt="'+esc(g[2])+'" decoding="async"></div>';
      }).join("")
    +'</div>'+carouselArrows(a.gallery.length)
    +'<span class="journal-caption" id="journalCaption">'+esc(a.gallery[0][1])+'</span>'
    + carouselDots(a.gallery.length)+'</div>'
    + a.body.map(function(p){return '<p>'+p+'</p>';}).join("")
    +'<p style="margin-top:32px"><a class="btn" href="#/shop">Shop tees</a></p>'
    +'</article></section></div>';
}

var POLICIES={
  shipping:{title:"Shipping policy",body:[
    "Status: preview. Checkout is closed until the sample passes its wash test, so no orders are taken or shipped yet.",
    "Planned at launch: shipping across India, free shipping and cash on delivery are intended, with an estimated delivery window of 3–7 business days after dispatch depending on pincode. The exact timeline for your pincode will be shown at checkout before you pay.",
    "Once an order ships, a tracking link will be sent by email and WhatsApp. Any change to shipping charges or timelines will be published here before checkout opens."]},
  returns:{title:"Returns & exchange",body:[
    "Status: preview. No orders exist yet, so there is nothing to return or exchange.",
    "Planned at launch: easy size exchange, with the exact window (days from delivery), pickup or self-ship steps, and refund timeline published here before checkout opens. Refunds, where applicable, will go back to the original payment method or bank account for COD orders.",
    "If a product ever arrives damaged, misprinted or different from what was ordered, it will be replaced or refunded — that is the whole point of wash-testing the sample first."]},
  privacy:{title:"Privacy policy",body:[
    "This preview site does not run accounts or checkout. Your cart, wishlist, colour choices and burrow-list email are saved only in your own browser (local storage on this device) so they survive a refresh; they are not sent to us, and clearing your browser data removes them.",
    "When the store opens, we will collect only what an order needs: your name, delivery address and contact details for delivery and order updates. We will never sell your details.",
    "The full policy, including payment processing and data retention, will be published here before checkout opens."]},
  terms:{title:"Terms of service",body:[
    "THE FERRET COMPANY (T.F.Co) is preparing to sell oversized heavyweight T-shirts and, in time, the other categories listed on the Collections page. This site is currently a preview: prices shown are preview prices, and no sale, payment or shipment takes place here.",
    "Preview prices are in Indian Rupees (INR). Final prices, taxes, shipping terms and payment options will be confirmed at checkout when the store opens.",
    "Designs and artwork shown here belong to THE FERRET COMPANY. Full terms will be published here before checkout opens."]}
};
function pagePolicy(key){
  var p=POLICIES[key]||POLICIES.terms;
  return '<div class="wrap"><section class="section"><div class="prose">'
    +'<h1 class="display" style="font-size:clamp(38px,5vw,54px);margin-bottom:24px">'+p.title+'</h1>'
    + p.body.map(function(x){return '<p>'+x+'</p>';}).join("")
    +'<p style="margin-top:32px"><a class="btn btn--outline" href="#/contact">Contact us</a></p>'
    +'</div></section></div>';
}

/* ================= HEADER ================= */
document.getElementById("menuBtn").innerHTML=icon("menu");
document.querySelectorAll("[data-close]").forEach(function(b){b.innerHTML=icon("close");});
function iconStack(name,label,count){
  return '<span class="icon-stack">'+icon(name)+'<small>'+label+'</small></span>'
    +(count?'<span class="count-badge">'+count+'</span>':"");
}
function renderHeaderIcons(){
  var n=cart.reduce(function(s,i){return s+i.qty;},0);
  document.getElementById("wishlistBtn").innerHTML=iconStack("heart","Wishlist",wishlist.length);
  document.getElementById("cartBtn").innerHTML=iconStack("bag","Cart",n);
}
var CATNAV=[
  ["#/shop","All Tees","shop"],
  ["#/shop/creative","Creative Variety","creative"],
  ["#/shop/sacred","Sacred Geometry","sacred"],
  ["#/shop/zodiac","Zodiac","zodiac"],
  ["#/shop/quiet","Quiet Lines","quiet"],
  ["#/collections","Collections","collections"],
  ["#/about","About","about"],["#/faq","FAQ","faq"],["#/contact","Contact","contact"]
];
document.getElementById("catNav").innerHTML=CATNAV.map(function(c){
  return '<a href="'+c[0]+'" data-nav="'+c[2]+'">'+c[1]+'</a>';
}).join("");
document.getElementById("drawerNav").innerHTML=[
  ["#/home","Home",""],["#/shop","All Tees","shop"],
  ["#/shop/creative","Creative Variety","creative"],["#/shop/sacred","Sacred Geometry","sacred"],
  ["#/shop/zodiac","Zodiac","zodiac"],["#/shop/quiet","Quiet Lines","quiet"],
  ["#/collections","Collections","collections"],["#/about","About","about"],["#/faq","FAQ","faq"],["#/contact","Contact","contact"]
].map(function(n){
  return '<a href="'+n[0]+'" data-nav="'+n[2]+'">'+n[1]+'<span aria-hidden="true">→</span></a>';
}).join("");
function syncNav(navKey){
  document.querySelectorAll("#catNav a,#drawerNav a").forEach(function(a){
    var on=!!navKey&&a.getAttribute("data-nav")===navKey;
    a.classList.toggle("on",on);
    if(on)a.setAttribute("aria-current","page");else a.removeAttribute("aria-current");
  });
}
/* nav underline is set by route() alone, so it can never stick
   on the wrong page after a click */

/* search (desktop + mobile boxes share behaviour) */
function buildSearch(boxId,inputId){
  var box=document.getElementById(boxId);
  box.innerHTML=icon("search")
    +'<input id="'+inputId+'" type="search" autocomplete="off" '
    +'placeholder="Search quiet, zodiac, leo, samurai…" aria-label="Search products">'
    +'<div class="search-results" id="'+inputId+'Results"></div>';
  var input=document.getElementById(inputId), results=document.getElementById(inputId+"Results");
  function render(){
    var q=input.value.trim();
    if(!q){
      results.innerHTML='<p class="search-empty">Try a design:</p><div class="suggest" style="justify-content:flex-start;padding:0 8px 8px">'
        +["quiet","zodiac","leo","samurai","tiger","geometry"].map(function(w){
            return '<a href="#/search/'+w+'">'+w+'</a>';}).join("")+'</div>';
      results.classList.add("show"); return;
    }
    var hits=searchHits(q);
    results.innerHTML=hits.length?hits.slice(0,6).map(function(p){
      return '<a class="search-hit" href="#/product/'+p.id+'"><img src="'+p.img+'" alt="">'
        +'<span><b>'+p.name+'</b><span>'+money(priceOf(p))+' · '+CATS[p.cat]+'</span></span></a>';
    }).join("")+(hits.length>6?'<a class="search-all" href="#/search/'+encodeURIComponent(q)+'">See all '+hits.length+' results</a>':"")
     :'<p class="search-empty">No designs match “'+esc(q)+'”. Try “zodiac”, “leo” or “samurai”.</p>';
    results.classList.add("show");
  }
  input.addEventListener("input",function(){
    document.querySelectorAll(".search-box input").forEach(function(o){
      if(o!==input)o.value=input.value;});
    render();
  });
  input.addEventListener("focus",render);
  input.addEventListener("keydown",function(e){
    if(e.key==="Enter"){
      e.preventDefault(); results.classList.remove("show");
      location.hash="#/search/"+encodeURIComponent(input.value.trim());
    }
    if(e.key==="Escape"){results.classList.remove("show");input.blur();}
  });
  results.addEventListener("click",function(){results.classList.remove("show");});
  document.addEventListener("click",function(e){
    if(!box.contains(e.target))results.classList.remove("show");
  });
}
buildSearch("searchBoxDesktop","searchDesktop");
buildSearch("searchBoxMobile","searchMobile");

/* ================= ROUTER ================= */
var app=document.getElementById("app");
var toastEl=document.getElementById("toast"),toastTimer=null;
function toast(msg){
  toastEl.textContent=msg;toastEl.classList.add("show");
  clearTimeout(toastTimer);toastTimer=setTimeout(function(){toastEl.classList.remove("show");},3200);
}
function clearToast(){
  clearTimeout(toastTimer);toastEl.classList.remove("show");toastEl.textContent="";
}
var lastPage=null;
var TITLES={home:"THE FERRET COMPANY — Oversized Graphic Tees | T.F.Co",
  shop:"Oversized Graphic Tees — THE FERRET COMPANY",
  collections:"Collections — THE FERRET COMPANY",about:"About us — THE FERRET COMPANY",
  contact:"Contact us — THE FERRET COMPANY",journal:"Journal — THE FERRET COMPANY"};

function route(){
  clearToast();
  var rawHash=(location.hash||"#/home").replace(/^#\//,"");
  var qPos=rawHash.indexOf("?"), hash=qPos>-1?rawHash.slice(0,qPos):rawHash;
  var params={};
  if(qPos>-1)rawHash.slice(qPos+1).split("&").forEach(function(kv){
    var eq=kv.indexOf("="); if(eq<0)return;
    try{params[decodeURIComponent(kv.slice(0,eq))]=decodeURIComponent(kv.slice(eq+1).replace(/\+/g," "));}catch(e){}
  });
  var parts=hash.split("/"), page=parts[0]||"home", arg=parts[1]||null;
  var html, title=TITLES[page]||TITLES.home, navKey=page;
  /* reset card/filter previews BEFORE rendering, so nothing leaks
     into this page's cards or related products */
  if(page!=="shop"){state.fColour="";state.fSize="";}
  if(page!==lastPage)cardColour={};
  
  if(page==="shop"&&params.colour&&COLOURS.some(function(c){return c.name===params.colour;}))
    state.fColour=params.colour;
  if(page==="shop"&&params.size&&SIZES.indexOf(params.size)>-1)state.fSize=params.size;
  if(params.q&&(page==="shop"||page==="search")){
    html=pageSearch(params.q);title="Search — THE FERRET COMPANY";navKey="";page="search";
  }
  else if(page==="search"){html=pageSearch(safeDecode(arg||""));title="Search — THE FERRET COMPANY";navKey="";}
  else if(page==="faq"){html=pageFaq();title="FAQ — THE FERRET COMPANY";}
  else if(page==="track"){html=pageTrack();title="Track your order — THE FERRET COMPANY";}
  else if(page==="shop"){
    if(arg==="sample")arg="creative";
    if(arg==="zodiac-colour")arg="zodiac";
    if(arg&&!CATS[arg]){html=pageNotFound("That collection does not exist.");title="Not found — THE FERRET COMPANY";navKey="";}
    else{html=pageShop(arg||"all");navKey=arg&&CATS[arg]&&arg!=="all"?arg:"shop";}
  }
  else if(page==="collections"){html=pageCollections();navKey="collections";}
  else if(page==="about")html=pageAbout();
  else if(page==="contact")html=pageContact();
  else if(page==="journal"){html=pageJournal(arg);navKey="";}
  else if(page==="policy"){html=pagePolicy(arg);navKey="";
    title=(POLICIES[arg]?POLICIES[arg].title:"Policies")+" — THE FERRET COMPANY";}
  else if(page==="product"){
    var p=byId(arg);
    /* no leak: a colour/size previewed on a card or in shop filters
       never carries into the product page or its related cards */
    state.colour=p?defaultColour(p):"Black";
    state.size="M"; state.qty=1; state.view="main";
    html=pageProduct(arg);
    if(p){title=p.name+" — THE FERRET COMPANY";navKey="";}
    else title="Design not found — THE FERRET COMPANY";
  }
  else if(page==="home"||page===""){page="home";html=pageHome();navKey="";}
  else{html=pageNotFound("That page does not exist.");title="Not found — THE FERRET COMPANY";navKey="";}
  document.title=title;
  var syncQ=params.q||((page==="search")?safeDecode(arg||""):"");
  document.querySelectorAll(".search-box input").forEach(function(o){o.value=syncQ;});
  document.querySelectorAll(".search-results").forEach(function(r){r.classList.remove("show");});
  app.innerHTML='<div class="page">'+html+'</div>';
  syncNav(navKey);
  /* big newsletter block is home-only; other pages get the footer form.
     Typed email never travels between pages. */
  document.getElementById("newsletterSection").hidden=page!=="home";
  document.getElementById("footerNewsletter").hidden=page==="home";
  if(page!==lastPage){
    document.querySelectorAll(".newsletter-form input").forEach(function(i){
      i.value="";i.removeAttribute("aria-invalid");});
    document.querySelectorAll(".newsletter .form-msg,.footer-news .form-msg")
      .forEach(function(m){m.textContent="";m.className="form-msg";});
  }
  lastPage=page;
  closeAll();
  window.scrollTo({top:0,left:0,behavior:"instant"});
  bindPage();
}
window.addEventListener("hashchange",route);

/* ================= SWIPE CAROUSELS ================= */
var productCar=null, heroCar=null, journalCar=null, heroColour="Black";
function bindCarousel(root,onChange,opts){
  opts=opts||{}; opts.loop=true; /* every gallery loops: end -> first, first -> last */
  if(!root)return null;
  var track=root.querySelector(".carousel__track"),
      realSlides=Array.prototype.slice.call(root.querySelectorAll(".carousel__slide")),
      dots=root.querySelectorAll("[data-car-dot]"),
      prev=root.querySelector("[data-car-prev]"),
      next=root.querySelector("[data-car-next]"),
      counter=root.querySelector("[data-car-counter]"),
      n=realSlides.length, idx=0,
      reduced=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if(!dots.length&&root.parentElement)
    dots=root.parentElement.querySelectorAll(":scope > .carousel__bar [data-car-dot]");
  realSlides.forEach(function(sl,i){
    if(!sl.getAttribute("role"))sl.setAttribute("role","group");
    sl.setAttribute("aria-roledescription","slide");
    if(!sl.getAttribute("aria-label"))sl.setAttribute("aria-label",(i+1)+" of "+n);
  });
  /* clone last->front and first->end so swipe/drag/arrows wrap seamlessly */
  function cloneOf(sl){
    var c=sl.cloneNode(true);
    c.setAttribute("aria-hidden","true"); c.removeAttribute("id");
    c.querySelectorAll("[id]").forEach(function(el){el.removeAttribute("id");});
    c.querySelectorAll("a,button,input,select,textarea,[tabindex]").forEach(function(el){
      el.setAttribute("tabindex","-1");});
    return c;
  }
  if(n>1){
    track.insertBefore(cloneOf(realSlides[n-1]),realSlides[0]);
    track.appendChild(cloneOf(realSlides[0]));
  }
  var slides=track.querySelectorAll(".carousel__slide"); /* physical: clone,0..n-1,clone */
  function physLeft(pos){return slides[pos].offsetLeft-slides[0].offsetLeft;}
  function jump(pos){track.scrollLeft=physLeft(pos);}
  if(n>1)jump(1);
  function sync(){
    dots.forEach(function(d,i){
      d.classList.toggle("on",i===idx);
      if(i===idx)d.setAttribute("aria-current","true");else d.removeAttribute("aria-current");
    });
    /* only the visible slide is operable/readable: off-screen slides
       are inert + aria-hidden so their links never sit occluded
       under the current slide for keyboard or touch users */
    realSlides.forEach(function(sl,i){
      if(i===idx){sl.removeAttribute("aria-hidden");sl.removeAttribute("inert");}
      else{sl.setAttribute("aria-hidden","true");sl.setAttribute("inert","");}
    });
    if(prev)prev.disabled=false;
    if(next)next.disabled=false;
    if(counter)counter.textContent=(idx+1)+" / "+n;
    root.setAttribute("data-car-index",idx);
    if(onChange)onChange(idx);
  }
  var progPos=null, progTimer=null, settleTimer=null;
  function go(i,smooth){
    if(n<2){idx=0;sync();return;}
    var target=((i%n)+n)%n;
    /* animate through the clone when wrapping, then silently re-centre */
    var pos=target+1;
    if(idx===n-1&&target===0)pos=n+1;
    else if(idx===0&&target===n-1)pos=0;
    idx=target; progPos=pos;
    clearTimeout(progTimer); clearTimeout(settleTimer);
    var rapid=false;
    track.scrollTo({left:physLeft(pos),
      behavior:(smooth===false||reduced)?"auto":"smooth"});
    sync();
    progTimer=setTimeout(function(){
      progPos=null;
      if(pos===0)jump(n); else if(pos===n+1)jump(1);
    },(smooth===false||reduced)?30:650);
  }
  var scrollTick=false;
  track.addEventListener("scroll",function(){
    if(scrollTick)return; scrollTick=true;
    requestAnimationFrame(function(){
      scrollTick=false;
      if(!track.clientWidth||n<2)return;
      var pos=Math.round(track.scrollLeft/track.clientWidth);
      if(progPos!==null){
        if(pos===progPos){/* arrived; settle timer re-centres clones */}
        return;
      }
      /* free swipe/drag settled: wrap clones back to the real slide */
      clearTimeout(settleTimer);
      settleTimer=setTimeout(function(){
        var p2=Math.round(track.scrollLeft/track.clientWidth);
        if(p2<=0){idx=n-1;jump(n);sync();}
        else if(p2>=n+1){idx=0;jump(1);sync();}
        else if(p2-1!==idx){idx=p2-1;sync();}
      },90);
      var logical=((pos-1)%n+n)%n;
      if(logical!==idx){idx=logical;sync();}
    });
  },{passive:true});
  if(prev)prev.addEventListener("click",function(){go(idx-1);});
  if(next)next.addEventListener("click",function(){go(idx+1);});
  dots.forEach(function(d){
    d.addEventListener("click",function(){go(parseInt(d.getAttribute("data-car-dot"),10));});
  });
  root.addEventListener("keydown",function(e){
    if(e.key==="ArrowRight"){e.preventDefault();e.stopPropagation();go(idx+1);}
    else if(e.key==="ArrowLeft"){e.preventDefault();e.stopPropagation();go(idx-1);}
  });
  var drag=null;
  track.addEventListener("pointerdown",function(e){
    if(e.pointerType!=="mouse"||e.button!==0)return;
    drag={x:e.clientX,left:track.scrollLeft,moved:0,dx:0,id:e.pointerId};
  });
  track.addEventListener("pointermove",function(e){
    if(!drag)return;
    var dx=e.clientX-drag.x; drag.dx=dx;
    if(Math.abs(dx)>4){
      if(!drag.moved){try{track.setPointerCapture(drag.id);}catch(err){}}
      drag.moved=Math.abs(dx);track.classList.add("dragging");
    }
    if(drag.moved)track.scrollLeft=drag.left-dx;
  });
  function endDrag(){
    if(!drag)return;
    var moved=drag.moved, dx=drag.dx; drag=null;
    track.classList.remove("dragging");
    if(moved>8){
      root.setAttribute("data-dragged-at",Date.now());
      if(Math.abs(dx)>48)go(idx+(dx<0?1:-1));
      else go(idx);
    }
  }
  track.addEventListener("pointerup",endDrag);
  track.addEventListener("pointercancel",endDrag);
  root.addEventListener("click",function(e){
    if(Date.now()-parseInt(root.getAttribute("data-dragged-at")||"0",10)<350){
      e.preventDefault(); e.stopPropagation();
    }
  },true);
  var resizeTick=null;
  function onResize(){
    if(!document.body.contains(root)){window.removeEventListener("resize",onResize);return;}
    clearTimeout(resizeTick);
    resizeTick=setTimeout(function(){jump(idx+1);},120);
  }
  window.addEventListener("resize",onResize);
  sync();
  return {go:go,index:function(){return idx;},count:n,
    wasDragged:function(){
      return Date.now()-parseInt(root.getAttribute("data-dragged-at")||"0",10)<350;}};
}

/* ================= LIGHTBOX (prev/next, dots, swipe, keyboard) ================= */
var lbItems=[], lbIdx=0, lbOnNav=null, lbSwipedAt=0;
function updateLightbox(){
  var item=lbItems[lbIdx]; if(!item)return;
  var li=document.getElementById("lbImg");
  li.src=item.src; li.alt=item.alt||"";
  var sc=document.getElementById("lbScroll");
  sc.style.setProperty("--lb-scale",item.crop?item.crop[0]:1);
  sc.style.setProperty("--lb-origin",item.crop?item.crop[1]:"50% 50%");
  li.classList.remove("zoomed");
  document.getElementById("lbScroll").classList.remove("zoomed");
  document.getElementById("lbZoom").textContent="Zoom in";
  document.getElementById("lbCap").textContent=
    (lbIdx+1)+" / "+lbItems.length+(item.caption?" · "+item.caption:item.alt?" · "+item.alt:"");
  document.getElementById("lbPrev").disabled=false;
  document.getElementById("lbNext").disabled=false;
  var dots=document.getElementById("lbDots"), out="";
  for(var i=0;i<lbItems.length;i++)
    out+='<button type="button" class="car-dot'+(i===lbIdx?" on":"")
      +'" data-lb-dot="'+i+'" aria-label="Go to picture '+(i+1)+' of '+lbItems.length+'"'
      +(i===lbIdx?' aria-current="true"':"")+'></button>';
  dots.innerHTML=out;
}
function lbGo(i){
  if(!lbItems.length)return;
  lbIdx=((i%lbItems.length)+lbItems.length)%lbItems.length;
  updateLightbox();
  if(lbOnNav)lbOnNav(lbIdx);
}
function openLightbox(items,idx,onNav){
  lbItems=items; lbIdx=idx||0; lbOnNav=onNav||null;
  updateLightbox();
  var lb=document.getElementById("lightbox");
  lb.classList.add("show");
  document.body.style.overflow="hidden";
  activateDialog(lb,document.activeElement);
}
function closeLightbox(){
  var lb=document.getElementById("lightbox");
  var was=lb.classList.contains("show");
  lb.classList.remove("show"); lb.setAttribute("aria-hidden","true");
  document.body.style.overflow="";
  if(was&&openDialogEl===lb)deactivateDialog();
}

function bindPage(){
  productCar=null; heroCar=null; journalCar=null;
  var filtersToggle=document.getElementById("filtersToggle");
  if(filtersToggle)filtersToggle.addEventListener("click",function(){
    var panel=document.getElementById("shopFilters");
    var open=panel.classList.toggle("open");
    filtersToggle.setAttribute("aria-expanded",open);
  });
  var heroEl=document.getElementById("heroCarousel");
  if(heroEl){
    heroColour="Black";
    var heroThemes=["ink","rust","midnight","cream"];
    heroEl.setAttribute("data-theme","ink");
    heroCar=bindCarousel(heroEl,function(i){
      heroEl.setAttribute("data-theme",heroThemes[i]||"ink");
    },{loop:true});
    /* gentle auto-advance; pauses on hover, focus, touch and after
       any manual move, and never runs for reduced-motion users */
    var heroTimer=null, heroPaused=false, heroUserPaused=false, heroHoldUntil=0,
        heroReduced=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    function heroTick(){
      if(heroPaused||heroUserPaused||document.hidden||Date.now()<heroHoldUntil)return;
      if(!document.body.contains(heroEl)){clearInterval(heroTimer);return;}
      heroCar.go(heroCar.index()+1);
    }
    if(!heroReduced)heroTimer=setInterval(heroTick,5500);
    /* visible pause/play control: aria-pressed + label always match
       the real autoplay state; reduced-motion starts paused */
    var pauseBtn=heroEl.querySelector("[data-hero-pause]");
    function syncPauseBtn(){
      if(!pauseBtn)return;
      var paused=heroUserPaused||(heroReduced&&!heroTimer);
      pauseBtn.setAttribute("aria-pressed",paused?"true":"false");
      pauseBtn.setAttribute("aria-label",paused
        ?"Play automatic hero slides":"Pause automatic hero slides");
      pauseBtn.querySelector("span").textContent=paused?"▶":"❚❚";
    }
    if(pauseBtn)pauseBtn.addEventListener("click",function(){
      if(heroUserPaused||(heroReduced&&!heroTimer)){
        heroUserPaused=false; heroHoldUntil=0;
        if(!heroTimer)heroTimer=setInterval(heroTick,5500);
      }else heroUserPaused=true;
      syncPauseBtn();
    });
    syncPauseBtn();
    heroEl.addEventListener("pointerenter",function(){heroPaused=true;});
    heroEl.addEventListener("pointerleave",function(){heroPaused=false;});
    heroEl.addEventListener("focusin",function(){heroPaused=true;});
    heroEl.addEventListener("focusout",function(){heroPaused=false;});
    heroEl.addEventListener("pointerdown",function(e){
      if(e.target.closest&&e.target.closest("[data-hero-pause]"))return;
      heroHoldUntil=Date.now()+9000;});
    heroEl.addEventListener("touchstart",function(){heroHoldUntil=Date.now()+9000;},{passive:true});
    heroEl.addEventListener("click",function(e){
      if(e.target.closest&&e.target.closest("[data-hero-pause]"))return;
      heroHoldUntil=Date.now()+9000;});
  }
  var journalEl=document.getElementById("journalCarousel");
  if(journalEl){
    journalCar=bindCarousel(journalEl,function(i){
      var slide=journalEl.querySelectorAll(".carousel__slide:not([aria-hidden])")[i],
          cap=document.getElementById("journalCaption");
      if(slide&&cap)cap.textContent=slide.getAttribute("data-caption")||"";
    },{loop:true});
    journalEl.querySelector(".carousel__track").addEventListener("click",function(){
      if(journalCar.wasDragged())return;
      var items=[];
      journalEl.querySelectorAll(".carousel__slide:not([aria-hidden])").forEach(function(slide){
        var img=slide.querySelector("img");
        items.push({src:img.src,alt:img.alt,caption:slide.getAttribute("data-caption")||""});
      });
      openLightbox(items,journalCar.index(),function(i){journalCar.go(i);});
    });
  }
  var productEl=document.getElementById("productCarousel");
  if(productEl){
    productCar=bindCarousel(productEl,function(i){
      var p=currentProduct(); if(!p)return;
      var v=productViews(p)[i]; if(!v)return;
      state.view=v.key;
      syncProductChrome();
    },{loop:true});
    productEl.querySelector(".carousel__track").addEventListener("click",function(){
      if(productCar.wasDragged())return;
      var p=currentProduct(); if(!p)return;
      var items=productViews(p).map(function(v){
        return {src:variantImg(v.base,state.colour),alt:v.alt,caption:v.caption,crop:v.crop};});
      openLightbox(items,productCar.index(),function(i){productCar.go(i);});
    });
  }
  app.querySelectorAll("[data-fcolour]").forEach(function(b){
    b.addEventListener("click",function(){
      var c=b.getAttribute("data-fcolour");
      state.fColour=(state.fColour===c?"":c);
      route();
    });
  });
  app.querySelectorAll("[data-fsize]").forEach(function(b){
    b.addEventListener("click",function(){
      var z=b.getAttribute("data-fsize");
      state.fSize=(state.fSize===z?"":z);
      route();
    });
  });
  ["clearFilters","clearFilters2"].forEach(function(id){
    var el=document.getElementById(id);
    if(el)el.addEventListener("click",function(){
      state.fColour="";state.fSize="";cardColour={};route();
    });
  });
  /* hero colour photos load on demand / swatch hover, not eagerly */
  app.querySelectorAll("[data-hero-colour]").forEach(function(b){
    b.addEventListener("pointerenter",function(){
      app.querySelectorAll("[data-hero-img]").forEach(function(img){
        var pp=byId(img.getAttribute("data-hero-img")); if(!pp)return;
        var im=new Image(); im.src=heroImg(pp,b.getAttribute("data-hero-colour"));});
    });
    b.addEventListener("click",function(){
      heroColour=b.getAttribute("data-hero-colour");
      app.querySelectorAll("[data-hero-colour]").forEach(function(x){
        x.classList.toggle("on",x===b);});
      app.querySelectorAll("[data-hero-img]").forEach(function(img){
        var p=byId(img.getAttribute("data-hero-img")); if(!p)return;
        img.src=heroImg(p,heroColour); img.alt=altText(p,heroColour);
        img.setAttribute("data-colour",heroColour);
      });
      /* hero colour touches hero slides only — cards below keep theirs */
      app.querySelectorAll(".heroColourName").forEach(function(hn){hn.textContent=heroColour;});
    });
  });
  var pinBtn=document.getElementById("pinCheck");
  if(pinBtn){
    var runPin=function(){
      var v=document.getElementById("pinInput").value.trim(),
          msg=document.getElementById("pinMsg");
      if(!/^[1-9][0-9]{5}$/.test(v)){
        msg.textContent="Enter a valid 6-digit Indian pincode.";
        msg.classList.add("err"); return;
      }
      msg.classList.remove("err");
      var metro=["110","400","411","380","500","560","600","700"].indexOf(v.slice(0,3))>-1;
      var remote=v.slice(0,2)==="79"||v.slice(0,3)==="744"||v.slice(0,2)==="18"||v.slice(0,2)==="19";
      var lo=remote?5:(metro?2:3), hi=remote?9:(metro?5:7);
      function addBiz(days){
        var d=new Date(), added=0;
        while(added<days){d.setDate(d.getDate()+1); if(d.getDay()!==0)added++;}
        return d.toLocaleDateString("en-IN",{day:"numeric",month:"short"});
      }
      msg.textContent="Indicative planned window for "+v+": "+lo+"–"+hi+" business days after dispatch "
        +"(approx "+addBiz(lo)+"–"+addBiz(hi)+" if dispatched today). "
        +"Checkout is closed during preview — exact date, free shipping and COD confirm at launch.";
    };
    pinBtn.addEventListener("click",runPin);
    document.getElementById("pinInput").addEventListener("keydown",function(e){
      if(e.key==="Enter"){e.preventDefault();runPin();}
    });
  }
  var dl=document.getElementById("downloadCard");
  if(dl)dl.addEventListener("click",function(){
    var p=currentProduct(); if(!p)return;
    var img=new Image();
    img.onload=function(){
      var c=document.createElement("canvas"); c.width=900; c.height=1180;
      var x=c.getContext("2d");
      x.fillStyle="#FAFAF7"; x.fillRect(0,0,900,1180);
      var ih=860, iw=ih*img.width/img.height;
      if(iw>900){iw=900;ih=iw*img.height/img.width;}
      x.drawImage(img,(900-iw)/2,20,iw,ih);
      x.fillStyle="#171717"; x.fillRect(0,900,900,10);
      x.fillStyle="#171717"; x.font="600 34px Barlow, sans-serif";
      x.fillText("THE FERRET COMPANY · T.F.Co",48,972);
      x.font="500 40px Barlow, sans-serif";
      x.fillText(shortName(p),48,1030);
      x.fillStyle="#57534A"; x.font="400 32px Barlow, sans-serif";
      x.fillText(state.colour+" · Size "+state.size+" · "+money(priceOf(p))+" preview",48,1086);
      x.fillText("THE FERRET COMPANY",48,1136);
      c.toBlob(function(blob){
        var a=document.createElement("a");
        a.href=URL.createObjectURL(blob);
        a.download="tfco-"+p.id+"-"+state.colour.toLowerCase()+".png";
        document.body.appendChild(a); a.click(); a.remove();
        setTimeout(function(){URL.revokeObjectURL(a.href);},4000);
        toast("Design card downloaded — send it to whoever needs convincing.");
      },"image/png");
    };
    img.onerror=function(){toast("Could not build the card — try again in a moment.");};
    img.src=productImg(p,state.colour);
  });
  app.querySelectorAll("[data-filter]").forEach(function(b){
    b.addEventListener("click",function(){
      var k=b.getAttribute("data-filter");
      location.hash = k==="all" ? "#/shop" : "#/shop/"+k;
    });
  });
  var sort=document.getElementById("sortSel");
  if(sort)sort.addEventListener("change",function(){state.sort=sort.value;route();});
  app.querySelectorAll("[data-size]").forEach(function(b){
    b.addEventListener("click",function(){
      state.size=b.getAttribute("data-size");
      app.querySelectorAll("[data-size]").forEach(function(x){
        x.classList.toggle("on",x===b);x.setAttribute("aria-pressed",x===b);
      });
      var hint=document.getElementById("sizeHint");
      if(hint)hint.textContent="— "+state.size+" selected";
      updateStickyMeta();
    });
  });
  app.querySelectorAll("[data-card-colour]").forEach(function(b){
    b.addEventListener("pointerenter",function(){
      var pp=byId(b.getAttribute("data-card-id"));
      if(pp){var im=new Image();im.src=productImg(pp,b.getAttribute("data-card-colour"));}
    });
    b.addEventListener("click",function(){
      setCardColour(b.getAttribute("data-card-id"),b.getAttribute("data-card-colour"));
    });
  });
  app.querySelectorAll("button[data-colour]").forEach(function(b){
    b.addEventListener("click",function(){
      state.colour=b.getAttribute("data-colour");
      app.querySelectorAll("button[data-colour]").forEach(function(x){
        x.classList.toggle("on",x===b);x.setAttribute("aria-pressed",x===b);
      });
      var hint=document.getElementById("colourHint");
      if(hint)hint.textContent="— "+state.colour+" selected";
      showProductView();
      updateStickyMeta();
    });
  });
  app.querySelectorAll("button[data-colour]").forEach(function(b){
    b.addEventListener("pointerenter",function(){
      var pp=currentProduct(); if(!pp)return;
      var c=b.getAttribute("data-colour"), im=new Image();
      im.src=productImg(pp,c);
      var im2=new Image(); im2.src=variantImg(pp.id==="cat-sidecar"?"tee-cat-sidecar":"tee-front",c);
    });
  });
  app.querySelectorAll("[data-qty]").forEach(function(b){
    b.addEventListener("click",function(){
      state.qty=Math.max(1,Math.min(10,state.qty+parseInt(b.getAttribute("data-qty"),10)));
      document.getElementById("qtyOut").textContent=state.qty;
    });
  });
  var add=document.getElementById("addToCart"), buy=document.getElementById("buyNow");
  if(add)add.addEventListener("click",function(){addCurrent(false);});
  if(buy)buy.addEventListener("click",function(){addCurrent(true);});
  app.querySelectorAll("[data-quick]").forEach(function(b){
    b.addEventListener("click",function(){
      var p=byId(b.getAttribute("data-quick"));
      cardSize[p.id]=b.getAttribute("data-qsize");
      app.querySelectorAll('[data-quick="'+p.id+'"]').forEach(function(x){
        var on=x===b; x.classList.toggle("on",on); x.setAttribute("aria-pressed",on);});
    });
  });
  app.querySelectorAll("[data-card-add]").forEach(function(b){
    b.addEventListener("click",function(){
      var p=byId(b.getAttribute("data-card-add")), colour=cardColourOf(p);
      var size=cardSize[p.id]||state.fSize||"M";
      addToCart(p.id,size,1,colour);
      toast(shortName(p)+" ("+colour+", "+size+") \u2014 tucked into your cart.");
    });
  });
  app.querySelectorAll("[data-back]").forEach(function(b){
    b.addEventListener("click",function(){
      if(window.history.length>1)window.history.back();
      else location.hash=b.getAttribute("data-fallback")||"#/home";
    });
  });
  app.querySelectorAll("[data-wish]").forEach(function(b){
    b.addEventListener("click",function(){toggleWish(b.getAttribute("data-wish"));});
  });
  app.querySelectorAll("[data-view]").forEach(function(b){
    b.addEventListener("click",function(){
      var p=currentProduct(); if(!p)return;
      var views=productViews(p), idx=0;
      views.forEach(function(v,i){if(v.key===b.getAttribute("data-view"))idx=i;});
      state.view=views[idx].key;
      if(productCar)productCar.go(idx); else showProductView();
    });
  });
  app.querySelectorAll("[data-size-guide]").forEach(function(b){
    b.addEventListener("click",function(){
      var sm=document.getElementById("sizeModal");
      sm.classList.add("show");
      scrim.classList.add("show"); document.body.style.overflow="hidden";
      if(window.activateDialog)activateDialog(sm,b);
    });
  });
  var sticky=document.getElementById("stickyAdd");
  if(sticky)sticky.addEventListener("click",function(){addCurrent(false);});
  var stickyBar=app.querySelector(".sticky-buy"), mainAdd=document.getElementById("addToCart");
  if(stickyBar&&mainAdd&&"IntersectionObserver" in window){
    if(window.__stickyObs)window.__stickyObs.disconnect();
    window.__stickyObs=new IntersectionObserver(function(entries){
      stickyBar.classList.toggle("sticky-hide",entries[0].isIntersecting);
    },{rootMargin:"-70px 0px 0px 0px"});
    window.__stickyObs.observe(mainAdd);
  }
  var cf=document.getElementById("contactForm");
  if(cf)cf.addEventListener("submit",function(e){
    e.preventDefault();
    var name=document.getElementById("cfName").value.trim(),
        email=document.getElementById("cfEmail").value.trim(),
        body=document.getElementById("cfMsg").value.trim();
    var cmsg=document.getElementById("contactMsg");
    if(!body){
      if(cmsg){cmsg.textContent="Write a message first, then tap Copy message.";
        cmsg.className="form-msg form-msg--dark err";}
      return;
    }
    var text=(name?"Name: "+name+"\n":"")+(email?"Email: "+email+"\n":"")
      +((name||email)?"\n":"")+body;
    copyText(text,"Message copied — send it when our inbox opens at launch.",
      function(ok){
        if(!cmsg)return;
        cmsg.textContent=ok?"Message copied — send it when our inbox opens at launch."
          :"Copy did not work in this browser — select the message text and copy it manually.";
        cmsg.className="form-msg form-msg--dark "+(ok?"ok":"err");
      });
  });
}
/* tapping a colour swatch swaps the photo to that colour — on every card
   showing the design, and on the product page (main photo + thumbnails) */
function syncCardColour(id){
  var p=byId(id), colour=p?cardColourOf(p):"Black";
  if(!p)return;
  app.querySelectorAll('[data-card-img="'+id+'"]').forEach(function(img){
    img.src=productImg(p,colour); img.alt=altText(p,colour);
    img.setAttribute("data-colour",colour);
  });
  app.querySelectorAll('[data-card-id="'+id+'"]').forEach(function(b){
    var on=b.getAttribute("data-card-colour")===colour;
    b.classList.toggle("on",on); b.setAttribute("aria-pressed",on);
  });
  app.querySelectorAll('[data-card-colour-name="'+id+'"]').forEach(function(s){
    s.textContent=colour;
  });
}
function setCardColour(id,colour){
  cardColour[id]=colour;
  syncCardColour(id);
}
function syncProductChrome(){
  var p=currentProduct(); if(!p)return;
  var views=productViews(p), current=null;
  views.forEach(function(v){if(v.key===state.view)current=v;});
  app.querySelectorAll("[data-view]").forEach(function(b){
    var on=b.getAttribute("data-view")===state.view;
    b.classList.toggle("on",on); b.setAttribute("aria-pressed",on);
  });
  var cap=document.getElementById("viewCaption");
  if(cap&&current)cap.textContent=current.caption;
}
function showProductView(){
  var p=currentProduct(); if(!p)return;
  var views=productViews(p), bases={};
  views.forEach(function(v){bases[v.key]=v;});
  syncProductChrome();
  app.querySelectorAll("[data-thumb-img]").forEach(function(img){
    var v=bases[img.getAttribute("data-thumb-img")];
    if(v)img.src=variantImg(v.base,state.colour);
  });
  app.querySelectorAll("[data-slide-img]").forEach(function(img){
    var v=bases[img.getAttribute("data-slide-img")]; if(!v)return;
    img.src=variantImg(v.base,state.colour);
    img.alt=v.alt;
    img.setAttribute("data-colour",state.colour);
  });
}
function updateStickyMeta(){
  var m=document.getElementById("stickyMeta"), p=currentProduct();
  if(m&&p)m.textContent=state.colour+" · Size "+state.size;
  var pv=document.getElementById("previewingLabel");
  if(pv&&p)pv.textContent="Previewing: "+state.colour+" · Size "+state.size;
}
function currentProduct(){
  var parts=(location.hash||"").replace(/^#\//,"").split("?")[0].split("/");
  return parts[0]==="product"?byId(parts[1]):null;
}
function addToCart(id,size,qty,colour){
  if(!byId(id))return;
  colour=COLOURS.some(function(c){return c.name===colour;})?colour:"Black";
  size=SIZES.indexOf(size)>-1?size:"M";
  qty=Math.max(1,Math.min(10,parseInt(qty,10)||1));
  var found=null;
  cart.forEach(function(i){if(i.id===id&&i.size===size&&i.colour===colour)found=i;});
  if(found)found.qty=Math.min(10,found.qty+qty);
  else cart.push({id:id,size:size,qty:qty,colour:colour});
  saveStore(); renderHeaderIcons(); renderCart();
}
function addCurrent(buyNow){
  var p=currentProduct(); if(!p)return;
  if(!state.size){toast("Pick a size first — ferrets are picky about fit.");return;}
  addToCart(p.id,state.size,state.qty,state.colour);
  if(buyNow){renderCart();openDrawer("cartDrawer");}
  else toast(shortName(p)+" ("+state.colour+", "+state.size+") — tucked into your cart.");
}
function toggleWish(id){
  var p=byId(id), entry=wishEntry(id), cp=currentProduct();
  var colour=(cp&&cp.id===id)?state.colour:cardColourOf(p);
  var size=(cp&&cp.id===id)?state.size:(state.fSize||"M");
  if(entry&&entry.colour===colour&&entry.size===size){
    wishlist=wishlist.filter(function(w){return w.id!==id;});
    toast(shortName(p)+" removed from wishlist.");
  }else if(entry){
    entry.colour=colour; entry.size=size;
    toast("Wishlist updated — "+shortName(p)+" in "+colour+", size "+size+".");
  }else{
    wishlist.push({id:id,colour:colour,size:size});
    toast(shortName(p)+" saved — the ferret will guard it.");
  }
  saveStore(); renderHeaderIcons(); renderWishlist();
  app.querySelectorAll('[data-wish="'+id+'"]').forEach(function(b){
    var on=!!wishEntry(id);
    b.classList.toggle("on",on); b.setAttribute("aria-pressed",on);
    b.setAttribute("aria-label",(on?"Remove ":"Add ")+shortName(p)+(on?" from":" to")+" wishlist");
  });
}

function drawerSuggestions(){
  var picks=["samurai-sample","sacred-geometry-colour","cat-sidecar","geometric-tiger","geometry-owl"].map(byId);
  return '<div class="drawer-suggest"><h3>Start with these</h3>'
    +picks.map(function(p){
      var c=defaultColour(p);
      return '<a href="#/product/'+p.id+'"><img src="'+productImg(p,c)+'" alt="">'
        +'<span><b>'+shortName(p)+'</b><span>'+money(priceOf(p))+' · '+c+'</span></span>'
        +'<span class="go" aria-hidden="true">→</span></a>';
    }).join("")+'</div>';
}
/* cart drawer */
function renderCart(){
  var body=document.getElementById("cartBody"), foot=document.getElementById("cartFoot");
  var n=cart.reduce(function(s,i){return s+i.qty;},0);
  document.getElementById("cartTitle").textContent="Your cart"+(n?" ("+n+")":"");
  if(!cart.length){
    body.innerHTML='<div class="cart-empty">'+icon("bag")
      +'<p>Your cart is empty. The ferret is judging, gently.</p><a class="btn" href="#/shop">Fill the burrow</a></div>'
      +drawerSuggestions();
    foot.innerHTML=""; return;
  }
  body.innerHTML=cart.map(function(i,idx){
    var p=byId(i.id);
    return '<div class="cart-item"><img src="'+productImg(p,i.colour||"Black")+'" alt="">'
      +'<div style="flex:1;min-width:0"><h3>'+p.name+'</h3>'
      +'<p class="price">'+money(priceOf(p)*i.qty)+'</p>'
      +'<div class="cart-edit">'
      +'<select data-cart-colour="'+idx+'" aria-label="Colour">'
      +COLOURS.map(function(c){return '<option'+((i.colour||"Black")===c.name?" selected":"")+'>'+c.name+'</option>';}).join("")
      +'</select>'
      +'<select data-cart-size="'+idx+'" aria-label="Size">'
      +SIZES.map(function(z){return '<option'+(i.size===z?" selected":"")+'>'+z+'</option>';}).join("")
      +'</select>'
      +'<span class="cart-qty"><button data-cart-dec="'+idx+'" aria-label="Decrease quantity">−</button>'
      +'<output>'+i.qty+'</output>'
      +'<button data-cart-inc="'+idx+'" aria-label="Increase quantity">+</button></span>'
      +'</div>'
      +'<button class="remove" data-remove="'+idx+'">Remove</button></div></div>';
  }).join("");
  var total=cart.reduce(function(s,i){return s+priceOf(byId(i.id))*i.qty;},0);
  foot.innerHTML='<p class="free-ship">Preview cart, saved in this browser.</p>'
    +'<div class="bill-row"><span>Subtotal ('+n+' item'+(n===1?"":"s")+')</span><span>'+money(total)+'</span></div>'
    +'<div class="bill-row"><span>Shipping</span><span>Confirmed at launch</span></div>'
    +'<div class="bill-row"><span>Taxes</span><span>Confirmed at launch</span></div>'
    +'<div class="row" style="margin-top:8px"><span>Preview total</span><span>'+money(total)+'</span></div>'
    +'<p>Nothing is charged now. Free shipping and COD are planned for launch.</p>'
    +'<button class="btn btn--full" id="checkoutBtn">Checkout — opens at launch</button>'
    +'<div class="cart-trust"><span>'+icon("refresh")+'Easy size exchange planned at launch</span>'
    +'<span>'+icon("truck")+'Free shipping and COD planned</span></div>';
  function refresh(){
    var merged=[];
    cart.forEach(function(i){
      var f=null; merged.forEach(function(m){
        if(m.id===i.id&&m.size===i.size&&(m.colour||"Black")===(i.colour||"Black"))f=m;});
      if(f)f.qty=Math.min(10,f.qty+i.qty); else merged.push(i);
    });
    cart=merged;
    saveStore();renderHeaderIcons();renderCart();
  }
  body.querySelectorAll("[data-remove]").forEach(function(b){
    b.addEventListener("click",function(){
      cart.splice(parseInt(b.getAttribute("data-remove"),10),1); refresh();
    });
  });
  body.querySelectorAll("[data-cart-inc]").forEach(function(b){
    b.addEventListener("click",function(){
      var i=cart[parseInt(b.getAttribute("data-cart-inc"),10)];
      i.qty=Math.min(10,i.qty+1); refresh();
    });
  });
  body.querySelectorAll("[data-cart-dec]").forEach(function(b){
    b.addEventListener("click",function(){
      var idx=parseInt(b.getAttribute("data-cart-dec"),10);
      cart[idx].qty-=1; if(cart[idx].qty<1)cart.splice(idx,1); refresh();
    });
  });
  body.querySelectorAll("[data-cart-colour]").forEach(function(sel){
    sel.addEventListener("change",function(){
      cart[parseInt(sel.getAttribute("data-cart-colour"),10)].colour=sel.value; refresh();
    });
  });
  body.querySelectorAll("[data-cart-size]").forEach(function(sel){
    sel.addEventListener("change",function(){
      cart[parseInt(sel.getAttribute("data-cart-size"),10)].size=sel.value; refresh();
    });
  });
  document.getElementById("checkoutBtn").addEventListener("click",function(){
    toast("Checkout opens at launch — your cart stays saved in this browser.");
  });
}

/* wishlist drawer */
function renderWishlist(){
  var body=document.getElementById("wishlistBody"), foot=document.getElementById("wishlistFoot");
  document.getElementById("wishlistTitle").textContent=
    "Wishlist"+(wishlist.length?" ("+wishlist.length+")":"");
  if(!wishlist.length){
    body.innerHTML='<div class="cart-empty">'+icon("heart")
      +'<p>Nothing saved yet. Tap the heart on any tee to keep it here.</p>'
      +'<a class="btn" href="#/shop">Shop tees</a></div>'
      +drawerSuggestions();
    foot.innerHTML=""; return;
  }
  body.innerHTML=wishlist.map(function(w,idx){
    var p=byId(w.id);
    return '<div class="cart-item"><img src="'+productImg(p,w.colour)+'" alt="">'
      +'<div style="flex:1;min-width:0"><h3>'+p.name+'</h3>'
      +'<p class="price">'+money(priceOf(p))+'</p>'
      +'<div class="cart-edit">'
      +'<select data-wish-colour="'+idx+'" aria-label="Wishlist colour">'
      +COLOURS.map(function(c){return '<option'+(w.colour===c.name?" selected":"")+'>'+c.name+'</option>';}).join("")
      +'</select>'
      +'<select data-wish-size="'+idx+'" aria-label="Wishlist size">'
      +SIZES.map(function(z){return '<option'+(w.size===z?" selected":"")+'>'+z+'</option>';}).join("")
      +'</select></div>'
      +'<button class="remove" data-wish-add="'+idx+'">Add to cart</button> · '
      +'<button class="remove" data-wish-remove="'+w.id+'">Remove</button></div></div>';
  }).join("");
  foot.innerHTML='<a class="btn btn--outline btn--full" href="#/shop">Continue shopping</a>';
  body.querySelectorAll("[data-wish-add]").forEach(function(b){
    b.addEventListener("click",function(){
      var w=wishlist[parseInt(b.getAttribute("data-wish-add"),10)];
      addToCart(w.id,w.size,1,w.colour);
      toast("Added to cart ("+w.colour+", size "+w.size+").");
    });
  });
  body.querySelectorAll("[data-wish-colour]").forEach(function(sel){
    sel.addEventListener("change",function(){
      wishlist[parseInt(sel.getAttribute("data-wish-colour"),10)].colour=sel.value;
      saveStore(); renderWishlist();
    });
  });
  body.querySelectorAll("[data-wish-size]").forEach(function(sel){
    sel.addEventListener("change",function(){
      wishlist[parseInt(sel.getAttribute("data-wish-size"),10)].size=sel.value;
      saveStore(); renderWishlist();
    });
  });
  body.querySelectorAll("[data-wish-remove]").forEach(function(b){
    b.addEventListener("click",function(){
      var id=b.getAttribute("data-wish-remove");
      wishlist=wishlist.filter(function(w){return w.id!==id;});
      saveStore(); renderHeaderIcons(); renderWishlist();
      app.querySelectorAll('[data-wish="'+id+'"]').forEach(function(x){
        x.classList.remove("on"); x.setAttribute("aria-pressed","false");
        var wp=byId(id);
        if(wp)x.setAttribute("aria-label","Add "+shortName(wp)+" to wishlist");});
      toast("Removed from wishlist.");
    });
  });
}

/* overlays: focus trap + restore for drawers, size guide, lightbox */
var scrim=document.getElementById("scrim");
var openDialogEl=null, lastTrigger=null;
function dialogFocusables(el){
  return Array.prototype.slice.call(el.querySelectorAll(
    'a[href],button:not([disabled]),input,select,textarea,[tabindex]:not([tabindex="-1"])'))
    .filter(function(x){return x.offsetParent!==null||x===document.activeElement;});
}
function activateDialog(el,trigger){
  lastTrigger=trigger||document.activeElement;
  openDialogEl=el;
  el.setAttribute("aria-hidden","false");
  if(!el.hasAttribute("tabindex"))el.setAttribute("tabindex","-1");
  var f=dialogFocusables(el);
  (f[0]||el).focus();
}
function deactivateDialog(){
  if(openDialogEl)openDialogEl.setAttribute("aria-hidden","true");
  openDialogEl=null;
  if(lastTrigger&&document.body.contains(lastTrigger))lastTrigger.focus();
  lastTrigger=null;
}
document.addEventListener("keydown",function(e){
  if(e.key!=="Tab"||!openDialogEl)return;
  var f=dialogFocusables(openDialogEl);
  if(!f.length){e.preventDefault();openDialogEl.focus();return;}
  var first=f[0], last=f[f.length-1];
  if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus();}
  else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus();}
  else if(!openDialogEl.contains(document.activeElement)){e.preventDefault();first.focus();}
});
function openDrawer(id,trigger){
  var trig=trigger||document.activeElement;
  closeAll(true);
  document.body.classList.add("drawer-open");
  var el=document.getElementById(id);
  el.classList.add("show");
  scrim.classList.add("show");
  document.body.style.overflow="hidden";
  activateDialog(el,trig);
}
function closeAll(keepScrim){
  var wasOpen=!!document.querySelector(".drawer.show,.modal.show");
  document.querySelectorAll(".drawer,.modal").forEach(function(d){
    d.classList.remove("show"); d.setAttribute("aria-hidden","true");});
  if(wasOpen&&openDialogEl&&openDialogEl.id!=="lightbox")deactivateDialog();
  if(!keepScrim){scrim.classList.remove("show");document.body.style.overflow="";
    document.body.classList.remove("drawer-open");}
}
document.getElementById("cartBtn").addEventListener("click",function(){renderCart();openDrawer("cartDrawer",this);});
document.getElementById("wishlistBtn").addEventListener("click",function(){renderWishlist();openDrawer("wishlistDrawer",this);});
document.getElementById("menuBtn").addEventListener("click",function(){openDrawer("menuDrawer",this);});
scrim.addEventListener("click",function(){closeAll();});
document.querySelectorAll("[data-close]").forEach(function(b){
  b.addEventListener("click",function(){closeAll();});
});
document.addEventListener("keydown",function(e){
  var lbOpen=document.getElementById("lightbox").classList.contains("show");
  if(lbOpen&&(e.key==="ArrowRight"||e.key==="ArrowLeft")){
    e.preventDefault(); lbGo(lbIdx+(e.key==="ArrowRight"?1:-1)); return;
  }
  if(e.key==="Escape"){closeAll(); closeLightbox(); return;}
  if(e.key!=="ArrowRight"&&e.key!=="ArrowLeft")return;
  var t=e.target;
  if(t&&(t.tagName==="INPUT"||t.tagName==="SELECT"||t.tagName==="TEXTAREA"||t.isContentEditable))return;
  if(document.body.classList.contains("drawer-open"))return;
  if(document.querySelector(".modal.show"))return;
  var car=productCar||journalCar||heroCar;
  if(car){e.preventDefault();car.go(car.index()+(e.key==="ArrowRight"?1:-1));}
});

/* newsletter + copy */
function copyText(text,msg,onDone){
  function done(ok){
    toast(ok?msg:"Copy did not work here — select the text and copy it manually.");
    if(onDone)onDone(ok);
  }
  function fallback(){
    try{
      var ta=document.createElement("textarea");
      ta.value=text; ta.style.position="fixed"; ta.style.opacity="0";
      document.body.appendChild(ta); ta.select();
      var ok=document.execCommand("copy"); ta.remove(); done(!!ok);
    }catch(e){done(false);}
  }
  if(navigator.clipboard&&navigator.clipboard.writeText){
    navigator.clipboard.writeText(text).then(function(){done(true);},fallback);
  }else fallback();
}
document.querySelectorAll(".newsletter-form").forEach(function(form){
form.addEventListener("submit",function(e){
  e.preventDefault();
  var input=form.querySelector("input"), v=input.value.trim(),
      msg=document.getElementById(input.getAttribute("aria-describedby"));
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)){
    msg.textContent="Enter a valid email address, like you@example.com.";
    msg.className="form-msg err"; input.setAttribute("aria-invalid","true");
    input.focus(); return;
  }
  input.removeAttribute("aria-invalid");
  msg.textContent="Thanks — the burrow list opens with the store, and no email was sent or stored yet. Check back at launch to join for real.";
  msg.className="form-msg ok";
  toast("Burrow list opens at launch — no email sent or stored yet.");
});
});

document.getElementById("lbClose").addEventListener("click",closeLightbox);
document.getElementById("lbPrev").addEventListener("click",function(){lbGo(lbIdx-1);});
document.getElementById("lbNext").addEventListener("click",function(){lbGo(lbIdx+1);});
document.getElementById("lbDots").addEventListener("click",function(e){
  var d=e.target.closest?e.target.closest("[data-lb-dot]"):null;
  if(d)lbGo(parseInt(d.getAttribute("data-lb-dot"),10));
});
(function(){
  var startX=null;
  var scroller=document.getElementById("lbScroll");
  scroller.addEventListener("pointerdown",function(e){startX=e.clientX;});
  scroller.addEventListener("pointerup",function(e){
    if(startX===null)return;
    var dx=e.clientX-startX; startX=null;
    if(document.getElementById("lbImg").classList.contains("zoomed"))return;
    if(Math.abs(dx)>42){lbSwipedAt=Date.now();lbGo(lbIdx+(dx<0?1:-1));}
  });
})();
function toggleLbZoom(){
  var li=document.getElementById("lbImg"), on=li.classList.toggle("zoomed");
  document.getElementById("lbScroll").classList.toggle("zoomed",on);
  document.getElementById("lbZoom").textContent=on?"Zoom out":"Zoom in";
}
document.getElementById("lbZoom").addEventListener("click",toggleLbZoom);
document.getElementById("lbImg").addEventListener("click",function(){
  if(Date.now()-lbSwipedAt<350)return;
  toggleLbZoom();
});
document.getElementById("lightbox").addEventListener("click",function(e){
  if(e.target===this)closeLightbox();
});
loadStore();
renderHeaderIcons();
renderCart();
renderWishlist();
route();
