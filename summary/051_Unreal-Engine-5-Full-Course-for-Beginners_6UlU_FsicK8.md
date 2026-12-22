# Unreal Engine 5 – Full Course for Beginners

- **Video:** [https://www.youtube.com/watch?v=6UlU_FsicK8](https://www.youtube.com/watch?v=6UlU_FsicK8)
- **Playlist #:** 51
- **Category:** Unreal
- **Transcript:** [051_Unreal-Engine-5-Full-Course-for-Beginners_6UlU_FsicK8.txt](../playlist%20transcript%20text/051_Unreal-Engine-5-Full-Course-for-Beginners_6UlU_FsicK8.txt)

## TL;DR

A roughly 11-hour beginner-to-intermediate Unreal Engine 5 course by Surrov covering setup, editor basics, Blueprints, C++, multiplayer, plugins, packaging, and a bonus endless runner build.

## Overview

Surrov walks through installing Unreal Engine 5 (from the Epic launcher or source), navigating the editor, and building with Blueprints before moving into C++ and advanced topics. The course covers levels, landscapes, materials, animation blueprints, the class hierarchy (Actor, Pawn, Character, Controller, GameMode, GameState, GameInstance), line traces, UI widgets, plugins, third-party libraries, replication and RPCs, source builds, and packaging. It ends with a live-coded endless runner using Blueprints only.

## Key Points

- \
- Setup: Surrov recommends at least 8 GB RAM plus a GTX 1650 or RTX 3050, an SSD, and Visual Studio 2022; he worked on a 1050 Ti for years at reduced settings.
- \
- Editor basics: viewport navigation with right-mouse plus WASD, transform gizmos (W/E/R), grid snapping, the console (`stat fps`, `t.maxfps`), and Ctrl+Z/Ctrl+Y for undo/redo.
- \
- Levels and landscapes: Player Start, Sky Atmosphere, Directional Light (Stationary/Movable/Static mobility), and landscape sculpt, flatten, ramp, and noise tools with Shift to invert.
- \
- Blueprints: Begin Play runs on level load (not Play press), execution vs. pure nodes, variables, structs, enums, functions vs. macros (macros allow latent nodes like Delay), and collapsed graphs.
- \
- Control flow and data: Branch, Switch, Select, While/For/For Each loops, Flip-Flop, Do Once, and arrays. Surrov advises avoiding heavy loops in Blueprint.
- \
- Object-oriented core: Actor, Pawn, Character, Player Controller, Game Mode, Game State, Player State, and Game Instance. Each has a specific persistence and networking role.
- \
- Input and collision: Axis and Action Mappings in Project Settings (preferred over hard-coded keys), Overlap events, Cast to check types, and line traces (Line Trace by Channel) for shooting or interaction.
- \
- UI: Widget Blueprints with Canvas Panel, progress bar health updates via a Player Controller reference, Format Text for labels, and level transitions with Open Level.
- \
- C++ bridge: UCLASS, UPROPERTY, UFUNCTION specifiers, the U/A/F prefix rules, T Array and TMap, BlueprintImplementableEvent vs BlueprintNativeEvent, and spawning with SpawnActorDeferred.
- \
- Plugins and third-party code: packaging custom plugins, using a static library wrapped in a plugin (the DLL approach is described as tedious), and upgrading marketplace plugins by editing the .uplugin version.
- \
- Multiplayer: listen vs. dedicated servers, Replicates and Replicate Movement, Rep Notify, Run on Server / Multicast / Run on Owning Client RPCs, and the owner rule that gates RPC calls from clients.
- \
- Source and packaging: building the engine from GitHub source, switching engine versions per project, and packaging a Shipping build through the Project Launcher.
- \
- Bonus endless runner: a Blueprint-only runner with random obstacle spawning, lane switching via Enum and FInterp, jumping with an animation state machine, a score timer, and an end screen.
