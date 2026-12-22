# Why Making Multiplayer Games SUCKS

- **Video:** [https://www.youtube.com/watch?v=eQt7TwCr6ao](https://www.youtube.com/watch?v=eQt7TwCr6ao)
- **Playlist #:** 40
- **Category:** Programming
- **Transcript:** [040_Why-Making-Multiplayer-Games-SUCKS_eQt7TwCr6ao.txt](../playlist%20transcript%20text/040_Why-Making-Multiplayer-Games-SUCKS_eQt7TwCr6ao.txt)

## TL;DR

A developer explains why multiplayer movement feels unresponsive, covering latency, server authority, client prediction, and a boat-physics workaround using a stationary proxy.

## Overview

The creator revisits client-side prediction in their multiplayer game after movement became unresponsive again. The video explains how network latency and cheat prevention push movement calculation onto the server, which makes local input feel sluggish. It then covers prediction and correction, why moving boats break that approach, and a proxy-boat fix that is shown as working in single-player testing with multiplayer testing still to come.

## Key Points

- Opens with a joke about programming frustration: hours lost to a bug that turns out to be a one-word documentation fix.
- Latency is the travel time for data between machines; it is harmless for watching video but hurts fast-paced multiplayer games.
- Analogy: at light speed slowed to 1 m/s, a person a meter away would appear to move a full second late, showing how outdated remote player info becomes.
- Simplest fix would have each client simulate its own movement, but cheaters could then use speed or fly hacks, so the server must be authoritative.
- With server authority, pressing W means waiting for input to reach the server and the update to return, which can make controls feel sluggish even at under 0.1 s.
- Client prediction: the client moves immediately while the server calculates; when the server's position arrives, the client compares it and corrects if they differ.
- Comparing predicted and server positions is tricky because the predicted one is effectively 'ahead' and the server one is 'in the past'.
- Moving boats break prediction: the server's ship position is outdated, so the client predicts from a different starting point, causing repeated corrections.
- Corrections can push the player inside the ship's collider, causing physics errors and a jitter loop.
- Fix: a stationary duplicate of the boat underwater acts as a proxy for movement calculation, while the visible player stays on the real boat; some smoothing hides the jitter when getting on and off.

## Takeaways

- Expect latency and design for it: prediction and server reconciliation are needed for responsive online movement.
- Keep the server authoritative to stop cheating, and use client prediction so the local player still feels immediate.
- Moving reference frames (boats, platforms) are a common source of prediction errors; consider simulating them in a stable local frame.
- Test with multiple connected players, since the creator notes this fix still needs multiplayer verification.
