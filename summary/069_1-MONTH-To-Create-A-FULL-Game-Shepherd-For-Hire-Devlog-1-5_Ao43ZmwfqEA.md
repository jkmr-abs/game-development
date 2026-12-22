# 1 MONTH To Create A FULL Game - Shepherd For Hire | Devlog #1/5

- **Video:** [https://www.youtube.com/watch?v=Ao43ZmwfqEA](https://www.youtube.com/watch?v=Ao43ZmwfqEA)
- **Playlist #:** 69
- **Category:** Game Development Devlog
- **Transcript:** [069_1-MONTH-To-Create-A-FULL-Game-Shepherd-For-Hire-Devlog-1-5_Ao43ZmwfqEA.txt](../playlist%20transcript%20text/069_1-MONTH-To-Create-A-FULL-Game-Shepherd-For-Hire-Devlog-1-5_Ao43ZmwfqEA.txt)

## TL;DR

A solo developer's first week-one devlog for a sheepherding game, covering dog animation, sheep AI, refactoring, a wolf enemy, and juice effects.

## Overview

This is the first of five weekly devlogs documenting a one-month challenge to build a complete shepherding game. The developer walks through the first week day by day, starting with the player dog and moving into flocking and flee AI for the sheep. Later days cover refactoring, adding barks and a pen objective, UI elements, and a wolf predator with attack effects.

## Key Points

- Day 1: Animated the dog in four directions, added a shadow and idle animation, and wrote a movement script.
- Day 1: Used the A* pathfinding asset to make sheep move; built simple AI where sheep flee when the player gets within a distance threshold.
- Day 1: Added aggregation behavior so sheep move toward the nearest sheep when far away, plus a wander behavior picking random nearby points.
- Day 2: Added obstacles and adapted the pathfinding so sheep avoid them.
- Day 2: Refactored the code so flee parameters are tunable and multiple flee targets (e.g., a scarecrow prop) can be added; refactoring doesn't change visible gameplay but supports long-term development.
- Day 3: Added bark mechanic, sound effects for the dog and sheep, and a pen where sheep are herded as the core objective.
- Day 4: Added invisible pen points that guide sheep inside, a progress bar for sheep remaining, and a timer using an asset from the Mini Fantasy pack.
- Day 5: Implemented a wolf that keeps a safe distance from the flock and attacks sheep isolated from the herd (herd size of two or fewer).
- Day 5: Added juice to attacks with blood splatter particles and four-directional attack animations, and limited the wolf to take breaks between meals.

## Takeaways

- Refactoring keeps code scalable and makes later features, like adding multiple flee targets, much easier to add.
- Simple rule-based AI (distance thresholds, flocking, random wandering) can produce lively behavior quickly.
- Visual and audio feedback, such as particles and animations, can make an action like an attack feel much more satisfying.
