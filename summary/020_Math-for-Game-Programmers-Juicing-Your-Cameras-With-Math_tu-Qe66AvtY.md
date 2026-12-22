# Math for Game Programmers: Juicing Your Cameras With Math

- **Video:** [https://www.youtube.com/watch?v=tu-Qe66AvtY](https://www.youtube.com/watch?v=tu-Qe66AvtY)
- **Playlist #:** 20
- **Category:** Game Development
- **Transcript:** [020_Math-for-Game-Programmers-Juicing-Your-Cameras-With-Math_tu-Qe66AvtY.txt](../playlist%20transcript%20text/020_Math-for-Game-Programmers-Juicing-Your-Cameras-With-Math_tu-Qe66AvtY.txt)

## TL;DR

A GDC talk on camera math for game juice: exponential trauma-based camera shake, Perlin noise, asymptotic smoothing, point-of-interest framing, and Voronoi split-screen for co-op.

## Overview

This talk, part of a math for game programmers series, covers several camera techniques that make games feel more responsive: trauma-based camera shake, smoothed camera following, subtle framing of points of interest, and a Voronoi-based dynamic split-screen for local co-op. The speaker shares demos and rules of thumb, and points to posted slides for the full formulas. Transcript is automatic and some words may be wrong.

## Key Points

- Camera shake should be driven by a separate 'trauma' value that adds on hits and decays over time; shake amount is trauma squared or cubed, not linear, which feels more like a real spring-damper system.
- In 2D, combining translational and rotational shake feels best; in 3D, rotational shake feels better and translational shake can push the camera into walls and should be avoided.
- Shake should be applied as an offset on top of a clean base camera each frame, rather than modifying the base camera itself.
- Perlin or smooth fractal noise is preferred over pure random values: it is coherent, frame-rate independent, works in slow motion, and has an adjustable frequency. Different noise seeds are needed per axis.
- Asymptotic smoothing (move a fixed fraction of the remaining distance each frame, e.g. 10%) gives lazy camera following; it can be tuned separately for horizontal vs. vertical and up vs. down motion, and scaled by time for frame-rate independence.
- Points of focus (player, locked-on enemy) should stay on screen; points of interest (treasure, levers, secret doors) can subtly bias the camera to draw attention without the player noticing.
- Points of interest should be feathered: ramp their influence smoothly between an inner and outer distance threshold, weight them by importance, and take a weighted average.
- For co-op, a Voronoi-based split-screen splits only when players are far apart, orients the split perpendicular to the line between players, uses stencil compositing, and feathers transitions to avoid snapping; it can extend to three or more players.

## Takeaways

- Use a trauma variable with squared or cubed response for camera shake so escalating hits feel meaningfully different.
- Use noise instead of random values for smooth, believable camera motion, and avoid translational shake in 3D.
- Feather any automatic camera influence (framing, split-screen transitions) to avoid jarring snaps.
- Keep the base camera clean and layer shake and smoothing as offsets.
