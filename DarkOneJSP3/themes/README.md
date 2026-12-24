# DarkOneJSP3 themes

This folder holds the themes listed under **TOOLS > Theme Manager > Load**.

| File | Purpose |
| --- | --- |
| `Default.json` | Protected factory appearance used by **Reset default**. Keep its name and contents intact. |
| `DarkOne v4 Revival.json` | An alternative preset. Use **Save as** to customise your own copy. |

## Save a personal theme

1. Open **TOOLS > Theme Manager**. Choose **Capture current** to start from your current appearance, or **Load** to start from a file.
2. Edit the draft and select **Apply** to see the result.
3. Choose **Save as** and give your theme a unique name. Back up personal JSON files before upgrading.

See the [Theme Manager guide](../docs/THEME_MANAGER.md) for supported settings, panel detection and troubleshooting.

## Editing JSON

Use UTF-8 and keep a backup before editing a file manually.

Colours use `#AARRGGBB` (alpha, red, green, blue), for example `#FF298FCC`.
Mode values deliberately match the choices shown by each panel's existing
appearance menu. Unknown fields are retained when a theme is loaded and saved,
but only documented, allow-listed fields are applied to panel properties.

Theme Manager validates the format marker, format version, name and appearance
object before applying a file. Numeric values are clamped to safe ranges and
file names are restricted to normal Windows file-name characters.

`appearance.manager.fixedFontSize` and
`appearance.manager.automaticFontScale` customise the Theme Manager interface.
A fixed size of zero selects the automatic 12 px base, adjusted by the stored
50–200% scale. The default is zero and 100%.

Quick Search stores its independent font controls as
`appearance.quickSearch.fixedFontSize` and
`appearance.quickSearch.automaticFontScale`. InfoStack's tab-strip equivalents
remain under `appearance.infoStack.fixedFontSize` and
`appearance.infoStack.automaticFontScale`; Capture current does not merge the
two panels' automatic scales.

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
