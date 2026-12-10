# Vitrina: marketing research and what we did with it

December 2026. This changes a few sizes and texts of `docs/vitrina-redesign.md`, where the two differ this file is newer.

## What the evidence says

"Read" means we read the study or its abstract. "Summary" means we saw only a search summary of it.

| Finding | Evidence | What it means here |
| --- | --- | --- |
| People look at public screens for 1 to 2 seconds, often from far away. Eye height gets more looks. | [Huang 2008](https://link.springer.com/chapter/10.1007/978-3-540-79576-6_14), [Dalton 2015](https://dx.doi.org/10.1145/2702123.2702150), summary | Every screen must work in one look |
| Beautiful, sensory content moves people towards the advertiser more than text with features and benefits. Tested in a high-end London department store. | [Dennis, Brakus, Gupta, Alamanos](https://ualresearchonline.arts.ac.uk/id/eprint/23925/7/0C53B0CC-E580-43BC-923A-C2F387234551.pdf), read | Photos lead, text stays short |
| Creative windows bring more people in, partly because they show the effort of the shop. Field study, 1834 people. | [Lange, Rosengren, Blom 2016](https://ideas.repec.org/a/eee/jbrese/v69y2016i3p1014-1021.html), abstract read | A cared-for window is itself the message |
| Space between the viewer and the product raises the prestige of luxury brands. It hurts everyday brands. | [Chu, Chang, Lee 2021](https://www.ama.org/press-releases/press-release-from-the-journal-of-marketing-using-spatial-distance-strategically-with-luxury-and-popular-product-displays/), summary | Keep the empty space, whole rooms over close-ups |
| Slow motion in product videos makes the product feel more luxurious. 12 experiments. | [Jung, Dubois 2023](https://knowledge.insead.edu/marketing/how-slow-motion-video-ads-make-products-more-luxurious), summary | Slow movement, never fast |
| Showing the work behind a service raises its value. Tested on travel and dating sites, later in food service. | [Buell, Norton 2011](https://pubsonline.informs.org/doi/10.1287/mnsc.1110.1376), summary | The process screen earns its place |
| Handmade products feel made with love and are more attractive. | [Fuchs, Schreier, van Osselaer 2015](https://mib.univie.ac.at/en/research/recent-publications/publikationen-detailansicht/pure/b4c66f26-9ce8-4460-a816-7f46a6c4cd0c/show/publ/Pure), summary | Show real hands and the workshop, when we have photos |
| A QR code needs about 1 cm for every 10 cm of distance. Rule of thumb from vendors. | [Pageloot](https://pageloot.com/fi/qr-codes-on/windows/), summary | Bigger codes |
| Letters need about 1 inch of height for every 10 feet of distance. Rule of thumb from the sign industry. | [Signs.com](https://www.signs.com/blog/?p=16381), summary | Bigger small text |

Evidence against us: in three field experiments, screens raised sales only in very large stores and only with a price on
them, and small stores saw a drop ([Roggeveen, Nordfält, Grewal 2016](https://doi.org/10.1016/j.jretai.2015.08.001),
summary). Those were screens inside shops, not a window for made-to-measure kitchens, and prices would hurt a
premium profile. Still, do not expect the TV alone to raise sales, measure it.

## What we changed

Distances are for a 43 inch TV, using the two rules of thumb above.

| Change | Before | After |
| --- | --- | --- |
| Tagline | 56px, easy to read from 2.4 m | 64px, 2.8 m |
| Room label | 26px, 1.1 m | 30px, 1.3 m |
| Process text | 26px, 1.1 m | 30px, 1.3 m, shorter |
| QR codes | 220px, scan from 1.1 m | 280px, 1.4 m |
| Photos | still | zoom in by 4% while they play |
| Press text | three lines | two lines |
| Online screen, bottom line | our address | opening hours |

The zoom is our own reading of the slow motion study, the study tested videos and not photos. The opening hours are
common sense and not research: whoever reads the screen already stands at the address, and needs to know when to come in.

## What we left out on purpose

Prices, offers, countdowns, "free", years of experience, star ratings and "Come in now". The premium profile matters more
than the small push they may give.

## What would help most next

1. Real photos or a slow 10 second video of our own people making and installing a kitchen, for the process screen.
2. Two or three photos of a kitchen in use: a set table, a hand on a drawer, evening light.
3. The area in `caption`, for example `Κουζίνα · Γλυφάδα`, where the client agrees. Passers-by are mostly neighbours.
4. The TV at eye height.

## How to measure it

Visits from the first QR code carry `utm_source=vitrina` in Simple Analytics. Look at them after 4 weeks, and ask every
new visitor how they found the shop. Change one thing at a time. The Instagram code cannot be measured this way.
