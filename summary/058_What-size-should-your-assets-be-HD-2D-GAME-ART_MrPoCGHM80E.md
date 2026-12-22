# What size should your assets be? | HD 2D GAME ART

- **Video:** [https://www.youtube.com/watch?v=MrPoCGHM80E](https://www.youtube.com/watch?v=MrPoCGHM80E)
- **Playlist #:** 58
- **Category:** Game Art
- **Transcript:** [058_What-size-should-your-assets-be-HD-2D-GAME-ART_MrPoCGHM80E.txt](../playlist%20transcript%20text/058_What-size-should-your-assets-be-HD-2D-GAME-ART_MrPoCGHM80E.txt)

## TL;DR

A game-art tutorial on choosing asset pixel dimensions based on target resolution, scaling, memory use, draw calls, and atlasing.

## Overview

The video explains how to decide the pixel size of 2D game assets. It starts from target screen resolution (1920x1080 as the example), suggests power-of-two dimensions, and warns against drawing far larger than needed. It then covers memory costs of large textures, draw calls, and how sprite sheets, atlases, and tile maps reduce them, with engine-specific notes for Godot and Unity.

## Key Points

- Monitors are commonly 1080p (1920x1080) or 4K; target resolution sets the pixel budget for each asset.
- Example: a bush covering about one tenth of the screen width and height needs at least about 192x108 pixels at 1080p to avoid blurring.
- Using a lower resolution than the asset needs causes blur; a higher resolution than the screen can show wastes data the monitor cannot display.
- Choose dimensions in powers of two (8, 16, 32, 64, 128, 256...) because this has historically been required and is still faster, especially with compressed textures.
- Size assets relative to the character; a tree should be large and a bush small.
- Drawing large and scaling down generally stays sharp, but scaling up small art looks bad and line art thickness becomes inconsistent; drawing far larger than needed wastes time.
- Large textures use memory even for empty space, so split big assets like trees into trunk and leaf pieces and reuse small textures.
- Each unique texture adds a draw call; repeating one texture across locations uses one draw call, and atlasing combines textures so they can be drawn together.
- Tile maps naturally batch under one draw call; engines like Godot draw in painter's order, which can break batching when textures alternate between layers.
- Unity offers a texture packer to reduce empty space; profile by adding or removing sprites to find whether the bottleneck is the GPU or CPU.

## Takeaways

- Decide the target resolution first, then estimate asset pixel sizes from how large each asset appears on screen.
- Draw close to the final size, or at most about twice as big as needed, rather than drawing 10 times larger.
- Avoid empty texture space and split large objects into reusable modular pieces.
- Use atlases or tile maps to reduce draw calls, and learn how your specific engine batches and orders rendering.
- Profile by testing changes (removing or adding sprites) to find the real bottleneck before optimizing.
