# DarkOneJSP3 Installation and Upgrade Guide

**First installation** — [Watch the installation video](https://www.youtube.com/watch?v=evxQxIQNOq8) or start with the [requirements](#1-requirements). Already using DarkOneJSP3? Go straight to [upgrading](#6-upgrading-and-hotfixes) or [rollback](#7-rollback).

## Contents

1. [Requirements](#1-requirements)
2. [Back up first](#2-back-up-first)
3. [Fresh installation](#3-fresh-installation)
4. [Building or restoring the Columns UI layout](#4-building-or-restoring-the-columns-ui-layout)
5. [Post-install checklist](#5-post-install-checklist)
6. [Upgrading and hotfixes](#6-upgrading-and-hotfixes)
7. [Rollback](#7-rollback)

## 1. Requirements

Download the [full DarkOneJSP3 release](https://github.com/Pav-Osmolski/DarkOneJSP3/releases/latest). The package supplies scripts, themes and a Columns UI layout. You also need the following components.

- [foobar2000 v2 x64](https://www.foobar2000.org/windows)
- [Columns UI](https://www.foobar2000.org/components/view/foo_ui_columns)
- [JScript Panel 3.8.5](https://hydrogenaudio.org/index.php/topic,110516.msg1067716.html#msg1067716)
- [JSplitter 4.4.8 or later](https://github.com/dima-lur/jsplitter/releases)
- [Enhanced Spectrum Analyser v1.9.2.0](https://hydrogenaudio.org/index.php/topic,116014.msg1026710.html#msg1026710)
  - Optional [Enhanced build patcher](https://github.com/Pav-Osmolski/foo_enhanced_spectrum_analyzer/releases/)
- [Waveform Minibar (mod) 1.2.69-patched](https://github.com/Pav-Osmolski/foo_wave_minibar_mod-patched/releases)

Install the x64 components separately. The original Enhanced Spectrum Analyser works without the patcher.

> [!IMPORTANT]
> If the JScript Panel attachment is missing, sign in to Hydrogenaudio. Check that you downloaded **3.8.5**. Older versions can report missing functions such as `WriteTextSimple` and `DrawBitmap`.

## 2. Back up first

If you already use foobar2000, export your current Columns UI layout as an FCL file. Close the player and copy the active profile to a safe location. Include personal themes, `helpers.txt` and customised samples.

## 3. Fresh installation

1. Install the components above. Restart foobar2000 and confirm the versions in **Preferences > Components**.
2. Find the profile used by this installation. Look for the existing `user-components-x64\foo_jscript_panel3` folder.
3. Close foobar2000. Extract the full build and merge these two folders into the **same** profile.

```text
DarkOneJSP3\
user-components-x64\
```

4. Replace matching files. Keep the component DLL in place. Both folders should sit side by side in your profile, outside any extra archive folder.
5. Start foobar2000 and [set up the layout](#4-building-or-restoring-the-columns-ui-layout).

### Standard installation (non-portable)

Paste `%APPDATA%\foobar2000-v2` into the File Explorer address bar. Find the folder containing your installed `user-components-x64`. If it is under `profile`, the two paths will look like this.

```text
%APPDATA%\foobar2000-v2\profile\DarkOneJSP3\
%APPDATA%\foobar2000-v2\profile\user-components-x64\foo_jscript_panel3\samples\
```

If `user-components-x64` is directly inside `foobar2000-v2`, merge there. For a custom location, follow the actual path represented by `%fb2k_profile_path%`. Avoid creating a second profile just to match an example.

### Portable installation

Check the portable folder and its `profile` subfolder. Use whichever already contains `user-components-x64`. Copy both folders to that one location.

### JScript Panel files

Check that `helpers.txt` and `samples` are inside `user-components-x64\foo_jscript_panel3`. These files are shared by panels in the same profile. A component update can replace them with stock copies. If that happens, repeat the merge after the update.

Using the samples with another theme? See [standalone installation](ENHANCED_SAMPLES.md#installation-outside-darkonejsp3).

## 4. Building or restoring the Columns UI layout

| If you want to… | Choose |
| --- | --- |
| Start with the supplied layout | [Import the FCL](#quick-setup-fcl-import) |
| Create a custom layout or repair panel assignments | [Manual setup](#manual-setup-advanced-users) |
| Keep a working layout | [Upgrade the files](#6-upgrading-and-hotfixes) |

### Quick setup: FCL import

An FCL is a saved Columns UI configuration. The supplied file contains one saved layout, `DarkOneJSP3`, with the scripted Queue Viewer, Quick Search and Theme Manager.

1. Go to **Preferences > Display > Columns UI > Setup > Import configuration...**.
2. Select `DarkOneJSP3\fcl\DarkOneJSP3.fcl` from the active profile.
3. If extra toolbars appear, clear **Show toolbars** on the Columns UI **Main window** tab.
4. [Check the result](#5-post-install-checklist). If a panel is blank or misplaced, compare its title, parent and script with the [panel map](LAYOUT_AND_PANEL_MAP.md).

### Manual setup: advanced users

Start with the [exact hierarchy and custom titles](LAYOUT_AND_PANEL_MAP.md#exact-hierarchy-and-custom-titles). Create the six JSplitters and load the matching `.txt` file into each. Each loader sets the draw mode and imports its controller.

```text
DarkOneJSP3\jsplitter\loaders\JSplitter 01 - Root.txt
DarkOneJSP3\jsplitter\loaders\JSplitter 02 - Main Columns.txt
DarkOneJSP3\jsplitter\loaders\JSplitter 03 - Info Stack and Tabs.txt
DarkOneJSP3\jsplitter\loaders\JSplitter 04 - Album Art and Spectrum.txt
DarkOneJSP3\jsplitter\loaders\JSplitter 05 - Bottom Controls.txt
DarkOneJSP3\jsplitter\loaders\JSplitter 06 - Display and Waveform.txt
```

Next, [assign each JScript Panel 3 entry](LAYOUT_AND_PANEL_MAP.md#jscript-panel-3-script-assignments). Use one script per panel. JSplitters and JScript Panels have separate numbering.

### Add Theme Manager to an existing layout

The bundled layout includes this page. To add it manually, create a seventh JScript Panel 3 child under `DOJSP3.InfoStack`. Name it `DOJSP3.ThemeManager` and load `DarkOneJSP3\jscript\DarkOneJSP3 - Theme Manager.txt`. Restart foobar2000 and open [Theme Manager](THEME_MANAGER.md).

### Scripted queue panel

For an editable playback queue, add a JScript Panel 3 instance as the fifth child of `DOJSP3.InfoStack`. Give it this exact custom title.

```text
DOJSP3.Queue
```

Load the project’s Queue Viewer entry.

```text
DarkOneJSP3\jscript\DarkOneJSP3 - Queue Viewer.txt
```

The standalone Queue Viewer is read-only outside DarkOneJSP3.

### Scripted Quick Search

Under `DOJSP3.Controls`, give the search panel the title `DOJSP3.QuickSearch` and load `DarkOneJSP3\jscript\DarkOneJSP3 - Quick Search.txt`.

### Biography script choice

In panel 02 (`DOJSP3.LastfmBio`), use `samples\Last.fm Bio.txt` for text or `samples\Last.fm Bio + Images.txt` for text and artist photos.

### Required Album Notes title

Panel 04 is the fourth child of `DOJSP3.InfoStack`. Keep the title `DOJSP3.AlbumNotes` with either `samples\Album Notes.txt` or `samples\Album Notes + Album Art.txt`. Standalone MusicBrainz belongs in a separate panel.

### Enhanced Spectrum Analyser component preferences

**Optional appearance settings.** Right-click the spectrum and open **Options** to match the reference screenshots. You can [check the installation](#5-post-install-checklist) first and come back to these values later.

- **Peak:** Line disabled; Gradient enabled; Vertical disabled
- **Peak colours, top to bottom:** RGB 0, 128, 192 (`#0080C0`);
  RGB 47, 120, 255 (`#2F78FF`); RGB 38, 98, 255 (`#2662FF`);
  RGB 147, 0, 255 (`#9300FF`); RGB 223, 0, 255 (`#DF00FF`); and
  RGB 255, 0, 172 (`#FF00AC`)
- **Peak:** Color Count 6; Alpha 255; Peak Hold 0 ms; Velocity 20 dB/s
- **RMS:** Line, Gradient and Vertical disabled; RGB 0, 0, 0 (`#000000`);
  Color Count 1; Alpha 96; Peak Hold 1000 ms; Velocity 3 dB/s
- **Peak Max:** Line, Gradient and Vertical disabled; RGB 0, 0, 0 (`#000000`);
  Color Count 1; Alpha 128; Peak Hold 3000 ms; Velocity 3 dB/s
- **Background:** Grid, Left Labels and Bottom Labels disabled; Color from
  RGB 0, 0, 0 (`#000000`); Color to RGB 3, 7, 7 (`#030707`);
  Alpha from 255; Alpha to 255
- **Further Adjustment:** Peak Detector disabled; Calibration Line disabled;
  Tilt 4.5 dB/oct
- **Processing:** Refresh Time 8 ms; Window Function HANNING; FFT Size 16384;
  Average Time 400 ms

Colour swatches belonging only to disabled lines and overlays do not affect the
reference display.

### Waveform Minibar component preferences

Waveform Minibar stores its own component preferences and they are not restored by
the bundled Columns UI FCL. Configure Preferences > Tools > Waveform Minibar (mod)
locally after installing or importing the layout. Install the Windows x64
`1.2.69-patched` release from:

[Waveform Minibar (mod) patched releases](https://github.com/Pav-Osmolski/foo_wave_minibar_mod-patched/releases)

Confirm `1.2.69-patched` under Preferences > Components before relying on the
background-refresh and anti-flicker behaviour described below.

For the DarkOneJSP3 reference appearance, use:

- **Use custom colors:** enabled
- **Played Fill:** RGB 191, 198, 255 (`#BFC6FF`)
- **Played RMS:** RGB 128, 140, 255 (`#808CFF`)
- **Unplayed Fill:** RGB 223, 223, 223 (`#DFDFDF`)
- **Unplayed RMS:** RGB 191, 191, 191 (`#BFBFBF`)
- **Background (played/unplayed):** RGB 32, 32, 32 (`#202020`) as the opaque fallback
- **Cursor:** RGB 0, 122, 217 (`#007AD9`)
- **Track to prefer when showing waveform:** Playing, blank when stopped
- **Draw window border:** disabled
- **Transparent background (requires Columns UI):** enabled
- **Enable anti-aliasing:** enabled (default; Waveform Minibar right-click menu)

The patched component provides **25, 30, 50, 60, 100, 120 and 144 FPS** playback
choices. 60 FPS is the recommended balanced starting point. Use 25 or 30 FPS to
reduce animation CPU cost, or select 100, 120 or 144 only when the smoother
cursor motion is worth the additional redraw work on a high-refresh display.

With Transparent background enabled, DarkOneJSP3 opts `DOJSP3.Waveform` into
JSplitter pseudo-transparency so the resolved DisplayStack/Bottom-area backing
shows through instead of the component's opaque fallback colour. The patched
component observes native ancestor repaint events and refreshes that backing
immediately during playback, without a DarkOneJSP3-specific plugin message or
polling timer in the normal path. A guarded 100 ms fallback is selected
automatically if native repaint subscription cannot be installed.

**Enable anti-aliasing** smooths the cached waveform bitmap when it is rebuilt; it
does not run at the selected playback FPS. Because transparent mode uses an RGB
colour key rather than per-pixel alpha, a very high-contrast background may
show a fine pre-blended edge fringe. Disable anti-aliasing to restore the
original hard-edged rasterizer output in that case.

## 5. Post-install checklist

- [ ] Play a track and check that the display, waveform, album art and controls line up.
- [ ] Switch between the six information tabs. If Theme Manager is installed, open **Theme** too.
- [ ] Search for a track, add it to the playback queue and check that it appears in **Queue**.
- [ ] Open **View > Console**. If you see an error, [start with its first line](TROUBLESHOOTING.md#1-before-troubleshooting).
- [ ] If you use **TOOLS**, try **Diagnostics > Installation health check**. [Add a TOOLS button](CONFIGURATION_GUIDE.md#opening-the-menus) if needed.
- [ ] Export the working Columns UI layout as a backup.

## 6. Upgrading and hotfixes

### Full-package upgrade

1. Check the [release notes](CHANGELOG.md) for component or layout changes. [Back up your setup](#2-back-up-first).
2. If a component needs updating, install it first and restart foobar2000. Then close the player.
3. Merge both `DarkOneJSP3` and `user-components-x64` into the [active profile](#3-fresh-installation), replacing the supplied scripts, helpers and samples.
4. Restart and [check the panels](#5-post-install-checklist). Keep your working layout unless the release notes call for a layout change.

### Hotfix upgrade

Read `APPLY_HOTFIX.txt` first. Check the required starting version, then follow the instructions for that hotfix. If your version differs, use the full package.

## 7. Rollback

Close foobar2000 and restore the backed-up theme folder, JScript Panel samples and `helpers.txt` together. Restore the saved FCL only if the layout changed. Restart and check **View > Console**.
