![Version](https://img.shields.io/github/v/release/Pav-Osmolski/DarkOneJSP3?display_name=release&style=flat-square)
![foobar2000](https://img.shields.io/badge/foobar2000-v2.x-1f6feb?style=flat-square)
![Architecture](https://img.shields.io/badge/Architecture-64--bit-555555?style=flat-square)
![JScript Panel 3](https://img.shields.io/badge/JScript%20Panel%203-3.8.5-8a2be2?style=flat-square)
![JSplitter](https://img.shields.io/badge/JSplitter-4.4.8-7b68ee?style=flat-square)
![Platform](https://img.shields.io/badge/Platform-Windows-0078d4?style=flat-square)
![Last Commit](https://img.shields.io/github/last-commit/Pav-Osmolski/DarkOneJSP3?style=flat-square)

<h1 align="center">DarkOneJSP3</h1>

<p align="center">
  A modern x64 continuation of the DarkOne foobar2000 theme, rebuilt for
  Columns UI, JSplitter and JScript Panel 3.
</p>

<p align="center">
  <strong>Current release:</strong> v1.4.0
</p>

> [!IMPORTANT]
> DarkOneJSP3 is an unofficial community continuation. It is not an official
> release by tedGo, marc2003, Br3tt/Falstaff, dima-lur, Peter Pawlowski or the
> authors of the third-party components it uses.

## 📚 Table of Contents

- [✨ Overview](#overview)
- [📸 Screenshots](#screenshots)
- [🧩 Enhanced Sample Library](#enhanced-sample-library)
- [🛠️ Requirements and Installation](#requirements)
- [📖 Documentation](#documentation)
- [☕ Support development](#support-development)
- [⚖️ Credits and attribution](#credits-and-attribution)

## Overview

DarkOneJSP3 brings the visual identity and workflow of the classic DarkOne
family to current 64-bit foobar2000 installations. It replaces the legacy
Panel Stack Splitter architecture with a modern scripted layout built around
Columns UI, JSplitter and JScript Panel 3.

The project expands DarkOne with deeper configuration, improved metadata and
playlist handling, optional startup effects, consolidated album information
and release-maintenance tooling, while retaining the character and familiar
workflow of the original theme.

### Highlights

* Native fullscreen and window controls, installation checks and controller diagnostics.
* Modern six-controller JSplitter layout with persistent panel settings.
* JScript Panel 3 control, display, queue and information panels.
* Direct2D-accelerated rendering for a smoother, more responsive interface.
* Configurable InfoStack tabs, titles, dimensions, backgrounds and tab colours.
* Modern Theme Manager page with readable JSON themes and coordinated
  styling across panels.
* Four switchable upper layouts, including Playlist-priority and wide views.
* Default or custom display panel accent colour.
* Album Notes panel with configurable providers, source priority,
  caching, diagnostics and dedicated MusicBrainz Releases and Links views.
* Improved JS Playlist, Playlist Manager filtering and queue handling.
* Smooth scrolling for JS Playlist and Playlist Manager,
  with custom refresh interval overrides.
* Scripted Queue Viewer with direct JSplitter queue enumeration, multi-selection,
  keyboard navigation, source-item commands and writable queue controls.
* Scripted Quick Search with library/playlist scopes, persistent result modes,
  history/favourites, responsive sizing and protected Standard results playlists.
* Optional startup transitions with native-window reveal hardening.
* Demand-driven playlist rendering with cached selection/playback state, reused
  visible rows, cached column geometry and Direct2D bitmap reuse.
* Standalone enhanced JScript Panel samples with component-local dependencies
  and compatibility for older theme entry scripts.

## Screenshots

![Main view](assets/darkonejsp3-screenshot-main.webp)

![Wide view](assets/darkonejsp3-screenshot-wide.webp)

![Theme Manager](assets/darkonejsp3-screenshot-thememanager.webp)

## Enhanced Sample Library

DarkOneJSP3 includes a standalone, upgraded library of JScript Panel 3 samples
inside `user-components-x64\foo_jscript_panel3`. These are the same enhanced
samples used by the theme, but they no longer require the separate
`DarkOneJSP3` project directory and can also be installed for other foobar2000
themes.

The library preserves the established sample filenames, module paths,
constructors and saved property keys, allowing existing themes and older saved
panel entries to continue using the upgraded implementations. Component-local
shared helpers provide the enhanced performance scheduling, UI cadence, colour
handling and reset support without coupling the samples to the DarkOneJSP3
layout.

Benefits for other themes include:

* Drop-in access to the enhanced Album Notes, MusicBrainz, playlist, playlist
  manager, queue, properties and Last.fm sample improvements, including the
  optional Last.fm Bio + Images and Album Notes + Album Art compositions.
* Backwards compatibility for older entry scripts through guarded helper and
  reset adapters.
* Neutral standalone reset and page-background integration, while retaining
  the established DarkOneJSP3 aliases and saved settings.
* A single maintained sample library shared by DarkOneJSP3 and other themes,
  avoiding divergent or theme-specific forks.

Back up an existing `foo_jscript_panel3\samples` directory and `helpers.txt`
before replacing them, particularly when another theme includes its own local
modifications. Individual top-level sample files can then be loaded normally
inside JScript Panel 3.

See the [Enhanced Sample Library Guide](DarkOneJSP3/docs/ENHANCED_SAMPLES.md)
for standalone installation, compatibility guarantees and integration details.

## Requirements

* [foobar2000 v2 x64](https://www.foobar2000.org/windows)
* [Columns UI](https://www.foobar2000.org/components/view/foo_ui_columns)
* [JScript Panel 3.8.5](https://hydrogenaudio.org/index.php/topic,110516.msg1067716.html#msg1067716)
* [JSplitter 4.4.8 or later](https://github.com/dima-lur/jsplitter/releases)
* [Enhanced Spectrum Analyser v1.9.2.0](https://hydrogenaudio.org/index.php/topic,116014.msg1026710.html#msg1026710) | [Enhanced build patcher](https://github.com/Pav-Osmolski/foo_enhanced_spectrum_analyzer/releases/)
* [Waveform Minibar (mod) 1.2.69-patched](https://github.com/Pav-Osmolski/foo_wave_minibar_mod-patched/releases)

The Enhanced build patcher is an optional update to Enhanced Spectrum Analyser;
the original v1.9.2.0 remains a supported option. Follow the instructions on the
patcher release page if you choose to use it.

Third-party component binaries are not included in the DarkOneJSP3 package. Install compatible versions
from the list above or trusted foobar2000 component sources before configuring the theme.

## Installation

> [!TIP]
> **New to DarkOneJSP3?** Visit the [DarkOneJSP3 Wiki](https://github.com/Pav-Osmolski/DarkOneJSP3/wiki) for detailed installation guidance, configuration help, panel setup instructions, troubleshooting and additional project documentation.

Back up your active foobar2000 profile before installing or upgrading.

Ensure that the components listed under Requirements are fully installed.

Read the instructions and [follow the video tutorial](https://www.youtube.com/watch?v=evxQxIQNOq8) for first-time setup.

The DarkOneJSP3 package contains two top-level directories: `DarkOneJSP3` and
`user-components-x64`. Merge both into the directory used by your active
foobar2000 profile.

The supplied JScript Panel sample tree can also be installed independently for
other themes; see the [Enhanced Sample Library Guide](DarkOneJSP3/docs/ENHANCED_SAMPLES.md).
DarkOneJSP3 itself still requires both top-level directories.

### Standard installation (non-portable)

A standard foobar2000 v2 installation normally stores its active profile at:

```text
%APPDATA%\foobar2000-v2\profile\
```

`%APPDATA%` usually expands to:

```text
C:\Users\<username>\AppData\Roaming
```

Merge the package directories into the `profile` directory so the resulting
paths are:

```text
%APPDATA%\foobar2000-v2\profile\DarkOneJSP3\
%APPDATA%\foobar2000-v2\profile\user-components-x64\foo_jscript_panel3\samples\
```

You can paste `%APPDATA%\foobar2000-v2\profile` into the File Explorer address
bar to open the correct location directly. Do not copy these files into the
foobar2000 program directory for a normal non-portable installation.

### Portable installation

A portable installation commonly uses either the installation root itself:

```text
<foobar2000>\DarkOneJSP3\
<foobar2000>\user-components-x64\foo_jscript_panel3\samples\
```

or its `profile` subfolder:

```text
<foobar2000>\profile\DarkOneJSP3\
<foobar2000>\profile\user-components-x64\foo_jscript_panel3\samples\
```

Use only the structure already used by your active foobar2000 profile. Do not
install the files into more than one location.

### Quick setup: FCL import

The included [`DarkOneJSP3/fcl/DarkOneJSP3.fcl`](DarkOneJSP3/fcl/DarkOneJSP3.fcl) is a maintainer-exported convenience snapshot for the supported DarkOneJSP3 layout.

The FCL contains one saved layout, `DarkOneJSP3`, configured with the scripted Queue Viewer, Quick Search and Theme Manager.

Import it via:

```text
foobar2000 > Preferences > Display > Columns UI > (Setup tab) Import configuration...
```

After importing, compare the resulting layout against the documented panel titles and script assignments. The panel map remains the canonical reference for the supported layout.

If you see extra Columns UI toolbars at the top, disable them via:

```text
foobar2000 > Preferences > Display > Columns UI > (Main window tab) Show toolbars
```

### Manual setup: advanced users

Construct the Columns UI hierarchy using the supplied panel map, then assign
the documented panel titles and scripts.

See:

* [Installation Guide](DarkOneJSP3/docs/INSTALLATION.md)
* [Layout and Panel Map](DarkOneJSP3/docs/LAYOUT_AND_PANEL_MAP.md)

## Documentation

* [DarkOneJSP3 Wiki](https://github.com/Pav-Osmolski/DarkOneJSP3/wiki)
* [Installation Guide](DarkOneJSP3/docs/INSTALLATION.md)
* [Layout and Panel Map](DarkOneJSP3/docs/LAYOUT_AND_PANEL_MAP.md)
* [Configuration Guide](DarkOneJSP3/docs/CONFIGURATION_GUIDE.md)
* [Theme Manager](DarkOneJSP3/docs/THEME_MANAGER.md)
* [Enhanced Sample Library Guide](DarkOneJSP3/docs/ENHANCED_SAMPLES.md)
* [Troubleshooting](DarkOneJSP3/docs/TROUBLESHOOTING.md)
* [Migration Reference](DarkOneJSP3/docs/MIGRATION_REFERENCE.md)
* [Changelog](DarkOneJSP3/docs/CHANGELOG.md)
* [Credits](DarkOneJSP3/docs/CREDITS.md)
* [Validation Report](DarkOneJSP3/docs/VALIDATION_REPORT.md)

## Repository layout

```text
assets/                    Repository artwork and screenshots

DarkOneJSP3/
├── docs/                  Documentation, changelog, credits and user guides
├── fcl/                   Optional maintainer-exported Columns UI layout
├── images/                DarkOne artwork and display/icon sheets
├── jscript/               DarkOne JScript Panel 3 wrappers and modules
├── jsplitter/             JSplitter controllers, loaders and shared helpers
├── reference/             Original DarkOne2021 migration reference
├── shared/                Shared project scripts and reset support
├── themes/                Bundled Theme Manager JSON theme files
├── tools/                 Modular release validator and mirror-sync utility
├── build-info.json        Release metadata
└── darkonejsp3-layout-manifest.json
                           Supported layout and package manifest

user-components-x64/
└── foo_jscript_panel3/
    ├── licenses/          Retained third-party licence notices
    └── samples/           Standalone enhanced sample library used by
                           DarkOneJSP3 and compatible foobar2000 themes
```

## Support development

If you enjoy DarkOneJSP3 and would like to support its ongoing development
and maintenance, you can [buy me a coffee on Ko-fi](https://ko-fi.com/devilhood42).

Support is entirely optional and always appreciated.

## Credits and attribution

DarkOneJSP3 exists because of the work of many people:

* **[tedGo](https://www.deviantart.com/tedgo)** — creator of the original DarkOne theme and DarkOne4Mod; original
  visual identity, layout concepts, artwork and foundational control/display
  scripts.
* **[DeViLhoOD](https://github.com/Pav-Osmolski)** — DarkOne2021 adaptation; DarkOneJSP3 project direction,
  migration, integration, design decisions, testing and maintenance.
* **[Br3tt / Falstaff](https://www.deviantart.com/br3tt)** — original JS Playlist, Smooth Playlist Manager and
  related playlist scripts used as foundations for adapted panels.
* **[marc2003](https://github.com/marc2k3)** — creator and maintainer of JScript Panel 3 and author of many
  sample scripts used or adapted by the project.
* **[dima-lur](https://github.com/dima-lur)** — creator and maintainer of JSplitter.
* **Case** and **T. P. Wang** — additional sample contributions retained in the
  JScript Panel sample tree.
* The authors and maintainers of foobar2000, Columns UI, Enhanced Spectrum
  Analyser, Waveform Minibar (mod) and every other required component.

Preserve all existing author headers, credits and third-party licence notices.

No blanket licence is asserted over inherited DarkOne artwork or third-party
component or sample code. Do not redistribute foobar2000 binaries. See the
[Credits](DarkOneJSP3/docs/CREDITS.md) for detailed attribution.

## Disclaimer

DarkOneJSP3 is supplied without warranty. Back up your foobar2000 profile before
installation or upgrade.

The project is independent of foobar2000 and all named third-party authors,
maintainers and projects.
