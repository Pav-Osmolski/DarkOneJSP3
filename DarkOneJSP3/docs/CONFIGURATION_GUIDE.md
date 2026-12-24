# DarkOneJSP3 Configuration Guide

**Looking for a setting?** Start with [where to right-click](#menu-notation). For a saved colour scheme, go to [Theme Manager](THEME_MANAGER.md). If you have a script error, see [Troubleshooting](TROUBLESHOOTING.md).

| Common task | Open |
| --- | --- |
| Add a TOOLS button | [Opening the menus](#opening-the-menus) |
| Change the startup transition | [Startup](#startup) |
| Show or hide a tab | [Tab settings](#tab-settings) |
| Adjust playlist scrolling | [Playlist Manager](#5-playlist-manager) or [JS Playlist](#6-main-js-playlist) |
| Change a reader’s background | [Colours](#colours) or [Background Wallpaper](#background-wallpaper) |
| Investigate a slow panel | [Controller diagnostics](#controller-diagnostics) |
| Restore defaults | [Reset options](#13-resetting-darkonejsp3) |

## Contents

- [Menu notation](#menu-notation)

1. [Menu conventions and shared page controls](#1-menu-conventions-and-shared-page-controls)
2. [DarkOne Tools and control panels](#2-darkone-tools-and-control-panels)
3. [Centre display, Album Art and Spectrum](#3-centre-display-album-art-and-spectrum)
4. [InfoStack tab strip](#4-infostack-tab-strip)
5. [Playlist Manager](#5-playlist-manager)
6. [Main JS Playlist](#6-main-js-playlist)
7. [Biography, Last.fm and Properties](#7-biography-lastfm-and-properties)
8. [Queue Viewer](#8-queue-viewer)
9. [Quick Search and waveform area](#9-quick-search-and-waveform-area)
10. [Album Notes and online sources](#10-album-notes-and-online-sources)
11. [Standalone metadata panels](#11-standalone-metadata-panels)
12. [Persistent-property reference](#12-persistent-property-reference)
13. [Resetting DarkOneJSP3](#13-resetting-darkonejsp3)

## Menu notation

**TOOLS > Startup** means click the **TOOLS** button and select **Startup**. A right-click opens a different menu depending on where you click.

| Right-click here | To change |
| --- | --- |
| A playlist name in Playlist Manager | Actions for that playlist |
| Empty space or the scrollbar in Playlist Manager | Appearance and scrolling |
| A track or empty area in JS Playlist | Track actions and Panel Settings |
| JS Playlist header | Groups, Columns and Double Track Line |
| Empty space in Biography, Last.fm, Album Notes or Properties | Reader options and shared page controls |
| InfoStack tab strip | Tab names, visibility and sizing |
| A lower control panel, away from the volume knob | Optional buttons |
| Volume knob | Volume settings |
| Centre display | Display Style and Display accent colour |
| Narrow strip around the waveform | DarkOneJSP3 waveform host settings |
| Waveform itself | Native Waveform Minibar menu |

Native components can add commands of their own. If a setting is missing, check the click location first.

## 1. Menu conventions and shared page controls

[Colours](#colours) · [Wallpaper](#background-wallpaper) · [Images](#combined-image-layouts) · [Track selection](#selection-mode)

### Shared JScript Panel page controls

The adapted information pages append common controls beneath their own
panel-specific commands.

### Font size

For text, list and display panels, choose **10**, **12**, **14** or **16**.

### Colours

Available on Biography, Last.fm, Album Notes, Properties and the recommended
scripted Queue Viewer. Each panel instance stores its choice independently.

#### Enable Dynamic

When enabled, the current artwork supplies the page background, text and
selection palette. Artwork changes, playback changes and playback stopping
refresh the palette automatically. Disabling Dynamic restores the page's saved
background, text and selected-background choices; those values are not
discarded while Dynamic is active.

#### Page background

**Choices**

- Transparent / inherit parent
- Black
- DarkOne grey: RGB 32, 32, 32
- DarkOne dark grey: RGB 24, 24, 24 (default)
- Columns UI global background
- Custom colour (#RRGGBB)
- Set custom colour...

Selecting Custom colour immediately reapplies the remembered custom value. Use
Set custom colour... to edit that stored value with the native picker.

Transparent / inherit parent reveals the InfoStack backing colour. Columns UI
global background follows the active Columns UI background colour.

#### Text

**Choices**

- Default: follows the active Columns UI or Default UI text colour
- Custom: reapplies the remembered custom value
- Set custom colour...

#### Selected background

Available only in the recommended scripted Queue Viewer.

**Choices**

- Default: preserves the original translucent selection highlight
- Custom: uses the remembered opaque selection colour
- Set custom colour...

Custom selected backgrounds automatically receive a contrasting text colour.
With Dynamic enabled, both selected background and selected text instead follow
the current artwork palette.

### Background Wallpaper

Available on Biography, Last.fm Biography, Album Notes, Properties, the two
combined image layouts and the recommended scripted Queue Viewer. Each panel
instance stores its wallpaper independently.

**Choices**

- None (default)
- Front cover of playing track
- Custom image
- Custom image path...
- Blur

Front cover follows the currently playing track rather than the panel's
Selection mode. Custom image accepts either a complete image path or a path
relative to the foobar2000 profile directory. The wallpaper is cover-cropped
below the page header and painted at 10% opacity over the selected fixed or
Dynamic page background. Blur uses the same strength as Playlist Manager.

Wallpaper images refresh when playback or artwork changes. They remain in place
during the intermediate stop between tracks and are released when playback
fully stops, the wallpaper is disabled, the source is replaced or the panel is
unloaded. Hidden InfoStack pages defer image loading and blur until they next
become visible.

### Combined image layouts

Panel 02 (`DOJSP3.LastfmBio`) accepts `samples\Last.fm Bio.txt` or
`samples\Last.fm Bio + Images.txt`. Panel 04 (`DOJSP3.AlbumNotes`) accepts
`samples\Album Notes.txt` or `samples\Album Notes + Album Art.txt`.
Choose one script per panel: the plain versions provide text, while the combined
versions add images. Keep the same custom title and position for either choice.

Last.fm Bio + Images and Album Notes + Album Art add controls for their displayed
artwork before the content-specific commands:

- Display images / Display album art shows or hides the foreground image. When
  hidden, its complete region is returned to the text rather than left empty.
- Image background > Use displayed image as background independently draws the
  current artist or album image across the panel. Disable it to reveal the
  selected page colour or Background Wallpaper.
- Image background > Blur image background controls blur; Light, Medium and Dark
  select the backing-image shade.
- Image border selects None, Solid or Sunken. Default colour uses grey; Custom
  colour reapplies the remembered choice; Set custom colour... opens the picker.

Right-click the text region to restore a hidden foreground image. Right-click
the image region for layout/orientation and image-specific commands. Ctrl+wheel
over either region changes the image-to-text ratio.

Last.fm Bio + Images also provides Download now and Automatic downloads. With
Automatic downloads enabled, a visible panel using Prefer now playing requests
the playing artist when its local folder is empty. One request may be active at
a time, and failed or empty attempts use a maximum of three tries separated by
at least 30 seconds. Download now bypasses that waiting period; clicking it
again while the same artist request is active does not start a duplicate.

Before acquisition begins, an empty local folder is labelled `No images
downloaded`. While a Last.fm page or image-file request is active, the empty
image region centres `Downloading images...`. A temporary request or file
failure remains visible with a retry/error message, while a successful Last.fm
response with no usable images is reported as `No images available`. The
JScript Panel console records request starts, returned image counts, queued and
saved files, failures and the completion summary.

The downloader reads the normal Last.fm gallery structure first and can recover
current gallery URLs directly from the raw page markup if JScript Panel's DOM
conversion returns no usable nodes. A successful request that contains neither
a recognised gallery nor a confirmed-empty marker is labelled `Last.fm page
could not be read` and remains distinct from `No images available`. HTTP errors
are classified before parsing: transport failures, 408/425/429 and 5xx responses
remain retryable, while permanent errors stop automatic retries until Download
now is used. The console records the HTTP reason, response length, selected
content/CDN headers and a short sanitised response preview.

Hide if no images available appears immediately below Download now. When
enabled, it returns the image region to the biography only after Last.fm has
successfully confirmed that no usable artist images are present. It does not
collapse the region for a network or parsing failure. Download now reveals the
region again while the manual retry is active.

### Selection mode

Available on panels that follow a media-library or playlist item:
- Prefer now playing
- Follow selected track (playlist)

### Configure...

Opens the current JScript Panel script editor/configuration window. It is an
advanced command; normal DarkOneJSP3 settings should be changed through the
menus documented here.

Album Art uses a related but separate Background colour menu because it is a
generic image panel rather than an InfoStack text page. See section 3.

[Back to contents](#contents)

## 2. DarkOne Tools and control panels

[Buttons](#optional-buttons) · [Volume](#volume-knob) · [Themes](#theme-manager) · [Bottom area](#appearance) · [Startup](#startup) · [Diagnostics](#controller-diagnostics) · [Window](#window-controls)

### Opening the menus

**TOOLS** is an optional button. If you already see it, click it to open the menu directly below the button.

1. Right-click either bottom control panel away from the volume knob.
2. Open **Optional buttons > Edit buttons** and choose an available slot.
3. Set the name to `TOOLS` and the command to `DarkOneJSP3/Tools/Menu`.
4. Leave the command style at `0` for automatic detection. Make sure the button is checked in **Optional buttons**.
5. Click **TOOLS**. The panel remembers the internal command type after the first successful use.

To change the knob itself, right-click the knob. Right-click the centre display for **Display Style** and **Display accent colour**.

### Optional buttons

**Menu** — either control panel > Optional buttons

The submenu lists every optional button for that panel. Checked entries are
visible. The left panel provides eight optional buttons; the right panel
provides ten.

**Additional commands**

- Edit buttons: configure command paths and display labels.
- Re-detect command types: clears remembered command classifications so they
  are detected again on the next click.
- Command guide...: explains supported main-menu, context-menu and trusted
  JavaScript command formats.

Optional-button settings are retained when a button is hidden. Labels are
limited to ten characters so they remain within the intended button area.

DarkOneJSP3 internal view commands:
- LAYOUT: `DarkOneJSP3/Layout/Toggle`
  Cycles the upper main area through InfoStack | ArtSpectrum | Playlist,
  ArtSpectrum | Playlist, InfoStack | Playlist (Playlist priority) and
  Expanded InfoStack | Playlist (InfoStack priority). In the first two-column
  InfoStack mode, InfoStack keeps its standard left-column width and Playlist
  consumes the remainder. In the second, Playlist keeps its standard right-
  column width and InfoStack consumes the remainder. Only horizontal allocation
  changes: InfoStack retains the same tab font, tab-area height and content
  height. The selected mode persists.
- SPECTRUM: `DarkOneJSP3/Visualiser/Toggle`
  Toggles DOJSP3.Spectrum. When hidden, Album Art receives the complete
  ArtSpectrum host. The selected mode persists.
- INFOSTACK: `DarkOneJSP3/InfoStack/Menu`
  Opens the InfoStack navigation/configuration menu aligned with the clicked
  optional button. The popup is owned by the invoking control panel and only
  the selected action is forwarded to InfoStack after it closes, avoiding
  disturbance to neighbouring native visualiser/waveform panels. This remains
  available when the visual tab strip is hidden.
- TOOLS: `DarkOneJSP3/Tools/Menu`
  Opens the shared DarkOne Tools menu locally beneath the clicked optional
  button. This is the sole DarkOne Tools launcher.

Leave command style at 0 when entering these commands manually; the control
panel detects the internal command and caches style 4 after the first use.
Behaviour reset restores the standard three-part layout and shows Spectrum.
Appearance reset restores the InfoStack tab strip.

### Button appearance

Shared button appearance is available from DarkOne Tools > Buttons. These
settings update both control panels regardless of which panel contains TOOLS.

**Button style**

- Standard
- Thick
- Round
- Round (Alt)
- Round (Alt + Narrow)

**Button depth**

- Flat
- Soft
- Medium
- Strong

**Button roundness (%)**

- Automatic / follow button style
- Square (0%)
- Subtle (20%)
- Classic DarkOne (33%)
- Rounded (60%)
- Maximum / pill (100%)
- Custom roundness...

The percentage is relative to the maximum possible corner radius for the
current button size. Presets that intentionally use ellipses remain elliptical.

### Volume knob

**Right-click the volume knob for**

- Up
- Down
- Volume Mute
- Set to 0 db
- Set to -3 db
- Set to -6 db
- Set to -9 db
- Set to -12 db
- Set to -15 db
- Set to -18 db
- Set to -21 db
- Knob indicator colour

**Knob indicator colour provides**

- Default: restores the original #404040 indicator
- Custom: reapplies the remembered custom colour
- Set custom colour...

The setting changes the normally grey moving dot inside the knob. Selecting
Default does not discard the remembered Custom value. The blue colour shown
while dragging and red mute state remain fixed feedback colours and are not
changed by this setting.

The mouse wheel adjusts volume when the pointer is over the knob.

### Volume drag refresh rate

Controls the visual refresh cadence used while dragging the knob.

**Choices**

- Automatic (default)
- 8 ms
- 10 ms
- 12 ms
- 16 ms

Automatic follows the fastest live UI refresh interval reported by JS Playlist
and Smooth Playlist Manager. For example, if JS Playlist uses 8 ms and Playlist
Manager uses 16 ms, the knob preview uses 8 ms. When neither panel has reported
a value, Automatic uses a 16 ms fallback.

The knob preview is independent from the underlying fb.Volume write cadence.
Actual volume writes retain a safe minimum interval of 16 ms to avoid flooding
global volume-change callbacks and starving native visualisers. The first drag
value is immediate and the exact final value is flushed on release.

A manual choice overrides the preview cadence only; it does not raise the
volume-write frequency above the protected 16 ms maximum cadence.

### DarkOne Tools

DarkOne Tools is available only from the optional TOOLS button described above.
Its first command is Theme Manager, followed by Appearance and Buttons.
See [Controller diagnostics](#controller-diagnostics) to check your installation
and [Window controls](#window-controls) to enter or leave fullscreen.

### Theme Manager

**Menu** — **TOOLS > Theme Manager**

Theme Manager brings supported DarkOneJSP3 appearance settings together in one
place. Use it to customise the layout's appearance, save a personal theme or
capture changes you have made through individual panel menus.

#### Start with a theme

1. Open **TOOLS > Theme Manager** and choose **Load** to select a theme. The
   included presets are **Default** and **DarkOne v4 Revival**.
2. Edit the settings in the categories below, then click **Apply** to preview
   the draft across the available panels.
3. Choose **Save as** to name and save your own theme. Use **Save** for later
   changes to that personal theme.

Loading, applying and saving are separate actions: **Apply** changes the live
appearance; **Save** keeps the draft in a JSON file. Theme files are stored in
`DarkOneJSP3/themes/`.

#### Capture your current appearance

If you have already customised individual panels, click **Capture current**
to read their supported appearance settings into the draft. Review the result,
then use **Save as** to keep it as a personal theme.

Capture does not apply or save automatically. If panels disagree about a shared
setting, that field stays unchanged and the status line reports the conflict.
Missing responses are also reported; capture cannot read settings from panels
that are not available.

#### Settings categories

| Category | What you can customise |
| --- | --- |
| **Colours** | Shared palette and independent JS Playlist and Playlist Manager colours, with Custom, Dynamic and Off modes. |
| **Typography** | Font families, weights and scaling for supported panels. |
| **Controls** | Buttons, bottom controls and Quick Search colours, border, font size and automatic base scale. |
| **InfoStack** | Tab labels and visibility, tab-strip fonts, backgrounds and information-page appearance. |
| **Layout** | Panel arrangements, playlist presentation and artwork options. |
| **Manager** | Theme author and description, plus the Theme Manager interface's own font size and automatic base scale. |

Quick Search's font controls affect Quick Search only. InfoStack's font controls
apply to the tab strip, while Manager's controls affect Theme Manager itself.

#### Manage saved themes

- **Rename** changes the selected personal theme's name and filename.
- **Delete** removes the selected personal theme after confirmation.
- **Reset default** loads and applies `Default.json`.
- **Theme author** and **Theme description**, under **Manager**, edit the theme's
  details. Use **Save** or **Save as** to keep those edits.

`Default.json` is protected from renaming and deletion. **Save** opens **Save as**
when the default is selected, so personal edits do not overwrite it.

#### Show or hide the Theme tab

The page is labelled **Theme** in InfoStack. Use **Tab settings > Visible tabs >
Theme** to show or hide its horizontal tab. Hiding it does not remove the page:
**TOOLS > Theme Manager** and the optional **INFOSTACK** menu can still open it.

The bundled FCL includes Theme Manager. If you retain an older layout without
that page, follow the setup steps in [Theme Manager](THEME_MANAGER.md) for adding it manually.
That guide also covers the JSON format and advanced troubleshooting.

### Appearance

**Bottom area background**

- Transparent / inherit parent
- Black
- DarkOne grey (default)
- DarkOne dark grey
- Columns UI global background
- Custom colour (#RRGGBB)
- Set custom colour...

This single setting controls the bottom-left control panel, bottom-right control
panel, centre Display panel and the Bottom Controls JSplitter backing behind
them. Transparent / inherit parent resolves uniformly to DarkOne dark grey
(`#181818`, `DOJSP3.colours.separator`) across all three panels and both nested
JSplitter hosts. Literal no-paint transparency is not used because native JSP3
and JSplitter child windows expose different component backings. Columns UI mode
follows the current Columns UI global background and updates when the UI colour
changes.

**Bottom area side divider colour**

- Transparent / inherit background
- Black
- DarkOne grey
- DarkOne dark grey (default)
- Columns UI global background
- Custom colour (#RRGGBB)
- Set custom colour...

This setting controls both lower vertical divider strips together. Transparent
leaves the selected bottom-area background visible in their place. Quick Search
has independent frame and normal/error background settings and is not affected
by this divider-colour setting.

**Bottom area depth**

- Flat (default)
- Soft

Flat paints no top depth edge. Soft paints four rows at the top of the existing
surface: the first is black (`#000000`), the second is `#0F0F0F`, and the third
and fourth are derived 20% brighter from the selected Bottom area background,
with RGB channels clamped at 255. All four rows are painted inside the panel, so
positions and heights do not change. Depth is independent of the gradient: Soft
remains visible with either a solid or gradient background.

**Background linear gradient**

- Disabled (default)
- Enabled

When enabled, the three bottom columns paint the selected Bottom area background
from its chosen colour at the top to a colour 30% less bright at the bottom.
Nested JScript and JSplitter surfaces sample the same full-height gradient
coordinates instead of restarting the gradient within their own bounds, so
their edges remain visually seamless. The effect does not alter Bottom area
depth, the Bottom area side divider colour or Quick Search's independent frame.
Quick Search backgrounds remain independent when an explicit colour is chosen;
either Quick Search background set to Transparent / inherit parent reproduces
the matching slice of this gradient.

**Bottom side dividers**

- Enabled (default)
- Disabled

This toggle appears after a separator beneath Background linear gradient. When
disabled, both lower vertical divider strips are hidden while their selected
colour remains saved. Re-enabling the toggle restores both strips with that
same colour. It does not affect the upper Album Art/Spectrum dividers.

For both menus, Custom colour immediately reapplies the remembered custom value.
Set custom colour... opens the native picker and, when a different colour is
accepted, stores it and selects Custom. Cancelling or leaving the native picker
unchanged is non-destructive.

**The shared properties are**

- DARKONEJSP3.BOTTOM.BACKGROUND.MODE
- DARKONEJSP3.BOTTOM.BACKGROUND.CUSTOM.COLOUR
- DARKONEJSP3.BOTTOM.BACKGROUND.LINEAR.GRADIENT
- DARKONEJSP3.BOTTOM.DIVIDER.MODE
- DARKONEJSP3.BOTTOM.DIVIDER.CUSTOM.COLOUR
- DARKONEJSP3.BOTTOM.SIDE.DIVIDERS
- DARKONEJSP3.BOTTOM.DEPTH

The JScript Panel and JSplitter component hosts keep separate panel properties.
DarkOneJSP3 therefore mirrors this state through a small runtime-generated file
at js_data\darkonejsp3.bottom-area-state.txt. The file is created and updated
automatically; it is not part of the release package and should not be edited.
The revisioned v5 state identifies the coordinated commit that produced it.
Legacy v1 state, including the former
DarkOneJSP3\shared\bottom-area-state.txt location, is migrated directly to v5
and the legacy file is retired after successful canonical persistence.

Each JScript panel reads and applies the shared state once during
initialisation, before its first paint. Live colour changes use a coordinated
visual commit so the participating JScript Panel and JSplitter surfaces switch
together instead of repainting in a visible sequence. Divider-only changes still
avoid rebuilding JScript button or Display rendering resources.

A short-lived commit marker is written to
js_data\darkonejsp3.bottom-area-command.txt with one shared apply timestamp.
Bottom Controls checks for active commits every 25 ms and relays the same target
time inside the JSplitter domain. One ordered scheduler also checks Quick Search
and View commands every 100 ms and recovery state every 500 ms. After five
quiet seconds, recovery checks run every two seconds. Hidden or minimised
controllers can check View and Quick Search commands every 200 ms and idle
queue commands every 200 ms instead of 50 ms.
Failed canonical-state writes are logged with the target path and receive up to
eight bounded retries. Bottom Controls retains the applied revision while the
file is stale, repairs it after a bounded deadline and yields only to a provably
newer revision, preventing a failed write from flashing the previous appearance.

Factory reset uses a second short-lived runtime command file at
js_data\darkonejsp3.reset-command.txt. The same Bottom Controls timer checks
that command every 500 ms, consumes and removes it, then rebroadcasts the
established reset notification to all JSplitter controllers. Reset peers apply
their defaults locally; only the initiating panel publishes the single shared
bottom-area commit.

**Fonts**

- Control-panel labels
- Display captions
- Display values

**Each font submenu provides**

- Current font
- Set font family...
- Weight: Regular 400, Medium 500, Semi-bold 600, Bold 700 or Black 900
- Size scale...
- Restore default

Fonts also provides Reset all font defaults.

DarkOne2021-compatible defaults:
- Control labels: Arial Black, Black 900
- Display captions: Arial Black, Black 900
- Display values: Microsoft Sans Serif, Regular 400

Plain Font display mode uses the display-value font. Dot Matrix mode uses image
glyphs and is unaffected by the display-value font family.

**High-DPI / scaling**

- Control font scale...
- Button hitbox scale...
- Icon scale...
- Display master font scale...
- Reset scaling defaults

### Startup

Use **TOOLS > Startup > Preview startup transition** to try the effect before restarting.

- Transition: Off (default), Black reveal or Staged reveal
- Minimum black hold...
- Layout-readiness timeout...
- Preview startup transition
- Restore startup defaults

The root JSplitter saves these settings. To change the transition later, reopen **TOOLS > Startup**.

**Defaults**

- Transition: Off
- Minimum black hold: 250 ms
- Layout-readiness timeout: 2000 ms

Black reveal and Staged reveal normally wait up to 150 ms after requesting
the backing frame. If all controllers are ready, an early paint
can shorten this to 50 ms after that paint. Staged reveal shows the bottom controls 125 ms
after the main area. Network requests and artwork downloads do not hold the
interface closed.

### Reset and utility commands

**Reset DarkOneJSP3**

- Reset this panel
- Reset appearance settings...
- Reset behaviour settings...
- Reset all DarkOneJSP3 settings...

**Utilities**

- Renderer: Direct2D + DirectWrite (JSP3)
- Open DarkOneJSP3 folder
- Open JScript Panel js_data cache
- Open JScript Panel 3 component folder
- Panel properties
- Configure script...
- Reload this panel

DarkOneJSP3 uses the DARKONEJSP3.* property namespace for project-managed
control and display settings. Legacy DARKONE2021.* properties are not read or
recreated.

### Controller diagnostics

Use **TOOLS > Diagnostics** for a local snapshot. Select a tab
in the native dialog or use Left and Right. Scroll with the wheel or Page Up and
Page Down. Esc closes the dialog. Reopen it for fresh data. If the dialog
fails to open, the selected page opens as a standard popup. The full report
also appears in the foobar2000 console.

- **System information** shows host versions, timers and system details.
- **Installation health check** looks for JScript Panel and checks the enhanced
  helpers, reset, artwork, Album Notes and playlist scripts for expected code.
  Confirm JScript Panel 3.8.5 manually in Preferences > Components.
- **Panel status** shows which controllers responded, their visibility, memory
  and whether the optional Theme Manager was detected. A hidden host may still
  be waiting for its first layout. Recheck after displaying it.
- **Performance statistics** shows controller callback timings in milliseconds,
  skipped moves and visibility changes, and deferred updates. The startup gate
  measures the wait before the backing frame, including the configured hold.
  Theme timings cover script callbacks, excluding final native painting.
- **Runtime bridge status** shows width notifications, queue publication and
  control polling. Counts describe this session and are not CPU percentages.
- **Reset performance statistics** clears controller counters and asks JS Playlist to reset its counters.
  It leaves settings, active timers, queue contents and message ordering intact.

To compare resizing, reset the statistics before each run. Drag a side edge,
a bottom edge and then a corner, stopping between runs. Open **Performance statistics** after releasing the mouse. Keep the same layout, playlist and
playback state when comparing results.

- **JS Playlist resize** counts changes after initial layout. A viewport hit
  means the current rows still cover the requested range. Scrollbar builds
  count graphic sets, so one arrow pair counts as one build. Times use whole
  milliseconds and very short callbacks can register zero.
- **move** rows measure time spent moving each child, including synchronous
  work inside that child. The parent layout can include several such calls.
  These times overlap and should not be added together. They exclude any
  painting that the host performs later.
- InfoStack positions the visible panel immediately. It combines secondary
  width notices over 16 ms and refreshes pending menu state after 80 ms of
  quiet. A hidden page uses the latest dimensions when shown.

Diagnostics request a local JS Playlist snapshot only when opened. The file
**js_data/darkonejsp3.playlist-resize.json** contains a request ID and counters.
An old snapshot is ignored. No per-frame diagnostic file writes are needed.

### Window controls

**TOOLS > Window > Toggle fullscreen** enters
or leaves fullscreen on the current monitor. Choose **Restore** to exit
fullscreen and return to the previous placement, or to restore a maximised
window. **Maximise** and **Minimise** control the main player. Fullscreen is a
session setting. The root controller owns it. Use the same TOOLS menu to exit.

[Back to contents](#contents)

## 3. Centre display, Album Art and Spectrum

[Display](#centre-display) · [Album Art](#album-art) · [Spectrum](#enhanced-spectrum-analyser)

### Centre display

Right-click the centre display.

**Display Style**

- Plain Font
- Dot Matrix

**Display accent colour**

- Default - DarkOne blue: #298FCC
- Columns UI selected-item background
- Custom colour (#RRGGBB)
- Set custom colour...

Custom colour reapplies the remembered value immediately; Set custom colour...
opens the native picker. The accent applies to Plain Font values and active indicators, Dot Matrix
digits and punctuation, and the stop-after-current and playback-order status
icons. Switching away from Custom preserves the remembered custom value.
Columns UI colour changes are applied live.

### Album Art

Right-click inside the Album Art panel.

**Album Art commands**

- Refresh
- Mode: Default or Custom
- Default image type: Front, Back, Disc, Icon or Artist
- Edit...: edit the ordered custom image-type expression when Custom is active
- Crop (focus on centre)
- Crop (focus on top)
- Full
- Panel sizing:
  - Fit square inside panel (default)
  - Fill panel height (crop sides)
- Show hover tooltip
- Open containing folder
- Google image search
- Double click:
  - Opens image in external viewer
  - Opens image using fb2k viewer
  - Opens containing folder

Shared Album Art controls:

**Background colour**

- Use columns UI setting
- Splitter
- Custom
- Set custom colour... (enabled while Custom is selected)

**Selection mode**

- Prefer now playing
- Follow selected track (playlist)

Configure...

Panel sizing controls the 1:1 artwork square itself and is independent of the
Crop/Full source-image fitting mode. Fill panel height keeps the square based on
the available height and allows the left/right edges to clip when the host is
narrower than that square.

### Album Art/Spectrum side dividers

Right-click the InfoStack tab strip and open Side divider colour. The same
menu is available by right-clicking either narrow upper divider strip.

**Choices**

- Transparent / inherit parent
- Black (default)
- DarkOne grey: RGB 32, 32, 32
- DarkOne dark grey: RGB 24, 24, 24
- Columns UI global background
- Custom colour (#RRGGBB)
- Set custom colour...

Custom colour reapplies the remembered value immediately; Set custom colour...
opens the native picker. The three-column layout uses both upper dividers,
including when Spectrum is hidden. ArtSpectrum | Playlist and both InfoStack |
Playlist width priorities use one divider between their two visible panels.
Transparent removes explicit divider fill while preserving the reserved
alignment. The lower control-panel dividers remain independently configured.

### Enhanced Spectrum Analyser

You can use the original Enhanced Spectrum Analyser v1.9.2.0 or the optional
[Enhanced build patcher](https://github.com/Pav-Osmolski/foo_enhanced_spectrum_analyzer/releases/).
Follow the patcher release instructions when updating the component.

The spectrum panel is a native component. DarkOneJSP3 supplies its layout
position and surrounding divider colours but does not replace or reproduce the
component's own context menu. Configure analyser modes, channels, frequency
range, colours and rendering through the native component menu.

[Back to contents](#contents)

## 4. InfoStack tab strip

Right-click empty space on the tab row beneath the left information area, or
open the same menu from an optional button configured with
DarkOneJSP3/InfoStack/Menu.

Choose **Playlists**, **Biography**, **Last.fm**, **Album Notes**, **Queue** or **Properties** at the top of the menu. **Theme** also appears when the optional [Theme Manager](THEME_MANAGER.md) is available.

### Show tab strip

Show or hide the InfoStack tab row itself. When hidden, the active information
page expands to use the full InfoStack height; the optional INFOSTACK button
remains available for page selection and configuration.

### Tab settings

Groups the tab-specific configuration commands below so the top-level menu
remains focused on page selection.

#### Visible tabs

Show or hide pages independently. The final visible tab cannot be hidden.

#### Tab titles

- Rename each page label
- Use Title Case defaults
- Use UPPERCASE defaults
- Reset current to default
- Reset all titles to defaults

A visible label does not change the child's required DOJSP3.* custom title.
Default labels are Playlists, Biography, Last.fm, Album Notes, Queue and
Properties.

#### Tab font size

- Automatic tab font size
- Set fixed tab font size...
- Set automatic base scale...
- Reset automatic base scale

Automatic base scale ranges from 50% to 200%; the default is 100%. A fixed font
size bypasses responsive calculation. Enter 0 in the fixed-size dialog to
return to automatic sizing.

#### Tab font colour

- Default - DarkOne blue: #298FCC
- Columns UI selected-item background
- Custom colour (#RRGGBB)
- Set custom colour...

Custom colour reapplies the remembered value immediately; Set custom colour...
opens the native picker. This affects normal inactive labels. The active label remains white and the
hovered label remains grey.

#### Tab area

- Automatic height (follows tab font sizing)
- Set fixed tab area height...

Enter 0 in the fixed-height dialog to restore automatic height.

### Tab appearance

Groups the InfoStack backing and side-divider colour controls.

#### InfoStack backing colour

Controls the JSplitter backing behind the information pages and tab strip:
- Transparent / inherit parent
- Black
- DarkOne grey
- DarkOne dark grey (default)
- Columns UI global background
- Custom colour (#RRGGBB)
- Set custom colour...

Custom colour reapplies the remembered value immediately; Set custom colour...
opens the native picker.

#### Side divider colour

Uses the shared upper-divider menu described in section 3.

[Back to contents](#contents)

## 5. Playlist Manager

### Choosing the correct menu

Right-click a playlist row for playlist operations. Right-click empty panel
space or the scrollbar for panel settings. Right-clicking inside the filter
field opens the normal Cut, Copy and Paste text-editing menu.

### Settings menu: empty space or scrollbar

**Header Bar**

- Shows or hides the complete top bar.

**Playlist filter**

- Shows or hides only the playlist-name filter while the header remains shown.
- The close icon clears the filter.
- Ctrl+T toggles the complete header bar.

**Colours**

- Enable Dynamic
- Enable Custom
- Alternating row shading
- Text
- Background
- Selected background

The individual colour pickers are enabled while Enable Custom is active.
Alternating row shading is enabled by default.

**Background Wallpaper**

- None
- Front cover of playing track
- Custom image
- Custom image path...
- Blur

**Enhanced smooth scrolling**

- Remember manager scroll position
- Keep active playlist visible
- 8 ms refresh (120/144 Hz)
- 10 ms refresh (100 Hz)
- 12 ms refresh (80 Hz)
- 16 ms refresh (60 Hz)
- Set custom refresh interval...
- Set smoothness...
- Set wheel row step...

**Defaults**

- Remember manager scroll position: enabled
- Keep active playlist visible: enabled
- Refresh interval: 8 ms
- Smoothness divisor: 1.75
- Wheel row step: 3

Select a fixed preset or enter a custom interval from 8-40 ms. Lower values can
look smoother on high-refresh displays but generate more UI work. The selected
interval controls active smooth-scroll animation only. Changes are
applied immediately to the live frame loop and are retained for future panel
sessions. The manager uses a demand-driven frame loop and does not keep a
high-frequency timer running while idle. Playlist type and lock-state icons are
cached until the playlist state changes.

**Playlist row spacing**

- Compact / DarkOne2021 (26)
- Balanced (29)
- Original JSP3 spacing (32)
- Set custom row height...
- Restore DarkOne2021 spacing

The saved manager position is row-aware. It stores the top playlist anchor and
row offset, reducing jumps after row-height, DPI, header or panel-size changes.
An end-of-list position remains anchored to the end where possible.

**Configure...**

- Opens the JScript Panel script editor/configuration window.

### Playlist-row operations

When a playlist row is targeted, the menu can include:
- Rename this playlist (F2)
- Remove this playlist (Del)
- Duplicate this playlist
- Auto-playlist properties
- Convert to a normal playlist
- Edit playlist lock...
- Remove playlist lock
- Items: foobar2000 context commands for the playlist contents
- Create new playlist
- Load playlist...
- Create new autoplaylist
- Preset autoplaylists
- Restore recycler entries
- Clear history
- Sort playlists A-Z
- Sort playlists Z-A

Commands appear or change according to playlist type, lock state and recycler
contents.

[Back to contents](#contents)

## 6. Main JS Playlist

**Choose how the wheel feels.** Right-click the track list and open **Smooth scrolling**. Leave **Snap wheel scrolling to playlist rows** on for whole rows. Turn it off for continuous scrolling. If playback feels less responsive during scrolling, try a **16 ms** UI refresh interval and compare it with **8 ms**.

[Track menu](#track-and-empty-area-context-menu) · [Header menu](#header-bar-context-menu) · [Panel Settings](#panel-settings-interface)

### Track and empty-area context menu

Right-click a track or empty area in the main playlist.

**Panel Settings...**

- Opens the full-screen playlist configuration interface described below.

**Colours**

- Enable Dynamic
- Enable Custom
- Text
- Highlight
- Background
- Selected background
- Mood
- Rating

**Smooth scrolling**

- Enable smooth scrolling
- UI refresh interval:
  - 8 ms (120/144 Hz)
  - 10 ms (100 Hz)
  - 12 ms (80 Hz)
  - 16 ms (60 Hz)
- Set custom refresh interval...
- Set smoothness...
- Set wheel throttle...
- Snap wheel scrolling to playlist rows
- Set free-scroll wheel distance...
- Set snapped wheel row step...
- Snap scrollbar dragging to playlist rows
- Restore enhanced defaults

**Defaults**

- Smooth scrolling: enabled
- UI refresh interval: 8 ms
- Smoothness divisor: 2
- Wheel throttle: 8 ms
- Wheel row snapping: enabled
- Scrollbar dragging row snapping: enabled
- Snapped wheel row step: 3
- Free-scroll distance: automatic, 65% of row height

Select a fixed preset or enter a custom interval from 7-40 ms. Lower values can
look smoother on high-refresh displays but generate more UI work.

The playlist uses demand-driven repaint scheduling, so the selected refresh
interval governs both smooth-scroll animation updates and the coalesced paints
that display them, rather than waking the panel continuously at idle. Scrollbar
thumb dragging uses a dedicated latest-target frame loop with time-based
interpolation, allowing lower refresh intervals to render intermediate positions
between host mouse-move callbacks. Row-snapped dragging remains aligned to
playlist rows, while free-position dragging retains pixel offsets. The exact
cursor-derived destination is applied when the mouse button is released. Changes
are applied immediately, including to row-snap or free-scroll animation already
in progress. Visible-row title-format output is
cached across scroll
frames and invalidated when playlist contents, affected metadata rows, queue
state, playback state or column formatting changes. Playback-dependent fields
are reused within the same playback update, and clock-dependent fields are
refreshed once per second while static fields remain cached. Custom columns
that share $puts/$get state retain combined-pattern evaluation when required.

When one or more tracks are selected, standard operations include Play, Crop,
Remove, Invert selection, Cut, Copy, Paste and the normal foobar2000 track
context commands. With no selection, Paste remains available when the active
playlist accepts items and the clipboard contains compatible data.

### Header-bar context menu

Right-click the playlist column header bar.

**Groups**

- Enable Groups
- Select a Group By pattern

**Columns**

- Show or hide individual columns

**Double Track Line**

- Enables or disables the extra line used by configured columns.

### Panel Settings interface

Use the back arrow to return to the playlist. The interface contains four
pages.

**General**

- Show Information Panel (toggle = CTRL+I)
- Show Header Toolbar (toggle = CTRL+T)

**Columns**

- Select a column
- Visible
- Label
- Title Format
- Extra Line Title Format
- Sort Order
- Text alignment: Left, Right or Centre
- Add or remove user-defined columns where allowed

**Groups**

- Group by
- Label
- Title Format
- Expanded group-header height: 1, 2, 3 or 4 rows
- Enable Cover
- Header line 1, left field
- Header line 1, right field
- Header line 2, left field
- Header line 2, right field

**Appearance**

- Enabled wallpaper
- Wallpaper source: Album, Artist or Default
- Blurred
- Default Wallpaper Path

### Information-panel playlist manager

When Show Information Panel is enabled, its internal playlist manager has
its own playlist menu. Depending on the target playlist, it can provide:
- Load Playlist...
- Add > New Playlist
- Add > New Autoplaylist
- Restore recycler entries
- Clear history
- Duplicate, Rename or Remove playlist
- Auto-playlist properties or conversion to normal
- Playlist lock controls
- Items: foobar2000 context commands

[Back to contents](#contents)

## 7. Biography, Last.fm and Properties

### Biography

Right-click empty space in the Biography page. To refresh the text, choose **Force update**. If the text appears but artist photos are missing, [check image downloads](TROUBLESHOOTING.md#lastfm-combined-sample-does-not-download-images-automatically).

**Panel-specific commands**

- Force update
- Last.fm API key...
- Last.fm language: English, German, Spanish, French, Italian, Japanese,
  Polish, Portuguese, Russian, Swedish, Turkish or Chinese
- Country flags > Title Format
- Country flags > Last.fm replacements
- Show extra info
- Open containing folder

The panel then appends Font size, Colours, Background Wallpaper, Selection mode and
Configure... from the shared page controls in section 1.

### Last.fm

Right-click an empty area on the **Last.fm** page. Use **Artist Info** for similar artists, tracks and tags. Choose **User Info** for your charts and recent tracks.

**Primary mode**

- Artist Info
- User Info

**Artist Info methods**

- Similar Artists
- Top Tracks
- Top Tags

**User Info methods**

- Charts
- Recent Tracks

**When Charts is active**

- Artist
- Album
- Track
- Overall
- Last 7 days
- 1 month
- 3 month
- 6 month
- 12 month

**Account and file commands**

- Last.fm username...
- Last.fm API key...
- Open containing folder

The panel then appends Font size, Colours, Background Wallpaper, Selection mode and
Configure... from the shared page controls in section 1.

### Properties

Right-click an empty area on the **Properties** page.

**Panel-specific commands**

- Metadata
- Location
- Tech Info
- Open containing folder

Metadata, Location and Tech Info independently show or hide those sections.
The panel then appends Font size, Colours, Background Wallpaper, Selection mode and
Configure... from the shared page controls in section 1.

[Back to contents](#contents)

## 8. Queue Viewer

To play a queued track while keeping the rest of the queue, double-click its row or choose **Skip to this track**. Click empty space to clear your selection. If editing commands are missing, [check the queue panel](INSTALLATION.md#scripted-queue-panel).

### Scripted Queue Viewer (recommended)

Use a JScript Panel 3 instance with the exact custom title:

```text
DOJSP3.Queue
```

Load the reset-aware project wrapper rather than the generic sample entry:

```text
DarkOneJSP3\jscript\DarkOneJSP3 - Queue Viewer.txt
```

Inside DarkOneJSP3 the wrapper uses a bidirectional, file-backed bridge owned by
DOJSP3.Root. JSplitter calls `plman.GetPlaybackQueueContents()` directly and
publishes only the current queue entries to
`js_data\darkonejsp3.queue-state.json`. The JScript Panel therefore avoids
playlist-wide `%queue_indexes%` discovery during normal theme use.

The bridge is writable as well as readable. Queue mutations are sent back to
DOJSP3.Root through versioned command/result files and executed by JSplitter
against the authoritative playback queue. Commands are tied to the queue
session and generation, so a stale command is rejected instead of being applied
to a queue that changed between the menu click and execution.

**Queue editing commands**

- Skip to this track
- Remove item from queue
- Remove selected items from queue
- Move up
- Move down
- Move to top
- Move to bottom
- Clear playback queue
- Delete key: remove the current selection

Reordering preserves the relative order of multi-selected rows. Duplicate queue
occurrences are addressed by their queue positions, so removing one occurrence
does not remove every matching source item. Detached queue items whose source
playlist no longer exists remain reorderable because JSplitter retains their
live handles.

**Selection and navigation**

- Click: select one row
- Click empty list space: clear selection
- Ctrl+click: toggle rows
- Shift+click: select a range
- Ctrl+Shift+click: add a range
- Ctrl+A: select all
- Up/Down: move the active selection
- Shift+Up/Down: extend the selection
- Home/End: first or last row
- Page Up/Page Down: move by the visible page
- Enter: show the source playlist item
- Double-click: skip playback to that queued track
- Escape: clear selection
- Delete: remove the selected queue entry or entries

**Source and utility commands**

- Show source playlist item
- Skip to this track
- Play source item now
- Open containing folder
- Properties or Properties for selected items
- Copy item title or selected item titles
- Copy file path or selected file paths
- Item display title formatting...
- Re-scan playback queue

Skip to this track is queue-aware: DarkOneJSP3 removes only the queued entries
before the chosen position, advances through foobar2000's normal Next action and
leaves every later entry queued in its existing order. It is also the default
double-click action. Play source item now instead launches the source playlist
item directly and can clear the playback queue; use it only when that behaviour
is intended.

The script also appends Font size, Colours, Background Wallpaper and
Configure... from the shared page controls. Its Colours menu additionally
includes Selected background. It has no Selection mode submenu because queue
rows already represent explicit source playlist items.

Existing DarkOneJSP3 layouts whose Queue wrapper was saved inside the FCL are
recognised through the project queue bridge, so Selected background appears
without replacing the layout or manually reloading the current wrapper.

### Standalone Enhanced Sample Library behaviour

The same Queue Viewer implementation remains usable as a standalone enhanced
JScript Panel sample. Outside DarkOneJSP3 there is no JSplitter mutation bridge,
so the generic sample intentionally remains read-only and uses the incremental
`%queue_indexes%` fallback scanner. Previous queue-source playlists and the
active playlist are prioritised, results are published progressively, removals
and playback advance use targeted cached-source refreshes, and `%queue_total%`
allows a non-empty discovery scan to stop as soon as every queue position has
been found. An empty queue still requires a complete fallback scan because
JScript Panel 3 exposes no direct queue enumeration API.

[Back to contents](#contents)

## 9. Quick Search and waveform area

[Search options](#quick-search) · [Waveform host](#waveform-host) · [Waveform Minibar](#native-waveform-minibar-menu)

### Quick Search

**Try a search.** Right-click the search box, choose **Search in > Media library** and set **Match > Match all**. Search for an artist and album together. To limit the next search to the open playlist, change **Search in** to **Current playlist**.

The DOJSP3.QuickSearch child is a JScript Panel 3 instance loading:

```text
DarkOneJSP3\jscript\DarkOneJSP3 - Quick Search.txt
```

Right-click inside the search control to configure it.

**Search in**

- Media library
- Current playlist
- Current playlist (inline)
- All playlists

**Match**

- Match all
- Match any
- Exact
- Prefix
- Extended

**Results**

- Standard results playlist
- New playlist
- New autoplaylist (Media library only)

The selected Results mode is persistent. The reusable Standard results playlist
is protected by Results > Lock type. Recommended defaults disable adding,
removing, reordering, replacing and renaming while still allowing the playlist
itself to be removed. Quick Search temporarily releases only its own lock when
it needs to refresh generated results.

**Appearance**

- Height: Automatic, 1 line, 2 lines (default)
- Width: 20-100% of the left bottom-control area; default 44%
- Font size: Automatic, fixed 8-48 px, or automatic base scale 50-200%
- Show placeholder text
- Built-in scalable icon
- Custom PNG, available only when
  <profile>\DarkOneJSP3\images\quicksearch.png exists
- Optional search/result status indicator
- Normal/Error foreground colours: Default or Custom
- Normal background: Transparent / inherit parent, Black, DarkOne grey,
  DarkOne dark grey, Columns UI global background or Custom
- Border: Default or Custom colour
- Error background: existing dark-red Default plus the same shared background
  palette
- Frame: None, Enabled (2 px) or Sunken

Automatic height consumes the available lower-left slot. The fixed 1-line and
2-line modes are preferred sizes that shrink safely when the foobar2000 window
is too short, preventing overlap with the controls above. Automatic font sizing
follows the Columns UI font and DarkOne responsive scale; fixed fonts are
reduced only when required to fit the available height.

The Custom PNG preserves transparency and aspect ratio while scaling inside the
icon cell. There is no file picker or custom-path setting: add or replace
quicksearch.png in the theme images folder, then reopen the context menu.

Transparent / inherit parent for either Quick Search background follows the
effective shared Bottom area background, including live Black, DarkOne grey,
DarkOne dark grey, Columns UI and Custom changes. When Background linear
gradient is enabled, Quick Search paints its exact parent-space slice through
both the full panel and the input field instead of reducing the inherited
surface to a flat colour. Error background keeps its dedicated dark-red Default
as a separate option.

The Border colour applies when Frame is Enabled or Sunken. Default preserves
the original grey Enabled and two-tone Sunken shades. Custom uses the chosen
colour for both pixels of the Enabled frame and derives the darker inner Sunken
shade from that same colour. The Enabled frame uses integer-aligned filled strips
for a clean two-pixel edge. Frame None is genuinely borderless. All three styles
paint inside the same panel rectangle and keep its content geometry unchanged.

History, favourites, custom tags, Autosearch, autocomplete and Search for same
are configured from the same menu. Search for same entries are published to
JS Playlist - Enhanced. The scripted implementation keeps search behaviour and
configuration within the DarkOneJSP3 panel.

### Waveform host

Right-click the narrow JSplitter host/spacer around the waveform, not the
Waveform Minibar child itself.

**Host background**

- Automatic - Bottom area background (default)
- Transparent / inherit parent
- Black
- DarkOne grey: RGB 32, 32, 32
- DarkOne dark grey: RGB 24, 24, 24
- Columns UI global background
- Custom colour (#RRGGBB)
- Set custom colour...

Custom colour reapplies the remembered value immediately; Set custom colour...
opens the native picker. Automatic follows the effective shared Bottom area
background, including Black, both DarkOne greys, Columns UI and Custom. When the
shared setting is Transparent / inherit parent, Automatic resolves it to the
uniform DarkOne dark grey parent tone (#181818) rather than exposing the host's
native backing. The Bottom Controls host remains the sole runtime-state poller
and relays changed state within the JSplitter notification domain, so
Display/Waveform does not add another poller. Existing explicitly selected fixed
Host background modes are preserved; the fixed Transparent / inherit parent
choice uses the same resolved tone.

**Other controls**

- Force blank waveform when playback stops
- New-track reveal delay
- Reset waveform-area settings

Waveform blanking and the new-track reveal delay are behaviour settings. The
Host background and custom colour are appearance settings, so the coordinated
appearance and behaviour reset scopes do not alter one another.

The host background paints the 20-pixel spacer and the area exposed while
Waveform Minibar is hidden. The default reveal delay is 200 ms and suppresses a
previous track's cached waveform while the new waveform becomes available. Try
300-500 ms on slower storage or with uncached tracks.

For a continuous background, enable Waveform Minibar's Transparent background
(requires Columns UI) option and disable Draw window border. DarkOneJSP3 enables
JSplitter pseudo-transparency for DOJSP3.Waveform, allowing the native child to
reveal the resolved DisplayStack backing, including Automatic Bottom-area colours.
Waveform Minibar 1.2.69-patched observes native repaint events across the host
ancestor chain and updates that backing immediately during playback. This
event-driven path does not require a DarkOneJSP3-specific plugin notification
or normal-operation polling; a guarded 100 ms fallback activates automatically
only if native repaint subscription cannot be installed.

### Native Waveform Minibar menu

Right-click inside the Waveform Minibar child, rather than the narrow host
spacer, to open the component-owned menu:

- Track to prefer when showing waveform
- Switch to logarithmic scale
- Use half wave mode
- Enable anti-aliasing
- Halt minibar processing
- Configure

Enable anti-aliasing is directly below Use half wave mode, is enabled by
default and persists independently of the existing component preferences.
Changing it immediately rebuilds the active cached waveform. Smoothing runs
only during cached bitmap generation, not during ordinary playback-position
paints at the selected FPS.

Configure opens the component preferences containing the waveform colours,
transparent background and playback frame rate. The patched component provides
25, 30, 50, 60, 100, 120 and 144 FPS choices. Lower values reduce animation
work; 60 FPS is a balanced starting point, while 100-144 FPS is intended for
users who prefer smoother motion on high-refresh displays.

The component's played/unplayed waveform colours remain component-owned
settings; see INSTALLATION.md for the reference DarkOneJSP3 values. Transparent
mode uses an RGB colour key. On an unusually high-contrast backing, anti-aliased
edges may therefore show a fine pre-blended fringe; disabling anti-aliasing
restores the original hard-edged waveform.

[Back to contents](#contents)

## 10. Album Notes and online sources

**Choose how to find notes.** Use **Best available** to search enabled sources in order. To compare providers, switch to **Browse one source** and pick a provider. For a wrong match, see [album and artist matching](TROUBLESHOOTING.md#6-album-notes-allmusic-and-musicbrainz).

The fourth InfoStack child must be titled DOJSP3.AlbumNotes and load
`samples\Album Notes.txt` or `samples\Album Notes + Album Art.txt`.
Right-click empty content space inside the page.

[Choose a source](#album-note-mode-and-sources) · [Priority](#source-priority) · [Identity and cache](#provider-identity-and-cache-settings) · [AllMusic](#allmusic-actions) · [MusicBrainz](#musicbrainz-releases-and-links-views)

### View

- Album notes
- MusicBrainz releases
- MusicBrainz links

MusicBrainz view entries are enabled only when their corresponding source roles
are enabled.

### Album-note mode and sources

**Album-note mode**

- Best available: checks enabled sources in Source priority order
- Browse one source: requests only the selected enabled source

**Browse source**

- Selects the single provider used while Browse one source is active.

**Sources**

- AllMusic album notes (enabled by default)
- MusicBrainz matching and relationships (enabled by default)
- MusicBrainz Releases view (enabled by default)
- MusicBrainz Links view (enabled by default)
- TheAudioDB album notes (disabled by default)
- Wikipedia album notes (disabled by default)
- Apple Music album notes (disabled by default)

MusicBrainz matching and its two views are independent. Existing tagged or
locally saved release-group IDs can still be used when online matching is off.

### Source priority

**Commands**

- Move earlier
- Move later
- Restore default order
- Prefer descriptive sources

Default order:
1. AllMusic
2. TheAudioDB
3. Wikipedia
4. Apple Music

### Provider, identity and cache settings

**Provider and matching settings**

- Set TheAudioDB API key... (the public development key defaults to 2)
- Set Apple Music developer token...
- Set Apple Music storefront...
- Show resolved album identity
- Set release-group MBID manually...
- Forget saved album identity
- Copy release-group MBID

Album identity is resolved in this order:
1. Tagged release-group MBID
2. A manually confirmed or previously saved identity
3. An exact, unambiguous MusicBrainz release-group search when matching is
   enabled

TheAudioDB text is accepted only after the returned artist and album match the
current selection.

Request identity provides independent profiles:

**API services**

- DarkOneJSP3 application (recommended)
- Google Chrome 150-style (experimental)

**HTML services**

- DarkOneJSP3 application
- Google Chrome 150-style (experimental)

These profiles change request headers only. They do not run a browser or bypass
a provider's verification challenge.

**Cache periods**

- TheAudioDB, Wikipedia and Apple Music each provide 1 day, 7 days, 14 days,
  30 days or Manual refresh only. No-result responses are cached for 24
hours to avoid repeated identical lookups.

### Top-level actions and diagnostics

**Top-level actions**

- Refresh enabled sources
- Clear current source cache
- Copy displayed notes

**Current source**

- Open source page
- Copy source URL
- Show diagnostics
- Copy diagnostics

Diagnostics identify disabled, cached, skipped, retried, failed and successful
providers. Reopening the same album re-arms provider completion and cannot leave
the enabled-source chain waiting without an active request or terminal result.

### AllMusic actions

When AllMusic is the active note source, its additional actions include:
- Paste review from clipboard
- Open album on AllMusic
- AllMusic cache/tools:
  - Refresh from AllMusic (retry once)
  - Delete cached review
  - Fetch from manual AllMusic URL...
  - Copy AllMusic album URL
  - Open artist cache folder
  - Open js_data cache folder
  - Copy cache file path
- Open containing folder

These tools provide manual recovery when automatic page lookup is blocked or a
specific edition URL is required.

Automatic retrieval first checks AllMusic's dedicated review response. If that
response contains no review body, the full album page is tried only as a strict
fallback: it must expose a semantic or recognised editorial-review container.
Streaming/account prompts, navigation, section labels and footer text are
ignored. Page-shell text cached by an earlier test build is removed
automatically when that album is next loaded.

### MusicBrainz Releases and Links views

The MusicBrainz views provide additional controls.

**Artist identity**

- Track artist
- Album artist
- Automatically resolve missing artist IDs
- Resolve current artist now
- Set artist MBID manually...
- Clear cached artist match
- Copy artist MBID
- Open artist on MusicBrainz

**Cache refresh**

- 1 day
- 7 days
- 30 days
- Manual refresh only

Releases view

**Release limit**

- 100 release groups
- 250 release groups
- 500 release groups
- 1000 release groups

**Release sorting**

- Newest first
- Oldest first
- Title A-Z

**Links view**

- Show full link URLs

**Shared MusicBrainz actions**

- Remember scroll position
- Refresh MusicBrainz data
- Delete current cache
- Open containing folder
- Set MusicBrainz contact URL/email...

MusicBrainz recognises common MUSICBRAINZ_ARTISTID and
MUSICBRAINZ_ALBUMARTISTID tag variants. Automatic artist matching accepts only
exact normalised names, sort names or aliases; ambiguous candidates are not
guessed. Requests are serialised and spaced by at least 1.1 seconds, with
bounded retries for throttling and transient failures.

### Local state files

```text
js_data\darkonejsp3.album-identity.json
js_data\darkonejsp3.network-state.json
js_data\musicbrainz.artist-map.json
```

The panel then appends Font size, Colours, Background Wallpaper, Selection mode and
Configure... from the shared page controls in section 1.

[Back to contents](#contents)

## 11. Standalone metadata panels

Enhanced standalone AllMusic and MusicBrainz samples remain available for
layouts outside the default InfoStack. Do not substitute the standalone
MusicBrainz wrapper for DOJSP3.AlbumNotes.

Standalone AllMusic retains manual URL, browser-open, clipboard-cache and
request-diagnostic tools. Standalone MusicBrainz retains its own Releases and
Links menu. Those commands are panel-specific and can differ from the
consolidated Album Notes menu.

Other retained JScript Panel samples can expose their upstream context menus.
DarkOneJSP3 documents the samples used by the supported layout; it does not
claim ownership of every generic sample menu bundled with JScript Panel 3.

[Back to contents](#contents)

## 12. Persistent-property reference

These names are useful when comparing panel properties or filing a bug report. For everyday changes, use the [menus](#menu-notation).

Direct property editing is useful for diagnostics, but context menus are the
supported way to configure normal operation. Principal DarkOneJSP3-managed
properties include:

```text
Startup
  DARKONEJSP3.STARTUP.TRANSITION
  DARKONEJSP3.STARTUP.MINIMUM.DELAY
  DARKONEJSP3.STARTUP.SAFETY.TIMEOUT

Display
  Display Style
  DARKONEJSP3.DISPLAY.ACCENT.MODE
  DARKONEJSP3.DISPLAY.ACCENT.CUSTOM.COLOUR

Control appearance
  DARKONEJSP3.VOLUME.DRAG.REFRESH.MODE
  DARKONEJSP3.BUTTON.ROUNDNESS
  Buttons appearance preset
  Buttons depth preset
  DARKONEJSP3.FONT.SCALE
  DARKONEJSP3.BUTTON.HITBOX.SCALE
  DARKONEJSP3.ICON.SCALE
  DARKONEJSP3.DISPLAY.FONT.SCALE

Main view modes
  DARKONEJSP3.MAIN.LAYOUT.MODE
  DARKONEJSP3.ARTSPECTRUM.LAYOUT.MODE

Bottom area appearance
  DARKONEJSP3.BOTTOM.BACKGROUND.MODE
  DARKONEJSP3.BOTTOM.BACKGROUND.CUSTOM.COLOUR
  DARKONEJSP3.BOTTOM.BACKGROUND.LINEAR.GRADIENT
  DARKONEJSP3.BOTTOM.DIVIDER.MODE
  DARKONEJSP3.BOTTOM.DIVIDER.CUSTOM.COLOUR

Album Art/Spectrum side dividers
  DARKONEJSP3.ART.SPECTRUM.DIVIDER.MODE
  DARKONEJSP3.ART.SPECTRUM.DIVIDER.CUSTOM.COLOUR

InfoStack
  DarkOneJSP3.InfoStack.ActivePanel
  DarkOneJSP3.InfoStack.FontSize
  DarkOneJSP3.InfoStack.AutoFontScale
  DarkOneJSP3.InfoStack.BackgroundMode
  DarkOneJSP3.InfoStack.BackgroundColour
  DarkOneJSP3.InfoStack.TabAreaHeight
  DarkOneJSP3.InfoStack.TabStripVisible
  DarkOneJSP3.InfoStack.TabColourMode
  DarkOneJSP3.InfoStack.TabCustomColour

Information-page controls (stored independently by each panel instance)
  DARKONEJSP3.PAGE.BACKGROUND.MODE
  DARKONEJSP3.PAGE.BACKGROUND.CUSTOM.COLOUR
  DARKONEJSP3.PAGE.COLOURS.DYNAMIC.ENABLED
  DARKONEJSP3.PAGE.TEXT.MODE
  DARKONEJSP3.PAGE.TEXT.CUSTOM.COLOUR
  DARKONEJSP3.PAGE.SELECTED.BACKGROUND.MODE
  DARKONEJSP3.PAGE.SELECTED.BACKGROUND.CUSTOM.COLOUR
  DARKONEJSP3.PAGE.WALLPAPER.MODE
  DARKONEJSP3.PAGE.WALLPAPER.PATH
  DARKONEJSP3.PAGE.WALLPAPER.BLURRED
  2K3.PANEL.FONTS.SIZE
  2K3.PANEL.SELECTION

Last.fm Bio + Images
  2K3.LASTFM.BIO.IMAGES.DISPLAY
  2K3.LASTFM.BIO.IMAGES.BACKGROUND.ENABLED
  2K3.LASTFM.BIO.IMAGES.BACKGROUND.BLURRED
  2K3.LASTFM.BIO.IMAGES.BACKGROUND.DARKNESS
  2K3.LASTFM.BIO.IMAGES.BORDER.STYLE
  2K3.LASTFM.BIO.IMAGES.BORDER.COLOUR.MODE
  2K3.LASTFM.BIO.IMAGES.BORDER.COLOUR.CUSTOM
  2K3.LASTFM.BIO.IMAGES.HIDE.IF.NO.IMAGES
  2K3.IMAGES.AUTO.DOWNLOAD
  2K3.IMAGES.LAYOUT
  2K3.IMAGES.RATIO

Album Notes + Album Art
  2K3.ALBUM.NOTES.ART.DISPLAY
  2K3.ALBUM.NOTES.ART.BACKGROUND.ENABLED
  2K3.ALBUM.NOTES.ART.BACKGROUND.BLURRED
  2K3.ALBUM.NOTES.ART.BACKGROUND.DARKNESS
  2K3.ALBUM.NOTES.ART.BORDER.STYLE
  2K3.ALBUM.NOTES.ART.BORDER.COLOUR.MODE
  2K3.ALBUM.NOTES.ART.BORDER.COLOUR.CUSTOM
  2K3.ARTREADER.LAYOUT
  2K3.ARTREADER.RATIO

Playlist scrolling
  JSPLAYLIST.Enable Smooth Scrolling
  JSPLAYLIST.UI Refresh Interval (ms)
  JSPLAYLIST.Smooth Scroll Divisor
  JSPLAYLIST.Playlist Wheel Throttle (ms)
  JSPLAYLIST.Snap Wheel Scrolling To Rows
  JSPLAYLIST.Snap Scrollbar Dragging To Rows
  JSPLAYLIST.Free Wheel Step (pixels)
  JSPLAYLIST.Playlist Scroll Step
  JSPLAYLIST.Enable Render Cache
  JSPLAYLIST.Render Cache Rows
  JSPLAYLIST.Enable Performance Profiling

Playlist Manager
  SMOOTH.SHOW.TOP.BAR
  SMOOTH.PLAYLIST.MANAGER.SHOW.FILTER
  SMOOTH.PLAYLIST.MANAGER.ALTERNATING.ROWS
  SMOOTH.PLAYLIST.MANAGER.ROW.HEIGHT
  SMOOTH.PLAYLIST.MANAGER.REMEMBER.SCROLL
  SMOOTH.PLAYLIST.MANAGER.AUTO.SHOW.ACTIVE
  SMOOTH.PLAYLIST.MANAGER.SCROLL.STATE.V2
  SMOOTH.Enable Performance Profiling

Quick Search
  DARKONEJSP3.QUICKSEARCH.SOURCE
  DARKONEJSP3.QUICKSEARCH.MATCH
  DARKONEJSP3.QUICKSEARCH.RESULT.MODE
  DARKONEJSP3.QUICKSEARCH.TARGET.PLAYLIST
  DARKONEJSP3.QUICKSEARCH.RESULT.STANDARD.LOCK.MASK
  DARKONEJSP3.QUICKSEARCH.LAYOUT.LINES
  DARKONEJSP3.QUICKSEARCH.LAYOUT.WIDTH.PERCENT
  DARKONEJSP3.QUICKSEARCH.FONT.SIZE
  DARKONEJSP3.QUICKSEARCH.FONT.AUTO.SCALE
  DARKONEJSP3.QUICKSEARCH.COLOUR.NORMAL.BACKGROUND.MODE
  DARKONEJSP3.QUICKSEARCH.COLOUR.NORMAL.BACKGROUND.CUSTOM
  DARKONEJSP3.QUICKSEARCH.COLOUR.ERROR.BACKGROUND.MODE
  DARKONEJSP3.QUICKSEARCH.COLOUR.ERROR.BACKGROUND.CUSTOM
  DARKONEJSP3.QUICKSEARCH.SHOW.PLACEHOLDER

Waveform host
  DarkOneJSP3.DisplayWaveform.BackgroundMode
  DarkOneJSP3.DisplayWaveform.BackgroundColour
  DarkOneJSP3.DisplayWaveform.HideWhenStopped
  DarkOneJSP3.DisplayWaveform.NewTrackRevealDelay
```

### Performance diagnostics

For window resizing, use [TOOLS > Diagnostics](#controller-diagnostics). The settings below help you investigate individual playlist panels.

The rendering optimisations are enabled by default. Advanced testing options
are available through each JScript Panel's Configure... property editor:

- JSPLAYLIST.Enable Render Cache: keeps static visible-row title-format output.
- JSPLAYLIST.Render Cache Rows: maximum cached playlist rows; default 768,
  supported range 64 to 4096.
- JSPLAYLIST.Enable Performance Profiling: logs averaged JS Playlist paint time
  to the foobar2000 console every 120 rendered frames.
- SMOOTH.Enable Performance Profiling: logs averaged Playlist Manager paint
  time using the same sampling interval.

Profiling is disabled by default and should normally be enabled only while
comparing configurations. Changing the cache properties requires a panel
reload. Disabling the render cache restores per-paint title-format evaluation
for diagnostic comparison, but is not recommended for normal use.

[Back to contents](#contents)

## 13. Resetting DarkOneJSP3

> [!TIP]
> Back up your profile before a reset. For an error after a component update, [check the installed scripts](TROUBLESHOOTING.md#1-before-troubleshooting) first. Resetting preferences cannot replace missing files.

**Menu** — DarkOne Tools > Reset DarkOneJSP3

Reset this panel restores DarkOneJSP3-managed properties belonging to the panel
where the menu was opened.

Reset appearance settings... broadcasts appearance defaults to every
participating DarkOneJSP3 JScript Panel and JSplitter controller.

Reset behaviour settings... broadcasts behaviour defaults.

Reset all DarkOneJSP3 settings... restores both groups. Multi-panel resets show
a confirmation prompt.

Reset commands write explicit DarkOneJSP3-managed defaults before reloading the
panels. They do not merely reload panels or store null values. Generic upstream
sample customisation that DarkOneJSP3 does not own is preserved. Album Notes
cache files and downloaded provider data are also preserved.

The enhanced JS Playlist participates in behaviour and full resets for its
smooth-scrolling, refresh, throttle, row-step, snapping, render-cache and
performance-diagnostic options. Playlist Manager also resets those behaviour settings. Its filter visibility, filter
width, row height and alternating-row option belong to appearance. Full reset
additionally clears its saved scroll anchors. InfoStack appearance reset
restores the automatic font base scale to 100%, DarkOne dark grey page backing
and Black upper side dividers. Information-page appearance reset also disables
each page wallpaper, clears its custom path and restores Blur to off. Quick
Search honours the same reset scopes:
appearance resets sizing, font, icon, frame and colours; behaviour resets search
and result preferences. Tag definitions, history and favourites are preserved by
scoped resets and cleared only by the panel's explicit complete reset.

[Back to contents](#contents) · [Troubleshooting](TROUBLESHOOTING.md)
