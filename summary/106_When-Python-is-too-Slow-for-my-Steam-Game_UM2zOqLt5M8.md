# When Python is too Slow for my Steam Game

- **Video:** [https://www.youtube.com/watch?v=UM2zOqLt5M8](https://www.youtube.com/watch?v=UM2zOqLt5M8)
- **Playlist #:** 106
- **Category:** Game Development
- **Transcript:** [106_When-Python-is-too-Slow-for-my-Steam-Game_UM2zOqLt5M8.txt](../playlist%20transcript%20text/106_When-Python-is-too-Slow-for-my-Steam-Game_UM2zOqLt5M8.txt)

## TL;DR

A developer explains how Python's slowness hit cellular-automata enemies in their Steam game Yanuk, and how moving the work onto a GLSL fragment shader solved it.

## Overview

The developer of the top-down shooter Yanuk describes a performance problem: some cellular automata, like Smooth Life, need each cell to consider hundreds of neighbors, which causes stutter in Python with over 10,000 cells. They weigh three options (optimizing in vanilla Python or with C-backed modules, compiling with Cython/Numba, or running on the GPU with a tool like Numba/CUDA-style Python), then choose a fragment shader in OpenGL. The video closes with an update on new features and a planned November 2024 release.

## Key Points

- Python is beginner friendly and fast to develop in, but its performance is its well-known weakness.
- Yanuk started as a Blackthorn Prod competition entry and uses cellular automata as enemies instead of typical enemies.
- Conway's Game of Life runs fine in Python because each cell only checks its immediate neighbors.
- Smooth Life needs each cell to look at hundreds of neighbors, so a world of over 10,000 cells causes frame stutter in Python.
- Option 1: optimize in vanilla Python or use C-backed libraries like SciPy convolutions, but this only suits one algorithm and takes effort.
- Option 2: write C or use compiled Python (Cython or Numba); Option 3: run Python-style functions on the GPU.
- Cellular automata are highly parallelizable because each cell's next state depends only on the previous world state.
- The developer uses a GLSL fragment shader: the world is a texture, and each pixel computes its next state, which is broadly supported on most hardware.
- Yanuk runs a different automaton per area; Conway's Game of Life is in the first area, and Smooth Life is ported to a shader, with downscaling still to come in a future devlog.
- Recent additions include terrain, shadows, level editing, water, a shopping area, pathfinding and physics, and a wall-building gun; the release is targeted for November 2024.

## Takeaways

- Before optimizing, identify whether the slow part is highly parallel; per-cell rules that read only the previous state are good shader candidates.
- Shaders can solve many niche 2D performance problems (water, lighting, watercolor effects) without leaving the game's existing rendering pipeline.
- Pick the simplest solution that fits your specific algorithm rather than a general-purpose optimization that only helps one case.
