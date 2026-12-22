# What are loops in game design? - Loops - Game Design Theory

- **Video:** [https://www.youtube.com/watch?v=PMj8Q4ViKzs](https://www.youtube.com/watch?v=PMj8Q4ViKzs)
- **Playlist #:** 55
- **Category:** Game Design
- **Transcript:** [055_What-are-loops-in-game-design-Loops-Game-Design-Theory_PMj8Q4ViKzs.txt](../playlist%20transcript%20text/055_What-are-loops-in-game-design-Loops-Game-Design-Theory_PMj8Q4ViKzs.txt)

## TL;DR

Explains game loops as a mental-model cycle (action, rules, feedback, interpretation) and shows how to use it to analyze and debug player understanding in games.

## Overview

The video introduces the game loop as a structure for how players learn and act: they draw on a mental model, take an action, receive feedback from the rules, and update their understanding. It uses Clash of Clans as an example of a simple, mobile-style loop and then analyzes a Recore action sequence to show loops at different time scales. The presenter closes by showing how broken or missing feedback and hidden systems can confuse players, using Hidden Folks and Final Fantasy XV: A New Empire as examples.

## Key Points

- Games use loops to establish player behaviors and structure play sessions, such as missions, quests, and progression systems like tech-tree research points.
- Clash of Clans reduces play to a core loop: collect resources, choose a build, queue it, leave, and return when it finishes.
- The loop model (from Daniel Cook of Spry Fox) runs: mental model → action → rules/system → output → feedback → player interpretation → updated mental model.
- Genre constants, such as similar first-person shooter controls, are examples of prior knowledge the player brings to the mental model.
- In Recore, the presenter tests a button-and-door hypothesis, fails with a late dash, adjusts, and succeeds, showing a full loop in about 20 seconds.
- Loops come in different scales, from fast, frequent loops (can I press the button?) to slow, infrequent ones (mixing dash and run to get through the door).
- The perception line separates information visible to the player (above) from hidden system processes (below).
- Hidden Folks had a broken loop because objects that could slide gave no feedback; the fix was a wiggle animation when a tap did nothing.
- Broken loops can also give feedback without a player action, like random damage in Fallout or Call of Duty, which forces players to reverse-engineer the cause.
- In Final Fantasy XV: A New Empire, heavy hand-holding meant the presenter followed instructions without building an understanding of how systems connect.

## Takeaways

- Break a mechanic into its loop components (action, rules, feedback, interpretation) to find where it fails.
- Make sure every player action gets clear feedback so players can update their mental model.
- Avoid feedback that arrives without a visible cause, or make the cause discoverable.
- Check whether players understand why systems work, not just which buttons to press.
