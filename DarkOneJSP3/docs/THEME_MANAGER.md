# DarkOneJSP3 Theme Manager

Open **TOOLS > Theme Manager** or select the **Theme** tab in the information panel. If neither is available, [add the optional page](#add-the-infostack-page).

## Try a theme

1. To keep your current look, choose **Capture current**, check the status message and use **Save as** to give it a name.
2. Select **Load** and choose **DarkOne v4 Revival**.
3. Click **Apply** to see the changes in the player.
4. To switch back, load your saved theme and click **Apply**. **Reset default** applies the factory theme, which may differ from your saved appearance.

## Theme operations

| Action | What happens |
| --- | --- |
| **Load** | Opens a saved theme for editing. Click **Apply** when you want to see it in the player. |
| **Apply** | Changes the appearance of supported panels. Use **Save** separately to keep your edits in the file. |
| **Capture current** | Copies the current appearance into your draft. Check for conflicts or missing panel replies before saving. |
| **Save as** | Creates a personal theme under `<profile>\DarkOneJSP3\themes\`. Use this to keep the original. |
| **Save** | Updates the selected file. When **Default** is selected, this opens **Save as**. |
| **Rename** | Writes the new file before removing the old one. |
| **Delete** | Asks for confirmation. You cannot rename or delete `Default.json`. |
| **Reset default** | Loads and applies the protected `Default.json`. |

**What stays separate?** Set the spectrum and waveform options in their [component preferences](INSTALLATION.md#enhanced-spectrum-analyser-component-preferences). Theme Manager saves the appearance settings that DarkOneJSP3 controls.

## Add the InfoStack page

The included FCL already has Theme Manager. For a layout with only six information pages, add a seventh JScript Panel 3 child under `DOJSP3.InfoStack`.

| Field | Value |
| --- | --- |
| Columns UI custom title | `DOJSP3.ThemeManager` |
| Script | `<profile>\DarkOneJSP3\jscript\DarkOneJSP3 - Theme Manager.txt` |

Restart foobar2000. If **TOOLS > Theme Manager** opens the page but the tab is missing, right-click the InfoStack tab strip and select **Tab settings > Visible tabs > Theme**. You can hide the tab and still open the page from **TOOLS** or **INFOSTACK**.

If **TOOLS** shows setup instructions, check the [panel title and parent](LAYOUT_AND_PANEL_MAP.md). The other six pages work without Theme Manager.

## Supported reader variants

Album Notes and Last.fm Bio support Theme Manager with or without images.
The legacy `Allmusic Review.txt` entry retains its Album Notes behaviour;
`Allmusic Review + Album Art.txt` uses the AllMusic provider with the shared
page colours, wallpaper and configurable artwork presentation.

Artwork controls are hidden when the responding reader panels are text-only.
They remain available when any responding reader supports artwork. The manager
refreshes this detection every five seconds. With no replies, it keeps the
controls available for compatibility with older saved entries. Hidden settings
remain in the draft and saved theme. Text-only readers do not apply or capture
image settings.

## Manager interface

For larger text and controls, open **Manager**. Set **Font size (0 = automatic)** to `0` and increase **Automatic base scale (%)**. A scale of 100% uses a 12 px base. The range is 50–200%. A fixed size of 8–24 px overrides the automatic scale.

For button shape, open **Controls > Button roundness (%)**. Choose Automatic, Square (0%), Subtle (20%), Classic DarkOne (33%), Rounded (60%), Maximum/pill (100%) or a custom percentage. Automatic follows the button style.

## Panel-specific colours

The **Colours** category keeps the general palette and adds independent panel
settings:

- **Playlist colour type**: Custom, Dynamic or Off.
- **Playlist text**, **highlight**, **background**, **selected background**,
  **mood** and **rating**.
- **Playlist Manager colour type**: Custom, Dynamic or Off.
- **Playlist Manager text**, **background** and **selected background**.

Colour types are stored as the readable JSON strings `"Custom"`, `"Dynamic"`
and `"Off"`. Apply translates each value to the two native panel switches and
always writes a mutually exclusive pair. Capture treats Dynamic as authoritative
if an older panel state has both switches enabled, otherwise it selects Custom
or Off. The colour values remain editable even when their type is not Custom,
so a theme can be prepared before enabling it.

The **Controls** category also exposes **Quick Search text colour**, **Quick
Search background colour** and **Quick Search border colour** beside their
respective mode selectors. **Quick Search fixed font size (0 = auto)** and
**Quick Search automatic base scale (%)** map to that panel's independent font
properties. The InfoStack category calls its equivalents **Fixed tab font size
(0 = auto)** and **Tab automatic base scale (%)** because those values affect
only the tab strip. These and the playlist fields use dedicated JSON paths, so
Capture current cannot confuse independent panel values.

## Theme details and included presets

Open the **Manager** category to edit **Theme author** and **Theme description**.
Use **Save** or **Save as** to keep the changes in the JSON file. Blank values
are allowed; cancelling keeps the previous text. Author supports up to 160
characters and description up to 2,048; longer entries are rejected without
truncating the existing text. Use **Save as** for edits to the protected default.

The supplied presets are `Default.json` (display name **Default**) and
`DarkOne v4 Revival.json` (display name **DarkOne v4 Revival**). Their filenames
and embedded names are preserved as supplied. **Reset default** still loads
`Default.json`.

## When a change seems to be missing

- **The file changed but the player looks the same.** Load the file and click **Apply**.
- **A captured setting kept its old value.** Check the status line. When panels disagree on a shared value, capture leaves it unchanged. Align their settings and capture again.
- **The background colour seems to have no effect.** Check whether Dynamic colours, an image background or wallpaper is covering it. See [page colours](CONFIGURATION_GUIDE.md#colours).
- **A setting for images is missing.** Check the [reader variants](#supported-reader-variants) and the script loaded in each panel.

## Information-page refresh

Changing colours normally preserves loaded text, artwork, scroll position and queue selection. The panel reloads wallpaper when its settings change and adjusts the image area when you change its visibility or size. If a panel cannot update in place, it reloads.

To check a theme across both readers, open a biography and album notes after applying it. If the text updates but images are missing, check the [image layout options](ENHANCED_SAMPLES.md#show-or-hide-artwork).

## JSON format

Themes use UTF-8 indented JSON grouped into palette, typography, controls,
bottom area, InfoStack, pages, playlists, artwork and layout. Colours use
`#AARRGGBB`; manually entered `#RRGGBB` values are also accepted.

```json
{
  "format": "DarkOneJSP3 Theme",
  "formatVersion": 1,
  "name": "My Theme",
  "appearance": {}
}
```

Unknown fields are preserved but never applied. Only explicit DarkOneJSP3
appearance properties are allow-listed, numeric values are clamped, malformed
or expired bridge commands are ignored, and JSON content is never evaluated as
JavaScript. Capture responses are additionally restricted to the exact theme
paths owned by their declared role, normalised through the same rules used by
Apply, size-limited and accepted once per request.

## Cross-panel behaviour

JScript Panel 3 and JSplitter handle notifications separately. Theme Manager uses short-lived files in `js_data` to exchange requests with Bottom Controls. During **Apply**, the panels coordinate their updates so the lower controls change together. During **Capture current**, each panel reports only its own settings. The status line flags missing replies and conflicts.

For timing problems, set `DARKONEJSP3.THEME.DEBUG.TIMING` to `true` in the affected panels and the Bottom Controls JSplitter. Reproduce the problem, copy the relevant lines from **View > Console**, then disable logging. The timestamps cover script callbacks. Windows may display the resulting frame later.

[Appearance settings](CONFIGURATION_GUIDE.md#theme-manager) · [Troubleshooting](TROUBLESHOOTING.md)
