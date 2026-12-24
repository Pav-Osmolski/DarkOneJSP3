# DarkOneJSP3 v1.4.1

DarkOneJSP3 brings the DarkOne2021 layout to foobar2000 v2 x64. Columns UI holds the layout, JSplitter arranges the panels and JScript Panel 3 runs the scripts inside them.

## Documentation map

| I want to… | Start here |
| --- | --- |
| Install DarkOneJSP3 for the first time | [Install the components and theme](INSTALLATION.md) |
| Update a working setup | [Upgrade without rebuilding your layout](INSTALLATION.md#6-upgrading-and-hotfixes) |
| Fix blank panels, missing icons or script errors | [Find the symptom](TROUBLESHOOTING.md) |
| Change the colours or save my own preset | [Use Theme Manager](THEME_MANAGER.md) |
| Find a setting or add a TOOLS button | [Find the right menu](CONFIGURATION_GUIDE.md#menu-notation) |
| Set up the panels manually | [Match panel titles and scripts](LAYOUT_AND_PANEL_MAP.md) |
| Use an enhanced sample in a different theme | [Install standalone samples](ENHANCED_SAMPLES.md) |
| Move from DarkOne2021 | [Plan the migration](MIGRATION_REFERENCE.md) |
| See what changed | [Read the release history](CHANGELOG.md) |

## Quick start

1. Back up your profile and export your Columns UI layout.
2. Install the [required components](#supported-environment). Restart foobar2000 and check **Preferences > Components**.
3. Close the player. Merge both folders from the [full package](https://github.com/Pav-Osmolski/DarkOneJSP3/releases/latest) into the active profile. Allow the enhanced samples and helpers to replace their stock copies.
4. Start foobar2000. For a new setup, [import the supplied layout or build it manually](INSTALLATION.md#4-building-or-restoring-the-columns-ui-layout).
5. Open **View > Console**. If a panel reports an error, [check the first message](TROUBLESHOOTING.md#1-before-troubleshooting).

[Watch the installation video](https://www.youtube.com/watch?v=evxQxIQNOq8)

## Supported environment

- [foobar2000 v2 x64](https://www.foobar2000.org/windows)
- [Columns UI](https://www.foobar2000.org/components/view/foo_ui_columns)
- [JScript Panel 3.8.5](https://hydrogenaudio.org/index.php/topic,110516.msg1067716.html#msg1067716)
- [JSplitter 4.4.8 or later](https://github.com/dima-lur/jsplitter/releases)
- [Enhanced Spectrum Analyser v1.9.2.0](https://hydrogenaudio.org/index.php/topic,116014.msg1026710.html#msg1026710)
  - Optional [Enhanced build patcher](https://github.com/Pav-Osmolski/foo_enhanced_spectrum_analyzer/releases/)
- [Waveform Minibar (mod) 1.2.69-patched](https://github.com/Pav-Osmolski/foo_wave_minibar_mod-patched/releases)

Install the x64 components separately. The original Enhanced Spectrum Analyser works without the patcher.

## Project folders

```text
DarkOneJSP3\
  docs\                  User documentation, changelog and credits
  fcl\                   Optional maintainer-exported Columns UI layout
  images\                DarkOne bitmaps and display/icon source sheets
  jscript\               DarkOne JScript Panel 3 wrappers and modules
  jsplitter\             Six controllers, loader scripts and InfoStack helpers
  themes\                Default.json and user-editable theme files
  reference\             Original DarkOne2021 PSS reference material
  shared\                Shared colour, performance and reset utilities
  tools\                 Release-validator entry point, modules and mirror-sync utility

user-components-x64\foo_jscript_panel3\samples\
  Standalone enhanced JScript Panel 3 sample tree used by DarkOneJSP3.
```

## Recovery

If a component update restores the stock scripts, close foobar2000 and merge both folders again. If you need to undo a change, [restore your backup](INSTALLATION.md#7-rollback).

For contributors, see the [validation report](VALIDATION_REPORT.md) and [credits and licences](CREDITS.md).
