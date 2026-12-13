# Change Log

All notable changes to the "unciv" extension will be documented in this file.

Check [Keep a Changelog](http://keepachangelog.com/) for recommendations on how to structure this file.

## [1.0.6]

- Sync schemas with upstream Unciv (Difficulties, ModOptions, TileSetConfig, VictoryTypes, Uniques)
- Only associate Unciv files within `jsons/` folders, so unrelated files like `Units.json` are no longer affected
- Support custom tilesets in `jsons/TileSets/`
- Validate Unciv's built-in rulesets, like `jsons/Civ V - Gods & Kings/Units.json`
- Add Unit, Tech, Nation and Policy snippets
- Snippets now use the `unciv-` prefix, like `unciv-building`
- Run tests before publishing

## [1.0.5]

- Add `aiExchangeTechs` and correct Missile spelling by @SpacedOutChicken in [#16](https://github.com/RobLoach/vscode-unciv/pull/16)

## [1.0.4]

- Add `category` to Tutorials

## [1.0.3]

- Use JSON Schemas directly from Unciv

## [1.0.2]

- Add JSON Schema Validation tests, and clean up the schemas
- Fix Atlases.json being considered valid JSON by @RobLoach in https://github.com/RobLoach/vscode-unciv/pull/7
- Add Uniques to Specialists by @RobLoach in https://github.com/RobLoach/vscode-unciv/pull/12
- Add color property to Ruins schema by @RobLoach in https://github.com/RobLoach/vscode-unciv/pull/11
- Remove maximum limits for personality stats by @RobLoach in https://github.com/RobLoach/vscode-unciv/pull/10
- Change aiUnitSupplyModifier type from integer to number by @RobLoach in https://github.com/RobLoach/vscode-unciv/pull/9

## [1.0.0]

- Add titles and descriptions for all properties
- Add examples across all schemas

## [0.1.5]

- Added examples within Victory Types and Unit Types
- Added `$id` to each schema set
- Added Unique examples

## [0.1.4]

- Add TileSet config support
- Add Ruins support
- Add more property descriptions

## [0.1.3]

- Add remaining schema files

## [0.1.0]

- Initial release
