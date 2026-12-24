# DarkOneJSP3 Installation and Upgrade Guide

## Contents

1. [Requirements](#1-requirements)
2. [Back up first](#2-back-up-first)
3. [Fresh installation](#3-fresh-installation)
4. [Building or restoring the Columns UI layout](#4-building-or-restoring-the-columns-ui-layout)
5. [Post-install checklist](#5-post-install-checklist)
6. [Upgrading and hotfixes](#6-upgrading-and-hotfixes)
7. [Rollback](#7-rollback)

## 1. Requirements

Install these components before building or restoring the layout:

- [foobar2000 v2 x64](https://www.foobar2000.org/windows)
- [Columns UI](https://www.foobar2000.org/components/view/foo_ui_columns)
- [JScript Panel 3.8.5](https://hydrogenaudio.org/index.php/topic,110516.msg1067716.html#msg1067716)
- [JSplitter 4.4.8 or later](https://github.com/dima-lur/jsplitter/releases)
- [Enhanced Spectrum Analyser v1.9.2.0](https://hydrogenaudio.org/index.php/topic,116014.msg1026710.html#msg1026710) | [Enhanced build patcher](https://github.com/Pav-Osmolski/foo_enhanced_spectrum_analyzer/releases/)
- [Waveform Minibar (mod) 1.2.69-patched](https://github.com/Pav-Osmolski/foo_wave_minibar_mod-patched/releases)

The Enhanced build patcher is an optional update to Enhanced Spectrum Analyser;
the original v1.9.2.0 remains a supported option. Follow the instructions on the
patcher release page if you choose to use it.

DarkOneJSP3 includes customised scripts and JScript Panel samples. It does not
replace installed component DLLs.

## 2. Back up first

Close foobar2000, then back up:

- the foobar2000 profile;
- the current Columns UI layout or exported FCL;
- the existing DarkOneJSP3 folder; and
- the installed foo_jscript_panel3 samples folder.

## 3. Fresh installation

Ensure that the components listed under Requirements are fully installed before proceeding.

The package contains two top-level folders:

```text
DarkOneJSP3\
user-components-x64\
```

Merge both into the directory used by the active foobar2000 profile. Do not
copy only one of them, and do not install the same files into multiple profile
locations.

Read the instructions and [follow the video tutorial](https://www.youtube.com/watch?v=evxQxIQNOq8) for first-time setup.

### Standard installation (non-portable)

By default, a standard foobar2000 v2 installation stores its active profile at:

```text
%APPDATA%\foobar2000-v2\profile\
```

%APPDATA% normally expands to:

```text
C:\Users\<username>\AppData\Roaming
```

Merge the supplied folders into the profile directory. The resulting paths
should be:

```text
%APPDATA%\foobar2000-v2\profile\DarkOneJSP3\
%APPDATA%\foobar2000-v2\profile\user-components-x64\foo_jscript_panel3\samples\
```

Paste this path into the File Explorer address bar to open it directly:

```text
%APPDATA%\foobar2000-v2\profile
```

Do not place the package folders beside foobar2000.exe for a normal
non-portable installation. If the profile location was customised, use the
actual path represented by %fb2k_profile_path% instead.

### Portable installation

A portable installation commonly uses the installation root itself:

```text
<foobar2000>\DarkOneJSP3\
<foobar2000>\user-components-x64\foo_jscript_panel3\samples\
```

or its profile subfolder:

```text
<foobar2000>\profile\DarkOneJSP3\
<foobar2000>\profile\user-components-x64\foo_jscript_panel3\samples\
```

Use the structure that matches %fb2k_profile_path% for the active installation.

### JScript Panel files

The supplied user-components-x64 tree contains customised JScript Panel sample
and helper files. Merge it into the active profile so the files reach the
installed foo_jscript_panel3 sample directory.

These enhanced samples are standalone and can also be used by other themes.
Existing filenames and legacy entry-script imports are preserved, but retaining
a backup is still recommended because the files replace the installed sample
tree. See [ENHANCED_SAMPLES.md](ENHANCED_SAMPLES.md) for the compatibility contract.

Do not delete or overwrite the foo_jscript_panel3 component DLL. Component
binaries are not supplied by this package.

## 4. Building or restoring the Columns UI layout

### Quick setup: FCL import

The easiest setup method is to import the included maintainer-exported FCL snapshot:

```text
DarkOneJSP3\fcl\DarkOneJSP3.fcl
```

The bundled FCL contains one saved layout, `DarkOneJSP3`, configured with the scripted Queue Viewer, Quick Search, and Theme Manager.

Import it via:

```text
foobar2000 > Preferences > Display > Columns UI > (Setup tab) Import configuration...
```

After importing, compare the resulting layout against the documented hierarchy, custom panel titles, and script assignments in [LAYOUT_AND_PANEL_MAP.md](LAYOUT_AND_PANEL_MAP.md). The panel map remains the canonical reference for the supported layout.

FCL files can contain component-instance metadata that may vary between installations. If the imported layout does not match your installed components, or if no FCL is present, use the manual setup method below.

If you see extra Columns UI toolbars at the top, disable them via:

```text
foobar2000 > Preferences > Display > Columns UI > (Main window tab) Show toolbars
```

After confirming the layout, export a fresh local FCL for backup.

### Manual setup: advanced users

For a fully manual setup, recreate the exact hierarchy and custom panel titles documented in [LAYOUT_AND_PANEL_MAP.md](LAYOUT_AND_PANEL_MAP.md). This method creates component instances directly for the local installation and makes every script assignment visible.

Load these files in the six numbered JSplitter instances:

```text
DarkOneJSP3\jsplitter\loaders\JSplitter 01 - Root.txt
DarkOneJSP3\jsplitter\loaders\JSplitter 02 - Main Columns.txt
DarkOneJSP3\jsplitter\loaders\JSplitter 03 - Info Stack and Tabs.txt
DarkOneJSP3\jsplitter\loaders\JSplitter 04 - Album Art and Spectrum.txt
DarkOneJSP3\jsplitter\loaders\JSplitter 05 - Bottom Controls.txt
DarkOneJSP3\jsplitter\loaders\JSplitter 06 - Display and Waveform.txt
```

Each loader enables the intended draw mode and imports its maintained external controller script.

### Add Theme Manager to an existing layout

The updated bundled FCL already includes Theme Manager.

For an older layout without it, add a seventh JScript Panel 3 child to `DOJSP3.InfoStack`, give it the custom title:

```text
DOJSP3.ThemeManager
```

Then load:

```text
DarkOneJSP3\jscript\DarkOneJSP3 - Theme Manager.txt
```

See [THEME_MANAGER.md](THEME_MANAGER.md) for the complete theme-file and UI guide.

Without this optional child, existing layouts continue to work normally and `TOOLS > Theme Manager` displays setup instructions. InfoStack discovers the optional page after it announces availability. If component-startup timing causes that announcement to be missed, a short-lived presence beacon authorises bounded discovery retries, and selecting `TOOLS > Theme Manager` performs one guarded lookup.

Stock six-child startup still avoids optional-title probes, missing-child errors, and startup delays.

### FCL maintenance note

Project tooling does not patch or generate the bundled FCL. A new copy is included only when the maintainer deliberately exports and replaces the convenience snapshot.

Hotfix archives may not include the FCL. When no FCL is present, or when an imported layout does not match the installed components, use the manual setup method above.

### Recommended scripted queue panel

Use a JScript Panel 3 instance as the fifth child of `DOJSP3.InfoStack`, give it
the exact custom title:

```text
DOJSP3.Queue
```

and load:

```text
DarkOneJSP3\jscript\DarkOneJSP3 - Queue Viewer.txt
```

This is the recommended DarkOneJSP3 queue implementation. `DOJSP3.Root` uses
JSplitter to enumerate and modify the playback queue directly, while the
JScript Panel provides DarkOne styling, multi-selection, keyboard navigation,
source-item commands and writable queue controls including remove, multi-remove,
clear, move up/down and move to top/bottom.

### Enhanced Spectrum Analyser component preferences

Enhanced Spectrum Analyser maintains its visualisation options in the native
component. To reproduce the DarkOneJSP3 reference appearance, right-click the
spectrum panel, open Options and use:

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

### Biography script choice

Panel 02 (`DOJSP3.LastfmBio`) can load `samples\Last.fm Bio.txt` or
`samples\Last.fm Bio + Images.txt`. Keep its custom title and hierarchy position
when choosing the image variant.

### Required Album Notes title

The fourth child of DOJSP3.InfoStack must:

- load `samples\Album Notes.txt` or `samples\Album Notes + Album Art.txt`; and
- use the exact custom title DOJSP3.AlbumNotes.

The standalone samples\MusicBrainz.txt panel may be used elsewhere, but not
as the consolidated InfoStack child.

## 5. Post-install checklist

1. Restart foobar2000.
2. Confirm that the six original InfoStack tabs can be selected. If Theme
   Manager was added, confirm its optional seventh tab and TOOLS command too.
3. Confirm that Album Notes opens without a child-panel error.
4. Confirm that DOJSP3.Queue is a JScript Panel 3 instance loading the
   DarkOneJSP3 Queue Viewer wrapper.
5. Confirm that both upper dividers (Black by default) and the lower dividers
   align.
6. Confirm that the display and waveform occupy the lower centre area.
7. Confirm `DOJSP3.QuickSearch` is a JScript Panel 3 instance loading the
   DarkOneJSP3 Quick Search wrapper.
8. Confirm Enhanced Spectrum Analyser uses the component preferences documented
   above.
9. Confirm Waveform Minibar uses the component preferences documented above.
10. Configure an optional TOOLS control-panel button with the internal command
   DarkOneJSP3/Tools/Menu and confirm that the DarkOne Tools popup opens below
   the clicked button.
11. Open the foobar2000 console and check for [DarkOneJSP3] errors.
12. Export a working FCL for your own backup.

## 6. Upgrading and hotfixes

### Full-package upgrade

1. Close foobar2000.
2. Back up the current installation and layout.
3. Merge **DarkOneJSP3** and **user-components-x64** from the full archive into
   the active foobar2000 profile.
4. Replace the supplied files, including the enhanced helpers and samples.
5. Restart foobar2000 and review the console.

### Hotfix upgrade

Apply a hotfix only to the baseline named in APPLY_HOTFIX.txt. Hotfix archives
include every changed documentation file plus changed scripts, metadata and
validator files. They never replace or delete `DarkOneJSP3.fcl`.

Persistent JScript Panel and JSplitter properties are normally retained. If a
panel still runs cached script text after an update, reload it or restart
foobar2000.

## 7. Rollback

Close foobar2000 and restore the backed-up DarkOneJSP3 and JScript Panel sample
folders. Re-import your backed-up Columns UI layout only when the layout itself
was changed.
