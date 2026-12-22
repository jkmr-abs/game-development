# Using Composition to Make More Scalable Games in Godot

- **Video:** [https://www.youtube.com/watch?v=rCu8vQrdDDI](https://www.youtube.com/watch?v=rCu8vQrdDDI)
- **Playlist #:** 45
- **Category:** Godot
- **Transcript:** [045_Using-Composition-to-Make-More-Scalable-Games-in-Godot_rCu8vQrdDDI.txt](../playlist%20transcript%20text/045_Using-Composition-to-Make-More-Scalable-Games-in-Godot_rCu8vQrdDDI.txt)

## TL;DR

A Godot tutorial explaining how to build scalable entities by composing small reusable components like health, hurtbox, and velocity instead of relying on inheritance.

## Overview

The video explains composition versus inheritance in Godot, using a 2D enemy entity as the example. The creator shows how built-in nodes like CharacterBody2D, Sprite2D, and CollisionShape2D are already composed, then builds custom components (HealthComponent, HurtboxComponent, VelocityComponent, PathfindComponent) that each handle one narrow job. A lightweight root script wires them together, and the video closes with advice on avoiding over-granularity.

## Key Points

- Composition means building functionality from smaller parts; Godot's built-in nodes already work this way (CharacterBody2D for movement, Sprite2D for visuals, CollisionShape2D for shape).
- Inheritance can box you in: if all entities share a base class, entities with different behavior (e.g., worm gun vs. shotgun) force extra fragmentation of classes.
- HealthComponent only tracks max and current health, offers damage/heal methods, and emits signals on change or reaching zero.
- HurtboxComponent (an Area2D) accepts bullet collisions and passes damage to a connected HealthComponent; it needs its own CollisionShape2D.
- VelocityComponent only manipulates a velocity variable (acceleration, deceleration) and can be used in any context, with exported values such as max speed and acceleration coefficient.
- PathfindComponent takes an exported VelocityComponent and uses follow_path to accelerate toward the current path.
- The root script is kept lightweight and acts as glue connecting components and entity-specific logic.
- Tuning values like max speed and max health can be done in the inspector without code changes.
- State machines are kept as entity-specific script logic rather than generic components, because they are too specific to modularize well.

## Takeaways

- Ask what the minimum reusable functionality is that can live in its own node and will be useful across multiple scenes.
- Keep components small and single-purpose, exposing values as exports so they can be tuned in the editor.
- Keep the root script as thin glue between components; put entity-specific logic there.
- Avoid over-granularity: not everything needs to be a component; some logic is better left in scripts, accepting some repetition.
