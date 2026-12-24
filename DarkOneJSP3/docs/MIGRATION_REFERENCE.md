# DarkOne2021 to DarkOneJSP3 Migration Reference

## Scope

Moving from DarkOne2021 means setting up a Columns UI layout with JSplitter and JScript Panel 3. If you already use DarkOneJSP3, follow the [normal upgrade steps](INSTALLATION.md#6-upgrading-and-hotfixes).

## Migration checklist

1. Export your old layout and back up the entire profile, including any customised scripts and images.
2. Follow the [installation guide](INSTALLATION.md). The legacy Panel Stack Splitter scripts are useful as a reference only.
3. Import the supplied DarkOneJSP3 FCL or use the [panel map](LAYOUT_AND_PANEL_MAP.md) to build your layout. Match custom titles before changing visible tab names.
4. Check the information pages, playback queue, display, volume control and waveform. Recreate personal shortcuts in [Optional buttons](CONFIGURATION_GUIDE.md#optional-buttons).
5. Save the new layout under a separate name and keep your old backup until you have tested it.

**If a panel is missing**, check its parent and title against the new map. Old panel numbers alone cannot identify a JSplitter child.

## Original DarkOne2021 structure

```text
Panel Stack Splitter 01
  Panel Stack Splitter 02
    Panel Stack Splitter 03
      six information JScript panels
    Panel Stack Splitter 04
      Album Art
      Enhanced Spectrum Analyser
    JS Playlist
  Panel Stack Splitter 05
    Left Controls
    Quick Search Toolbar
    Panel Stack Splitter 06
      Display
      Waveform Minibar
    Right Controls
```

DarkOneJSP3 replaces each numbered Panel Stack Splitter with the corresponding
numbered JSplitter controller.

## Architectural changes

- PSS title-format scripts became ordinary JavaScript controllers.
- Numeric child indexes became stable `DOJSP3.*` custom-title identifiers.
- PSS global variables became persistent JSplitter/JScript Panel properties.
- `$movepanel`/`$showpanel` operations became `PanelObject.Move`/`Show` calls.
- GDI resources were migrated to JScript Panel 3 DirectWrite/Direct2D handling.
- ActiveX and WScript dependencies were removed.
- State owned by a panel remains with that panel instead of being duplicated in
  the root layout script.
- Deliberate compatibility mirrors have one canonical source and are checked
  by `tools/sync_mirrors.py` and the release validator.

## Preserved behaviour

- Width-scaled root and bottom control strip.
- Three-column main area.
- Six-panel information stack.
- Album artwork/spectrum split.
- Quick Search frame and lower separators.
- Display/waveform split.
- DarkOne control, display, playback and volume behaviour.
- DarkOne2021 playlist, metadata and scrolling refinements.

## Important migration rules

- The second InfoStack child is `DOJSP3.LastfmBio` and loads `Last.fm Bio.txt`
  or `Last.fm Bio + Images.txt`.
- The fourth InfoStack child is `DOJSP3.AlbumNotes` and loads `Album Notes.txt`
  or `Album Notes + Album Art.txt`.
- Rebuild migrated layouts against the exact current hierarchy and titles.
- Visible InfoStack labels can be customised independently from custom titles.
- Hotfixes do not update `DarkOneJSP3.fcl`. Verify any imported file against the
  current panel map and export a fresh local backup after migration.
- Existing persistent settings are generally retained. Where property names
  changed, DarkOneJSP3 performs targeted migration when supported.

## Reference source

The original PSS source and panel map are retained at:

```text
DarkOneJSP3\reference\Original DarkOne2021 PSS and panel map.txt
```

[Check the installed panels](INSTALLATION.md#5-post-install-checklist) · [Restore a backup](INSTALLATION.md#7-rollback)
