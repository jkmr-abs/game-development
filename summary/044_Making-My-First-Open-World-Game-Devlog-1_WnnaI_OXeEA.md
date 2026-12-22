# Making My First Open World Game | Devlog #1

- **Video:** [https://www.youtube.com/watch?v=WnnaI_OXeEA](https://www.youtube.com/watch?v=WnnaI_OXeEA)
- **Playlist #:** 44
- **Category:** Game Development Devlog
- **Transcript:** [044_Making-My-First-Open-World-Game-Devlog-1_WnnaI_OXeEA.txt](../playlist%20transcript%20text/044_Making-My-First-Open-World-Game-Devlog-1_WnnaI_OXeEA.txt)

## TL;DR

Ryan, an electrical engineer turned indie developer, starts his first open world game in Unity, covering a prototype character, triplanar terrain shading, and a custom river-building tool.

## Overview

In this first devlog, Ryan introduces his plan for a short, open world adventure inspired by Final Fantasy, Zelda, and A Short Hike, with a story about a player trapped in a dreamlike world. He then prototypes in Unity: importing a character, adding Mixamo animations and a Cinemachine camera that follows an invisible "character ghost," and building terrain. The episode ends with a custom river tool and water shader that avoids costly fluid simulation.

## Key Points

- Ryan is making a short open world indie game (about 2-3 hours of main quests), inspired by Final Fantasy, Zelda, and A Short Hike, because he has a full-time job and two young kids.
- Story premise: the player moves into a new home with a dog, dreams of a surreal world with talking animals and glowing plants, wakes up stuck there, and must find the Oracle's journal to finish a portal home.
- Planned mechanics include animal races granting different abilities, with owls teaching flight.
- He prototypes early in Unity, using a Unity Asset Store character, the Unity character controller, Mixamo animations, and Cinemachine.
- The camera follows an invisible "character ghost" that lags behind the player, smoothing out jerky movement.
- Terrain is built with Unity's terrain tools, using a triplanar shader so textures align automatically on slopes and rocks.
- Rivers are made by a custom script: the designer places control points, Unity generates a mesh, and UV coordinates encode flow direction and speed.
- The river shader scrolls two noise textures at different speeds and maps them to light and dark blue; ponds and lakes scale the noise instead of moving it, and particles add splashing.
- The environment still lacks trees, grass, rocks, and flowers, which are planned for the next episode.

## Takeaways

- Prototype core mechanics like movement and camera early, since your initial feel assumptions are often wrong.
- Use a smoothed follow target (such as a hidden ghost object) to make camera movement feel satisfying.
- Fake effects with shaders and UV data instead of expensive simulation when targeting modest hardware.
- Keep your workflow in one engine where possible; a custom in-engine tool beats constantly switching programs.
