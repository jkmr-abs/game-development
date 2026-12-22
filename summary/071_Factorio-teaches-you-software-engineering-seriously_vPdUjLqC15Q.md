# Factorio teaches you software engineering, seriously.

- **Video:** [https://www.youtube.com/watch?v=vPdUjLqC15Q](https://www.youtube.com/watch?v=vPdUjLqC15Q)
- **Playlist #:** 71
- **Category:** Game Design
- **Transcript:** [071_Factorio-teaches-you-software-engineering-seriously_vPdUjLqC15Q.txt](../playlist%20transcript%20text/071_Factorio-teaches-you-software-engineering-seriously_vPdUjLqC15Q.txt)

## TL;DR

A video essay arguing that Factorio and software engineering share deep parallels, including spaghetti code, debugging, scaling, load balancing, and upstream/downstream dependencies.

## Overview

The creator uses Factorio as a lens for real software engineering concepts, arguing that the game's factory logistics mirror how information flows through modern applications. Chapters cover spaghetti architecture, code tracing and readability, vertical, horizontal and 'outly' scaling, auto scaling and load balancing, and upstream/downstream dependencies. The video ends by noting it covered only one of two planned topics and asks viewers for feedback on a possible sequel.

## Key Points

- Spaghetti: Messy, tangled connections appear in both a Factorio base and a microservice architecture diagram, illustrated with a phone-line analogy.
- Code tracing: Debugging a factory shortage (blue circuits needing red, red needing green, green needing iron plates) is compared to tracing a bug through code.
- Readability: The speaker recounts being proud of a clever recursive permutation function as an intern, then finding it unreadable a year later; clever but unreadable code is costly over time.
- Caveats: Optimization can be worth the complexity in cases like high-frequency trading, or when a problem truly requires it.
- Scaling: Vertical scaling means adding more furnaces to one machine, horizontal scaling means adding more machines, and the speaker's invented third axis, 'outly' scaling, means upgrading to faster modules.
- Auto scaling: Sensors and wires that add machines automatically are compared to cloud auto scaling services such as AWS Auto Scaling.
- Load balancing: Splitting input evenly across outputs (like 2:1 or 3:3 splitters) is compared to distributing traffic across servers.
- Dependencies: Upstream systems affect downstream ones, and backed-up flow in Factorio is tolerable, but in software it means lost users and money.
- Contracts/schemas: The data format passed between services shapes how downstream services must accept input.
- Failure modes: Outages can come from insufficient scaling, poor load balancing, or upstream/downstream dependency failures.

## Takeaways

- Keep code readable; cleverness that nobody can maintain creates long-term cost.
- Think about scaling in both vertical and horizontal terms when planning systems.
- Map upstream and downstream dependencies so that a failure in one part of a system is understood in terms of its impact on the others.
- Define clear data contracts between components so that changes to one service do not silently break another.
