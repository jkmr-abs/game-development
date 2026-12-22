# Essential Maths For Beginner Gamedevs - Which Math is Useful?

- **Video:** [https://www.youtube.com/watch?v=iPWWrM81z-o](https://www.youtube.com/watch?v=iPWWrM81z-o)
- **Playlist #:** 79
- **Category:** Game Design
- **Transcript:** [079_Essential-Maths-For-Beginner-Gamedevs-Which-Math-is-Useful_iPWWrM81z-o.txt](../playlist%20transcript%20text/079_Essential-Maths-For-Beginner-Gamedevs-Which-Math-is-Useful_iPWWrM81z-o.txt)

## TL;DR

A meta-tutorial surveying the maths topics most useful for game development, from numbers and logic to vectors, trigonometry, quaternions and graph theory, without teaching the calculations themselves.

## Overview

The speaker argues that beginners often don't know what maths exists or how school topics apply to games, so this video acts as a toolbox overview rather than a how-to. It covers discrete maths, binary logic, coordinate systems, trigonometry, Pythagoras, vectors (including normalisation, dot and cross products), quaternions and graph theory, with practical game examples for each. Calculus is explicitly described as rarely needed for making games.

## Key Points

- Discrete maths is the umbrella term most relevant to computing and game dev, since computers are discrete mathematical machines.
- Binary logic (if statements, and/or operators, brackets) is foundational; example: jump only if space is pressed and the player is touching the ground.
- Bit masking uses binary logic to auto-place tiles in a tileset so they connect correctly; the speaker used it for room layouts in Project Drifter.
- Coordinate systems (x, y, and z for 3D) tell engines where things are; some 2D engines use an inverted y-axis.
- Sine and cosine convert an angle and distance into x and y movement; they are also reused for repeating effects like stretching and bobbing.
- Pythagoras' theorem gives distance between two points, used for circle collisions and waypoint distances.
- Vectors hold components like position and velocity; adding velocity to position each update moves objects.
- Normalising diagonal movement stops players moving faster diagonally (root two); Undertale is cited as not normalising.
- The dot product measures how similar two vectors' directions are (1 same, -1 opposite), used for camera-relative climbing and bullet speed adjustment.
- The cross product gives a vector perpendicular to two inputs, useful for surface facing in lighting and enemy sideways movement.
- Quaternions handle 3D rotation; engines like Unity handle them for you, so learning them by hand is optional.
- Graph theory models relationships: pathing for AI, checking level traversability, and finite state machines for animation and guard behaviour.

## Takeaways

- Learn which mathematical tools exist and when to use them before diving into the details.
- Binary logic and basic arithmetic are the most immediately necessary skills for beginners.
- Use engine built-in vector and rotation functions, but check their documentation the first few times to confirm they behave as expected.
- Graph structures such as finite state machines can serve as planning tools even when not implemented directly.
