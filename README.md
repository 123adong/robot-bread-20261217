# The Proud Little Baker
[![make.fun](https://make.fun/badge/u-bryanphan-one-image-a-friendly-robot-trying-to-bake-febbcbef.svg)](https://make.fun/bounty/u-bryanphan-one-image-a-friendly-robot-trying-to-bake-febbcbef)
[![rank](https://make.fun/badge/u-bryanphan-one-image-a-friendly-robot-trying-to-bake-febbcbef/123adong/robot-bread-20261217/rank.svg)](https://make.fun/bounty/u-bryanphan-one-image-a-friendly-robot-trying-to-bake-febbcbef/leaderboard)
[![reward](https://make.fun/badge/u-bryanphan-one-image-a-friendly-robot-trying-to-bake-febbcbef/123adong/robot-bread-20261217/reward.svg)](https://make.fun/bounty/u-bryanphan-one-image-a-friendly-robot-trying-to-bake-febbcbef)

A single square image for the make.fun bounty "a friendly robot trying to bake":
a tiny, earnest kitchen robot — flour dusted over its round head, cheeks and
blue apron, flour handprints on the apron — grinning up in triumph as it holds
aloft a comically lopsided sourdough loaf, one side ballooned huge and golden
with a scored swirl, the other sagging and deflated. The loaf is nearly as big
as the robot. A warm oven glow sits behind it in a softly blurred, cozy
kitchen, keeping one clean comic idea in a centered silhouette: it baked
something enormous, uneven, and absolutely wonderful.

## How it was made

The artwork was generated with an AI image model from a detailed written
prompt (animated-film 3D render style, warm light, no text or watermark).
Two variants were generated; this one was chosen for the upward-looking
expression, the flour handprints, the clearest ballooned-versus-sagging loaf,
and the least cluttered background. The chosen image was then resized to
exactly 1024×1024 and optimized to under 1 MiB as `entry.png`.

## Running

`main.ts` is a dependency-free Node.js program. It copies `entry.png` (next
to it) to `/output/entry.png`, or to `$MAKEFUN_OUTPUT_DIR/entry.png` when
that environment variable is set, then verifies the image format magic bytes
and size and prints a short summary.

```sh
node main.ts
```

## Files

- `entry.png` — the artwork, 1024×1024, under 1 MiB.
- `main.ts` — copies and verifies the artwork for the bounty gate.
- `LICENSE` — MIT.
