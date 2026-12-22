# Livestream: Godot for absolute beginners --- start the right way

- **Video:** [https://www.youtube.com/watch?v=Hzkr4pAoHVE](https://www.youtube.com/watch?v=Hzkr4pAoHVE)
- **Playlist #:** 48
- **Category:** Godot
- **Transcript:** [048_Livestream-Godot-for-absolute-beginners-start-the-right-way_Hzkr4pAoHVE.txt](../playlist%20transcript%20text/048_Livestream-Godot-for-absolute-beginners-start-the-right-way_Hzkr4pAoHVE.txt)

## TL;DR

A live-streamed beginner Godot 4 tutorial that builds a vertical 2D shoot 'em up: scenes, nodes, scripting, signals, collisions, spawning, score, and game over.

## Overview

The presenter walks absolute beginners through building a simple 2D vertical shoot 'em up in Godot 4.1, covering project setup, nodes and scenes, GDScript basics, input actions, collision areas, signals, spawning, a global Singleton for score, and a restart on game over. The transcript is long and includes live chat, digressions, and some auto-caption errors, so the content is best treated as a structured outline of the tutorial's concepts.

## Key Points

- \
- Setup: create a 2D project in Godot, import Kenny's Space Shooter assets and a space background, and set the viewport to 540x960 for a vertical shooter.
- \
- Nodes and scenes: Godot builds games from a tree of nodes; Node2D is the basic positional node, and Sprite2D inherits from it. Group child nodes under a parent so the parent moves them together.
- \
- Scripting: each node can have its own script. _process runs every frame, and multiplying movement by delta makes motion frame-rate independent.
- \
- Input and control flow: project settings' Input Map defines a custom 'fire' action; input.is_action_just_pressed() plus an if statement spawns lasers on click.
- \
- Packed scenes: saving a branch as a scene (laser.tscn) lets you instantiate copies, and add_child() puts them into the tree; @export lets designers set values such as speed in the Inspector.
- \
- Collisions and signals: change nodes to Area2D with a CollisionShape2D child; connect area_entered to a function, and use queue_free() to remove nodes. Groups (such as 'enemy') filter what a laser should destroy.
- \
- Spawning: a Timer with timeout connected to a spawner script spawns enemies at random x positions based on the viewport width.
- \
- Score and game state: an Autoload Singleton named game_state holds score and game_over; a Label script reads it every frame. Pressing UI accept reloads the current scene via get_tree().reload_current_scene(), after resetting the globals.

## Takeaways

- Keep logic close to the node it concerns; avoid having nodes reach into unrelated nodes and rely on shared state or signals instead.
- Use scenes as reusable templates (instance them) and export variables so designers can tune values in the editor.
- Multiply per-frame movement by delta so the game plays the same on machines with different frame rates.
- Test each step with print statements and the Remote tree view when something isn't working.
