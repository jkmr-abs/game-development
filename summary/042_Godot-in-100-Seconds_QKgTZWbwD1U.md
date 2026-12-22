# Godot in 100 Seconds

- **Video:** [https://www.youtube.com/watch?v=QKgTZWbwD1U](https://www.youtube.com/watch?v=QKgTZWbwD1U)
- **Playlist #:** 42
- **Category:** Godot
- **Transcript:** [042_Godot-in-100-Seconds_QKgTZWbwD1U.txt](../playlist%20transcript%20text/042_Godot-in-100-Seconds_QKgTZWbwD1U.txt)

## TL;DR

A quick 100-second introduction to the Godot game engine, covering its basics, scenes and nodes, and building a simple 3D scene with a player that moves on input.

## Overview

This short video introduces Godot, a free and open source engine for 2D and 3D games, and walks through making a basic 3D project. It explains the scene and node system, then builds an environment with a static body, collision shape, mesh, and light. It finishes by creating a kinematic player controlled by mapped inputs and a script, then adding a camera so the player can be tested.

## Key Points

- Godot is a free, open source game engine for 2D and 3D games; it was created in 2007 in Argentina and open sourced in 2014.
- The engine is about 35 MB and is approachable for beginners. Code can be written in C#, C++, or its own language, GDScript, which the video describes as a cross between TypeScript and Python.
- A game is built from scenes, and each scene is a tree of nodes. Nodes can be children of other nodes, any node can have a script, and scenes can be saved and reused in other scenes.
- Games can be exported with one click to desktop, web, and mobile, and to consoles such as Nintendo Switch, PS4, and Xbox through third-party providers.
- To build the environment, add a StaticBody node for walls and floors, a CollisionShape child to make it solid, and a MeshInstance to make it visible. A DirectionalLight adds shadows.
- For the player, create a scene with a KinematicBody root. Add a collision shape and mesh, then define input actions such as move left and move right in the Input Map.
- Attach a script to the player that reads the inputs and moves it. Use var for variables, add optional type annotations, export them to expose them in the editor, and override process or physics_process to compute the new position.
- Add the player scene to the main scene along with a camera for the player's point of view, then press play to test.

## Takeaways

- Organize your game as scenes made of node trees, and save reusable scenes so you can drop them into other scenes.
- Use the Input Map to name actions and bind several controls to each one, so the code doesn't depend on specific keys.
- Export script variables to make them tweakable in the editor while you iterate.
- Separate collision from visuals: a collision shape defines physics, and a mesh defines what the player sees.
