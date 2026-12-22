# Why Does Celeste Feel So Good to Play?

- **Video:** [https://www.youtube.com/watch?v=yorTG9at90g](https://www.youtube.com/watch?v=yorTG9at90g)
- **Playlist #:** 1
- **Category:** Game Design
- **Transcript:** [001_Why-Does-Celeste-Feel-So-Good-to-Play_yorTG9at90g.txt](../playlist%20transcript%20text/001_Why-Does-Celeste-Feel-So-Good-to-Play_yorTG9at90g.txt)

## TL;DR

A breakdown of how Celeste's tight platforming controls are built, covering run and jump curves, climbing, dashing, animation feedback, and forgiveness tricks in the code.

## Overview

The video analyzes why Madeline's movement in Celeste feels responsive, drawing on code review, frame-by-frame animation study, speedrunner interviews, and interviews with developers Matt Thorson and Noel Berry. It compares her run, jump, climb, and dash numbers against other platformers like Super Meat Boy, Mario, and Unravel. It also covers camera framing, juice effects, and hidden forgiveness mechanics, and closes with advice on tuning and testing platformer character design.

## Key Points

- Run is split into acceleration, top speed, and deceleration; Madeline reaches full speed in about 6 frames and stops in 3, far snappier than Super Meat Boy or Mario.
- Her top speed is relatively low and there is no run button, which keeps her feeling fluid yet controllable.
- Jump height is about three times her body height, one of the shortest in the genre, with quick rise and fall plus enough hang time to line up landings.
- High air friction and instant direction changes without skidding make mid-air control precise.
- A mostly static, zoomed-out camera reduces screen movement, making precise jumps easier.
- Climbing uses a hidden stamina system (110 points) and sticky surfaces; the dash gives full control only after its first 0.15 seconds.
- Squash and stretch, dust particles, controller rumble, a four-frame pause on dash, and screen shake add feedback without becoming a 'juice fest'.
- Forgiveness tricks include coyote time (named by players, per the Patreon segment), jump buffering, small spike hitboxes, and wall-jump stamina refunds.
- Pro players can exploit these few-frame windows for frame-perfect play, while casual players just feel the game is responsive.

## Takeaways

- Get the acceleration and deceleration curves right first; short curves feel responsive, long ones feel icy or heavy.
- Add forgiveness such as coyote time and input buffering so players feel in control rather than punished by frame-level misses.
- Use feedback effects like squash, particles, and brief hitstop to emphasize movement and confirm inputs.
- Test movement alongside levels, since level design will expose needed changes, and be willing to discard features that don't work.
