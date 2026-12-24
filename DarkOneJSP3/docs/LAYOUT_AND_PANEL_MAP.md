# DarkOneJSP3 Layout and Panel Map

## Purpose

Use this map to build a Columns UI layout or fix a **Child panel not found** error. For a new installation you can [import the supplied FCL](INSTALLATION.md#quick-setup-fcl-import) and use this page to check it.

1. Match the parent and child order in the [layout tree](#exact-hierarchy-and-custom-titles). Each indent means “inside the panel above”.
2. Copy the exact `DOJSP3.*` custom title, including capitals. Leave out the panel number and the word “optional”.
3. Load the matching [JScript Panel entry](#jscript-panel-3-script-assignments) or [JSplitter loader](#jsplitter-loader-and-controller-assignments). The two lists use separate numbers.

**Example** — The biography is JScript Panel **02** inside JSplitter **03**. Its custom title stays `DOJSP3.LastfmBio` even if you rename the visible tab or switch to the image version.

## Exact hierarchy and custom titles

```text
Column
└─ JSplitter 01                         DOJSP3.Root
   ├─ JSplitter 02                      DOJSP3.Main
   │  ├─ JSplitter 03                   DOJSP3.InfoStack
   │  │  ├─ JScript Panel 3 01          DOJSP3.PlaylistManager
   │  │  ├─ JScript Panel 3 02          DOJSP3.LastfmBio
   │  │  ├─ JScript Panel 3 03          DOJSP3.LastfmInfo
   │  │  ├─ JScript Panel 3 04          DOJSP3.AlbumNotes
   │  │  ├─ JScript Panel 3 05          DOJSP3.Queue
   │  │  ├─ JScript Panel 3 06          DOJSP3.Properties
   │  │  └─ JScript Panel 3 07          DOJSP3.ThemeManager (optional)
   │  ├─ JSplitter 04                   DOJSP3.ArtSpectrum
   │  │  ├─ JScript Panel 3 08          DOJSP3.AlbumArt
   │  │  └─ Enhanced Spectrum Analyser  DOJSP3.Spectrum
   │  └─ JScript Panel 3 09             DOJSP3.Playlist
   └─ JSplitter 05                      DOJSP3.Controls
      ├─ JScript Panel 3 10             DOJSP3.ControlsLeft
      ├─ JScript Panel 3 11             DOJSP3.QuickSearch
      ├─ JSplitter 06                   DOJSP3.DisplayStack
      │  ├─ JScript Panel 3 12          DOJSP3.Display
      │  └─ Waveform Minibar (mod)      DOJSP3.Waveform
      └─ JScript Panel 3 13             DOJSP3.ControlsRight
```

## JScript Panel 3 script assignments

`<profile>` means your active foobar2000 profile. Paths beginning with `samples\` start inside `<profile>\user-components-x64\foo_jscript_panel3\`. Where a line contains `|`, load **one** of the two files.

```text
01  samples\Smooth Playlist Manager.txt
02  samples\Last.fm Bio.txt | samples\Last.fm Bio + Images.txt
03  samples\Last.fm Artist Info + User Info.txt
04  samples\Album Notes.txt | samples\Album Notes + Album Art.txt
05  <profile>\DarkOneJSP3\jscript\DarkOneJSP3 - Queue Viewer.txt
06  samples\Properties.txt
07  <profile>\DarkOneJSP3\jscript\DarkOneJSP3 - Theme Manager.txt (optional)
08  samples\Album Art.txt
09  samples\JS Playlist.txt
10  <profile>\DarkOneJSP3\jscript\DarkOneJSP3 - Control Panel - Left.txt
11  <profile>\DarkOneJSP3\jscript\DarkOneJSP3 - Quick Search.txt
12  <profile>\DarkOneJSP3\jscript\DarkOneJSP3 - Display Panel.txt
13  <profile>\DarkOneJSP3\jscript\DarkOneJSP3 - Control Panel - Right.txt
```

| Panel | Text only | With images |
| --- | --- | --- |
| 02 · Biography | `Last.fm Bio.txt` | `Last.fm Bio + Images.txt` |
| 04 · Album Notes | `Album Notes.txt` | `Album Notes + Album Art.txt` |

Keep the same custom title when switching. For panel 05, use the project’s Queue Viewer to edit the queue. The standalone sample is read-only outside DarkOneJSP3.

## JSplitter loader and controller assignments

Open the `.txt` file from `<profile>\DarkOneJSP3\jsplitter\loaders`. The loader imports the matching `.js` controller automatically.

```text
01  loaders\JSplitter 01 - Root.txt
    controller: jsplitter\01_root.js

02  loaders\JSplitter 02 - Main Columns.txt
    controller: jsplitter\02_main_columns.js

03  loaders\JSplitter 03 - Info Stack and Tabs.txt
    controller: jsplitter\03_info_stack_tabs.js

04  loaders\JSplitter 04 - Album Art and Spectrum.txt
    controller: jsplitter\04_art_spectrum.js

05  loaders\JSplitter 05 - Bottom Controls.txt
    controller: jsplitter\05_bottom_controls.js

06  loaders\JSplitter 06 - Display and Waveform.txt
    controller: jsplitter\06_display_waveform.js
```

## Optional control-panel commands

[Add a button](CONFIGURATION_GUIDE.md#optional-buttons) to either control panel using the exact command below.

| Button | Command | What it does |
| --- | --- | --- |
| LAYOUT | `DarkOneJSP3/Layout/Toggle` | Cycle through four layouts. The choice persists. |
| SPECTRUM | `DarkOneJSP3/Visualiser/Toggle` | Hide the spectrum to give Album Art the full panel, or show it again. |
| INFOSTACK | `DarkOneJSP3/InfoStack/Menu` | Select an information page or change its tabs. |
| TOOLS | `DarkOneJSP3/Tools/Menu` | Open Theme Manager, appearance, window and diagnostic controls. |

The four layouts show all three columns, artwork and playlist, information and playlist with more space for the playlist, or information and playlist with more space for the information panel. Expanding the information panel preserves the tab font and height.

In the artwork and playlist layout, hiding the spectrum gives Album Art a square area when space permits. Only the divider between the two visible columns remains.

## Title rules

- Visible InfoStack tab text can be renamed without changing the DOJSP3.* title.
- The fourth InfoStack child must be DOJSP3.AlbumNotes.
- DOJSP3.Queue should use a JScript Panel 3 instance loading the DarkOneJSP3
  Queue Viewer wrapper. This is the recommended editable queue implementation.
- The generic enhanced Queue Viewer sample is standalone and read-only; the
  project wrapper is required to activate the JSplitter enumeration/mutation
  bridge.
- Do not duplicate a DOJSP3.* title elsewhere in the same layout hierarchy.

## Relationship to the original DarkOne2021 PSS layout

```text
PSS01 -> JSplitter 01: root main/bottom geometry and shared background
PSS02 -> JSplitter 02: side columns align to the outer edges of the
         original one-third separator strips; the upper pair share a
         configurable colour while their geometry remains fixed
PSS03 -> JSplitter 03: six original information pages plus the optional
         Theme Manager page and tab
PSS04 -> JSplitter 04: album artwork and spectrum placement
PSS05 -> JSplitter 05: bottom controls, Quick Search and separators
PSS06 -> JSplitter 06: display and waveform placement
```

The old PSS03 source mentioned a seventh child, but the actual DarkOne2021
layout and tab row contained six information panels. DarkOneJSP3 preserves
those six and uses an explicitly titled optional seventh child for Theme
Manager.

## FCL note

The full package includes `DarkOneJSP3\fcl\DarkOneJSP3.fcl`. It contains one saved Columns UI layout with Quick Search, the editable Queue Viewer and Theme Manager. If the imported layout differs on your system, use the tree above to check each panel, then export a working local copy.

[Check the installation](INSTALLATION.md#5-post-install-checklist) · [Troubleshoot a missing panel](TROUBLESHOOTING.md#2-layout-and-startup)
