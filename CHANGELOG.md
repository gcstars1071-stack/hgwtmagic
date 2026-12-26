# v0.4 — 별빛 마법학교 (2026-12-26)

## Implemented
- Original fantasy academy, original protagonist/custom name, houses and spells. The third-person world uses dependency-free perspective-projected 3D geometry with low-poly visuals and a following camera.
- Landscape-first HUD, pointer/touch joystick, WASD/arrow keys, camera rotation, minimap, contextual interaction and distance marker.
- Nine interactive admission stages (station, ticket gate, train, compartment, snack, window, valley guide, academy entrance, house assignment) plus free exploration. Four houses have equal 25% assignment.
- Existing storage key crh.star.02 and all v0.3 numeric progress, class completion, battle and house indices retained. Automatic raw backup in crh.star.02.v03.backup when migrating a legacy save. Completed admissions remain completed. JSON export/import retained. Existing spell/house names now map by their original indices to original fantasy equivalents.
- Existing 3 classes, 8 spells, 4 herbs, daily rest, student record, basic and learned spell duel effects retained. Lesson +50 XP, practice +20 XP, admission +100 XP; max level 1000. Duel +40 XP and +10 coins preserved.
- Starter item inventory and persistent admission progress/location.

## Provisional design
- 100 XP per level (formula not yet defined in brief); coins and duel rewards remain legacy values. Spell damage values retained. No calendar-based daily constraint; day advances with rest.
- Low-poly geometry, corridor bounds rather than full environment physics, fixed following camera with 45-degree rotation. Window journey is an interaction, not a moving train cutscene. No sound/voice in this version.

## Not implemented
- Continuous large open world, detailed character model/animation, full collision, 8 classes and 18 spells, full gear/shop/crafting, flight, creatures, enemy AI, rare relics and secret quests, school-specific rooms, APK packaging and physical Android testing.
- Protected franchise-specific character designs, story details, locations, names, assets and music are not recreated; mechanics are implemented in an original setting.

## Verification
- node test-v04.cjs: simulated DOM/canvas regression checks for movement/joystick, nine interactions, house, XP, class, practice, duel, reload, legacy migration and all scene render paths.
- Browser direct local file launch was blocked in the execution environment. Physical mobile testing is pending.
