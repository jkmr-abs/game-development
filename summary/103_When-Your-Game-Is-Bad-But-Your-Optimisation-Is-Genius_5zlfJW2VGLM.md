# When Your Game Is Bad But Your Optimisation Is Genius

- **Video:** [https://www.youtube.com/watch?v=5zlfJW2VGLM](https://www.youtube.com/watch?v=5zlfJW2VGLM)
- **Playlist #:** 103
- **Duration:** 8:51
- **Category:** Programming
- **Transcript:** [103_When-Your-Game-Is-Bad-But-Your-Optimisation-Is-Genius_5zlfJW2VGLM.txt](../playlist%20transcript%20text/103_When-Your-Game-Is-Bad-But-Your-Optimisation-Is-Genius_5zlfJW2VGLM.txt)

## TL;DR

A developer shows three terrain optimizations (vertex data reduction, batching, and levels of detail) that raise FPS and render far more terrain.

## Overview

The creator, who has spent six years building a game engine, walks through three optimizations for rendering terrain: shrinking per-vertex memory, batching many meshes into one draw call, and using levels of detail with sinking terrain. Each step is measured against FPS and memory figures, going from 50 FPS to around 400 with the first optimization alone. The video ends by noting that foliage will be used to hide level-of-detail seams.

## Key Points

- Starting terrain: each mesh has 128 triangles, 12 KB per mesh, 192 MB for the scene, rendering at 50 FPS.
- Optimization 1, memory reduction: removing UVs (derived from position divided by 8 for texture sampling) lifts FPS to 75.
- Generating X and Z positions in the vertex shader from gl_VertexID removes stored positions and lifts FPS to 130.
- Normals converted to pitch and yaw stored as 16-bit integers bring each mesh to 3 KB.
- Triangle strips reduce vertices to 160 per terrain, cutting the scene to 20 MB, with rendering about 8 times faster overall.
- Optimization 2, batching: a shader storage buffer holds all mesh positions and gl_DrawID selects each one, so one draw call replaces many. FPS stays the same because the GPU is the bottleneck, but CPU time drops.
- Optimization 3, levels of detail: repeated rings of meshes scaled up twice as big each level reach about a kilometre using 160,000 triangles, versus 8.3 million with one level.
- Levels overlapping in the same position hide high-quality close terrain, so near terrain is sunk underground and risen up as the player moves; fully underground meshes are skipped.
- Result: about 16,000 times more terrain rendered at 5 times the original FPS; foliage is planned to hide level-of-detail boundaries.

## Takeaways

- Reducing per-vertex memory often speeds rendering more than you expect, because memory bandwidth can be the bottleneck.
- Use triangle strips and drop unneeded vertex attributes where the shader can recompute them.
- Batch many meshes into one draw call with a storage buffer and a draw ID, then profile to see whether the CPU or GPU is the limit.
- Use levels of detail with distance-based scaling, and handle overlaps with terrain sinking rather than costly transparency.
