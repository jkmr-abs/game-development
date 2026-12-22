# Narrative Sorcery: Coherent Storytelling in an Open World

- **Video:** [https://www.youtube.com/watch?v=HZft_U4Fc-U](https://www.youtube.com/watch?v=HZft_U4Fc-U)
- **Playlist #:** 130
- **Category:** Game Design
- **Transcript:** [130_Narrative-Sorcery-Coherent-Storytelling-in-an-Open-World_HZft_U4Fc-U.txt](../playlist%20transcript%20text/130_Narrative-Sorcery-Coherent-Storytelling-in-an-Open-World_HZft_U4Fc-U.txt)

## TL;DR

John Engold of inkle explains how Sorcery's open-world-like structure was built with encounters, defensive logic, and state machines instead of quests, creating coherent storytelling in a branching narrative.

## Overview

Narrative director John Engold of inkle talks about designing the Sorcery series, particularly Sorcery 3 and 4, which combine branching authored narrative with open-world-style exploration. He argues that authored branching narratives are fundamentally different from open-world games and that the team avoided traditional quest structures. Instead they used encounters, defensive logic, and state-tree tracking of player knowledge to keep the story coherent no matter how players wander.

## Key Points

- Sorcery is four games adapted from Steve Jackson's 1980s paper gamebooks; the series evolved from linear (part 1) to looping (part 2) to open-wilderness with backtracking (part 3) to a city hub (part 4).
- Engold argues the commonly assumed spectrum from authored branching narrative to open world is nonsense: open worlds have generic, repeated content and grind, while authored narratives have every location detailed and unique.
- The team rejected quests in favor of encounters: reconverging branching scenes that each handle their own content, built in a defensive, ad hoc way.
- Using a Witcher-style wolf quest as an example, he shows how two encounters (peasant's house and the woods) can let players do things in any order and still reach coherent endings like wolf's head or peasant's hat.
- Each encounter uses preconditions (logic conditions) on every line and option; a fallback 'ready myself' option ensures players are never stuck.
- State machines track player knowledge and plot separately from encounters. States are high-water marks, so setting a later state implies all earlier ones, and states can be queried or tested between.
- Emergent storytelling arises because plot events from the state tree combine in unplanned ways, producing narratives unique to each player.
- Costs include heavy redundancy (most content goes unseen by any one player, e.g. about 3% of 80 Days' text), more bugs that are usually easy to fix, and continuity risks.
- Next project Heaven's Vault uses graphics, a hub-based open structure, a high-water-mark knowledge system, and an automated 'pad basher' to find dead ends.

## Takeaways

- Model player knowledge and plot state separately from content so new content can be added without breaking existing queries.
- Write each scene defensively with preconditions, and always provide a fallback so no player path ends in silence.
- Prefer a few carefully written, specific encounters with good responses over probabilistic outcomes when content is hand-crafted.
- Expect redundancy: most content will be unseen by any one player, so make the content that is seen worth finding.
