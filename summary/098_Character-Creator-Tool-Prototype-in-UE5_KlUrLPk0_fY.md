# Character Creator Tool Prototype in UE5

- **Video:** [https://www.youtube.com/watch?v=KlUrLPk0_fY](https://www.youtube.com/watch?v=KlUrLPk0_fY)
- **Playlist #:** 98
- **Category:** Unreal
- **Transcript:** [098_Character-Creator-Tool-Prototype-in-UE5_KlUrLPk0_fY.txt](../playlist%20transcript%20text/098_Character-Creator-Tool-Prototype-in-UE5_KlUrLPk0_fY.txt)

## TL;DR

Danny Marty presents his Unreal Engine 5 character creator tool prototype, built with skate and graffiti-inspired UI and Character Creator humans instead of MetaHumans.

## Overview

Danny Marty walks through his submission for a character creator tool made in UE5. He demonstrates creating a male character step by step (body, hair, facial hair, tattoos, clothing), then saving the character to one of four slots. He ends by explaining why he chose Character Creator humans over MetaHumans. The transcript is automatic and contains some errors (for example, "mail" for male and "muscly" for muscular).

## Key Points

- Intro: Danny Marty, who has surfed since age 14 and has lived in Barcelona, California, and Hawaii, explains the UI draws on skateboarding, graffiti, and tattoo aesthetics.
- He kept UI design quick, prioritizing personality over time spent on design.
- Four character slots are available. The creation flow is: choose slot, choose male or female, customize body, hair, facial hair, tattoos, then clothing and shoes.
- Instead of pre-made characters, the player builds a custom character using morph targets, which can make the body fatter, more muscular, or taller, or mix these traits.
- Morph targets also affect clothing, so changing body height or build updates the fitted apparel.
- Customization uses sliders because they were faster to develop. He notes that icons would be more visually appealing and easier for players in a production version.
- Saving stores all settings for a slot. On reload, the tool takes about a second to load the stored settings, then spawns and applies them to the character.
- Technical choice: Character Creator humans were used instead of MetaHumans. They share body, face, animation, and realistic anatomy and shader features, but they use fewer bones and less geometry, so they are more performant, and they offer more control over body, face, hair, and clothing.

## Takeaways

- Use morph targets to give players deep body customization without authoring many pre-made characters.
- Sliders are faster to prototype, but icon-based controls are usually more appealing and easier for players in a final product.
- Make sure clothing and accessories respond to body morphs so the character looks right at every setting.
- Consider the trade-off between MetaHumans and third-party character systems based on performance and customization needs.
