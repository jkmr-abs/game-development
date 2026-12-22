# I Made a Game with CHAT GPT!

- **Video:** [https://www.youtube.com/watch?v=JFalS5pziPc](https://www.youtube.com/watch?v=JFalS5pziPc)
- **Playlist #:** 66
- **Category:** Game Development
- **Transcript:** [066_I-Made-a-Game-with-CHAT-GPT_JFalS5pziPc.txt](../playlist%20transcript%20text/066_I-Made-a-Game-with-CHAT-GPT_JFalS5pziPc.txt)

## TL;DR

A developer tries to build a complete simple shoot-'em-up in Unity using only ChatGPT-generated code and Dall-E-style art, under a 3-hour limit.

## Overview

The creator sets rules for an experiment: ChatGPT must generate all game ideas, mechanics, and code, and Dolly must generate all art, with a 3-hour time limit. ChatGPT proposes a simple single-screen top-down shooter, and the creator builds it in Unity step by step, asking for code revisions along the way. The process goes smoothly at times but is hurt by response cutoffs, dropped features, and a bug that takes many attempts to fix.

## Key Points

- Rules: ChatGPT generates all code, game ideas, mechanics, and design; Dolly generates all art; the creator may step in only when needed, with a 3-hour limit.
- ChatGPT picked a simplified concept: a single-screen top-down shooter where the player fires at waves of enemies, collects health pickups, and earns score from kills.
- Unity setup used a built-in rigid body for physics, TextMeshPro for the score text, and a slider-based health bar, which the creator later changed to an image-based bar.
- ChatGPT's code was well commented, and it caught a possible physics conflict between force applied to bullets and movement in the bullet script, explaining why it was not a problem.
- Enemies were built with left-right patrol, two shooting behaviors (straight down and aimed at the player), and an enum-based approach; a projectile rotation bug was fixed by adjusting the sprite rather than the code.
- Health pickups drop with a percentage chance, and a wave spawner uses weighted enemy types and spawns enemies so they do not overlap.
- Polish features included a wave timer and wave counter, a game-over screen with restart, hold-to-fire, a singleton audio manager, and randomized pitch and volume for sound effects.
- Main problems: ChatGPT often cut off long responses mid-script, sometimes repeated the script from the start, and dropped previously working features; the creator switched to a second account to keep going.
- The creator broke his own rule by adding mouse aiming, then reverted to the ChatGPT-designed Space Invaders-style movement and shooting with the space bar.
- The creator concludes the tool is useful for learning and idea generation but not always accurate or up to date, and asks viewers for their thoughts on AI-generated art.

## Takeaways

- Use AI code generation as a starting point, and review and test its output carefully, since it can introduce bugs or drop features.
- Give specific revision instructions that describe the exact problem and fix, which worked better than vague requests.
- Keep a clear design scope and stick to it, since small scope changes can drift away from the original concept.
- Be ready for long responses to be cut off; ask for smaller pieces of code or use multiple requests.
- Ask the AI to explain why a suspected problem is or is not a problem, which can help you learn the underlying concepts.
