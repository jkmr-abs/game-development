# Camera Zooming in 4 Minutes | Godot Tutorials | GameDev with Drew

- **Video:** [https://www.youtube.com/watch?v=qIL3wtSATQ4](https://www.youtube.com/watch?v=qIL3wtSATQ4)
- **Playlist #:** 49
- **Category:** Godot
- **Transcript:** [049_Camera-Zooming-in-4-Minutes-Godot-Tutorials-GameDev-with-Drew_qIL3wtSATQ4.txt](../playlist%20transcript%20text/049_Camera-Zooming-in-4-Minutes-Godot-Tutorials-GameDev-with-Drew_qIL3wtSATQ4.txt)

## TL;DR

A short Godot 4 tutorial showing how to add mouse-wheel zoom to a 2D camera by handling input in the player script and adjusting camera zoom within min and max limits.

## Overview

Drew requested this quick tutorial on making a zoomable 2D camera in Godot. He handles mouse wheel input in the player script's input function, defines minimum and maximum zoom limits and a zoom speed, then changes the camera's zoom each time the wheel turns. He runs the project to show the result and suggests lowering the speed for smoother zooming. The automatic transcript has several errors, so some values and wording are approximate.

## Key Points

- Creates a new input function in the player script, rather than putting the code in physics process, and checks for mouse button events.
- Checks whether the event is a pressed mouse button and which button index was used, starting with the wheel-up button.
- Adds exported-style variables for zoom minimum (about 0.1) and maximum (about 2.5), with the zoom speed set as a Vector2 at first.
- Gets the Camera2D node with an onready variable.
- Zooms out when the camera's zoom is above the minimum, subtracting the zoom speed.
- Zooms in when the camera's zoom is below the maximum, adding the zoom speed.
- Notes that a Vector2 cannot be used directly as the float zoom speed, so the speed is changed to a float with more decimal precision.
- Runs the project to show the camera zooming in and out, and notes that it can reach both limits but looks abrupt.
- Lowers the zoom speed to a much smaller value for smoother zooming, which requires more wheel scrolling.

## Takeaways

- Handle discrete input like mouse wheel events in an input callback, not in the per-frame physics loop.
- Clamp zoom with min and max values so the camera cannot zoom out or in too far.
- Use a float for a scalar value like zoom speed; a Vector2 would not match camera zoom's type.
- Smaller increments give smoother zooming, at the cost of more input steps.
