# How do Major Video Games Render Grass?

- **Video:** [https://www.youtube.com/watch?v=bp7REZBV4P4](https://www.youtube.com/watch?v=bp7REZBV4P4)
- **Playlist #:** 37
- **Category:** Programming
- **Transcript:** [037_How-do-Major-Video-Games-Render-Grass_bp7REZBV4P4.txt](../playlist%20transcript%20text/037_How-do-Major-Video-Games-Render-Grass_bp7REZBV4P4.txt)

## TL;DR

A developer recreates the grass rendering techniques from Ghost of Tsushima's GDC talk in a browser-based WebGL-style demo, adapting each idea into a simpler version.

## Overview

The video walks through how Ghost of Tsushima's GDC talk describes rendering grass, then rebuilds each piece in a browser project. The author covers grass blade generation, placement, curved shapes, normals, view-space thickening, ambient occlusion, wind, and level of detail. The result is a simplified but similar-looking grass system, and the author stresses treating the talk as inspiration rather than a strict recipe.

## Key Points

- The grass is placed on a world split into tiles, which drive parameters such as grass density and wind for artists and other systems.
- A compute shader generates per-blade data (position, bend, and similar values) that the vertex shader consumes.
- Each blade is built from vertex IDs in the vertex shader and instanced many times, with a jittered grid giving near-uniform placement; Voronoi clumping was skipped.
- Blade shape is a cubic Bezier curve with tilt and bend parameters; the author used a simpler X-axis rotation based on height plus a random per-blade curve value.
- Normals are slightly rounded using a rotated-normal blend in place of an artist-supplied normal map, and a view-space thickening effect based on the view-normal dot product makes the grass fuller.
- Color uses a dark green base to yellowish tip gradient, with an authored gloss texture, blended specular, and a simple ambient occlusion term based on density and height.
- Wind is driven by Perlin noise sampled by position and scrolled over time, controlling both wind direction and strength; the author found the result stiffer than the game's flappy look.
- Level of detail blends from a high-detail blade (15 vertices in the talk) to a low one (7 vertices), and the author simplifies distant grass to a single quad; the demo renders millions of blades at about 1.5 ms on the GPU.

## Takeaways

- Break grass rendering into pieces: placement, per-blade shape, normals, lighting, wind, and LOD, and build them one at a time.
- A jittered grid gives good-enough uniform placement without complex clumping systems at first.
- Noise-driven wind scrolled over time is a cheap way to add believable motion to many instances.
- Treat published GDC talks as a rough guide and tune parameters visually rather than following every step.
