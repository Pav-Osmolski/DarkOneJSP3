# DarkOneJSP3 Troubleshooting

## Contents

1. [Before troubleshooting](#1-before-troubleshooting)
2. [Layout and startup](#2-layout-and-startup)
3. [Display, controls and InfoStack](#3-display-controls-and-infostack)
4. [Playlists and queue](#4-playlists-and-queue)
5. [Quick Search and waveform](#5-quick-search-and-waveform)
6. [Album Notes, AllMusic and MusicBrainz](#6-album-notes-allmusic-and-musicbrainz)
7. [Finding panel menus and settings](#7-finding-panel-menus-and-settings)
8. [Factory reset](#8-factory-reset)
9. [Performance and smoothness](#9-performance-and-smoothness)
10. [Diagnostics to include in a bug report](#10-diagnostics-to-include-in-a-bug-report)

## 1. Before troubleshooting

Open **View > Console** and read the first error. Several panels can fail because they share one file. Check the component version on the first line, then the missing function or panel name.

| What you see | What to check first |
| --- | --- |
| `WriteTextSimple`, `DrawBitmap` or `CalcTextWidth2` is missing | [Check JScript Panel](#check-jscript-panel) |
| `jsp3EnhancedHandleSampleReset`, `_album_notes`, `_combined_artwork` or a cadence reporter is undefined | [Restore the enhanced files](#restore-the-enhanced-files) |
| `Child panel not found` or a blank tab | [Check the layout and titles](#2-layout-and-startup) |
| Squares instead of arrows or rating stars | [Check the icon fonts](#missing-icons-or-square-symbols) |
| A playlist menu opens in the wrong place | [Find the right-click target](#7-finding-panel-menus-and-settings) |
| Artwork works in a browser but the panel has no photos | [Check Last.fm downloads](#lastfm-combined-sample-does-not-download-images-automatically) |
| The player stutters during a drag | [Check resize statistics](#slow-window-resizing) |

### Check JScript Panel

Open **Preferences > Components**. Read the version of the installed **JScript Panel** component, even if the panel name already mentions 3.8.5. If the console says `JScript Panel 3.4.34`, install [JScript Panel 3.8.5](INSTALLATION.md#1-requirements), restart foobar2000 and then restore the enhanced files below.

### Restore the enhanced files

If the bottom controls work but the upper panels fail after a component update, the stock helpers may have replaced the enhanced copies.

1. Back up your profile and close foobar2000.
2. [Merge both folders](INSTALLATION.md#3-fresh-installation) from the same full build into the active profile. Replace matching files, including `user-components-x64\foo_jscript_panel3\helpers.txt` and the `samples` folder. Keep the component DLL.
3. Restart and check **View > Console**. If only one panel still fails, verify its exact [custom title and entry script](LAYOUT_AND_PANEL_MAP.md).

A factory reset cannot restore missing scripts. If the problem persists, [collect the first error and component versions](#10-diagnostics-to-include-in-a-bug-report).

### JSplitter 4.4.8 and controller diagnostics

If a controller reports an unsupported JSplitter version, install
[JSplitter 4.4.8 or later](https://github.com/dima-lur/jsplitter/releases)
and restart foobar2000.

Run **TOOLS > Diagnostics > Installation health check** for missing sample
helpers. Errors naming jsp3EnhancedHandleSampleReset, _combined_artwork,
_album_notes or either playlist cadence reporter can occur after a component
update overwrites enhanced samples. Check Preferences > Components for
JScript Panel 3.8.5. Then close foobar2000 and merge both supplied folders
again, including user-components-x64. Replace the supplied files and restart.

Use **Panel status** after opening each layout. Check exact child titles and
controller assignments for missing entries. Use **Performance statistics** and
**Runtime bridge status** for timing and communication problems. Reports
include JSplitter timings and, when available, JS Playlist resize statistics.
Review console output before sharing it.
The report stays local. Memory readings may overlap between panels.

[Back to contents](#contents)

## 2. Layout and startup

[Startup timing](#startup-timing-is-unwanted-or-feels-wrong) · [Script changes](#script-changes-do-not-appear) · [Panel map](LAYOUT_AND_PANEL_MAP.md)

### [DarkOneJSP3] Child panel not found

A custom title is missing, misspelled, duplicated or placed at the wrong
hierarchy level. Compare the complete layout with the [panel map](LAYOUT_AND_PANEL_MAP.md).
Visible tab text is unrelated to the DOJSP3.* identifier.

### Missing icons or square symbols

The scripts prefer Segoe Fluent Icons and automatically use Segoe MDL2 Assets
when Fluent is unavailable. The selected font supplies the scroll arrows,
playlist/filter icons, rating stars and shared sample controls. With neither
icon font available, simplified text symbols keep the controls readable.

Merge both package folders, including `user-components-x64/foo_jscript_panel3/helpers.txt`,
then restart foobar2000 so saved entry scripts reload their helpers and rebuild
cached icons. Installing Segoe Fluent Icons is optional if you prefer its look;
restart foobar2000 after installing a font.

Microsoft documents the compatible glyphs in its
[Segoe MDL2 Assets icon reference](https://learn.microsoft.com/en-us/windows/apps/design/iconography/segoe-ui-symbol-font).

### Album Notes tab is blank

The fourth child of DOJSP3.InfoStack must load `samples\Album Notes.txt` or
`samples\Album Notes + Album Art.txt` and use the exact title DOJSP3.AlbumNotes.

### Album Notes flashes briefly during startup

The packaged InfoStack controller hides every child before the first valid
layout pass. Confirm that JSplitter 03 loads the supplied Info Stack and Tabs
loader and controller. This protection also applies when Startup > Transition
is set to Off.

### Display/Waveform flashes black after an optional reveal

Black reveal and Staged reveal prepare the saved background before showing
the children. JSplitter 4.4.8 can reveal them 50 ms after an early ready
paint. The fallback delay is 150 ms.
Confirm that JSplitter 01 and 06 load the supplied controllers.

### A brief light-grey native frame appears with Transition Off

Off performs no deliberate startup hold, so a system may expose a native Columns
UI/JSplitter backing surface before every child completes its first paint. Use
Black reveal when this is noticeable. This is separate from the fixed black
DisplayStack flash in optional reveal modes.

### Theme stays black for about two seconds

An optional startup transition is waiting for nested controllers to report
ready. The default layout-readiness timeout reveals the interface after
2000 ms and logs pending controller names.

Confirm that all six JSplitter hosts use the supplied loaders and correct
titles. Use TOOLS > Startup > Transition > Off while repairing the layout.

### Startup menu values change but startup timing does not

The supported Startup menu is under TOOLS and displays values owned by
DOJSP3.Root. If Startup still appears in the InfoStack tab-strip or INFOSTACK
button menu, the layout is loading stale or mismatched script files. Replace
the scripts from one complete package and restart foobar2000.

### Startup timing is unwanted or feels wrong

Open TOOLS > Startup. Off is the default. For optional modes, adjust the minimum
black hold and preview the sequence. Keep the layout-readiness timeout at
2000 ms unless diagnosing a slow or incomplete controller.

### Script changes do not appear

Some panel instances retain currently loaded wrapper text. Reload the affected
panel or restart foobar2000. Also check that the wrapper imports the expected
file under DarkOneJSP3 or the packaged JScript Panel samples folder.

[Back to contents](#contents)

## 3. Display, controls and InfoStack

[Display errors](#display-reports-resetrenderedimages-is-unsupported) · [Optional buttons](#optional-button-no-longer-works-after-a-component-update) · [Tab settings](CONFIGURATION_GUIDE.md#tab-settings)

### Display reports resetRenderedImages is unsupported

The shared configuration and display scripts may be from different packages. [Restore the enhanced files](#restore-the-enhanced-files), including the `DarkOneJSP3` folder, then restart before trying a reset.

### Custom display accent changes Plain Font but not Dot Matrix

Confirm that the display wrapper and its Panel_Display.js and
Object_DisplaySystem.js modules come from the same package. Reload the Display
panel after manual script edits.

### Display colour menu still shows six fixed colours

The current display wrapper exposes Default, Columns UI selected-item and
Custom accent modes. If a six-colour palette still appears, reload the centre
Display panel and confirm that its wrapper and modules come from the same
package. The current menu is:

```text
Display accent colour > Default - DarkOne blue
Display accent colour > Columns UI selected-item background
Display accent colour > Custom colour (#RRGGBB)
Display accent colour > Set custom colour...
```

### Fonts look thinner than DarkOne2021

Use DarkOne Tools > Fonts > Reset all font defaults. The intended small-label
font is Arial Black with DirectWrite Black/900 weight.

### Information page background does not match the tab strip

Right-click inside Biography, Last.fm, Album Notes, Properties or the
scripted Queue Viewer and open Colours > Page background. Choose Transparent /
inherit parent to reveal the InfoStack backing colour, Columns UI global
background to follow the active Columns UI background colour, or select an
explicit colour for that page. Each JScript Panel page remembers its own value.
The Playlists page and other non-JScript child panels use their own appearance
settings.

If Enable Dynamic is checked, the artwork-derived palette temporarily overrides
the saved Page background and Text choices. Uncheck it to restore those values.

### InfoStack labels sit too high or low

Use Tab area and Tab font size from the InfoStack context menu. The controller
centres labels within the configured tab area. In automatic mode, the tab area
now follows the automatic font base scale; a manually fixed area does not.

### InfoStack custom colour does not change the active tab

This is intentional. Tab font colour controls normal inactive labels. The active
label remains white and a hovered label remains grey.

### InfoStack Set custom colour... opens a text-entry field

Reload JSplitter 03 from the supplied controller. The implementation uses the
two-argument JSplitter form utils.ColourPicker(window_id, default_colour). The
standard Windows colour dialog should open directly; text entry is only a
fallback when the native picker cannot be invoked.

### Bottom-area Set custom colour... does not open or reports Overflow

Install the current shared colour helpers and reload the three bottom JScript
panels. JScript Panel expects native picker colours as signed 32-bit integers,
while DarkOneJSP3 stores opaque ARGB values in an unsigned form for persistence.
The supplied helper converts only at the native picker boundary. An `Overflow`
message indicates mixed files from an older test build.

Current builds log contextual messages beginning with `[DarkOneJSP3]` if a
native JScript Panel or JSplitter picker throws. Cancelling the Windows colour dialog preserves the previous mode and colour.
Selecting the Custom colour radio item itself does not open the picker; it
immediately reapplies the remembered custom value. Use Set custom colour... only
when editing that stored value.

### Optional button no longer works after a component update

Use Optional buttons > Re-detect command types. If a registered menu path has
changed, select the command again. Embedded Columns UI panels do not always
expose a main-menu command that opens them as a floating window.

### Command guide reports MB_ICONINFORMATION is undefined

Reload both supplied Control Panel wrappers. JScript Panel 3.8.5 exposes the
standard information icon through MB_ICONASTERISK in helpers.txt and does not
define MB_ICONINFORMATION. A remaining error indicates mixed or cached script
files.

[Back to contents](#contents)

## 4. Playlists and queue

[Playlist CPU use](#js-playlist-cpu-use-is-high) · [Queue editing](#scripted-queue-editing-commands-are-missing-or-disabled) · [Playlist settings](CONFIGURATION_GUIDE.md#6-main-js-playlist)

### JS Playlist scrolls in hard jumps

- Enable Smooth scrolling in the playlist context menu.
- Confirm that the wrapper imports the packaged jsplaylist\main.js and
  jsplaylist\playlist.js files.
- Choose Restore DarkOneJSP3 defaults.
- Increase the UI refresh interval only if motion is smooth but CPU use is high.

### JS Playlist still snaps to rows

Disable Snap wheel scrolling to playlist rows. Set the free-scroll distance from
the same menu. Disable Snap scrollbar dragging to playlist rows separately when
continuous thumb dragging is also wanted.

Keyboard navigation, scrollbar arrows/page clicks and drag-autoscroll remain
row-aligned by design.

### JS Playlist scrollbar dragging feels capped at one cadence

- Confirm Enable smooth scrolling is active.
- Confirm both the supplied jsplaylist\main.js and jsplaylist\scrollbar.js are
  installed together; mixing versions bypasses the dedicated drag frame loop.
- The scrollbar thumb follows the latest mouse position while the playlist uses
  time-based interpolation at the selected UI refresh interval.
- With Snap scrollbar dragging to playlist rows enabled, visual updates remain
  row-aligned; disable it when continuous pixel movement is preferred.

### Enhanced Spectrum Analyser pauses while dragging volume

- Volume writes are protected by a minimum 16 ms cadence, regardless of the
  visual knob-refresh setting.
- Automatic follows the fastest live refresh interval reported by JS Playlist
  and Smooth Playlist Manager for the knob preview only.
- The first drag value remains immediate and the exact final value is applied
  when the mouse button is released.
- If pausing persists, include the selected visualiser settings and component
  version in the bug report; lowering the knob preview cadence should not change
  the protected volume-write frequency.

### JS Playlist CPU use is high

Increase the UI refresh interval from 8 ms to 10, 12 or 16 ms. The selected
value controls both the smooth-scroll animation cadence and the coalesced
repaints that display it. A 16 ms interval is normally sufficient for a 60 Hz
display.

### Playlist Manager position does not restore as expected

- Enable Remember manager scroll position.
- The row-aware state is stored in SMOOTH.PLAYLIST.MANAGER.SCROLL.STATE.V2.
- If the saved anchor playlist was deleted, the manager falls back to the saved
  row and clamps it to the current list.
- A taller panel may make the former top row physically impossible to retain;
  the position then clamps to the nearest valid scroll limit.

### Scripted Queue scan appears delayed

The DarkOneJSP3 Queue Viewer should normally report that it loaded queue entries
through the direct JSplitter queue bridge. DOJSP3.Root owns
`js_data\darkonejsp3.queue-state.json` and refreshes it from
`plman.GetPlaybackQueueContents()`, so the project wrapper should not perform a
playlist-wide `%queue_indexes%` scan on first display.

If the bridge file is unavailable, invalid or explicitly reports that direct
queue enumeration failed, the viewer automatically falls back to the standalone
incremental scanner. That fallback still prioritises likely source playlists,
publishes results progressively and stops early for non-empty queues when
`%queue_total%` confirms that all queue positions have been found. An empty
queue cannot be proven without a complete fallback scan.

If a DarkOneJSP3 installation unexpectedly logs `Scanned ... items across ...
playlists`, confirm that DOJSP3.Root is using the supplied current root script
and load the DarkOneJSP3 wrapper rather than the generic sample entry:
`DarkOneJSP3\jscript\DarkOneJSP3 - Queue Viewer.txt`.

### Scripted Queue editing commands are missing or disabled

The recommended DarkOneJSP3 wrapper enables queue mutation only after it has
received a writable state from DOJSP3.Root. Right-click a queue entry and check
for Remove item from queue, Move up/down, Move to top/bottom and Clear playback
queue.

If those commands are absent, confirm that the panel is loading the project
wrapper rather than the generic `samples\Queue Viewer.txt` entry. The generic
Enhanced Sample Library entry is intentionally read-only outside DarkOneJSP3.

If the commands are present but a mutation is rejected, the queue probably
changed before JSplitter consumed the command. The bridge intentionally rejects
stale generations rather than applying an operation to the wrong queue. The
viewer refreshes the authoritative state automatically; retry the command after
that refresh.

If double-clicking a queued row clears the whole queue, the panel is running an
older Queue Viewer script or the source-play command was selected. In the current
project wrapper, double-click and Skip to this track remove only preceding queue
entries, advance to the target and preserve the remaining tail. Play source item
now deliberately starts the playlist source directly and may clear the queue.

### Queue Viewer reports jsp3EnhancedHandleSampleReset is undefined

First [restore the enhanced files](#restore-the-enhanced-files). If only Queue still fails, check the wrapper imports.

The DarkOneJSP3 Queue Viewer wrapper must import the component-local
samples\shared\sample_defaults.js registry and
samples\js\jsp3_enhanced_reset.js bridge before Queue Viewer initialises.
Reload the supplied wrapper and restart foobar2000 if cached code remains.

[Back to contents](#contents)

## 5. Quick Search and waveform

[Search panel missing](#quick-search-is-missing-or-the-wrong-panel-appears) · [Waveform background](#waveform-background-does-not-match-the-host) · [Waveform CPU use](#waveform-playback-uses-more-cpu-than-desired)

### Quick Search is missing or the wrong panel appears

The documented layout uses a JScript Panel 3 instance titled `DOJSP3.QuickSearch`
loading `DarkOneJSP3 - Quick Search.txt`. Replace any older search child with
the documented scripted panel when migrating a manually maintained layout.

### Quick Search overlaps the controls above when the window is small

Reload both `DOJSP3.QuickSearch` and `DOJSP3.Controls`, then use the current
Automatic, 1-line or 2-line height modes. The JSplitter parent owns the available
lower-left slot and caps fixed modes before they can overlap the upper controls.

### Quick Search inherited background does not follow Bottom area colour

Set Normal background or Error background to Transparent / inherit parent. The
panel reads the shared Bottom-area state on initialisation and follows live
updates without its own poller. With Background linear gradient enabled, the
panel and input field should continue the surrounding gradient rather than show
one flat colour. Reload DOJSP3.QuickSearch together with the current Bottom
Controls script if files from different builds were mixed; the current pair
uses the extended bottom-area geometry message to align that gradient.

### Custom PNG is unavailable

Place a valid transparent PNG at
`<profile>\DarkOneJSP3\images\quicksearch.png`, then reopen the Quick Search
context menu. The fixed path is intentional; there is no custom-path dialog.

### Waveform background does not match the host

Keep Host background set to Automatic to follow the shared Bottom area
background, or choose a fixed colour from the narrow JSplitter spacer menu.
In Waveform Minibar preferences, enable Transparent background (requires Columns
UI) and disable Draw window border. DarkOneJSP3 opts the DOJSP3.Waveform child
into JSplitter `SupportPseudoTransparency` so the host backing should show
through instead of black. Confirm that Preferences > Components reports
`1.2.69-patched`, reload DOJSP3.DisplayStack or restart foobar2000, and confirm
the supplied JSplitter 06 controller is loaded.

### Waveform background changes only after a click or resize

This is characteristic of the older component. Install Waveform Minibar
1.2.69-patched from:

[Waveform Minibar (mod) patched releases](https://github.com/Pav-Osmolski/foo_wave_minibar_mod-patched/releases)

The patched build observes native ancestor repaint events and invalidates the
pseudo-transparent backing immediately during playback. It requires no
DarkOneJSP3-specific plugin message or normal polling timer. If native repaint
subscription is unavailable, its automatic guarded 100 ms fallback should
still update without waveform interaction. If it does not, check for a second
copy of foo_wave_minibar_mod.dll in another active profile/component directory.

### Entire waveform flashes when clicking a playlist or InfoStack

Confirm `1.2.69-patched` is the component version actually loaded. It applies
host child clipping and retains the last completed waveform composite so
unrelated Playlist, Playlist Manager and InfoStack repaints cannot briefly
cover or blank the native waveform child. Restart foobar2000 after replacing
the DLL and remove or rename duplicate older component copies.

### Waveform edges show a fine fringe on a transparent background

Transparent mode uses an RGB colour key rather than per-pixel alpha. On a very
high-contrast backing, pre-blended anti-aliased edge pixels can remain visible.
Right-click inside Waveform Minibar and disable Enable anti-aliasing to restore
the original hard-edged waveform.

### Waveform playback uses more CPU than desired

Open the native component preferences through Waveform Minibar > Configure and
select 25 or 30 FPS instead of 60-144 FPS. Enable anti-aliasing is not a
per-frame playback filter: it runs only when the cached waveform bitmap is
rebuilt, so lowering the playback frame rate is the relevant steady-state CPU
control.

### The waveform host menu cannot be found

Right-click the narrow JSplitter host/spacer around the Waveform Minibar. A
right-click inside the native waveform opens the component's own menu instead.

### Previous waveform flashes when a new track starts

Increase the host New-track reveal delay. The default is 200 ms; 300-500 ms may
work better with slower or uncached waveform generation.

### Waveform remains visible after playback stops

Enable Force blank waveform when playback stops in the host menu and set
Waveform Minibar to Playing, blank when stopped.

[Back to contents](#contents)

## 6. Album Notes, AllMusic and MusicBrainz

[Wrong edition](#album-notes-matched-the-wrong-release-or-edition) · [MusicBrainz](#musicbrainz-selected-the-wrong-artist) · [Last.fm requests](#lastfm-html-request-identity-and-browser-verification) · [Image formats](#lastfm-image-has-the-wrong-extension)

### Album Notes skips an expected source

Open Current source > Show diagnostics. Check whether the provider is disabled,
loaded from cache, unresolved, retried or failed. Also check Source priority and
Album-note mode. Browse one source intentionally does not fall through.

### Album Notes remains on Checking AllMusic...

The packaged provider explicitly reactivates an idle same-album lookup,
discards stale search history and advances when no provider work starts. If the
message remains, use Current source > Show diagnostics, refresh enabled sources
and confirm that Album Notes, allmusic.js and album_notes.js come from the same
package.

### Album Notes matched the wrong release or edition

Open Provider and matching settings. Set the correct MusicBrainz release-group
MBID manually, or forget the saved album identity and resolve it again. Correct
artist/album tags before clearing the current source cache.

### TheAudioDB repeatedly reports no result

The returned artist and album must pass exact normalised verification. After
correcting tags or the manual release-group identity, clear the current source
cache. Negative results are otherwise retained for 24 hours.

### AllMusic review appears as one paragraph

An older cached review may already contain flattened text. In Album Notes, make
AllMusic the active source, choose Clear current source cache, then Refresh
enabled sources. A freshly retrieved review can still be a single paragraph when
the source itself contains no paragraph breaks.

For the standalone AllMusic sample, use its own Delete cached review and Refresh
from AllMusic commands.

### AllMusic review contains account prompts or section names

An earlier test build could treat generic text from the full AllMusic album page
as a review after the dedicated review endpoint returned no body. Current builds
require a recognised editorial-review container on the full page and ignore
streaming/account prompts, navigation, section labels and footer text.

Known page-shell caches are removed automatically the next time the album is
loaded. If a manually edited or differently formatted stale cache remains, make
AllMusic the active source and choose Clear current source cache, then Refresh
enabled sources. The standalone AllMusic sample provides Delete cached review
and Refresh from AllMusic instead.

### AllMusic cannot match an album that exists in a browser

AllMusic may serve a normal browser while rejecting script requests. DarkOneJSP3
can use MusicBrainz release/release-group relationships as a resolver when the
AllMusic search is blocked or unparseable.

The resolution order is:
1. MUSICBRAINZ_RELEASEGROUPID tag.
2. MUSICBRAINZ_ALBUMID tag.
3. Exact MusicBrainz release-group search by artist and album.

Check Current source > Show diagnostics. When automated retrieval remains
blocked, use Current source > Open source page to read the source in a browser.

### AllMusic reports a browser-verification/Cloudflare challenge

A challenge page requires a real browser session. The Chrome-style request
identity changes headers only and does not execute a browser challenge. Use Open
source page. The standalone AllMusic sample additionally offers its own browser
and clipboard-cache fallback commands.

### MusicBrainz says no artist ID was found

Open Artist identity and either enable automatic resolution, resolve the current
artist now or set the artist MBID manually. Automatic matching deliberately
requires an exact normalised name, sort name or alias and does not guess between
ambiguous candidates.

### MusicBrainz selected the wrong artist

Use Artist identity > Clear cached artist match, then set the correct MBID
manually. The map is stored in js_data\musicbrainz.artist-map.json.

### MusicBrainz remains on a loading message

Requests use a 15-second watchdog and limited retries for transport errors,
HTTP 408/425/429 and transient 5xx responses. Check the console for timeout and
retry messages, restore connectivity, then refresh the data.

### MusicBrainz returns HTTP 429 or 503

Requests are serialised at a minimum 1.1-second interval and busy responses are
retried. Wait briefly, then use Refresh MusicBrainz data. Configure a contact
URL/email in the MusicBrainz menu when distributing a customised build.

### MusicBrainz data looks stale

Use Refresh MusicBrainz data. Clearing the current Releases or Links cache does
not remove the artist-ID map or the Album Notes album-identity map.

### Changing request identity did not bypass a provider block

This is expected. DarkOneJSP3 application and Chrome-style profiles only select
HTTP headers. They do not supply cookies, JavaScript execution or an interactive
browser session.

### Album Art becomes too small when Spectrum is hidden

Right-click Album Art > Panel sizing and choose Fill panel height (crop sides)
when you prefer to keep a full-height 1:1 square at narrow window widths. Fit
square inside panel remains the non-cropping default.

### Upper divider colour does not change

Right-click the InfoStack tab strip and open Side divider colour, or
right-click one of the exposed upper divider strips. The two upper strips always
share one setting. Columns UI global background follows the active Columns UI
background colour. This option does not affect the lower control-panel dividers.

Do not use a divider menu added to the generic Album Art JScript Panel. That
cross-component notification path is not reliable. Restart or reload InfoStack
and Main Columns if code was copied over while foobar2000 remained open.

### Last.fm HTML request identity and browser verification

In either Last.fm Bio variant, right-click the biography text and choose
**Request identity > HTML services**. Select **JSP3 Enhanced Samples application**
or **Google Chrome 150-style (experimental)**. This is the same shared HTML
profile used by Album Notes; changing it affects both panels. The next Last.fm
extra-info or image-gallery request uses the selected identity without a reload.
The main biography still uses the Last.fm API and your API key; this menu changes
HTML requests only.

After changing identity, use **Force update** for biography extra info and
**Download now** for images. A detected browser-verification response stops
automatic image retries for that artist in the current session and preserves
cached images and biography extra info. Manual downloads remain available.
Changing headers may help compatibility but cannot execute a JavaScript browser
challenge or guarantee that Last.fm will return a gallery.

### Last.fm image has the wrong extension

Some Last.fm images contain GIF data despite being offered as JPEGs. The image
panel validates downloads and checks existing Last.fm cache signatures in short
deferred steps, then corrects recognised extensions. Cached images are decoded
when used for display. Unreadable images are excluded from
the slideshow; a failed download remains eligible for the bounded retry policy.
Custom image folders are not renamed. Existing destination files are never
overwritten during correction.

This identifies the image format; it does not add GIF animation. The panel uses
a static decoded frame. Use the external-viewer double-click option to open an
image in a viewer that supports animation.

Signature inspection uses Windows ADO and FileSystemObject. If unavailable,
blocked, read-only, or the image exceeds 32 MiB, a decodable image remains usable
under its original filename and the console explains why correction was skipped.
Checks are cached for the panel session; reload the panel after manually replacing
an unreadable cached image.

[Back to contents](#contents)

## 7. Finding panel menus and settings

[Right-click reference](CONFIGURATION_GUIDE.md#menu-notation) · [Hidden artwork](#combined-sample-image-area-is-missing) · [Automatic downloads](#lastfm-combined-sample-does-not-download-images-automatically)

### Playlist Manager shows playlist operations instead of settings

Right-clicking a playlist row opens operations for that playlist. Right-click
empty panel space or the scrollbar to open Header Bar, Playlist filter,
Colours, Background Wallpaper, DarkOneJSP3 smooth scrolling, Playlist row
spacing and Configure....

### Main JS Playlist Panel Settings cannot be found

Right-click a track or empty playlist area and choose Panel Settings.... The
playlist header bar has a separate right-click menu for Groups, Columns and
Double Track Line.

### Biography, Last.fm or Properties menu cannot be found

Right-click empty content space inside the page. Panel-specific commands appear
first, followed by the shared Font size, Colours, Background Wallpaper,
Selection mode and Configure... controls. Clicking directly on selectable text
or a link can invoke that object's action instead.

### Background Wallpaper is enabled but no image appears

Front cover of playing track and Custom image follow active playback, matching
Playlist Manager. Start playback and confirm the playing track has embedded or
external front artwork. For Custom image, select Custom image first and then
open Custom image path.... A relative path is resolved beneath the active
foobar2000 profile directory; use a complete path when the image is elsewhere.

The image is deliberately subtle: it is cover-cropped below the page header and
painted at 10% opacity over the current page background. Selecting None,
stopping playback normally or resetting page appearance removes it.

### Combined sample wallpaper or page colour is hidden

Last.fm Bio + Images and Album Notes + Album Art can draw the displayed artwork
as their own full-panel backing above the generic page background. Right-click
either region, open Image background and disable Use displayed image as
background to reveal the selected Colours > Page background or Background
Wallpaper. Blur and Light/Medium/Dark affect only the displayed-image backing.

### Last.fm combined sample does not download images automatically

1. Check that panel 02 loads `Last.fm Bio + Images.txt`. The text-only version has no image area.
2. Start playback, open **Biography** and set **Selection mode > Prefer now playing**.
3. Enable **Automatic downloads** and turn on either **Display images** or **Image background**.
4. If the artist folder is empty, keep the panel visible. Use **Download now** for an immediate attempt.

| Message | What to do |
| --- | --- |
| `No images downloaded` | The local folder is empty and no download is running. Check the settings above. |
| `Downloading images...` | Wait while the panel fetches the gallery or saves the image files. |
| `No images found - retrying...` | Last.fm returned an empty gallery. Let the next automatic attempt finish. |
| `Last.fm is temporarily unavailable - retrying...` | A connection problem or HTTP 408, 425, 429 or 5xx interrupted the request. Wait for the retry. |
| `Image download failed - retrying...` or `Image download failed` | Open the console to see whether the request, gallery parsing or file save failed. |

**If the artist has pictures on Last.fm**, open the JScript Panel console. Check the request status, image count, destination paths and final saved/failed totals.

- **`502 Bad Gateway`** means the server could not retrieve the gallery. Even a short 136-character error page can produce this message. The panel retries automatically if attempts remain.
- **`unrecognised image page`** means the request succeeded but the panel could not read a gallery. The site may have returned a verification prompt, a consent page or only part of the page. The panel also checks the raw HTML if it cannot read the page structure. If the problem persists, [check request identity](#lastfm-html-request-identity-and-browser-verification).

Repeated **Download now** clicks do not queue duplicate work while the same artist
request is active. If Last.fm successfully returns no usable images, the panel
shows No images available. Enable Hide if no images available to give that
region back to the biography; the setting does not hide temporary failures, and
Download now reveals the region during another manual attempt.

### Image download remains pending or times out

An HTTP request without a callback expires after 45 seconds; a file-download
batch expires after 120 seconds. Deadlines continue while the panel is hidden.
The console reports the timeout, and eligible automatic retries wait at least
another 30 seconds. A late callback cannot finish a newer request.

Because the native file callback identifies only its destination path, a timed-out
path is not queued again until that callback arrives. Other image paths can still
be downloaded. If the safety limit of 256 outstanding/quarantined file paths is
reached, allow native transfers to finish before reloading the panel. Reloading
clears the in-memory bookkeeping; it does not cancel native transfers.

### Combined sample image area is missing

Display images and Display album art intentionally collapse the foreground
image region instead of leaving blank space. Right-click the remaining text
region and enable the corresponding Display command. Image border offers None,
Solid and Sunken styles plus Default or Custom colour.

### Colours is missing from Queue

The recommended scripted Queue Viewer is a JScript Panel and should expose the
shared Colours menu, including Selected background. If it does not, confirm
that DOJSP3.Queue is loading
`DarkOneJSP3\jscript\DarkOneJSP3 - Queue Viewer.txt` rather than the generic
standalone sample.

### Waveform host settings do not appear

Right-click the narrow JSplitter spacer around the Waveform Minibar child. A
right-click inside the waveform opens the native component's menu instead.

[Back to contents](#contents)

## 8. Factory reset

### Factory reset appears to only reload panels

The reset writes explicit per-panel defaults before reloading each
participating panel. It covers DarkOneJSP3-managed properties; unrelated
upstream sample customisation is intentionally preserved. Confirm that
participating wrappers import the appropriate project or standalone sample reset registry and bridge.

### Album Notes settings do not fully reset

The consolidated Album Notes panel resets both its provider role and embedded
MusicBrainz role in one reload while preserving downloaded provider cache files.
Confirm that the selected wrapper, `samples\Album Notes.txt` or
`samples\Album Notes + Album Art.txt`, imports the component-local sample reset helpers.

### Playlist refresh or scroll settings do not reset

JS Playlist and Smooth Playlist Manager must import the component-local
sample-default registry and neutral reset bridge. Behaviour reset restores their
custom refresh and scroll settings; full reset also clears the playlist
manager's saved scroll anchors.

[Back to contents](#contents)

## 9. Performance and smoothness

[Resizing](#slow-window-resizing) · [Image browsing](#image-browsing-responsiveness) · [Idle playlist](#playlist-remains-unusually-heavy-while-idle)

### Slow window resizing

If resizing feels slow, reset the statistics and repeat the drag with the same
playlist. Check **Performance statistics** after each run. Compare horizontal,
vertical and diagonal movement separately. Look for a high peak on a child
move and check whether the corresponding panel was visible.

If JS Playlist reports **no matching sample received**, show the playlist and
try again. Verify that both package folders were merged into the active
profile, including **samples/jsplaylist/main.js**, and restart foobar2000.
The other controller statistics remain available without a playlist reply.

### Image browsing responsiveness

Rapid wheel movements are combined over an 80 ms pause so only the final selected
image is loaded. The previous image stays visible during selection. After the
selection lands, the slideshow interval restarts, giving that image a full cycle
duration. The existing one-second scheduler advances on the first tick after
that interval has elapsed; it never advances early. Up to three
prepared images are cached with a 64 MiB estimated bitmap-pixel budget. Display
copies are capped at 2048 pixels on the longest side; original files and external
viewers retain the full resolution. Blur uses a copy no larger than 256 pixels,
with the blur radius scaled to match. Cache entries are released when changing
artists or unloading the panel.

Folder refreshes preserve the selected image, and unreadable files no longer
cause refreshes every three seconds. Signature checks run one file per deferred
step and pause during wheel navigation. These timers do not create a background
thread: first-time decoding of a large image can still briefly block the interface.
The cache budget covers retained bitmaps, not temporary decoder memory or the
total foobar2000 process. Reload the panel after externally replacing a cached
image under the same filename.

### Playlist remains unusually heavy while idle

The enhanced playlist and Playlist Manager use demand-driven schedulers and
should not retain their high-refresh animation timers at idle. Confirm that the
current JS Playlist and Smooth Playlist Manager wrappers are loaded and that
both use samples\shared\performance_utils.js. Older saved entry scripts are
also supported through the guarded compatibility block in helpers.txt. Reload
the affected panel after replacing scripts.

### Playlist text appears stale after metadata or queue changes

The row-render cache responds to playlist, metadata, queue, playback-time,
seek and dynamic stream-information callbacks. Reload the playlist panel if
third-party tagging software changed files without notifying foobar2000. For diagnosis, temporarily set
JSPLAYLIST.Enable Render Cache to false in Configure..., reload the panel and
compare the result.

### Collecting paint-time diagnostics

Enable JSPLAYLIST.Enable Performance Profiling or
SMOOTH.Enable Performance Profiling in the relevant panel's Configure... window,
then reproduce the workload. The foobar2000 console reports average and peak
paint time every 120 frames. Disable profiling after testing.

## 10. Diagnostics to include in a bug report

[Open an issue](https://github.com/Pav-Osmolski/DarkOneJSP3/issues) and include the first console error as text. Remove API keys, account details and personal folder names before sharing logs or screenshots.

```text
DarkOneJSP3 version (see DarkOneJSP3\build-info.json):
foobar2000 version and architecture:
Columns UI, JScript Panel and JSplitter versions:
Affected panel title and script:
Steps to reproduce:
Expected result:
Actual result and first console error:
Does it happen after restarting?
Relevant settings or recent changes:
```

For Album Notes, include **Current source > Copy diagnostics** if available. For a performance issue, include the layout, the action that triggered the slowdown and the [performance statistics](CONFIGURATION_GUIDE.md#controller-diagnostics).

[Return to contents](#contents) · [Installation guide](INSTALLATION.md) · [Panel map](LAYOUT_AND_PANEL_MAP.md)
