# An introduction to Shader Art Coding

- **Video:** [https://www.youtube.com/watch?v=f4s1h2YETNY](https://www.youtube.com/watch?v=f4s1h2YETNY)
- **Playlist #:** 75
- **Category:** Programming
- **Transcript:** [075_An-introduction-to-Shader-Art-Coding_f4s1h2YETNY.txt](../playlist%20transcript%20text/075_An-introduction-to-Shader-Art-Coding_f4s1h2YETNY.txt)

## TL;DR

A walkthrough of building a neon fractal shader animation in GLSL on Shadertoy, covering coordinates, SDFs, smoothing, palettes, and iteration.

## Overview

The creator introduces shader art as a blend of math and creativity, explaining that a fragment shader is a function mapping each pixel's coordinates to a color computed in parallel on the GPU. Working in Shadertoy, the video builds a real-time animated neon fractal step by step, starting from a blank canvas. It covers coordinate normalization, signed distance functions, smoothing, color palettes, repetition, and iteration, and ends by encouraging viewers to experiment freely.

## Key Points

- Shaders are small programs running on the GPU that compute the color of each pixel; the function maps a 2D pixel position to an RGB(A) output and runs in parallel for every pixel.
- Shadertoy is used as the platform; each shader lives in mainImage with fragCoord (vec2 input) and fragColor (vec4 output), with channels normalized from 0 to 1.
- Coordinates are normalized to UV by dividing fragCoord by iResolution.xy, then centered at zero and scaled to clip space from -1 to 1, with swizzling used to pick components.
- length(uv) gives a radial distance gradient; the aspect ratio is multiplied into the x component to remove stretching on non-square canvases.
- length(uv - 0.5) is presented as a signed distance function for a circle of radius 0.5, with abs() used to visualize the distance.
- step() gives a hard threshold edge, while smoothstep() gives a controllable smooth transition between two thresholds.
- sin() with a time offset (iTime) creates animated repeating rings; 1/x is used to create a neon glow, and exp() and pow() adjust falloff and contrast.
- A cosine-based palette function provides colorful gradients, with parameters chosen on an external visual tool and time added for shifting colors.
- fract() creates spatial repetition, and a for loop with scaled, repeated space accumulates layers into a fractal look.

## Takeaways

- Start from a simple formula and visualize each intermediate value by outputting it as a color, which makes debugging and learning much easier.
- Normalize and center coordinates early so that effects do not depend on canvas resolution or aspect ratio.
- Signed distance functions combined with step, smoothstep, and inverse curves are a flexible toolkit for shapes and glows.
- Use a cosine palette and time offsets to add color variety and motion without much extra code.
- Build complexity in layers: add repetition and loops only after the base composition works, and tune brightness and contrast at the end.
