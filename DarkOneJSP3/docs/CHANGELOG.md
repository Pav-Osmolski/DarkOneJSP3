# DarkOneJSP3 Changelog

See the [upgrade steps](INSTALLATION.md#6-upgrading-and-hotfixes) before replacing files. For a list of published packages, visit [GitHub Releases](https://github.com/Pav-Osmolski/DarkOneJSP3/releases).

[Window resizing](#v141---window-resizing-and-performance-statistics) · [Layout and diagnostics](#v140---layout-diagnostics-and-window-controls) · [JSplitter controllers](#v130---jsplitter-controller-improvements) · [Last.fm image browsing](#v124---smoother-lastfm-image-browsing)

## v1.4.1 - Window resizing and performance statistics

- JS Playlist skips closed settings pages and the playlist flyout during
  resizing. Opening either uses the latest panel dimensions. Open settings
  retain edits and scroll position during a drag.
- Reuse visible playlist items, header buttons and scrollbar graphics. Keep
  the current scroll position within the new bounds as the viewport changes.
- Avoid repeated scroll restoration in Smooth Playlist Manager, redundant
  artwork layouts and bottom-area messages, and repeated font measurements
  in Quick Search and Display.
- Keep panel placement and tab hit targets current during a drag. Combine
  secondary InfoStack updates and use the latest width when the drag ends.
- Add per-child move timings and JS Playlist resize counters to
  **TOOLS > Diagnostics > Performance statistics**.
- The resize fixes span **DarkOneJSP3** and **user-components-x64**. Merge both
  folders when upgrading. The FCL and panel map are unchanged, so you can keep
  your existing layout without re-importing the FCL.
- Requirements remain JSplitter 4.4.8 or later and JScript Panel 3.8.5.

## v1.4.0 - Layout, diagnostics and window controls

- Require JSplitter 4.4.8 or later. JScript Panel 3.8.5 and the layout are unchanged.
- Size the selected InfoStack page before showing it. Avoid unchanged moves,
  visibility calls and width broadcasts. Use the painted tab boundaries for
  clicks and redraw only affected tabs on hover.
- Defer repaints while controllers are hidden. Slow idle recovery
  checks and background queue polling while keeping theme coordination fast.
- Allow an earlier reveal after startup readiness and background painting,
  with the previous timing as a fallback.
- Add TOOLS > Window for fullscreen, maximise, restore and minimise.
- Expand TOOLS > Diagnostics with installation checks, panel and bridge
  status, timing counters, a reset action and a native dialog.

## v1.3.0 - JSplitter controller improvements

- Fixed strict-mode controller loading when no previous unload callback exists
  (Main Columns and ArtSpectrum), preserving runtime and existing cleanup.

- Target JSplitter 4.2.1, with feature-detected fallbacks for the new APIs.
- Added TOOLS > Diagnostics with per-controller session timings, memory snapshots,
  available system information and the effective high-resolution timer setting.
  Reports cover JSplitter controllers; they do not profile JScript Panel 3 samples.
- Use BroadcastChannel for routine main-area width updates, with NotifyOthers
  fallback. Startup readiness, theme commits and command/query traffic retain
  their synchronous ordering. Unloading closes the channel.
- InfoStack painting skips tabs outside the update rectangle and restricts the
  background fill to the affected area; older paint callbacks retain full drawing.
- JSplitter colour pickers now use their owning panel window handle.

## v1.2.4 - Smoother Last.fm image browsing

- Clarified that InfoStack panels 02 and 04 support either the text-only or
  combined image scripts; updated setup, migration and troubleshooting guidance.

- Mouse-wheel image selection now restarts the slideshow interval after the
  selected image is ready, so it remains visible for a full cycle duration.

- Improved Last.fm image browsing with an 80 ms scroll debounce, a three-image
  cache (up to 64 MiB of estimated bitmap pixels), display copies capped at 2048
  pixels on the longest side, and blurred backgrounds prepared from copies no
  larger than 256 pixels. Original image files remain unchanged.
- Folder refreshes preserve the selected image. Excluded files no longer cause
  repeated refreshes every three seconds. Cache signature inspection is spread
  across timer callbacks; images are decoded on use instead of decoding the whole
  folder up front. Download validation reuses prepared display bitmaps.
- Artist changes and panel unload cancel deferred work and release cached images.

## v1.2.3 - Last.fm request identity and image validation

- Last.fm images are checked with the image decoder and their file signatures.
  Mislabelled cached/downloaded GIF, JPEG, PNG, WebP, BMP and TIFF images receive
  the correct extension without overwriting existing files. Corrected files are
  recognised on later downloads. GIFs display as a static frame in the panel.

- Last.fm Bio variants now share Album Notes HTML request identity profiles for
  extra-info and image requests. Browser-verification pages preserve cached data
  and stop automatic image retries; manual retries remain available.

## v1.2.2 - Startup appearance and icon compatibility

- Startup reveal now paints the saved bottom-area background, gradient and depth
  behind the hidden controls, avoiding a fixed Default-grey strip with custom themes.
- Icon rendering now prefers Segoe Fluent Icons and falls back automatically to
  Segoe MDL2 Assets when Fluent is unavailable. This covers reader scroll arrows,
  playlist/filter icons, rating stars and shared sample controls.
- If neither icon font is available, basic text symbols replace private-use
  glyphs so controls remain readable. Font selection is cached per panel.
- Existing users can merge the updated files and restart foobar2000. No FCL
  re-import or manual font installation is required for the MDL2 fallback.

## v1.2.1 - Information-page theme refresh

- Added Theme Manager support to both legacy AllMusic entries, retaining the
  text entry's Album Notes provider behaviour and the artwork entry's AllMusic provider.
- Text-only Album Notes and Last.fm Bio apply and capture page appearance without
  writing image settings. AllMusic artwork uses the shared appearance and live refresh helpers.
- Theme Manager filters reader artwork controls using current capability replies;
  mixed text/image layouts retain applicable controls and saved values are preserved.
- Removed release-specific availability wording from the Theme Manager guide.

- Album Notes + Album Art, Properties, Last.fm Artist Info + User Info,
  Queue Viewer and Last.fm Bio + Images now refresh supported theme settings
  without reloading their panels. Shared imports also support saved wrappers.
- Refresh cached page colours and selection colours directly. Reload wallpaper
  only when its mode, path or blur changes. Resize combined artwork layouts
  only for visibility or ratio changes; refresh artwork only when its required
  resources change. Colour-only updates preserve content and scroll state.
- Preserve reload recovery for failed or unsupported in-place refreshes.
- Added executed regression coverage for all five roles, combined artwork,
  repeated Apply, wallpaper reuse, preserved state and both dispatch paths.
- Theme engine is **0.2.8**, sample reset bridge **0.2.6**, and validator
  **0.11.25**. Native playback verification remains outstanding.


## v1.2.0 - Theme Manager

- Finalised release documentation, removed obsolete development-status labels
  and corrected the remaining bundled-FCL setup instructions. Added a shared
  release-documentation status check; validator is **0.11.24**.

- Included the latest maintainer-exported FCL with Theme Manager and the final
  Default and DarkOne v4 Revival presets. Existing layouts can be upgraded
  manually without importing the replacement layout.

- Added editable theme author and description under Manager, with cancellation
  and length guards. Included the updated Default and DarkOne v4 Revival
  presets. Theme Manager is **0.1.15**; validator is **0.11.23**.

- Fixed disappearing JS Playlist settings tabs after live Theme Apply. Tab
  buttons now rebuild with their replacement image, retaining the selected
  page, page scroll and unfinished text edits. Added executed regression
  coverage for repeated Apply, tab selection and resize. JS Playlist is
  **0.6.9**; release validator is **0.11.22**.

- Playback-time Apply improvement: JS Playlist and Playlist Manager now refresh
  theme-owned appearance in place. JS Playlist avoids list/layout rebuilds and
  retains unchanged wallpaper; Playlist Manager recalculates geometry only
  when needed. Main Columns and Art/Spectrum also refresh without reloading.
- Added opt-in sample Apply timing, skipped unchanged theme property writes,
  and preserved reload recovery for missing, declined or failed live handlers.
  JS Playlist is **0.6.8**, Playlist Manager **0.5.10**, sample adapters **0.2.5**,
  Main Columns **0.7.42**, and validator **0.11.21**. Native retesting is required
  to measure improvement over the recorded 0.65–0.68-second animation pauses.

- Final release hardening: Apply snapshots the draft before publishing its
  command, preventing later edits from changing staged settings mid-request.
  Capture waits for pending Apply completion and cleans up on timer failure.
  Reset/delete preserve load and Apply errors instead of reporting premature
  success. Theme Manager is **0.1.14**; release validator is **0.11.20**.

- Hardened JS Playlist scrolling dialogs: blank, invalid and cancelled input
  preserves settings; unchanged OK does not rewrite properties. Confirming
  free-scroll distance now preserves Automatic (0) instead of silently fixing
  it to the current pixel distance. Smoothness already updated without reload.
  Added real menu-handler regressions and advanced JS Playlist to **0.6.7**,
  with validator **0.11.19**.

- Smooth Playlist Manager now applies smoothness and wheel row-step changes
  in place. Pressing OK with the same value performs no write or reload; blank,
  invalid and cancelled input preserves the current setting. This removes the
  unnecessary reload associated with reports of row spacing and alternate-row
  shading reverting. Added regression coverage for repeated OK, values 2/3,
  cancellation and preservation of unrelated appearance settings.
- Advanced Playlist Manager to **0.5.9** and the release validator to **0.11.18**.

- Consolidated each bottom panel's theme/background commit into one timer and
  deferred wider theme delivery until the four JScript bottom panels and the
  Bottom Controls backing acknowledge their paint callbacks. This reduces
  contention from other panels reloading during the bottom update.
- Fixed identical rapid Apply requests discarding pending cache refreshes.
  Superseding requests retain dirty property names; stale paint receipts cannot
  release a newer request. Failed acknowledgement writes retain the request for
  retry instead of starting an unacknowledged apply.
- Removed duplicate repaint requests and redundant Display colour refreshes.
  Background-only changes no longer rebuild button geometry or the volume knob.
  Quick Search uses the commit's parent background and retains its user state.
  Display/Waveform theme background changes also refresh without native reload.
- Added bounded recovery for missing paint receipts and failed timers, plus
  opt-in `DARKONEJSP3.THEME.DEBUG.TIMING` console traces for preparation, commit
  and paint callback. Timing is disabled by default.
- Extended existing regression suites for identical supersession, dirty-name
  preservation, commit/watchdog ownership, mismatched revisions, failed
  acknowledgement writes and request-bound paint completion. Updated obsolete
  validation contracts and excluded new runtime receipt files from releases.
- The seven-Apply recording of the preceding build still showed child-panel
  spreads up to 50 ms and exposed backing delays around 217–283 ms. These changes
  target those paths; perfect native frame synchronisation is not yet verified.
  Paint receipts confirm script callbacks, not Windows compositor presentation.
- Fixed saved-theme Apply publishing `Theme: false` in
  `darkonejsp3.infostack-menu-state.json`. InfoStack now applies theme-owned
  appearance and geometry in place, preserving the resolved optional child;
  structural availability is no longer reset or transiently serialised by an
  appearance-only controller reload.
- Replaced Theme Manager's immediate bottom-area state repaint with the same
  50 ms coordinated commit used by **TOOLS > Appearance**. Control Left,
  Display, Control Right, Quick Search and the Bottom Controls JSplitter now
  stage one revision and repaint at the same absolute boundary instead of
  visibly changing in separate component-host segments.
- Delayed the wider JScript theme notification to that commit boundary so a
  panel reload cannot reveal the new canonical bottom colour ahead of the
  coordinated repaint. Rapid repeated Apply commands cancel the older pending
  notification, and matched rollback removes both theme and bottom-commit
  commands if canonical-state publication fails.
- Fixed **Capture current** conflating the InfoStack tab automatic base scale
  with Quick Search's independent automatic font scale. Quick Search now has
  dedicated `fixedFontSize` and `automaticFontScale` JSON fields, while older
  development themes retain a read-only fallback to the former shared value.
- Added **Quick Search automatic base scale (%)** and **Quick Search fixed font
  size (0 = auto)** to Controls, and clarified the InfoStack labels as **Tab
  automatic base scale (%)** and **Fixed tab font size (0 = auto)**.
- Fixed saved-theme Apply leaving parts of the bottom area on the previous
  custom colour and leaving **TOOLS > Appearance > Bottom area background**
  checked as Custom. Theme Manager now persists and broadcasts the canonical
  bottom-area state before its panel reload notification, so every JScript
  bottom panel and the JSplitter owner observe the same mode.
- Hardened bottom-area theme delivery with current-state preservation for
  omitted JSON fields, a bounded write retry, and removal of the pending theme
  command when the canonical state cannot be published. This prevents a failed
  bridge write from deliberately launching a partial Apply.
- Fixed **Capture current** silently discarding the complete JS Playlist
  response—including Rating and every other playlist colour—when its optional
  wallpaper path was empty. Optional file paths now have an explicit
  empty-string rule shared by forward apply, reverse capture and response
  validation; required labels and other text remain non-empty.
- Added end-to-end regression coverage for a custom Rating colour travelling
  from the standalone JS Playlist adapter, through strict response validation,
  into the Theme Manager draft while the wallpaper path is empty. Reset default
  can now also clear previously configured page and playlist wallpaper paths.
- Fixed JScript Panel 3 `Overflow` errors when opening the Playlist Manager
  Text, Background or Selected background colour picker after Theme Manager had
  applied an unsigned ARGB value. All Playlist Manager and JS Playlist colour
  commands now pass a signed 32-bit value through the shared native-picker
  adapter, validate the result and leave the property untouched on cancel or
  failure.
- Expanded the Theme Manager **Colours** category with independent JS Playlist
  text, highlight, background, selected-background, mood and rating colours,
  plus independent Playlist Manager text, background and selected-background
  colours. These no longer reuse shared palette paths, eliminating false
  Capture current conflicts with Display, InfoStack and information pages.
- Replaced the JS Playlist custom-colours toggle with descriptive **Playlist
  colour type** and **Playlist Manager colour type** choices: Custom, Dynamic
  and Off. Apply writes mutually exclusive native switches; Capture normalises
  the legacy two-switch state with Dynamic precedence. JSON stores the readable
  words rather than numeric mode IDs.
- Added dedicated Quick Search text, background and border custom colours, and
  clarified **Quick Search background mode**. Older development JSON themes retain
  read-only fallbacks to their former shared palette fields, while new captures
  migrate values into the dedicated paths.
- Fixed **Capture current** retaining stale/default values for JSplitter-owned
  fields. JScript Panel notifications do not reliably cross into the JSplitter
  domain, so the Theme Manager now writes a validated short-lived query that
  Bottom Controls consumes and rebroadcasts; collected JSplitter responses are
  returned through a separate bounded response file.
- Kept InfoStack availability and visual-tab visibility strictly independent
  during capture. **Theme tab visible** now comes only from
  `DarkOneJSP3.InfoStack.Tab.ThemeManager.Visible`; the presence of the
  `DOJSP3.ThemeManager` child can no longer imply that its tab is enabled.
- Hardened reverse capture with exact role-specific theme-path allow-lists,
  value normalisation, identifier validation, 64/256 KiB payload limits,
  five-second expiry, first-response-wins deduplication, request-bound runtime
  file cleanup and an explicit status warning if any core JSplitter role fails
  to respond.
- Added **Capture current** before Reset default. It performs a bounded reverse
  lookup across all loaded DarkOneJSP3 panel roles and merges their live
  appearance properties into the unsaved theme draft without applying or
  saving automatically.
- Added strict reverse mappings for project panels and standalone enhanced
  samples. Capture restores live fields omitted from manually trimmed JSON,
  converts native colours back to readable `#AARRGGBB`, rejects stale or
  mismatched responses and accepts only descriptive appearance paths.
- Made shared-field capture deterministic. Matching values from multiple panels
  are merged once; divergent values are reported and left unchanged instead of
  allowing asynchronous response order to choose a winner.
- Clipped scrolled Theme Manager cards and their hit targets to the field
  viewport. Rows can no longer paint across or remain clickable through the
  fixed category-description header.
- Preserved a remembered Theme page across startup while its optional child is
  still resolving. The controller now uses a temporary visible fallback
  without overwriting the saved selection, then restores Theme as both the
  visual and internal active page when discovery succeeds.
- Made InfoStack availability semantics consistent. An unavailable Theme page
  is omitted from both InfoStack menu owners and their Tab settings; once its
  child resolves it behaves like the other installed pages, while its separate
  visibility flag continues to control only the horizontal tab.
- Added a validated, short-lived Theme Manager presence beacon to supplement
  the cross-component notification handshake. It enables deterministic bounded
  startup discovery without making stock six-child layouts probe an absent
  panel title, and is removed when the Theme Manager unloads.
- Replaced the raw Theme Manager **Button roundness** number editor with
  **Button roundness (%)** and the same Automatic, 0%, 20%, 33%, 60%, 100% and
  Custom choices exposed by **TOOLS > Buttons**. The internal `-1` automatic
  sentinel is now displayed as **Automatic**, while explicit and custom values
  display with a percent sign. Existing JSON themes remain compatible.
- Matched every Theme Manager action-button outline to its rounded fill. The
  Delete button no longer draws a square danger-colour border over rounded
  corners, and border thickness now follows Manager scaling.
- Replaced the colour-row's conflicting fixed-offset and percentage geometry
  with one scaled layout model. Hexadecimal values occupy a bounded region to
  the left of a right-anchored, vertically centred swatch, preserving a clean
  gap from 50–200% Manager scale without crossing the field label.
- Fixed a false missing-panel result when a valid `DOJSP3.ThemeManager` child
  was present but its JScript Panel-to-JSplitter availability notification was
  missed or arrived during child initialisation. Availability replies now use
  bounded deferred resolution, and an explicit Theme command performs one
  authoritative guarded lookup before displaying setup guidance.
- Kept explicit **TOOLS > Theme Manager** access as the missing-child recovery
  route. A successful guarded lookup refreshes shared availability without
  changing the Theme tab's saved visibility.
- Hardened Theme Manager file and update paths: failed Save as writes no longer
  mutate the live theme name, best-effort notification failure no longer
  overrides a successfully persisted Apply command, externally applied Manager
  settings rebuild its fonts and geometry, and scaled theme-list restoration
  now uses scaled offsets.
- Corrected Restore Defaults so it restores the visible label **Theme**, not the
  retired **Theme Manager** label.
- Renamed the seventh page's user-facing InfoStack label from **Theme Manager**
  to **Theme** while retaining **TOOLS > Theme Manager** for the feature entry
  point and `DOJSP3.ThemeManager` as its stable structural title.
- Extended the optional INFOSTACK-button menu-state bridge from six to seven
  available pages. Theme now appears in both InfoStack menus, including while
  its visual tab is hidden.
- Decoupled the Theme page from its tab-strip visibility. TOOLS and INFOSTACK
  can open it without silently restoring the horizontal Theme tab; the **Visible
  tabs > Theme** option controls only the strip.
- Fixed a newly exposed action-ID collision between Theme page selection and
  the InfoStack side-divider custom-colour editor by moving the latter to its
  own validated command ID.
- Added a sixth Theme Manager category, **Manager**, with fixed font size and
  automatic base-scale controls. Typography, spacing, hit targets, scrolling
  and responsive layout now scale together and update immediately.
- Fixed an optional-theme callback regression that could stop Control Left,
  Control Right, Display, Quick Search or Queue Viewer when `theme_engine.js`
  was missing, stale or not yet available. Each panel now guards the callback
  and continues normally without theme-update support.
- Reworked optional Theme Manager discovery as a two-way availability
  handshake. A standard six-child InfoStack no longer asks JSplitter for the
  absent `DOJSP3.ThemeManager` title, so it produces no missing-panel error,
  no placeholder tab and no repeated lookup work.
- Made InfoStack start in a usable degraded state when any configured child is
  missing. Structural misses are logged once for diagnosis, while available
  tabs and the rest of the interface continue immediately instead of waiting
  behind the startup curtain.
- Added an optional seventh InfoStack page, `DOJSP3.ThemeManager`, opened from
  **TOOLS > Theme Manager** and implemented by
  `DarkOneJSP3 - Theme Manager.txt`.
- Added a responsive dark interface for loading, applying, saving, naming,
  renaming and deleting human-readable JSON themes, with a protected
  `themes\Default.json` factory theme.
- Added a strict descriptive theme adapter with allow-listed property mappings,
  safe numeric clamping, ARGB/RGB colour parsing, format-version validation and
  no executable theme content.
- Added cross-host theme delivery using an expiring, deduplicated `js_data`
  command consumed by Bottom Controls and rebroadcast to JSplitter hosts.
- Extended theme coverage to control panels, Display, Quick Search, bottom
  area, InfoStack, Album Art, Display/Waveform backing, layout modes, JS Playlist,
  Playlist Manager and the supported information pages.
- Existing layouts remain valid; the optional Theme Manager child can be
  added manually. The final package includes the updated maintainer export.
- Added runtime format, mapping, clamping, command-expiry, optional-callback,
  child-discovery, remembered-selection restoration, viewport clipping,
  lifecycle-retry and transactional file-operation tests, keeping the
  behavioural suite count at 41. Advanced InfoStack to **0.7.5**, Theme Manager
  to **0.1.13**, the theme engine to **0.2.7**, Bottom-area appearance to
  **0.3.6**, the standalone sample defaults and reset bridge to **0.2.4**, JS
  Playlist to **0.6.6**, Smooth Playlist Manager to **0.5.8**, Quick Search to
  **0.1.25**, Control Left to **3.0.36**, Control Right to **3.0.43**, Display
  to **3.0.40**, and the release validator to **0.11.17**.

## v1.1.3 - Markdown documentation and release hardening

- Rebalanced `DOJSP3.Waveform` vertically inside `DOJSP3.DisplayStack`.
  Waveform Minibar renders its visible waveform through roughly the upper
  two-thirds of its child surface, so the host now uses a proportional
  quarter-of-lower-region top inset instead of the legacy fixed 20 px spacer.
  This gives the visible waveform matching apparent breathing room above and
  below and scales naturally when the bottom area is resized.
- Converted every maintained document under `DarkOneJSP3/docs` from the legacy
  `.txt` format to native Markdown (`.md`) while preserving the existing
  documentation hierarchy and content. Legacy underline-style headings were
  normalised to ATX Markdown headings for consistent rendering on GitHub and in
  Markdown-aware editors.
- Updated repository README links, documentation cross-references, layout
  manifest metadata and validation expectations to use the new Markdown
  filenames. The package no longer contains or depends on retired `.txt`
  documentation paths.
- Corrected whitespace-sensitive structures exposed by GitHub rendering after the
  conversion. Layout trees, script/controller assignments, folder maps, profile
  paths, persistent-property groups and other fixed-width examples now use
  explicit fenced `text` blocks instead of relying on TXT-era spacing.
- Made the Contents sections in `INSTALLATION.md`, `CONFIGURATION_GUIDE.md` and
  `TROUBLESHOOTING.md` fully clickable with links to their matching numbered
  headings. The equivalent Installation and Troubleshooting Wiki pages now expose
  the same high-level navigation.
- Hardened release validation so `DarkOneJSP3/docs` must contain the canonical
  Markdown document set, rejects any reintroduced `.txt` documentation or stale
  references to the retired filenames, validates local files and GitHub-style
  heading anchors, requires clickable numbered Contents entries and protects the
  fixed-width fenced structures from collapsing back into ordinary paragraphs.
- Added explicit replacement and unload disposal for cached scroll-fade images,
  preserving the single-render alpha-mask path and unchanged-cache reuse.
- Bounded Last.fm artist-image history to 256 entries and concurrent artist
  downloads to 32. Missing HTTP callbacks expire after 45 seconds and image
  batches after 120 seconds, including while hidden. Late file callbacks cannot
  complete a newer request; timed-out file paths remain quarantined until their
  native callback arrives, with at most 256 tracked file paths.
- Added real Waveform geometry and fade-resource lifecycle regression tests,
  recursive basic-sample syntax/staging coverage, complete manifest contracts,
  structured malformed-JSON errors and process deadlines with timer cleanup.
- Split source contracts by subsystem, added an explicit release file inventory,
  shared documentation/Wiki checks and a reproducible archive builder with
  per-file SHA-256 reports. Added offline mutation tests for the validator itself.
- Corrected component links, the Wiki migration-tree fence and a misplaced Wiki
  validation bullet. Advanced the release validator to 0.10.52. The bundled FCL
  remains byte-for-byte unchanged; shared enhanced-sample helpers now include
  the lifecycle and download hardening described above.

## v1.1.2 - Last.fm diagnostics and scroll-edge text fading

- Forwarded HTTP status and response headers through both Last.fm image entry
  points. Non-2xx responses are classified before gallery parsing, so Last.fm's
  136-character `502 Bad Gateway` page is identified as an upstream failure
  rather than reported as an unrecognised image gallery.
- Added bounded response diagnostics containing the HTTP reason, response
  length, selected non-sensitive CDN/content headers and a sanitised
  160-character text preview. Transient transport, 408/425/429 and 5xx failures
  remain retryable and honour a longer `Retry-After`; permanent HTTP errors stop
  automatic retries but can still be overridden by Download now.
- Added a shared display-scaled linear alpha fade at scrollable text edges. The
  fade is active only where an up or down scroll arrow is currently visible,
  applies to the text itself through an alpha-masked DirectWrite surface and
  leaves the arrow glyphs fully opaque, avoiding hard-cut partial lines while
  scrolling.
- Applied the shared fade to Album Notes and its AllMusic provider, Last.fm
  Biography, Play Log, Console and Text Reader, plus the Last.fm Bio + Images
  and legacy AllMusic + Album Art paint overrides. Styled Console ranges retain
  their individual colours while their existing alpha is multiplied by the
  edge fade.
- Fixed high-DPI fade banding exposed by InfoStack tab-strip height changes.
  The fade keeps its small display-scaled depth but now uses a native continuous
  alpha-gradient mask instead of display-scaled opacity bands, so a partially
  clipped line retains a smooth transition regardless of page-height alignment.
- Removed the expensive per-pixel DirectWrite redraw loop from the fade path.
  Scrollable text is rendered once into a reusable transparent surface and then
  composited through a cached one-pixel-wide vertical gradient mask. This keeps
  the verified smooth fade while preventing rapid wheel input in the combined
  text/artwork panels from monopolising foobar2000's UI thread.
- Expanded source-contract validation for the masked single-render fade path,
  arrow-visibility binding and styled-colour alpha preservation, and rejects the
  former per-band TextLayout redraw implementation. Advanced Last.fm Bio +
  Images to 0.1.12, Last.fm Bio to 0.1.5, AllMusic to 0.6.6, AllMusic + Album Art
  to 0.6.7, Album Notes to 0.6.12, Album Notes + Album Art to 0.6.14, the legacy
  AllMusic-slot entry to 0.6.8, the InfoStack controller to 0.6.34 and the
  release validator to 0.10.48.

## v1.1.1 - Album-review and combined-header corrections

- Hardened the AllMusic full-album-page fallback so it accepts only a semantic
  or recognised editorial-review container. Generic streaming/account prompts,
  section labels, navigation and footer text can no longer be saved as an album
  review when the dedicated review endpoint returns no body.
- Added conservative detection and automatic removal of page-shell text cached
  by earlier builds. Bare review-endpoint fragments remain supported, and the
  console now distinguishes a genuine missing review from ignored page chrome.
- Reserved the complete title-line height before the upper scroll control in
  Album Notes + Album Art, Last.fm Bio + Images and the legacy AllMusic + Album
  Art composition. The visually aligned `header_gap = _scale(0)` baseline now
  accounts separately for the arrow glyph's two-pixel top inset, preventing the
  up arrow from crossing long headers without requiring a negative gap value.
- Corrected Last.fm Bio + Images text-region height after the header was
  reserved. In the top/bottom layout its lower scroll button now remains inside
  the visible panel and the down arrow appears whenever more biography text is
  available.
- Advanced AllMusic to 0.6.5, AllMusic + Album Art to 0.6.6, Album Notes to
  0.6.11, Album Notes + Album Art to 0.6.13, the legacy AllMusic-slot entry to
  0.6.7 and Last.fm Bio + Images through the v1.1.1 combined-header revisions.

## v1.1.0 - Combined information, artwork and waveform integration

- Added `Album Notes + Album Art.txt`, combining the consolidated multi-provider
  Album Notes panel with current album artwork and the existing left/right or
  top/bottom ratio controls.
- Modernised `Last.fm Bio + Images.txt` to the current Biography baseline with
  complete version/author metadata, neutral and legacy reset handling, bounded
  small-panel geometry and deterministic script-unload cleanup.
- Added the enhanced Colours and Background Wallpaper menus to both combined
  entries. Their displayed artwork remains available as an independent
  full-panel background layer with enable, blur and Light/Medium/Dark controls;
  disabling that layer reveals the selected page colour or generic wallpaper.
- Added Display images/Display album art commands that collapse the foreground
  image region completely, plus None, Solid or Sunken foreground borders with
  Default or user-selected colours. The text-region menu retains these controls
  while the foreground image is hidden.
- Made Last.fm automatic image acquisition start when the visible playing-artist
  view needs artwork instead of depending on one exact playback second.
  Requests are de-duplicated while active and may retry up to three times at a
  bounded 30-second cadence; manual Download now remains immediately available.
- Made completed Last.fm artist-image downloads refresh the active view
  immediately instead of waiting for the periodic folder scan.
- Added explicit Last.fm image acquisition states to the combined sample. The
  image region now centres `Downloading images...` while a page or file request
  is active, distinguishes retryable request/file failures from a confirmed
  `No images available` result and records request, parse, queue, save, failure
  and completion details in the JScript Panel console.
- Hardened Last.fm gallery extraction against JScript Panel DOM-conversion
  failures by recovering image URLs from the raw current gallery markup. A
  successful transport response with no recognised gallery is now reported as
  an unreadable page and remains retryable; only a recognisable, genuinely empty
  gallery can produce `No images available` or trigger automatic hiding.
- Added `Hide if no images available` directly below Download now. It collapses
  the image region only after Last.fm has returned successfully without usable
  images; transient request failures remain visible, and a manual retry reveals
  the region immediately. Repeated Download now clicks for the same artist are
  ignored while the existing request is active.
- Suspended periodic image work while its panel is hidden, retained and cleared
  the interval handle explicitly, released normal/blurred Direct2D bitmaps and
  removed completed asynchronous request bookkeeping.
- Added a backward-compatible explicit combined-text option to Album Art so the
  new Album Notes composition reuses its deferred blur generation without
  pretending to be an AllMusic review panel. Existing Album Art and AllMusic
  entries retain their automatic behaviour.
- Documented the two combined samples and their region-aware right-click,
  Ctrl+wheel ratio and ordinary wheel controls for standalone theme use.
- Expanded the optional LAYOUT command to four persistent modes by adding an
  InfoStack-priority two-column view. The earlier InfoStack | Playlist view
  gives Playlist the remaining width; the new view keeps Playlist at the
  standard right-column width and expands InfoStack across the remaining area.
- Kept InfoStack's automatic tab font, padding and total tab-area height
  identical when entering the expanded layout. Main Columns now supplies the
  real main-area width instead of letting the wider InfoStack be mistaken for a
  larger application window; standalone InfoStack use retains the old fallback.
- Fixed Quick Search's Normal and Error `Transparent / inherit parent`
  backgrounds so they reproduce the exact Bottom-area surface instead of
  flattening it to one resolved colour. Solid backgrounds remain solid; the
  optional linear gradient now continues through the complete Quick Search
  panel and its input field at the correct parent-space offset.
- Extended the shared bottom-area geometry message with Quick Search's vertical
  offset, retained backward parsing for the earlier geometry shape and made
  gradient-only state changes invalidate the inherited background immediately.
- Updated the required Waveform Minibar component to the public Windows x64
  `1.2.69-patched` release and replaced the former foobar2000 component-page
  reference with the maintained patched-release page.
- Documented all seven playback-rate choices (25, 30, 50, 60, 100, 120 and
  144 FPS), the persistent default-on Enable anti-aliasing command and the
  performance trade-off between lower and high-refresh rates.
- Documented the patched component's immediate event-driven ancestor repaint
  handling for pseudo-transparent solid and gradient backgrounds. The normal
  path requires no DarkOneJSP3-specific plugin communication or polling, with
  an automatic guarded 100 ms refresh fallback when native subscription setup
  is unavailable.
- Documented the host-clipping and last-completed-composite safeguards that
  prevent unrelated Playlist, Playlist Manager and InfoStack repaints from
  briefly covering or blanking the waveform.
- Added troubleshooting for stale backgrounds, click-triggered flashes,
  anti-aliased colour-key fringes and high playback CPU usage, while preserving
  the existing JSplitter `SupportPseudoTransparency` host opt-in.
- Expanded required-file, documentation, entry-contract, lifecycle and runtime
  validation for the patched Waveform Minibar contract, combined appearance
  controls, Last.fm acquisition and raw-gallery recovery, explicit Album Art
  composition mode, all four main layouts and aligned Quick Search gradient
  inheritance. Advanced `Last.fm Bio + Images.txt` to 0.1.7,
  `Album Notes + Album Art.txt` to 0.6.11, Album Art to 0.1.4, Main Columns to
  0.7.41, InfoStack to 0.6.33, Quick Search to 0.1.21, sample defaults to 0.1.4,
  the combined-artwork helper to 0.1.0, shared bottom-area appearance to 0.3.1
  and the release validator to 0.10.38.

## v1.0.22 - Shared InfoStack background wallpapers

- Ported Playlist Manager's Background Wallpaper controls to Biography,
  Last.fm, Album Notes, Queue and Properties. Each page independently remembers
  None, Front cover of playing track or Custom image.
- Added Custom image path... with absolute-path and foobar2000 profile-relative
  resolution, plus the existing optional 50-strength Blur effect.
- Painted cover-cropped wallpapers below the shared page header at the same 10%
  opacity used by Playlist Manager, preserving the active fixed or Dynamic page
  colours beneath the image.
- Refreshed playing-cover wallpapers on playback and artwork changes without
  reloading them for metadata-only dynamic updates or flashing them off during
  intermediate track transitions. Existing saved FCL wrappers gain the controls
  through the shared page helper without requiring a layout replacement.
- Deferred image loading and blur while an InfoStack page is hidden; the latest
  requested wallpaper is generated only when that page next becomes visible.
- Added explicit source-image, replacement-bitmap and script-unload disposal,
  per-page appearance-reset defaults and regression coverage for menu commands,
  path resolution, blur, geometry, opacity, repainting and resource lifetime.
- Advanced Biography, Last.fm and Properties to 0.1.3, Album Notes to 0.6.10,
  Queue Viewer to 0.8.6, the shared page-background module to 0.2.0, sample
  defaults to 0.1.2 and the release validator to 0.10.31.

## v1.0.21 - Dynamic InfoStack page colours

- Consolidated Biography, Last.fm, Album Notes, Queue and Properties under a
  consistent Colours menu containing Enable Dynamic, Page background and Text.
  Each JScript Panel instance retains independent fixed choices.
- Added artwork-derived Dynamic palettes to every participating information
  page. Playback and artwork changes refresh background/text colours without
  overwriting the remembered fixed values, which return when Dynamic is off.
- Added Queue Viewer > Colours > Selected background. Default preserves the
  previous translucent highlight; Custom uses the chosen opaque fill with
  automatic contrasting text, while Dynamic follows the artwork selection pair.
  Existing FCL-stored Queue wrappers are recognised through the project bridge,
  so upgraded layouts expose the submenu without an FCL replacement.
- Fixed a pre-existing page-background menu-ID collision that could route Set
  custom colour... to Transparent instead of opening the picker.
- Added Knob indicator colour to the volume knob context menu, with remembered
  Default and Custom modes plus Set custom colour.... Default restores the
  inactive #404040 moving indicator without discarding Custom; the fixed blue
  drag and red mute feedback states remain independent.
- Added persistent/reset defaults and regression coverage for dynamic palette
  restoration, menu hierarchy and unique commands, Queue selected-row painting,
  legacy selection fallback, volume indicator persistence and direct painting.
- Made a normal left-click in empty Queue Viewer list space clear the current
  selection without changing row-click or scrollbar-button behaviour.
- Hardened page-colour contrast so Transparent backgrounds derive highlights
  from the inherited Columns UI colour rather than literal transparent black.
- Avoided inactive enhanced-colour submenu allocations in generic panels,
  reused the resolved Queue selection colour during paint and suppressed
  redundant Dynamic palette refreshes during intermediate playback stops.
- Advanced Control Right to 3.0.39, Queue Viewer to 0.8.5, Album Notes to 0.6.9,
  the page-colour helper to 0.1.7, sample defaults to 0.1.1 and the release
  validator to 0.10.30.

## v1.0.20 - Configurable Quick Search border colour

- Added Appearance > Colours > Border to the scripted Quick Search, with
  Default and Custom colour choices plus the native colour picker.
- Replaced the three flat Frame commands with a dedicated None, Enabled and
  Sunken submenu. Enabled paints a two-pixel in-place border using the selected
  Border colour; Sunken uses the selected outer colour and a darker inner shade.
- Removed the compulsory parent-JSplitter grey frame and expanded the Quick
  Search child into that existing slot. Frame None is now genuinely borderless,
  while permanent two-pixel content insets keep the icon, text and status badge
  in the same positions across all three choices.
- Preserved the former Enabled and Sunken shades in Default mode. Custom mode
  applies the selected colour to Enabled and derives the darker inner Sunken
  shade from the same colour.
- Replaced centred outline strokes with integer-aligned filled edge strips.
  Enabled is now an exact two-pixel ring at every edge and corner, while Sunken
  retains separate exact one-pixel outer and inner rings without antialiasing.
- Included the new setting in persistent properties and appearance/complete
  resets, with coordinate-level regression coverage for true borderless
  painting, exact Enabled/Sunken edges and corners, default compatibility,
  custom-colour persistence, unchanged content geometry and removal of the
  parent-owned frame.
- Advanced Quick Search to 0.1.20 and the release validator to 0.10.26.

## v1.0.19 - Queue-aware skip-to-track playback

- Added Skip to this track to the scripted Queue Viewer context menu and made
  it the default double-click action in the DarkOneJSP3 project wrapper.
- The generation-bound bridge removes only queued entries before the selected
  position, invokes foobar2000's normal Next action to consume the target and
  preserves every later queue entry in its existing order.
- Kept Play source item now as a separate direct source-play action, since that
  command intentionally follows foobar2000 behaviour and may clear the queue.
- Supported playlist-backed and detached queue entries without requiring a
  valid source playlist row. The standalone read-only sample retains its
  existing double-click source-focus behaviour outside DarkOneJSP3.
- Added rollback if playback advance fails after preceding entries were removed,
  plus regression coverage for context-menu and double-click dispatch, exact
  queue-position serialisation, tail preservation, detached targets, stale
  generation rejection and failed-advance restoration.
- Advanced Queue Viewer to 0.8.2, the root controller to 0.7.40, the direct
  queue bridge to 0.2.5 and the release validator to 0.10.23.
- Updated the developed-and-tested JSplitter target to 4.1.14.

## v1.0.18 - Third main layout and bottom-area appearance

- Expanded the optional LAYOUT button to cycle through three persistent main
  views: InfoStack | ArtSpectrum | Playlist, ArtSpectrum | Playlist and the new
  InfoStack | Playlist layout.
- Added TOOLS > Appearance > Background linear gradient beneath the two shared
  bottom-area colour controls. The optional effect begins with the selected
  Bottom area background colour and ends 30% less bright across the three bottom
  panels.
- Added TOOLS > Appearance > Bottom area depth immediately above Background
  linear gradient. Flat paints no depth edge; Soft adds four in-place top rows:
  `#000000`, `#0F0F0F`, then two rows derived 20% brighter from the selected
  background. Depth operates independently from the optional gradient and does
  not move or resize panels.
- Added a default-on TOOLS > Appearance > Bottom side dividers toggle after a
  separator beneath Background linear gradient. Disabling it hides both lower
  divider strips while retaining their selected colour for later restoration.
- Carried the shared gradient state through the Bottom Controls and Automatic
  Display/Waveform backings. Nested JScript and JSplitter regions now use the
  owning bottom area's gradient coordinates rather than restarting the effect,
  keeping native transparent areas and adjacent regions visually continuous.
  Persistent v1 state from the public v1.0.17 release migrates safely with the
  new options initialised to their documented defaults: gradient off, side
  dividers on and Flat depth.
- Replaced the unpublished bottom-area protocol with revisioned v5 state and
  commit payloads. The revision ties durable state to its originating commit,
  allowing the owner to distinguish stale persistence from a genuinely newer
  change without timing guesses. Public v1.0.17 v1 state migrates directly to
  v5 with safe defaults; unpublished v2-v4 state and v1-v4 transient commits
  are rejected. Accepted legacy state is rewritten once and the old source-tree
  state file is retired so it cannot later resurrect stale settings.
- Hardened bottom-area persistence failure recovery. JScript senders now make
  up to eight bounded canonical-state retries and rebroadcast after recovery;
  Bottom Controls retains the applied revision until persistence is confirmed,
  repairs stale canonical state after a bounded deadline and yields only to a
  provably newer revision. A failed state write can no longer flash the previous
  appearance between the coordinated commit and retry.
- Consolidated Bottom Controls runtime-file work into one ordered 25 ms timeout
  scheduler: commits are processed first, Quick Search and View commands at
  100 ms, and canonical-state/reset fallbacks at 500 ms. Removed the duplicate
  commit check and overlapping interval. Together with a 50 ms root queue poll
  and absence checks before command reads, nominal idle bridge file operations
  fall from roughly 122 to 84 per second.
- Added transactional playback-queue reorder recovery. Original queue entries
  and source coordinates are snapshotted before flush; a reconstruction failure
  attempts a complete rollback, reports rollback failure separately and always
  publishes the authoritative final queue state, including a partial queue if
  the host also rejects rollback.
- Invalid, expired, empty and obsolete Queue, bottom-area, reset, Quick Search
  and View command files are now removed after one observation. Current
  JSplitter 4.1.12
  removal is used directly; obsolete blank-file acknowledgement fallbacks and
  their repeated empty-file reads were removed.
- Reduced Bottom Controls paint-time property access from as many as 28 reads to
  exactly one seven-field state snapshot. JScript Panel gradient brushes and
  JSplitter coalesced gradient row runs are cached until colour or geometry
  changes, eliminating repeated colour blending and brush serialisation during
  unchanged repaints.
- Preserved the four-row Soft-depth edge in the centre Display/Waveform host
  during extreme vertical resizing, when that opaque child can overlap the
  parent's first four rows. Normal geometry remains unchanged.
- Factory-reset peers now apply bottom-area defaults locally before reload;
  only the initiator publishes the coordinated commit. This removes duplicate
  reset commits without risking stale local properties after immediate reload.
- Corrected the Smooth Playlist Manager input-box `launch_timer` cleanup typo.
- Tightened commit validation to reject unsafe identifiers, backwards apply
  times and apply targets more than one second beyond issue time.
- Added regression coverage for three-mode LAYOUT cycling, InfoStack/Playlist
  geometry and visibility, gradient colour derivation, menu state, persistence,
  reset behaviour, cross-host commits, nested-coordinate continuity, default-on
  divider visibility, colour preservation, independent Flat/Soft depth and the
  exact four-row in-place depth contract, public v1-to-v5 state migration,
  revision ordering, write-failure hold/repair, cached paint paths, seven-read
  paint snapshots, malformed-command retirement, queue rollback success/failure
  and authoritative state publication. The behavioural harness now runs 32
  isolated suites.
- Corrected the swapped Display/Control Right version labels in the layout
  manifest and added automatic source-header verification for every manifest
  panel that declares a version.
- Advanced Control Left to 3.0.32, Control Right to 3.0.37, Display to 3.0.36,
  the root controller to 0.7.39, JSplitter protocols and shared bottom-area
  appearance to 0.3.0, the direct queue bridge to 0.2.4 and the release
  validator to 0.10.22.

## v1.0.17 - Enhanced Spectrum Analyser reference preferences

- Added the maintainer's complete Enhanced Spectrum Analyser reference setup
  to both installation guides, including the Peak gradient, RMS and Peak Max
  behaviour, background, overlay, tilt, refresh, FFT and averaging values.
- Clarified that colour swatches assigned only to disabled lines and overlays
  do not affect the reference display.
- Added permanent validation for the package installation guidance and advanced
  the release validator to 0.10.15.

## v1.0.16 - TOOLS Startup and Utilities consolidation

- Moved Startup from both InfoStack menu surfaces into the top-level TOOLS
  menu immediately below High-DPI / scaling. Root remains the sole property
  owner and now publishes dedicated menu state while receiving only selected
  set, preview and restore actions through the established view-command bridge.
- Kept the InfoStack startup-readiness handshake unchanged while removing its
  obsolete Startup configuration snapshot, menu construction and relay code.
- Added a bottom-positioned Utilities submenu containing the renderer status,
  three folder shortcuts and the panel properties, configuration and reload
  commands, reducing top-level TOOLS clutter without adding unnecessary depth.
- Advanced Control Left to 3.0.30, Control Right to 3.0.35, InfoStack to
  0.6.32, the root startup controller to 0.7.38, DarkOne Tools and the InfoStack
  bridge helper to 0.2.0, the view bridge to 0.2.0 and the release validator to
  0.10.14.

## v1.0.15 - Release validation and manifest streamlining

- Reduced the layout manifest to durable release contracts instead of using it
  as a second inventory of validator implementation details and test-presence
  flags.
- Split static validation into focused package, manifest, documentation,
  source-contract and performance modules behind a small orchestrator, and
  cached immutable source reads across them.
- Extracted all 31 behavioural JavaScript suites into five grouped modules and
  a shared harness that gives every suite an isolated VM context, named failure
  output and a bounded execution timeout.
- Reduced validation to two Node processes by batching syntax and behavioural
  execution separately. Removed dead code, duplicate import resolution,
  redundant wrapper-only parsing and nine Python compilation subprocesses while
  retaining the complete regression suite and existing release safeguards.
- Advanced the release validator to 0.10.13.

## v1.0.14 - TOOLS launcher and shared button appearance consolidation

- Added the optional `DarkOneJSP3/Tools/Menu` command, normally labelled TOOLS.
  Its popup is owned locally by the invoking left or right JScript control panel
  and opens beneath the clicked button.
- Made TOOLS the sole DarkOne Tools launcher. Removed the duplicate entries from
  both control-panel context menus and the centre Display context menu; control-
  panel right-click menus now retain only their panel-specific Optional buttons.
- Moved the universal Button style, Button depth and Button roundness controls
  into a top-level Buttons submenu immediately after Appearance. Changes keep
  the existing saved property values and synchronise both control panels.
- Renamed the five style choices without changing their stored values: Standard,
  Thick, Round, Round (Alt) and Round (Alt + Narrow).
- Centralised style/depth normalisation, refreshed saved appearance values during
  every button-system rebuild and narrowed shared-setting invalidation to the
  control-panel category.
- Hardened optional, Display and DarkOne Tools native popup lifecycles so partial
  construction failures release every previously created native wrapper.
- Consolidated the bundled FCL to one `DarkOneJSP3` layout using the scripted
  Queue Viewer and scripted JScript Panel 3 Quick Search panels.
- Removed the superseded external queue/search requirements and aligned the
  README, package guides, Wiki, layout manifest and validation policy with the
  integrated scripted implementations.
- Added release validation that rejects obsolete dependency, alternate-layout
  and component-reference drift throughout current distributed text, source and
  metadata files while excluding immutable CHANGELOG and migration-reference
  history together with the maintainer-managed FCL.
- Expanded static and Node runtime coverage for the TOOLS command, sole-launcher
  contract, hierarchy/order, unique IDs, descriptive labels, shared settings,
  malformed saved values and popup cleanup. Advanced the left control panel to
  3.0.29, the right control panel and Display to 3.0.34, optional-button menu
  integration to 0.1.2 and the release validator to 0.10.11.

## v1.0.13 - Second-pass hardening and source-history cleanup

- Removed the obsolete notification-triggered `infostack-menu` popup fallback.
  Button-opened InfoStack popups remain locally owned by the invoking JScript
  Panel and only selected `infostack-action:<id>` commands cross the bridge, so
  the known cross-panel popup-dismissal path can no longer be recreated by a
  legacy/manual view-command payload.
- Made the runtime InfoStack menu-state snapshot change-driven. Unchanged
  resizes, cancelled menu interactions and setter-plus-dispatcher paths no
  longer rewrite `darkonejsp3.infostack-menu-state.json` redundantly.
- Hoisted immutable INFOSTACK colour-menu descriptors out of popup construction
  and removed unused InfoStack/root protocol aliases without changing saved
  properties, menu IDs or supported LAYOUT/SPECTRUM behaviour.
- Normalised DarkOne-owned JSplitter version-history headers to an explicit
  newest-first order and added validator enforcement, while leaving upstream
  enhanced-sample provenance/build comments untouched.
- Expanded regression coverage for local popup ownership, legacy-popup rejection,
  change-driven snapshot publication and source-history ordering. Advanced
  InfoStack to 0.6.31, the InfoStack bridge helper to 0.1.2 and the release
  validator to 0.10.9.

## v1.0.12 - InfoStack optional-button popup ownership fix

- Fixed the INFOSTACK optional button causing brief Waveform Minibar flicker
  and Enhanced Spectrum Analyser pauses when its popup/submenus were dismissed.
- Moved the button-opened InfoStack popup into the invoking JScript Panel control
  panel, matching the ownership model already used by the hamburger, OPEN and
  PB. ORDER menus. InfoStack now receives only the selected menu action after
  the local popup closes.
- Added a lightweight runtime InfoStack menu-state snapshot so the locally owned
  popup retains live page labels, visibility/check states, colour modes and
  Startup values without opening a cross-panel modal menu. The state file is
  runtime-only and excluded from packages/source control.
- Kept the ordinary InfoStack tab-strip right-click menu unchanged and retained
  compatibility with the existing LAYOUT/SPECTRUM view commands and legacy
  InfoStack menu bridge payloads.
- Added regression coverage for local popup ownership, action transport and menu
  state serialisation. Advanced InfoStack to 0.6.30, the view bridge to 0.1.2
  and the release validator to 0.10.8.

## v1.0.11 - InfoStack navigation button and optional tab strip

- Added the internal optional-button command `DarkOneJSP3/InfoStack/Menu`. A
  left-control button can be labelled INFOSTACK and left at command style 0;
  the first successful use detects and caches internal style 4 automatically.
- Streamlined the InfoStack menu so the six page choices are directly available
  at the top, with configuration grouped under Tab settings, Appearance and
  Startup. The visible tab-strip right-click menu and INFOSTACK button share the
  same structure.
- Added persistent Show tab strip control. Hiding the strip expands the active
  InfoStack page to the full host height while preserving the configured tab-area
  height for later restoration; the INFOSTACK button remains usable for page
  navigation and configuration. Appearance reset restores the strip.
- Extended the existing v1 view-command bridge with an optional normalised
  horizontal anchor so the InfoStack popup can follow the clicked button without
  changing LAYOUT or SPECTRUM command semantics. Older four-field file payloads
  and two-field notification payloads remain valid.
- Added static and Node runtime regression coverage for direct page selection,
  menu grouping, tab-strip persistence/layout, reset defaults, command-path
  detection and anchor propagation. Advanced InfoStack to 0.6.29, the view
  bridge to 0.1.1 and the release validator to 0.10.7.

## v1.0.10 - JS Playlist fractional viewport culling fix

- Fixed JS Playlist demand-driven row culling when free/smooth scrolling leaves
  the viewport at a fractional row offset. At certain panel heights the loader
  could prepare one row too few, leaving a visible blank strip at the bottom.
- Kept full-row visibility, scrollbar ranges and paging semantics unchanged. The
  loader now calculates the additional row only when the fractional top offset
  actually exposes a second partial row at the bottom.
- Refreshes the loaded row set when that visibility threshold is crossed even if
  the integer playlist offset itself has not changed.
- Added permanent regression coverage across fractional offsets and viewport
  boundaries, and advanced JS Playlist to 0.6.4 and the release validator to
  0.10.6.

## v1.0.9 - JScript Panel 3 API and resource hardening

- Audited the DarkOneJSP3 JScript Panel 3 tree against the supplied JSP3 3.8.5
  documentation and API reference, then added permanent validator guards for
  host/API mix-ups and legacy calls.
- Hardened JS Playlist native-image lifetime management. Recreated top-bar,
  header, scrollbar, playlist-manager and settings images now dispose the prior
  `IJSImage` resources before replacement, with current UI images also released
  explicitly during script unload.
- Applied the same replacement/disposal discipline to the shared Smooth scrollbar
  implementation and added explicit scrollbar-image cleanup on sample unload.
- Fixed five temporary `IMetadbHandleList` lifetime paths in JS Playlist so
  selected/playlist item lists used for drag/drop, selection checks and duration
  calculation are explicitly disposed.
- Removed unreliable native-method `typeof == function` checks from selective
  JS Playlist render-cache invalidation. `GetItem()`/`Find()` are now called
  directly under exception handling, preserving selective invalidation on JSP3
  native wrappers that may report their method type as `unknown`.
- Updated Quick Search and optional-button menu disposal to follow the same
  direct native `Dispose()` pattern rather than relying on JavaScript function
  type reporting.
- Corrected the bundled DirectWrite Fonts sample callback from the invalid
  `on_fonts_changed()` name to JSP3's documented `on_font_changed()` callback.
- Added JSP3 3.x static API guards for legacy `fb.GetQueryItems()`, SMP-only
  `plman.PlaylistItemCount()`, JSplitter-only `FillSolidRect()`, invalid font
  callbacks, chained temporary playlist handle lists and native wrapper method
  type checks.
- Advanced JS Playlist to 0.6.3, Smooth Playlist Manager to 0.5.7, Quick Search
  to 0.1.17, performance helpers to 0.1.5, playlist render cache to 0.1.1,
  optional-button menu integration to 0.1.1 and the release validator to 0.10.5.

## v1.0.8 - Waveform Minibar pseudo-transparency integration

- Enabled JSplitter `SupportPseudoTransparency` for the native DOJSP3.Waveform
  child so Waveform Minibar's own Transparent background option correctly reveals
  the resolved DOJSP3.DisplayStack backing instead of falling back to black.
- Preserved the existing Display/Waveform Host background modes and synchronised
  Bottom-area colour propagation; pseudo-transparency is a child-host opt-in and
  does not alter Waveform Minibar's played/unplayed waveform colours.
- Added installation guidance for the Waveform Minibar component preferences that
  are not carried by the bundled FCL, including the transparent background, border,
  playback blanking and reference custom-colour settings used by DarkOneJSP3.
- Replaced the former troubleshooting/configuration guidance that recommended
  disabling native transparency and manually matching background swatches.
- Added runtime/static regression coverage for the Waveform child pseudo-
  transparency opt-in and advanced the release validator to 0.10.4.

## v1.0.7 - Synchronised Bottom-area colour commits

- Reworked Bottom area background and side-divider updates into one coordinated
  visual commit so the participating JSP3 and JSplitter hosts switch colour in
  the same visual update instead of exposing a staggered component-by-component
  transition.
- Added a shared absolute apply timestamp with a 50 ms coordination window. The
  colour change remains an immediate switch rather than a fade animation.
- Added a short-lived `js_data\darkonejsp3.bottom-area-command.txt` commit marker.
  Bottom Controls uses a lightweight 25 ms existence check for active commits,
  while the established 100 ms canonical state bridge remains the startup and
  recovery path.
- Hardened the canonical state fallback so it cannot expose a newer colour while
  a coordinated commit is pending, and made rapid successive selections supersede
  older pending commits rather than briefly painting intermediate choices.
- Extended the same coordinated apply path to Quick Search when its background
  inherits the Bottom area and to Display/Waveform when Host background is
  Automatic - Bottom area background.
- Added package-hygiene coverage for the generated commit file and expanded runtime
  regression tests for timing, rapid supersession, inherited consumers and fallback
  behaviour.
- Advanced Quick Search to 0.1.16, the shared JSplitter protocol module to 0.2.2,
  Bottom area appearance to 0.2.14 and the release validator to 0.10.3.

## v1.0.6 - Layout/Spectrum view controls and shared Quick Search backgrounds

- Added persistent DarkOneJSP3 internal optional-button commands
  `DarkOneJSP3/Layout/Toggle` and `DarkOneJSP3/Visualiser/Toggle`. The supplied
  configuration can label these buttons LAYOUT and SPECTRUM while command style
  4 is detected/cached automatically.
- Added a standard/alternate main layout toggle. Standard keeps
  InfoStack | ArtSpectrum | Playlist; alternate hides InfoStack, moves
  ArtSpectrum to the left and gives Playlist all remaining width.
- When Spectrum is hidden in alternate layout, ArtSpectrum uses a square-leading
  width derived from the available main-area height so Album Art can remain a
  full 1:1 square instead of being constrained to the legacy third-column grid.
- Added a persistent Spectrum toggle. Art-only mode hides DOJSP3.Spectrum and
  gives DOJSP3.AlbumArt the complete ArtSpectrum host rectangle.
- Hardened main-layout transitions by hiding ArtSpectrum while its target child
  geometry and sibling bounds are applied synchronously, eliminating the
  intermediate right-edge flash seen during early test builds.
- Corrected upper-divider behaviour: standard layout always retains both side
  dividers even when Spectrum is hidden; alternate layout paints only the right
  divider between ArtSpectrum and Playlist.
- Added Album Art > Panel sizing with Fit square inside panel (default) and Fill
  panel height (crop sides). The latter keeps a 1:1 square based on panel height
  and clips its horizontal edges when the host becomes too narrow.
- Advanced Album Art - Enhanced to 0.1.2.
- Advanced Quick Search to 0.1.15 and standardised Normal background on the
  shared DarkOneJSP3 six-mode palette: Transparent / inherit parent, Black, both
  DarkOne greys, Columns UI global background and remembered Custom colour.
- Added the same shared palette to Error background while retaining its existing
  semantic dark-red Default. Transparent modes follow the live shared Bottom
  area backing state without adding another runtime poller.
- Added one-time migration from the v0.1.14 Default/Custom background properties
  and retained the separate Custom colour / Set custom colour interaction.
- Hardened the view-command bridge so malformed or expired non-empty command
  files are acknowledged instead of being reread indefinitely, and added the
  generated view-command file to package hygiene and `.gitignore` enforcement.
- Expanded runtime/static regression coverage for both view modes, divider
  visibility, transition ordering, Album Art square sizing, shared Quick Search
  background inheritance and stale view-command cleanup.
- Advanced Main Columns to 0.7.38 and the release validator to 0.10.2.

## v1.0.5 - Scripted Quick Search and release hardening

### Quick Search v0.1.14

- Added `DarkOneJSP3 - Quick Search`, a JScript Panel 3 replacement for the
  Quick Search Toolbar used by the recommended manual layout. Search execution,
  history, favourites, custom tags, result playlists and inline selection are handled
  directly by JScript Panel; a small JSplitter bridge is used only where the
  parent owns the Quick Search panel geometry.
- Added Media library, Current playlist, Current playlist (inline) and All
  playlists sources with Match all, Match any, Exact, Prefix and Extended query
  modes, including the documented modifier-key search combinations, Autosearch,
  history autocomplete and configurable Search for same entries in JS Playlist.
- Added persistent Standard results playlist, New playlist and New autoplaylist
  result modes. The Standard results playlist supports configurable native
  playlist locks; the recommended default disables adding, removing, reordering,
  replacing and renaming while still allowing the playlist itself to be deleted.
- Added responsive Automatic, 1-line and 2-line height modes with 2 lines as the
  default, configurable width, responsive or fixed font sizing, an automatic
  font base scale, a toggleable Search... placeholder and resize-safe parent
  layout that cannot overlap the controls above it.
- Added a corrected scalable vector search icon plus optional transparent
  `DarkOneJSP3\images\quicksearch.png` artwork. Custom PNG is enabled only when
  that fixed file exists; no file picker, external process or helper dependency
  is required.
- Added configurable frame, normal/error foreground and background colours,
  optional source/result status indicator and the established remembered-Custom
  colour / Set custom colour interaction model.
- Corrected caret and selection geometry to use the measured font band rather
  than the full variable-height input control, eliminated focus-loss ghost
  carets and prevented cleared search text from being restored on blur.
- Hardened auto-Extended state, inline-result invalidation, malformed persisted
  settings, custom-image disposal/reload and Standard-results lock handling.
- Corrected Extended-query and autoplaylist validation paths to use the JSP3
  3.x `IMetadbHandleList.GetQueryItems()` API instead of the removed legacy
  `fb.GetQueryItems()` call, with a validator guard against reintroduction.
- Corrected the `Append search text to new playlist name` preference so it
  applies only to New playlist/autoplaylist output; the reusable Standard target
  now always keeps its exact configured name instead of becoming `Quick Search
  [query]` and defeating reuse/lock ownership.
- Corrected zero-match Standard searches so the reusable results playlist is
  cleared and remains locked instead of retaining stale tracks from the previous
  successful search. New playlist output still avoids creating empty playlists.
- Hardened Standard-results lock ownership around the exact managed playlist,
  using its persistent GUID plus expected lock mask so target changes, reset,
  deletion and allowed renaming cannot strand a lock or claim an unrelated
  JScript Panel lock.
- Separated appearance, behaviour and complete Quick Search reset scopes.
  Scoped factory resets preserve unrelated preferences and user Tag/history/
  favourite data; the panel's explicit complete reset restores all defaults.
- Completed the advertised JS Playlist `Search for same` integration: the
  enhanced playlist now consumes Quick Search context-enabled tags only while
  the project runtime bridge is present, evaluates the selected track, and
  notifies Quick Search without adding a standalone dependency.
- Added permanent runtime/static regression coverage for result-mode persistence,
  GUID-backed lock refresh/ownership and rename cleanup, scoped reset behaviour,
  responsive defaults, the fixed-file PNG implementation and the JS Playlist
  Search-for-same bridge.

### Release integration

- Promoted `DOJSP3.QuickSearch` in the documented panel map and layout manifest
  to JScript Panel 3 using `DarkOneJSP3 - Quick Search.txt`.
- Updated layout documentation for the current maintainer-exported FCL presets:
  `DarkOneJSP3` uses the scripted Queue Viewer and scripted Quick Search, while
  `DarkOneJSP3 Native` uses the native Queue Viewer and Quick Search Toolbar.
- Retained Queue Viewer and Quick Search Toolbar in the component Requirements
  because the bundled native preset uses both native components.
- Removed JSP3-owned Quick Search font/placeholder/lock properties from the
  JSplitter reset registry; only the parent-owned layout geometry remains there.
- Added the Quick Search layout/context runtime files to package hygiene and
  `.gitignore` enforcement so generated bridge state cannot leak into a release.
- Advanced JS Playlist - Enhanced to 0.6.2 for conditional Quick Search
  Search-for-same integration.
- Advanced the release validator to 0.10.1 and added Quick Search 0.1.14 to
  build metadata and required-path validation.

## v1.0.4 - Remembered Custom colour selection and picker separation

- Separated selecting a remembered Custom colour from editing that colour with
  the native picker across bottom-area backgrounds/dividers, Display accent,
  InfoStack backing/tab colours, upper side dividers, Display/Waveform host and
  enhanced standalone JScript Panel page backgrounds.
- Selecting Custom colour now immediately reapplies the last stored custom value,
  fixing the case where switching to a fixed preset and back to Custom required
  changing an RGB/HSL value before OK would take effect.
- Added Set custom colour... as the dedicated native-picker action. Cancellation,
  picker failure and an unchanged native result remain non-destructive.
- Expanded runtime/static regression coverage for remembered-colour restoration
  without a picker call and for the separate picker-edit commands.
- Updated the bundled maintainer-exported FCL and refreshed current configuration,
  troubleshooting, validation and Wiki documentation for the new menu behaviour.

## v1.0.3 - Queue bridge and release hardening

- Acknowledged and removed processed Queue Viewer command files so the 25 ms
  JSplitter command poll no longer rereads and reparses an already-consumed
  command payload for the remainder of the session. A blank-file fallback is
  retained for hosts where `utils.RemovePath()` is unavailable.
- Added bounded retry of failed direct queue-state publication. Logical queue
  generations remain authoritative while the published generation advances
  only after a successful state write; the Queue Viewer now waits for the
  generation named by an accepted command result instead of consuming older
  bridge state.
- Expanded permanent reorder regression coverage across Move up, Move down,
  Move to top and Move to bottom with mixed playlist-backed and detached queue
  entries, including adjacent and non-adjacent multi-selection ordering.
- Restored Queue Viewer to the documented Requirements set and documented the
  default `DarkOneJSP3` scripted-queue layout together with the alternative
  `DarkOneJSP3 Native Queue` layout included in the bundled FCL.
- Adopted the maintainer's revised concise README Highlights section and aligned
  README, installation, layout, configuration and validation documentation with
  the two-layout FCL description.
- Removed the unused `clearPanelTimer()` helper, removed the unused
  `defaultValue` font-family argument and its call-site arguments, removed the
  unused queue-state `reason` argument, and corrected the root Queue Viewer
  comment to describe the scripted viewer as recommended rather than optional.
- Advanced Queue Viewer to 0.8.1, direct queue bridge to 0.2.3 and release
  validator to 0.9.3.

## v1.0.2 - Queue reorder playlist-source API correction

- Fixed the remaining Queue Viewer Move regression that caused title formatting
  to fall back to literal filenames and cleared JS Playlist `%queue_index%`
  badges after a reorder.
- Corrected the JSplitter-side playlist-source validation to use the canonical
  SMP-derived `plman.PlaylistItemCount()` API. v1.0.1 incorrectly called the
  JScript Panel-style `plman.GetPlaylistItemCount()` method in the JSplitter
  root; the caught failure therefore classified every moved queue item as
  detached and rebuilt it with `AddItemToPlaybackQueue()`.
- Retained a defensive `GetPlaylistItemCount()` fallback only for compatible
  hosts, while preferring JSplitter's real `PlaylistItemCount()` API.
- Strengthened runtime validation so the JSplitter mock exposes only
  `PlaylistItemCount()` and verifies playlist-backed entries are restored via
  `AddPlaylistItemToPlaybackQueue()` rather than the detached-handle path.
- Added a static guard preventing the incorrect API from being reintroduced in
  the playlist-source restore check.
- Advanced the direct queue bridge to 0.2.2 and release validator to 0.9.1.

## v1.0.1 - Queue reorder source-association hotfix

- Attempted to fix Move up, Move down, Move to top and Move to bottom rebuilding the
  playback queue from live `FbPlaybackQueueItem` wrappers after they had been
  invalidated by `FlushPlaybackQueue()`.
- Snapshot playlist index, playlist-item index and handle data before the
  destructive queue flush, then restore playlist-backed entries with
  `AddPlaylistItemToPlaybackQueue()` and detached entries by handle.
- Intended to preserve Queue Viewer title-format evaluation after reordering instead of
  falling back to literal filenames.
- Intended to preserve JS Playlist `%queue_index%` / queue-position badges after Queue
  Viewer reordering by retaining each entry's playlist-source association.
- Added regression coverage that deliberately invalidates live queue wrappers
  during the flush and verifies source coordinates survive the reorder.
- Advanced the direct queue-bridge module to 0.2.1.

## v1.0.0 - Writable scripted Queue Viewer milestone

- Promoted the DarkOneJSP3 scripted Queue Viewer to the recommended DOJSP3.Queue
  implementation and moved the separate native Queue Viewer component to an
  optional alternative role.
- Extended the v0.9.40 direct JSplitter queue bridge into a bidirectional,
  versioned state/command/result protocol. JScript Panel remains responsible for
  presentation and selection while DOJSP3.Root performs authoritative queue
  mutations through JSplitter.
- Added Remove item from queue, Remove selected items from queue, Clear playback
  queue, Move up, Move down, Move to top and Move to bottom commands.
- Added Delete-key removal for the active Queue Viewer selection.
- Bound every mutation command to the active bridge session and queue generation;
  stale commands are rejected instead of being applied to a changed queue.
- Addressed removals by queue position so duplicate queued occurrences can be
  removed independently.
- Reordering preserves the relative order of multi-selected rows and rebuilds
  playlist-backed or detached queue entries through their live JSplitter queue
  objects/handles.
- Kept the standalone Enhanced Sample Library Queue Viewer read-only when the
  DarkOneJSP3 JSplitter bridge is unavailable, preserving its incremental
  `%queue_indexes%` fallback scanner and source-navigation commands.
- Revised README, installation, panel-map, configuration, troubleshooting and
  validation documentation around the scripted Queue Viewer as the default
  recommended setup; the native Queue Viewer component is no longer a required
  dependency.
- Expanded validation for writable state capabilities, command serialisation,
  duplicate-safe removal, multi-remove, clear, reorder, stale-generation
  rejection, detached entries and standalone read-only behaviour.
- Advanced Queue Viewer to 0.8.0, queue bridge to 0.2.0 and the release validator
  to 0.9.0.

## v0.9.40 - Direct scripted Queue Viewer bridge

- Added a project-only file-backed queue bridge owned by DOJSP3.Root. JSplitter
  now enumerates the playback queue directly with `plman.GetPlaybackQueueContents()`
  and publishes only the current queue entries to
  `js_data\darkonejsp3.queue-state.json`.
- Changed the DarkOneJSP3 scripted Queue Viewer to consume bridge generations
  instead of scanning every playlist row on initial display or normal queue
  changes. Short generation retries handle callback ordering without launching
  a fallback scan prematurely.
- Preserved queued handles whose source playlist no longer exists; they remain
  visible while source-navigation commands are disabled safely.
- Kept the standalone Enhanced Sample Library independent from DarkOneJSP3. Its
  Queue Viewer continues to use the v0.9.39 incremental `%queue_indexes%`
  fallback and targeted refresh implementation.
- Added `%queue_total%` early termination to fallback discovery. Non-empty scans
  stop as soon as every queue position has been found; empty queues still
  require complete fallback discovery.
- Added root refreshes for queue changes and playlist topology/item changes so
  cached source positions remain current.
- Added runtime coverage for bridge startup publication, direct consumption,
  queue-change generation races, detached queue items, zero `%queue_indexes%`
  evaluation in bridge mode and fallback early termination.
- Advanced Queue Viewer to 0.7.0, startup controller to 0.7.37 and the release
  validator to 0.8.0.

## v0.9.39 - Scripted Queue Viewer scan optimisation

- Added targeted queue refreshes for user removals and playback advance. These
  common callbacks now reevaluate only the unique source locations already
  represented by the queue instead of rescanning every item in every playlist.
- Kept complete discovery scans for the initial display, user-added entries,
  manual re-scan and recovery from stale playlist/source caches.
- Removed redundant `GetPlaylistItems()` allocation from the full scan path;
  scans now use one item-count snapshot per playlist with direct
  `EvalPlaylistItem()` evaluation.
- Reduced the incremental scan yield from 5 ms to 1 ms while retaining the
  existing 5 ms work budget and batched elapsed-time checks.
- Prioritised playlists containing previous queue sources, followed by the
  active playlist and then remaining playlists.
- Published discovered queue rows progressively at playlist boundaries so the
  viewer becomes useful before a large full scan has completed.
- Added playlist topology snapshots and queued-source identity checks. Stale
  locations and playlists changed during a scan automatically fall back to a
  new complete discovery scan.
- Added runtime coverage for duplicate queue entries, targeted removals,
  playback advance, user-added discovery, scan prioritisation, progressive
  publishing, stale-source fallback and absence of full-scan handle lists.
- Advanced Queue Viewer to 0.6.3 and the release validator to 0.7.9.

## v0.9.38 - Stopped-volume display label fix

- Fixed TIME or TIME REMAINING lighting up alongside VOLUME when the
  volume changed while playback was stopped.
- Bound the time label exclusively to the existing playback-state colour;
  only VOLUME now receives the temporary volume-change highlight while
  stopped. Playing-state behaviour remains unchanged.
- Added runtime coverage for TIME, TIME REMAINING and VOLUME in stopped and
  playing volume-change states, plus a static guard against reintroducing
  the shared highlight expression.
- Advanced Display to 3.0.32 and the release validator to 0.7.8.

## v0.9.37 - Custom colour release hardening

- Wrapped the complete DarkOne Tools popup lifecycle in `try/finally`, ensuring
  every native menu is disposed exactly once after selection, cancellation or
  picker failure.
- Consolidated Bottom area background and Bottom area side divider commands
  through one dispatch path instead of maintaining separate Custom and fixed
  colour routes.
- Added an end-to-end runtime test that constructs the real DarkOne Tools menu
  hierarchy, returns the live Custom command IDs, invokes the native picker,
  persists the selected state and verifies popup disposal.
- Added explicit cancellation and picker-failure tests. An unchanged native
  result is treated as cancellation so the previous mode and colour remain
  intact.
- Hardened native picker return validation to accept only finite integer colours
  inside the supported signed/unsigned 32-bit range.
- Added contextual console diagnostics to the shared JScript Panel and
  JSplitter picker helpers instead of silently swallowing native exceptions.
- Current left and right Control Panel entries now import the canonical shared
  colour helper directly; legacy saved entries retain a compatible validated
  fallback in `Config_Global_Script.js`.
- Advanced Control Left to 3.0.27, Control Right to 3.0.32, Display to 3.0.31,
  shared colour helpers to 0.1.4, bottom-area appearance to 0.2.12 and the
  release validator to 0.7.7.

## v0.9.36 - Signed native colour-picker hotfix

- Fixed Bottom area background and Bottom area side divider Custom colour
  commands reaching the native picker but failing with `Overflow`.
- Converted opaque ARGB values to signed 32-bit integers only at the native
  `utils.ColourPicker` boundary. For example, stored `0xFF000000` /
  `4278190080` is passed to JScript Panel as `-16777216`.
- Preserved the existing opaque/unsigned colour representation used by saved
  properties, runtime-state serialisation and rendering code.
- Applied the signed conversion to the shared JScript Panel and JSplitter
  colour helpers, the standalone Enhanced Sample Library mirror and the legacy
  bottom-area picker fallback.
- Added validation that deliberately throws `Overflow` when a native picker is
  given a value outside the signed 32-bit range.
- Advanced Control Left to 3.0.26, Control Right to 3.0.31, Display to 3.0.30,
  shared colour helpers to 0.1.3, bottom-area appearance to 0.2.11 and the
  release validator to 0.7.6.

## v0.9.32-v0.9.35 - Custom colour picker investigation

Status: superseded test builds.

- Investigated native-method detection, JScript Panel picker signatures and
  nested popup-menu timing while diagnosing the bottom-area Custom colour
  commands.
- These interim builds did not resolve the live failure and are superseded by
  the signed 32-bit picker-boundary correction in v0.9.36.

## v0.9.31 - Display startup regression hotfix

- Fixed the Display panel failing during bottom-area appearance initialisation
  because Config_Global_Script.js still called the removed
  `DisplaySystem.resetRenderedImages()` composite-cache API.
- Removed the obsolete call; the optimised direct-sprite Display path now refreshes
  through its current `InitColours()` and `setColours()` methods only.
- Corrected the bottom-area runtime test so it no longer supplies a mock method
  that does not exist on the real DisplaySystem implementation.
- Added static API validation that compares every `display_system` method called by
  Config_Global_Script.js with methods actually exported by Object_DisplaySystem.js.
- Advanced Display to 3.0.25, shared bottom-area appearance to 0.2.6 and the
  release validator to 0.7.1.

## v0.9.30 - Rendering performance and allocation optimisation

- Cached JS Playlist selection and playback state outside the row paint path,
  removing native playlist-manager calls from every visible-row draw and mouse
  move.
- Reused JS Playlist visible-row objects during sequential scrolling and cached
  resolved column geometry until the header layout, row height or rating width
  changes. Group-header right-field measurements are now retained until their
  fonts change.
- Reused existing control-panel TextButton and VolumeKnob instances during
  window resizing, added geometry-update methods and cached unchanged control
  fonts. Style/property changes still rebuild resources deliberately.
- Replaced mutable Dot Matrix number/time/bitrate image rebuilding with direct
  source-rectangle draws from cached Direct2D sprite sheets. Display fonts and
  value-label measurements are now recreated only when their effective key
  changes.
- Changed Queue Viewer visible-row selection checks to a constant-time lookup
  and reduced large source scans to 5 ms work slices with a 5 ms yield and
  batched elapsed-time checks.
- Cached the InfoStack visible tabs, labels, rectangles, resolved background and
  inactive accent colour, and reused the tab font when its effective size is
  unchanged.
- Removed Playlist Manager PlaylistCount reads from its paint path in favour of
  the callback-maintained snapshot.
- Deferred Album Art blur generation until a blur-using layout actually paints,
  coalesced repeated demand and added cancellation/disposal for pending blur
  sources and timers.
- Expanded release validation for native-call-free playlist painting, row and
  geometry reuse, control resize reuse, direct Dot Matrix rendering, font
  caches, Queue Viewer scan budgets, InfoStack render-model caching and lazy
  Album Art blur lifecycle.
- Advanced Control Left to 3.0.21, Control Right to 3.0.26, Display to 3.0.24,
  Queue Viewer to 0.6.2, JS Playlist to 0.6.1, Playlist Manager to 0.5.6, Album
  Art to 0.1.1, InfoStack controller to 0.6.26 and the release validator to
  0.7.0.

## v0.9.29 - Release hardening and runtime efficiency

- Fixed saved non-default bottom backgrounds being dependent on a later
  `on_colours_changed()` callback. Each JScript panel now resolves and applies
  the persisted background unconditionally before its first paint.
- Added a one-time bottom-area initialisation guard, preventing repeated resize
  callbacks from rereading the runtime state file or querying peer panels.
- Split shared bottom-area state changes into background and divider changes.
  Divider-only selections still update and persist shared menu properties but no
  longer rebuild control buttons, volume colours, Display colour caches or
  rendered Display images in the three JScript panels.
- Moved `DarkOneJSP3.DisplayWaveform.HideWhenStopped` from appearance reset
  defaults to behaviour defaults, alongside the new-track reveal delay.
- Kept visible bottom-area colour synchronisation at 100 ms while reducing the
  factory-reset command check to 500 ms through the same single host timer.
- Acknowledged processed factory-reset commands by removing the short-lived
  command file, with an empty-file fallback for hosts where removal is
  unavailable.
- Removed the obsolete JScript state-file sync function and snapshot state left
  over from the retired continuous-polling implementation.
- Fixed Album Art script unload explicitly disposing active normal and blurred
  Direct2D bitmaps in addition to cancelling pending wheel work.
- Expanded validation for first-paint persistence, one-time initialisation,
  divider-only efficiency, split waveform reset scopes, 100/500 ms bridge
  cadence, reset-command acknowledgement and Album Art bitmap disposal.
- Advanced Control Left to 3.0.20, Control Right to 3.0.25, Display to 3.0.23,
  shared bottom-area appearance to 0.2.5 and the release validator to 0.6.5.

## v0.9.28 - Bottom-area fixed-mode regression correction

- Fixed DarkOne grey in the three bottom JScript panels resolving to the
  inherited `#181818` fallback instead of its intended `#202020` colour.
- Added an explicit `DARKONE_BOTTOM_MODE_DARKONE` branch to the shared JScript
  background resolver, so only Transparent / inherit parent reaches the
  resolved DarkOne dark grey fallback.
- Restored consistent Black, DarkOne grey, DarkOne dark grey, Columns UI and
  Custom backgrounds across the bottom JScript panels, Bottom Controls host and
  Automatic Display/Waveform host while preserving v0.9.27 transparent
  inheritance.
- Expanded runtime validation to compare all six shared background modes across
  both component hosts and the Automatic Display/Waveform consumer.
- Advanced Control Left to 3.0.19, Control Right to 3.0.24, Display to 3.0.22,
  shared bottom-area appearance to 0.2.4 and the release validator to 0.6.4.

## v0.9.27 - Uniform bottom-area inherited background

- Changed Bottom area background > Transparent / inherit parent from literal
  no-paint behaviour to a resolved DarkOne dark grey parent tone (`#181818`,
  `DOJSP3.colours.separator`) across all three JScript panels and both nested
  JSplitter hosts.
- Fixed the lower-left Quick Search region, centre Display/Waveform gaps and
  right control panel exposing different native component backings when the
  shared background was transparent.
- Updated Display cached rendering to use the same resolved background, removing
  `#202020` rectangles around track information and inactive display elements.
- Preserved Transparent side-divider behaviour: the divider strips stop painting
  and reveal the now-uniform resolved bottom background.
- Preserved every saved mode value and all fixed Black, DarkOne grey, DarkOne
  dark grey, Columns UI and Custom colour choices.
- Added runtime validation requiring the JScript panels, Bottom Controls host and
  Automatic/Transparent Display/Waveform host to resolve inherited background to
  `#181818` and paint their complete surfaces.
- Advanced Control Left to 3.0.18, Control Right to 3.0.23, Display to 3.0.21,
  shared bottom-area appearance to 0.2.3 and the release validator to 0.6.3.

## v0.9.26 - Automatic Display/Waveform host background

- Added `Automatic - Bottom area background` to the Display/Waveform Host
  background menu and made it the default for new properties and appearance
  resets.
- Automatic mode follows the effective shared Bottom area background across
  Black, both DarkOne greys, Columns UI global background, Custom and
  Transparent modes.
- Preserved every existing fixed Host background mode and its numeric property
  value, so explicitly stored selections continue to behave unchanged.
- Kept Bottom Controls as the sole 100 ms runtime-file poller. It now relays
  changed bottom-area state within the JSplitter notification domain, while
  Display/Waveform reads the runtime state once during initialisation and
  repaints only when Automatic is active.
- Added runtime coverage for initial state loading, state-only JSplitter relay,
  custom and Columns UI resolution, transparent inheritance, single repaint
  behaviour and reset default 6.
- Advanced shared bottom-area appearance to 0.2.2 and the release validator to
  0.6.2.

## v0.9.25 - Faster bottom-area appearance synchronisation

- Reduced the sole Bottom Controls runtime-state poll interval from 500 ms to
  100 ms, making background and side-divider colour changes appear effectively
  instantaneous across the JSplitter-owned backing and divider strips.
- Retained the single-poller architecture introduced in v0.9.24; the three
  JScript panels continue to use same-component notifications and perform no
  continuous file polling.
- Updated runtime validation to require the 100 ms host interval and prevent
  the slower value from being reintroduced.
- Advanced bottom-area appearance to 0.2.1 and the release validator to 0.6.1.

## v0.9.24 - Cross-host reset and runtime-state hardening

- Added a short-lived factory-reset command bridge at
  `js_data\darkonejsp3.reset-command.txt`. The Bottom Controls JSplitter
  consumes the command and rebroadcasts the established reset notification
  inside the JSplitter host domain, so JScript Panel and JSplitter-owned
  settings reset together.
- Added command IDs, a 30-second validity window and last-command tracking so a
  reset command is processed once and stale commands are ignored.
- Fixed bottom-area factory reset explicitly restoring the shared DarkOne grey
  background and DarkOne dark grey divider defaults in the JScript panels.
- Moved persistent bottom-area runtime state out of the maintained source tree
  to `js_data\darkonejsp3.bottom-area-state.txt`; v0.9.22/v0.9.23 state under
  `DarkOneJSP3\shared` is migrated automatically.
- Reduced continuous state polling from four readers at 250 ms to one Bottom
  Controls reader at 500 ms. The three JScript panels now read once during
  initialisation and use their same-component notification fast path.
- Fixed duplicate bottom-area appearance application so one peer state change
  causes one property application and one visual refresh.
- Added diagnostics for both thrown write failures and `WriteTextFile` returning
  false, including the target path, plus one delayed retry for bottom-area state.
- Removed obsolete BottomArea query/set/state handling and broadcasts from the
  Bottom Controls JSplitter left over from the failed cross-component transport.
- Aligned shared colour-menu command IDs so Columns UI uses base + 4 and Custom
  colour uses base + 5 in both JScript Panel and JSplitter helpers.
- Added package validation rejecting generated state and reset-command files,
  plus `.gitignore` rules for repository-backed portable profiles.
- Added isolated-host runtime tests for reset propagation, expired-command
  rejection, one-time command handling, write failure/retry, single repaint
  behaviour, legacy-state migration and sole-host polling.
- Updated the tested JSplitter version to 4.1.12.
- Advanced Control Left to 3.0.17, Control Right to 3.0.22, Display to 3.0.20,
  shared JSplitter protocols to 0.2.1, bottom-area appearance to 0.2.0 and the
  release validator to 0.6.0.

## v0.9.23 - Bottom-area state persistence correction

- Fixed the JScript Panel bottom-area menu writer using a three-argument
  `utils.WriteTextFile` call that did not update the state file in the tested
  JScript Panel 3.8.5 environment. It now uses the canonical two-argument form
  used throughout the supplied sample library.
- Bottom-area background and divider selections now update the shared state
  file immediately, allowing the Bottom Controls JSplitter host to repaint its
  full backing, layout gaps and both divider strips.
- Fixed selected colours reverting to their previous values after restarting
  foobar2000 because the stale shared state file was being reloaded.
- Added a console diagnostic if the shared state file cannot be written.
- Strengthened isolated-host runtime validation so bottom-area persistence must
  use the canonical two-argument writer call.
- Added static validation preventing the failed three-argument form from being
  reintroduced.
- Advanced Control Left to 3.0.16, Control Right to 3.0.21, Display to 3.0.19,
  bottom-area appearance to 0.1.2 and the release validator to 0.5.2.

## v0.9.22 - Bottom-area synchronisation hotfix

- Fixed the v0.9.21 bottom-area settings only changing the JScript panel where
  the menu was opened.
- Replaced the invalid assumption that JScript Panel 3 and JSplitter share one
  NotifyOthers transport with a runtime-generated UTF-8 state file used by both
  component hosts.
- Added 250 ms change-only polling in all three JScript panels and the Bottom
  Controls JSplitter, while retaining same-component notifications as a fast
  path.
- Fixed the Bottom area side divider colour menu having no visible effect by
  synchronising the host-owned divider state with the panel menus.
- Fixed the lower section beneath the left control panel and the narrow exposed
  strips beside the dividers remaining DarkOne grey by repainting the complete
  Bottom Controls host backing.
- Preserved DarkOne grey (#202020) and DarkOne dark grey (#181818) as the
  background and divider defaults, with the Quick Search frame unchanged.
- Added isolated-host runtime tests proving that background and divider changes
  reach both JScript peers and the JSplitter host without cross-component
  notifications.
- Advanced Control Left to 3.0.15, Control Right to 3.0.20, Display to 3.0.18,
  bottom-area appearance to 0.1.1 and the release validator to 0.5.1.

## v0.9.21 - Shared bottom-area appearance

- Added one shared Bottom area background menu under DarkOne Tools >
  Appearance for the left controls, right controls, centre display and Bottom
  Controls JSplitter backing.
- Added Transparent, Black, DarkOne grey, DarkOne dark grey, Columns UI global
  background and Custom colour modes, with DarkOne grey retained as the
  default.
- Added one shared Bottom area side divider colour menu controlling both lower
  vertical divider strips, with the same palette and DarkOne dark grey retained
  as the default.
- Added a versioned BottomArea query/set/state protocol so the Bottom Controls
  host owns and synchronises the shared state across all three JScript panels,
  including older saved entries that continue importing Config_Global_Script.js.
- Columns UI background changes repaint the host and all child panels live;
  transparent modes stop painting the relevant backing or divider layer.
- Added coordinated appearance-reset defaults for the Bottom Controls owner.
- Advanced Control Left to 3.0.14, Control Right to 3.0.19, Display to 3.0.17,
  shared JSplitter protocols to 0.2.0 and the release validator to 0.5.0.

## v0.9.20 - Album Art wheel responsiveness

- Added an 80 ms trailing debounce when cycling default Album Art types with
  the mouse wheel, so rapid wheel bursts decode and convert only the final
  selected image instead of every intermediate front/back/disc/icon/artist ID.
- Defers the saved `2K3.ARTREADER.ID` property write until the wheel selection
  settles, avoiding repeated synchronous property updates during a burst.
- Preserves immediate artwork switching for keyboard arrow navigation and
  context-menu selection.
- Cancels pending wheel work when metadata changes or an Album Art-hosting
  sample unloads, preventing stale selections from being applied to a new track
  or reloaded panel.
- Avoids an unnecessary reload when a wheel burst completes a full cycle and
  returns to the artwork type already being displayed.
- Added deterministic runtime validation for wheel coalescing, final-ID
  persistence, immediate keyboard selection, metadata cancellation, no-op full
  cycles and unload cleanup.
- Identified the upgraded entry as Album Art - Enhanced v0.1.0 and advanced the
  release validator to 0.4.9.

## v0.9.19 - Enhanced Sample Library documentation

- Added a dedicated Enhanced Sample Library section to the repository README.
- Explained the standalone sample architecture, preserved compatibility contract
  and benefits for other foobar2000 themes.
- Added direct README links to `DarkOneJSP3/docs/ENHANCED_SAMPLES.md` from the
  new section, installation guidance and documentation index.
- Added release validation requiring the README section and documentation link
  to remain present and point to the distributed guide.
- Advanced the release validator to 0.4.8.

## v0.9.18 - Standalone compatibility hardening

- Fixed factory reset for saved pre-v0.9.17 sample entries. The legacy
  `darkonejsp3_reset.js` filename is now a generated, self-contained adapter
  containing the canonical sample defaults and neutral reset bridge.
- Added runtime coverage for all eight migrated sample reset roles using the
  exact old import arrangement: project defaults followed by the legacy bridge.
- Rejects malformed reset scopes and unknown roles across standalone, project
  JScript Panel and JSplitter receivers without changing properties or reloading.
- Loads canonical performance and UI-cadence helpers before `helpers.txt` in
  current playlist and DarkOneJSP3 panel entries, leaving the embedded block as
  a true fallback for older saved entries.
- Removed redundant `darkone_network.js` imports from four current metadata
  entries because `common.js` already supplies the guarded coordinator.
- Calls the native profiler `Reset` method directly through `try/catch`, matching
  the existing COM-safe treatment of `CreateProfiler`, `CreateBitmap` and
  `Dispose`.
- Expanded static and runtime validation for import ordering, redundant network
  imports, generated legacy-adapter synchronisation, invalid reset inputs and
  direct profiler reset calls.
- Advanced performance helpers to 0.1.4, the sample reset bridge and legacy
  compatibility layer to 0.1.1, and the release validator to 0.4.7.

## v0.9.17 - Standalone enhanced-sample compatibility

- Removed every hard `%fb2k_profile_path%DarkOneJSP3` dependency from the
  enhanced top-level JScript Panel sample entries.
- Added component-local shared colour, performance, UI-cadence and sample-reset
  utilities under `samples\shared`.
- Split sample-owned factory defaults from the DarkOneJSP3 theme reset registry,
  while preserving all existing property names and saved settings.
- Added the neutral `JSP3Enhanced.Reset.Properties` protocol and retained the
  legacy `DarkOneJSP3.Reset.Properties` notification and reset-helper aliases.
- Retained `darkonejsp3_reset.js` as the legacy bridge filename. v0.9.18
  subsequently made it a self-contained generated adapter for saved entries.
- Added guarded performance and UI-cadence fallbacks to the established
  `helpers.txt` import so older saved JS Playlist and Smooth Playlist Manager
  entry scripts remain compatible with the upgraded internal modules.
- Generalised the optional page-background opt-in to
  `enhanced_page_background`, retaining `darkonejsp3_page_background` as an
  alias and preserving the existing property keys.
- Fixed generic `_panel` object-menu dispatch so it no longer evaluates the
  optional colour helper when that helper was not imported.
- Neutralised principal sample names and enhanced scrolling/default menu labels
  without changing filenames, constructors or internal module paths.
- Expanded compatibility-mirror tooling to keep the standalone shared helpers,
  project mirrors, reset bridges and helpers.txt fallback block synchronised.
- Added component-only staging validation, legacy-entry compatibility checks
  and standalone sample documentation.
- Advanced Queue Viewer to 0.6.1, Album Notes to 0.6.8, MusicBrainz to 0.6.4,
  JS Playlist to 0.6.0, Playlist Manager to 0.5.5, page-background support to
  0.1.3 and the release validator to 0.4.6.

## v0.9.16 - JS Playlist inline-rating viewport preservation

- Fixed JS Playlist jumping back to the previously focused or selected track
  immediately after clicking a rating star on another visible row.
- Metadata-only playlist refreshes now retain the current row offset instead of
  allowing the handle-list rebuild to recentre the viewport on the focused item.
- The preserved offset is clamped safely when a metadata edit also changes group
  structure or reduces the total number of visible rows.
- Selection and keyboard focus remain unchanged when a rating is edited.
- Added validation requiring the metadata-refresh callback to use the
  viewport-preserving path and rejecting the previous recentering call.
- Advanced JS Playlist to 0.5.9 and validator to 0.4.5.

## v0.9.15 - Immediate volume-knob release state

- Decoupled the volume knob's active indicator from the trailing three-second
  volume-change display state.
- The knob now uses its actual mouse-held drag state: it highlights immediately
  on button-down and returns to its inactive colour immediately on button-up.
- Retained the Centre Display's independent three-second volume readout after a
  volume change.
- Removed the obsolete Control Right volume-change deadline and its redundant
  repaint work.
- Added validation preventing the delayed knob-selection state from returning.
- Advanced Control Right to 3.0.18-jsp3-3.8.5 and validator to 0.4.4.

## v0.9.14 - Dot Matrix image inheritance hotfix

- Fixed a Display runtime error where NumImage, TimeImage and BitrateImage
  initialised BaseImage state but did not inherit its prototype methods.
- Restored reset(), commitBitmap(), dispose(), paint() and isDrawDigit() for all
  mutable Dot Matrix value-image classes.
- Added static and runtime validation that instantiates every Dot Matrix image
  class and exercises its inherited lifecycle and digit-comparison behaviour.
- Advanced Display to 3.0.16-jsp3-3.8.5 and validator to 0.4.3.

## v0.9.13 - Volume scheduler cleanup hotfix

- Fixed a Control Right runtime error caused by calling unsupported `stop()`
  methods on the shared repaint scheduler.
- Replaced all volume-knob preview scheduler cleanup calls with the scheduler's
  supported `cancel()` method.
- Added validation preventing the incorrect scheduler method from returning and
  confirming both repaint and volume-write schedulers are cancelled on disposal.
- Advanced Control Right to 3.0.17-jsp3-3.8.5 and validator to 0.4.2.

## v0.9.12 - Manual scroll cadence and protected volume writes

- Removed best-effort screen-refresh detection from JS Playlist and Smooth
  Playlist Manager because Windows/JScript Panel does not provide a reliable
  active-panel monitor refresh rate across supported systems.
- Restored explicit 8, 10, 12 and 16 ms choices as the primary refresh controls.
- Retained custom intervals of 7-40 ms for JS Playlist and 8-40 ms for Playlist
  Manager.
- Existing screen-refresh Automatic properties are ignored; factory reset now
  restores the explicit 8 ms interval.
- Kept Automatic volume-knob preview cadence, following the fastest live
  playlist interval with a 16 ms fallback.
- Decoupled the visual knob preview from fb.Volume writes: the preview may render
  at 8/10/12/16 ms, while actual volume writes retain a protected minimum 16 ms
  cadence to prevent Enhanced Spectrum Analyser stalls.
- Added local drag-preview rendering so an 8 ms knob remains visually smooth
  without increasing global volume-change callback frequency.
- Advanced Control Right to 3.0.16-jsp3-3.8.5, JS Playlist to 0.5.8, Playlist
  Manager to 0.5.4, UI cadence helper to 0.1.1 and validator to 0.4.1.

## v0.9.11 - Automatic display-aware smooth scrolling

- Added Automatic refresh modes to JS Playlist and Smooth Playlist Manager.
- Automatic performs best-effort Windows refresh-rate detection through
  Win32_VideoController.CurrentRefreshRate and maps the highest valid reported
  rate to the nearest supported 8, 10, 12 or 16 ms UI cadence.
- Added Set custom refresh interval... to Playlist Manager with an 8-40 ms
  range, matching the existing JS Playlist custom control where practical.
- Preserved fixed 8, 10, 12 and 16 ms overrides for mixed-refresh displays,
  demanding visualisers and systems where Windows does not report a usable
  refresh rate.
- Automatic falls back to the last manual interval when detection is
  unavailable and re-checks the reported rate whenever the settings menu opens.
- Existing stored manual intervals remain manual until Automatic is selected;
  new or factory-reset configurations default to Automatic.
- The adaptive volume-drag cadence automatically follows the resolved live
  intervals announced by both panels.
- Added shared display-refresh helper 0.1.0 and validation for WMI detection,
  refresh-to-cadence mapping, fallback behaviour, manual overrides and menus.
- Advanced JS Playlist to 0.5.7, Playlist Manager to 0.5.3 and the release
  validator to 0.4.0.

## v0.9.10 - Adaptive volume-drag refresh cadence

- Added a shared UI-cadence protocol through which JS Playlist and Smooth
  Playlist Manager announce their current live refresh intervals.
- Added a Volume drag refresh rate submenu to the volume-knob context menu with
  Automatic, 8 ms, 10 ms, 12 ms and 16 ms choices.
- Automatic is the default and follows the fastest reported playlist cadence,
  with an 8 ms minimum and safe 16 ms fallback when no source has reported.
- Manual choices override both playlist settings for users who prefer a lower
  volume-event frequency with demanding native visualisers or older systems.
- Synchronised coalesced volume writes, volume-knob repainting and Centre Display
  volume repainting to the same resolved cadence.
- Added query/state handshakes so panels loaded or reloaded in any order converge
  on the current cadence, and unavailable source panels are removed cleanly.
- Added coordinated factory-reset coverage for the Automatic mode.
- Added runtime and static validation for source announcements, fastest-source
  resolution, manual override, fallback behaviour and menu mappings.
- Advanced Control Right and Display to 3.0.15-jsp3-3.8.5, JS Playlist to 0.5.6,
  Playlist Manager to 0.5.2, performance helpers to 0.1.3 and the release
  validator to 0.3.9.

## v0.9.9 - Volume-drag visualiser responsiveness

- Coalesced volume-knob writes to a maximum 16 ms cadence instead of assigning
  a new floating-point volume value for every raw mouse-move callback.
- Preserved immediate first response and flushes the exact final value on mouse
  release, while reducing global on_volume_change event pressure during drags.
- Replaced repeated clear-and-recreate three-second timers in Control Right and
  the Centre Display with trailing-deadline timers that extend without timer
  churn.
- Coalesced knob and Display repaint requests while volume is changing.
- Removed the Dot Matrix Display's per-change off-screen VolumeImage bitmap
  creation and now renders the current volume directly from the cached matrix
  sprite bitmap.
- Reduces main UI message-loop and Direct2D resource pressure so the native
  Enhanced Spectrum Analyser can continue updating smoothly during rapid volume
  dragging.
- Added runtime tests for value coalescing, exact final-value flushing and
  trailing-deadline extension, plus static regression checks for the volume
  rendering path.
- Advanced Control Right and Display to 3.0.14-jsp3-3.8.5, the performance
  helper to 0.1.2 and the release validator to 0.3.8.

## v0.9.8 - Standard-installation path documentation

- Added explicit installation guidance for standard, non-portable foobar2000
  v2 installations using %APPDATA%\foobar2000-v2\profile.
- Documented the resolved AppData\Roaming location and the complete
  DarkOneJSP3 and foo_jscript_panel3 sample destinations.
- Clarified that both top-level package folders must be merged into the active
  profile and should not be copied beside foobar2000.exe for a normal installed
  setup.
- Retained the two supported portable layouts: installation-root profiles and
  installations using a profile subfolder.
- Updated README.md and INSTALLATION.md without changing runtime scripts or
  the maintainer-managed DarkOneJSP3.fcl.

## v0.9.7 - Dot Matrix display-style rendering hotfix

- Fixed switching the Centre Display from Plain Font to Dot Matrix leaving the
  dot-matrix values unchanged or blank after the Direct2D bitmap optimisation.
- Separated immutable panel rendering from mutable off-screen sprite
  composition: panel painting continues to use cached IJSBitmap resources,
  while generated number, time, bitrate and volume images compose glyphs from
  IJSImage sources through DrawImage.
- Added a single validated display-style setter that updates the saved property,
  rebuilds style-specific render images, refreshes formatted values and repaints
  immediately.
- Preserved display accent colours, status-icon bitmap rendering and the v0.9.x
  performance improvements.
- Added validation coverage for display-style switching and the required split
  between off-screen IJSImage composition and final IJSBitmap painting.
- Advanced the Display Panel to 3.0.13-jsp3-3.8.5 and the release validator to
  0.3.7.

## v0.9.6 - JS Playlist scrollbar-drag interpolation correction

- Replaced the input-driven one-shot scrollbar-drag throttle with a dedicated
  demand-driven frame loop that follows the latest cursor-derived target.
- Fixed 8 ms and 16 ms dragging appearing identical when JScript Panel mouse
  movement callbacks arrived at approximately 16 ms intervals. The drag loop
  now renders genuine intermediate positions between those callbacks.
- Added time-based interpolation so response speed remains consistent across
  refresh rates: 8 ms produces more frames while 16 ms reaches the same
  position over the same elapsed time with fewer frames.
- Preserved row-snapped dragging by rendering snapped positions when that option
  is enabled; free-position dragging retains continuous pixel offsets.
- Flushes the exact cursor-derived destination on mouse release, while disabling
  smooth scrolling restores immediate input-driven dragging.
- Added runtime coverage that simulates 16 ms mouse-input callbacks and verifies
  two distinct 8 ms frames versus one 16 ms frame, equal elapsed-time response,
  exact final snapping and the direct non-smooth path.
- Advanced JS Playlist to 0.5.5 and the release validator to 0.3.6.

## v0.9.5 - JS Playlist scrollbar-drag cadence hotfix

- Fixed row-snapped scrollbar dragging applying the selected refresh interval
  twice: once before rebuilding visible rows and again through full_repaint().
  An 8 ms selection could therefore present at approximately 16 ms.
- Separated scrollbar-drag repaint throttling from the mouse-wheel throttle
  timer so the two input paths cannot block or delay one another.
- Added a dedicated single-stage drag-frame scheduler shared by snapped-row and
  free-position scrollbar dragging. It rebuilds rows when required and paints
  directly after exactly one selected interval.
- Flushes the final drag position immediately on mouse release and preserves a
  pending repaint safely while the panel is hidden.
- Preserved demand-driven idle behaviour, wheel scrolling, saved settings,
  scrollbar snapping and live refresh-rate changes.
- Added validator coverage for drag scheduling, coalescing, cancellation, final
  flushing, selected-delay use and removal of the old double-delay path.
- Advanced JS Playlist to 0.5.4 and the release validator to 0.3.5.

## v0.9.4 - JS Playlist frame-loop timing correction

- Replaced JS Playlist's remaining raw SetInterval smooth-scroll timers with
  the same demand-driven recursive frame-loop helper used by Smooth Playlist
  Manager.
- Fixed 8 ms and 16 ms choices potentially collapsing to the same effective
  cadence when native interval callbacks were coalesced by the host/runtime.
- Routed snapped-row and free-wheel scrolling through one interval-aware
  update-and-paint cycle, with the selected refresh value read before every
  frame is scheduled.
- Animation frames now repaint directly after their position update instead of
  passing through a second timer, while ordinary non-animation repaints remain
  coalesced and demand-driven.
- Preserved live rate changes, hidden-panel throttling, idle shutdown, saved
  properties, smoothness settings and both wheel-scrolling modes.
- Added validator coverage that rejects raw JS Playlist scroll intervals and
  exercises the shared frame-loop start, reschedule, update, repaint and stop
  paths.
- Advanced JS Playlist to 0.5.3 and the release validator to 0.3.4.

## v0.9.3 - JS Playlist repaint-cadence hotfix

- Fixed JS Playlist smooth-scroll refresh choices being visually bypassed by
  the demand-driven repaint scheduler requesting every repaint after a fixed
  1 ms delay.
- Restored the intended behaviour where general/input repaint requests use the
  selected 8, 10, 12, 16 ms or custom interval instead of bypassing it.
- Animation ticks remain interval-governed and request only a coalesced immediate
  paint after each completed tick, preserving responsive frame presentation
  without creating extra animation frames.
- Retained demand-driven idle behaviour: no permanent high-frequency repaint
  timer has been reintroduced.
- Preserved immediate live rate changes and active snapped-row/free-scroll timer
  rescheduling from the previous hotfix.
- Added validator coverage that executes the real full_repaint function and
  rejects any fixed-delay repaint bypass.
- Advanced JS Playlist to 0.5.2 and the release validator to 0.3.3.

## v0.9.2 - Smooth-scroll refresh-rate hotfix

- Fixed Smooth Playlist Manager refresh-rate choices so the live
  ppt.refreshRate value is updated immediately instead of relying on a panel
  reload. The active demand-driven frame loop is now rescheduled in place.
- Fixed JS Playlist refresh-rate changes so active snapped-row and free-scroll
  animation timers are rebuilt with the newly selected interval without
  resetting their current positions or targets.
- Routed preset, custom and factory-default playlist refresh choices through a
  single validated setter, preserving the existing 7-40 ms range and saved
  property name.
- Added documentation clarifying that both panels apply refresh-rate changes
  immediately while retaining demand-driven idle behaviour.
- Added validator coverage for live rate updates, active timer rescheduling and
  dynamic frame-loop delay changes.
- Advanced JS Playlist and Smooth Playlist Manager to 0.5.1 and the release
  validator to 0.3.2.

## v0.9.1 - JScript native-method compatibility hotfix

- Fixed immediate Type mismatch errors in JS Playlist cover rendering and the
  centre Display status-icon renderer introduced by the v0.9.0 bitmap path.
- Corrected the shared performance helper so native JScript Panel COM methods
  are called directly inside try/catch instead of requiring typeof ==
  "function"; JScript can report valid native methods as "unknown".
- Covered CreateBitmap, LoadBitmap, LoadImage, Dispose and CreateProfiler with
  the corrected native-call handling.
- Added validator guards preventing typeof checks from being reintroduced for
  these native methods, plus runtime coverage for bitmap fallback, disposal and
  profiler creation.
- Advanced performance_utils.js to 0.1.1 and the release validator to 0.3.1.
- Preserved all optimisation settings, render-cache behaviour and saved
  properties from v0.9.0.

## v0.9.0 - Rendering and playlist performance optimisation

- Replaced the permanent 8 ms repaint loops in JS Playlist and Smooth Playlist
  Manager with demand-driven schedulers that stop completely while idle and
  retain pending repaint work while hidden.
- Added a bounded JS Playlist row-render cache for primary/secondary title
  formatting and Last.fm loved state, with invalidation for playlist, affected
  metadata rows, queue, playback and column-format changes.
- Added volatile-pattern handling: playing-row values are reused within each
  playback update, clock fields refresh once per second, and static fields
  remain cached. Cross-column $puts/$get dependencies retain combined-pattern
  evaluation when needed.
- Added one-per-frame playback state snapshots and removed duplicate playlist
  selection/state queries from track painting.
- Converted playlist album art, control button sheets, display source sprites,
  tinted accent sprites and rendered Dot Matrix values to reusable Direct2D
  bitmap paths.
- Added dirty-state caching for JS Playlist column geometry and local repainting
  for focus and Playlist Manager count changes where safe.
- Cached Playlist Manager auto-playlist and lock flags instead of querying them
  for every visible row on every frame.
- Hoisted static Display labels and retained editable off-screen images only
  where glyph generation still requires drawing access.
- Added optional utils.CreateProfiler diagnostics for JS Playlist and Playlist
  Manager, disabled by default.
- Added shared performance_utils.js and jsplaylist/render_cache.js modules,
  reset defaults, documentation, manifest metadata and runtime regression tests.
- Advanced JS Playlist and Smooth Playlist Manager to 0.5.0, control panels to
  3.0.13, Display to 3.0.12 and the release validator to 0.3.0.
- Preserved existing saved properties, visual behaviour and refresh choices.

## v0.8.5 - Queue Viewer empty-space deselection

- Made an unmodified left-click in empty Queue Viewer list space clear the
  current selection.
- Preserved row selection, scrollbar-button handling and outside-panel clicks.
- Added geometry-level behavioural coverage for each click target.

## v0.8.4 - Configuration Guide formatting hardening

- Corrected missing blank lines around section and subsection headings in
  CONFIGURATION_GUIDE.md.
- Applied consistent heading spacing throughout the complete guide rather than
  patching only the two reported locations.
- Added validator coverage so Configuration Guide headings must remain separated
  from surrounding paragraphs and lists.
- Made no foobar2000 runtime changes and left DarkOneJSP3.fcl untouched.

## v0.8.3 - Complete configuration-menu documentation audit

- Audited every user-facing menu and settings surface in the supported layout
  against the current source implementation.
- Expanded the Configuration Guide with complete menu maps for Playlist
  Manager, JS Playlist and Panel Settings, InfoStack, Biography, Last.fm,
  Properties, Album Art, controls, display, waveform and the optional scripted
  Queue Viewer.
- Documented the difference between row-specific and empty-space context menus,
  including Playlist Manager, JS Playlist and information pages.
- Expanded Album Notes documentation with AllMusic recovery tools and detailed
  MusicBrainz Releases/Links controls.
- Clarified which menus belong to native components and which are owned by
  DarkOneJSP3.
- Added troubleshooting guidance for locating context menus and validator checks
  that keep principal source menu labels represented in the guide.
- Made no foobar2000 runtime changes and left DarkOneJSP3.fcl untouched.

## v0.8.2 - Queue navigation and native-editor prioritisation

- Made the native Queue Viewer component the recommended DOJSP3.Queue panel and
  restored it to the documented requirements for the complete editing
  experience.
- Repositioned the bundled JScript Panel Queue Viewer as an optional lightweight
  fallback because JScript Panel 3 does not expose playback-queue mutation
  functions for adding, removing, reordering or clearing entries.
- Added Ctrl/Shift multi-selection, Ctrl+A, Home/End, Page Up/Page Down,
  selection-aware arrow navigation, Enter activation and Escape clearing to the
  scripted viewer.
- Added source-item commands for showing or playing the playlist item, opening
  its containing folder, opening Properties and copying selected titles or file
  paths.
- Preserved scripted selections across queue re-scans where matching source
  items remain available.
- Expanded queue-viewer runtime validation and updated package metadata,
  manifest guidance and current-facing documentation.

## v0.8.1 - Post-consolidation release hardening

- Added manifest-driven validation for every scripted JSplitter controller and
  panel source, preventing incomplete layouts from passing release checks.
- Expanded required-file coverage for controller loaders, runtime wrappers,
  shared dependencies and DarkOneJSP3 bitmap assets.
- Completed data-driven build-module version checks for MusicBrainz, Playlist
  Manager, network headers and both consolidated JSplitter controllers.
- Made repository artwork links validate whenever the repository assets folder
  is present while keeping promotional artwork optional in runtime archives.
- Corrected validator reporting so the manually maintained FCL is explicitly
  excluded from the audited-file count and all validation logic.
- Clarified that the supplied scripted Queue Viewer is the default and the
  native Queue Viewer component is an optional alternative.
- Kept all foobar2000 runtime scripts and saved-setting contracts unchanged.

## v0.8.0 - Modular release-validator consolidation

- Reorganised the release validator into a thin command-line entry point and
  focused static/runtime validation modules.
- Added a shared validation context for package paths, file reading, relative
  path reporting, version state and accumulated errors.
- Moved required package paths and fixed module-version expectations into a
  data-driven expectations module.
- Preserved the existing validator command, checks, runtime smoke tests and
  zero-warning failure behaviour.
- Kept all foobar2000 runtime scripts and saved-setting contracts unchanged.
- Adopted the revised repository README as the maintained public baseline.

## v0.7.38 - InfoStack controller decomposition

- Split InfoStack-only colour state and menu handling into
  `jsplitter/info_stack_colours.js`.
- Split startup-transition and upper-divider menu state, notification handling
  and protocol adapters into `jsplitter/info_stack_bridges.js`.
- Kept tab layout, child visibility, painting, mouse interaction and the main
  context-menu flow in `03_info_stack_tabs.js`.
- Preserved every menu ID, saved property, colour mode, notification name,
  protocol version and external property owner.
- Reduced the main InfoStack controller from more than one thousand lines to
  roughly six hundred and expanded static/runtime validation for the helper
  boundaries and existing colour/protocol behaviour.

## v0.7.37 - Shared optional-button menu consolidation

- Added a shared menu helper for the left and right control panels.
- Centralised optional-button toggling, first-time command/name setup, command
  re-detection, the command guide, DarkOne Tools access and button-roundness
  selection.
- Preserved the established menu IDs, saved properties, command behaviour and
  left/right optional-button counts.
- Kept the left panel's Button style and Button depth menus local, together
  with both panels' distinct button layouts and runtime controls.
- Advanced the two control-panel entry versions and added static/runtime
  validation for menu construction, edit IDs, setup cancellation and refresh
  behaviour.

## v0.7.36 - Shared JSplitter protocol consolidation

- Added a shared JSplitter protocol helper for versioned startup-control and
  upper-divider communication.
- Centralised startup notification names, state and command serialisation,
  validation defaults and the five-controller layout-readiness handshake.
- Centralised upper-divider notification names, saved mode values, state
  serialisation and the shared menu mapping used by Main Columns and InfoStack.
- Preserved root ownership of startup properties, Main Columns ownership of
  divider properties, all existing notification names and every saved value.
- Removed repeated parsing, serialisation and readiness functions from the six
  JSplitter controllers.
- Expanded static and runtime validation for malformed messages, clamping,
  menu mappings, state round-trips and readiness re-notification.

## v0.7.35 - Shared colour-menu consolidation

- Added a shared colour utility for opaque conversion, hexadecimal formatting,
  text parsing, Columns UI colour lookup and saved-mode validation.
- Replaced repeated colour-menu construction with explicit declarative
  menu-id-to-mode mappings in InfoStack, Main Columns, Display/Waveform and the
  adapted JScript Panel information pages.
- Standardised custom-colour selection across JSplitter and JScript Panel while
  preserving their different native ColourPicker signatures.
- Made native-picker cancellation leave the current colour and mode unchanged;
  text entry is now used only when the native picker cannot be invoked.
- Fixed Display accent cancellation so cancelling Custom colour no longer
  switches the display to the previously stored custom value.
- Preserved every existing property name, default and saved mode number.
- Expanded static and runtime validation for shared helpers, sparse mode maps,
  menu selection, picker signatures, cancellation and fallback behaviour.

## v0.7.34 - Columns UI selected-item accent colours

- Added Columns UI selected-item background to the InfoStack Tab font colour
  menu while preserving Default as mode 0 and Custom as mode 1.
- Added the same live Columns UI colour source to Display accent colour,
  including Plain Font values, Dot Matrix sprites and display status icons.
- Assigned the new mode value 2 in both implementations so existing saved
  Default and Custom settings retain their meanings.
- Made both accents follow later Columns UI colour changes and added static and
  runtime validation for colour-slot resolution, menu integration and mode
  compatibility.

## v0.7.33 - Public-release documentation hardening

- Replaced the abbreviated repository README with a fuller project overview,
  installation guide, repository map, attribution summary and contribution
  guidance.
- Removed unnecessary retired-alias wording from current-facing documentation.
- Reframed the validation report around the complete package rather than the
  most recent feature group.
- Described DarkOneJSP3 consistently as an unofficial x64 continuation.
- Narrowed the release-validator scope to package structure, runtime scripts,
  documentation, metadata and intentional compatibility mirrors.

## v0.7.32 - Waveform background palette and documentation cleanup

- Expanded the waveform Host background menu with DarkOne dark grey and
  Columns UI global background.
- Preserved custom colour as mode 3, assigning DarkOne dark grey to mode 4 and
  Columns UI global background to mode 5 for property compatibility.
- Made Columns UI colour changes repaint the waveform host and added runtime
  validation for the complete waveform background palette.
- Reworded public documentation as current-state guidance and removed references
  to earlier DarkOneJSP3 package versions outside this changelog.
- Left DarkOneJSP3\fcl\DarkOneJSP3.fcl untouched.

## v0.7.31 - Columns UI global background modes

- Added Columns UI global background to the InfoStack backing, Page background
  colour and Side divider colour menus.
- Restored the pre-v0.7.28 page-background behaviour as an explicit per-page
  option while keeping DarkOne dark grey as the default.
- Assigned the new InfoStack backing and divider choice to mode 5, preserving
  legacy custom mode 3 and DarkOne dark grey mode 4.
- Made Columns UI colour changes repaint the JSplitter backing and divider
  surfaces when the global mode is active.
- Added runtime validation for Columns UI global backgrounds across all three
  colour-control implementations.
- Left DarkOneJSP3\fcl\DarkOneJSP3.fcl untouched.

## v0.7.30 - DarkOne dark-grey side dividers

- Added DarkOne dark grey (RGB 24, 24, 24) to the Side divider colour menu
  exposed by both the InfoStack tab strip and the upper divider strips.
- Preserved Black as the default and legacy custom-colour mode 3, assigning the
  new DarkOne dark grey choice to mode 4 for property compatibility.
- Expanded serialised divider-state parsing and clamping to accept the new mode.
- Added runtime validation for DarkOne grey, DarkOne dark grey and custom
  divider painting while retaining established geometry and lower dividers.
- Left DarkOneJSP3\fcl\DarkOneJSP3.fcl untouched.

## v0.7.29 - InfoStack dark-grey backing hotfix

- Fixed InfoStack backing mode 4 being clamped to the legacy custom-colour mode
  3, which made DarkOne dark grey resolve to the stored custom colour.
- Added a runtime validator test that keeps DarkOne dark grey (RGB 24, 24, 24)
  distinct from the custom-colour property.
- Left the five per-page background controls and their persistence unchanged.
- Left DarkOneJSP3\fcl\DarkOneJSP3.fcl untouched.

## v0.7.28 - Configurable information-page backgrounds

- Added Page background colour menus to Biography, Last.fm, Album Notes, Queue
  and Properties.
- Added Transparent / inherit parent, Black, DarkOne grey, DarkOne dark grey
  and Custom colour modes with independent persistence for each page.
- Made DarkOne dark grey (RGB 24, 24, 24) the default page and InfoStack backing
  colour while retaining DarkOne grey as a separate option.
- Added factory-reset coverage for every new page-background property.
- Kept Playlist Manager appearance independent from the information-page
  background feature.
- Added validator coverage for opt-in sample integration, menu modes, defaults,
  reset ownership and documentation.
- Left DarkOneJSP3\fcl\DarkOneJSP3.fcl untouched.

## v0.7.27 - Final public-release hardening

- Made manual construction from the panel map the recommended setup path.
- Included an optional maintainer-exported FCL under DarkOneJSP3\fcl without
  making it the recommended setup or allowing tooling to patch it.
- Documented both root-based and profile-subfolder portable installations.
- Removed obsolete Album Notes title aliases from the public documentation.
- Removed development-version upgrade advice from Troubleshooting and rewrote
  every affected item as current-state diagnostic guidance.
- Serialised coordinated reset notifications while retaining compatibility
  with the earlier object payload form.
- Added package-hygiene, optional-FCL placement, documentation-link and
  public-troubleshooting checks to the validator.
- Preserved the established startup, divider, playlist, provider and layout
  behaviour from v0.7.26.

## v0.7.26 - Stable-release documentation cleanup

- Removed obsolete stable-release marker documents and their references.
- Simplified installation and documentation indexes to describe only the
  current package and supported layout.
- Replaced the FCL marker-file requirement with a concise user-managed policy
  in the layout manifest.
- Added validation that rejects removed marker files and stale documentation
  references.
- Preserved every runtime script and behavioural implementation from v0.7.25.

## v0.7.25 - Reliable root-owned startup controls

- Moved Startup from the JScript Panel DarkOne Tools menu to the InfoStack
  tab-strip JSplitter menu.
- Made DOJSP3.Root the sole owner of transition, minimum-hold and
  layout-readiness-timeout properties.
- Added versioned serialised JSplitter-to-JSplitter query, state, set, preview
  and restore-default messages.
- Removed the duplicate panel-local startup properties and ineffective
  cross-component notification path.
- Renamed Safety timeout in the menu and documentation to Layout-readiness
  timeout to describe its fallback role accurately.
- Added source and runtime validation for root ownership, state synchronisation,
  timing changes, preview and default restoration.
- Preserved the v0.6.6/v0.6.9 curtain, readiness, 150 ms prepaint and 125 ms
  staged-reveal behaviour.

## v0.7.24 - Reliable upper-divider colour menu bridge

- Moved Side divider colour from the Album Art JScript Panel menu to the
  InfoStack tab-strip JSplitter menu.
- Replaced cross-component object notifications with versioned serialised
  JSplitter-to-JSplitter messages.
- Removed the nonfunctional Album Art divider menu bridge.
- Retained the direct menu on both exposed upper divider strips and enlarged
  their context-menu hit target without changing visible thickness.
- Preserved all four colour modes, shared left/right state, factory-reset
  coverage, lower-divider styling and verified column geometry.
- Extended validation to reject future JScript Panel divider bridges and test
  serialised state updates and broadcasts.

## v0.7.23 - Customisable Album Art/Spectrum side dividers

- Added a shared colour setting for the left and right upper divider strips
  beside the Album Art/Spectrum column.
- Added Transparent / inherit parent, Black, DarkOne grey and Custom colour
  choices, with Black retained as the default.
- Added the menu to the Album Art context menu and directly to either exposed
  upper divider strip.
- Added a native colour picker and synchronised the Album Art menu with the
  owning Main Columns JSplitter.
- Added appearance and full factory-reset coverage for both divider properties.
- Preserved the verified divider positions and thickness and left the lower
  control-panel dividers unchanged.

## v0.7.22 - Panel Settings arrow silhouette and opacity correction

- Replaced the three overlapping Panel Settings arrow strokes with one closed
  filled silhouette.
- Added four-by-four coverage anti-aliasing while writing every destination
  pixel at most once.
- Prevented semi-transparent hover pixels from becoming darker at the
  arrowhead/shaft join.
- Refined the arrow proportions and kept normal and hover geometry identical.
- Left playlist behaviour, Panel Settings layout and interaction unchanged.
- Extended validation with pixel-ownership, opacity and geometry smoke tests.

## v0.7.21 - JS Playlist Panel Settings arrow rendering correction

- Replaced the resampled 75 px Panel Settings back-arrow artwork with direct
  rendering at the final scaled button size.
- Reduced the arrow from doubled diagonal strokes to three clean overlapping
  strokes, eliminating the notch at the arrowhead/shaft join.
- Applied the same helper to normal and hover states for consistent geometry.
- Left playlist behaviour, settings, scrolling and panel layout unchanged.
- Extended validation to reject the old resized arrow and exercise the new
  direct-render helper at multiple UI scales.

## v0.7.20 - Album Notes AllMusic state-machine hardening

- Added an explicit managed-provider activation path so reopening Album Notes
  for the same focused album re-arms completion instead of silently returning.
- Restarts idle same-album AllMusic work after clearing stale search history,
  while preserving cached reviews and already pending requests.
- Added terminal outcomes for request-start failures, missing tags, active
  browser-verification backoff and invalid full-page retries.
- Added a parent-level activation guard so the enabled-source chain advances if
  AllMusic produces no request, cached result or terminal callback.
- Extended validation with source and runtime checks for same-album
  reactivation, stale-history recovery and terminal provider coordination.
- Left startup, layout, InfoStack, dividers, playlists and playback display
  behaviour unchanged.

## v0.7.19 - Documentation and lifecycle hardening

- Repaired Configuration Guide section numbering and normalised heading
  underlines across the complete documentation set.
- Clarified that coordinated factory reset restores DarkOneJSP3-managed
  properties while preserving unrelated upstream sample customisation.
- Documented the DarkOneJSP3 Queue Viewer wrapper as the reset-aware scripted
  queue entry, distinct from the generic JScript Panel sample.
- Tracked and explicitly cleared Playlist Manager repaint, population, drag,
  scrollbar, scroll-save and text-input timers during script unload.
- Extended validation to check documentation contents/body agreement, unique
  sequential numbered sections, exact heading underlines and timer cleanup.

## v0.7.18 - InfoStack tab-area wording refinement

- Renamed the manual tab-area command to Set fixed tab area height... so it no
  longer describes a user-set override as automatic.
- Kept Automatic height (follows tab font sizing) as the distinct automatic
  mode control.
- Clarified the fixed-height input prompt and added validation against the old
  contradictory label.
- Left tab geometry, startup sequencing, panel visibility and layout unchanged.

## v0.7.17 - Automatic tab-area scale correlation

- Made automatic InfoStack tab-area padding follow the automatic tab-font base
  scale so larger or smaller responsive fonts retain balanced surrounding space.
- Preserved the verified 100% geometry exactly.
- Kept fixed font sizing on the established 100% automatic-area padding and
  kept manually configured tab-area heights independent.
- Updated menu wording, documentation, metadata and validation coverage.
- Left startup sequencing, panel visibility, layout and divider code unchanged.

## v0.7.16 - Playlist row and automatic tab-font controls

- Added a Playlist Manager Colours option to enable or disable alternating row
  shading while preserving the existing enabled appearance as the default.
- Added an InfoStack automatic-font base scale from 50% to 200%. The default
  100% setting preserves the verified responsive sizing calculation.
- Kept fixed tab font sizing as a separate option and clarified the context-menu
  labels so automatic and fixed modes are unambiguous.
- Added both new appearance properties to coordinated factory-reset coverage.
- Extended metadata, documentation and validation for both controls.
- Preserved the verified startup, reveal sequencing, layout and divider code.

## v0.7.15 - Queue Viewer reset bridge loading fix

- Fixed the DarkOneJSP3 Queue Viewer wrapper calling the coordinated reset
  handler without importing its registry and bridge helper.
- Added both reset imports before Queue Viewer initialisation and bumped the
  wrapper module to v0.5.1.
- Extended validation across every active entry script so any use of the
  reset callback without both required imports fails the release build.
- Added a specific Queue Viewer reset-bridge manifest and validation check.
- Preserved the verified startup, layout, divider, scrolling, waveform and
  provider behaviour from v0.7.14.

## v0.7.14 - Playlist reset coverage completion

- Added project-wide factory-reset participation to JS Playlist and Smooth
  Playlist Manager.
- Reset behaviour now restores their custom refresh intervals, smoothness,
  wheel steps, snapping and remembered-scroll options.
- Reset appearance now restores the playlist-manager filter presentation and
  DarkOneJSP3 row height.
- Full reset additionally clears the playlist manager's saved numeric and
  row-aware scroll anchors before one panel reload.
- Extended the manifest, documentation and validator to prevent future reset
  coverage regressions.
- Preserved the verified startup, layout, divider, waveform and provider code.

## v0.7.13 - Final release hardening

- Fixed full-project resets in the consolidated Album Notes panel so both
  Album Notes and embedded MusicBrainz settings are restored before one reload.
- Moved the project reset bridge out of generic common.js and limited reset
  imports to the Album Notes and MusicBrainz entry scripts.
- Corrected the layout manifest version, panel inventory, FCL policy and retired
  legacy feature flags.
- Normalised the complete changelog to one title and one version-heading style.
- Reconciled installation, layout, configuration, troubleshooting, credits and
  validation documentation with the distributed package.
- Strengthened validation for imports, reset ownership, metadata, documentation
  structure, active .txt entry scripts and local preprocessor paths.
- Preserved the verified v0.7.12 startup, divider, layout and provider runtime.

## v0.7.12 - Release-candidate hardening

- Reconciled legacy upgrade documentation with the current package.
- Synchronised documentation with the actual package and no-FCL policy.
- Made Reset this panel clear optional-button configuration while broader
  appearance and behaviour resets preserve it.
- Removed the obsolete Display Colour (0-5) migration side effect.
- Removed unused legacy helper parameters and no-op JSplitter reset roles.
- Strengthened release validation with JavaScript syntax, Python compilation,
  documentation consistency, reset coverage and package-content checks.

## v0.7.11 - Right upper divider visibility fix

- Corrected the centre visualiser width so it stops before the right upper
  divider rather than extending underneath it.
- Preserved the left upper divider, lower divider geometry, and verified
  v0.7.9 outer-edge alignment.
- Added validation that both upper divider strips reserve visible layout space.
- Left DarkOneJSP3.fcl unchanged.

## v0.7.10 - Upper black divider continuation

- Added black divider strips to the left and right of the Album Art/Spectrum
  column, matching the exact positions and thickness of the lower dividers.
- Reserved the divider widths in the upper layout so Album Art/Spectrum no
  longer paints over them.
- Preserved the verified v0.7.9 alignment of the InfoStack and playlist edges.
- Left the lower divider appearance and DarkOneJSP3.fcl unchanged.
- Added validation for the matching upper black divider geometry.

## v0.7.9 - Visible divider-edge alignment correction

- Restored the original lower separator positions and thickness exactly.
- Aligned the upper InfoStack and playlist columns with the outer visible
  edges of those separator strips rather than their centres.
- Kept Album Art and Spectrum flush within the resulting centre host, with no
  internal horizontal inset.
- Replaced the v0.7.8 21/64 separator experiment, which changed the visible
  lower divider geometry and still left the upper and lower edges mismatched.
- Added validation for the original one-third separator strips and matching
  upper outer-edge calculations.
- DarkOneJSP3.fcl remains intentionally user-exported and is not patched.

## v0.7.8 - Control-window alignment correction

- Corrected the v0.7.7 assumption that the painted one-third separator lines
  represented the actual lower control-panel boundaries.
- Restored the upper left and right columns to the original 21/64 side widths
  used by the real lower left/right control windows.
- Reduced the centre visualiser host to the exact remaining width and retained
  the zero internal inset introduced in v0.7.6.
- Moved the lower decorative separator lines to the same 21/64 boundaries so
  the painted dividers and child-panel edges now agree.
- Added validation requiring matching 21/64 geometry in both controllers.
- DarkOneJSP3.fcl remains intentionally user-exported and is not patched.

## v0.7.7 - Main-column alignment fix

- Aligned the upper InfoStack, centre visualiser and playlist columns with the
  one-third divider positions used by the lower control panels.
- Expanded the upper left and right columns to the correct boundaries and
  reduced the centre visualiser host to the remaining middle third.
- Retained the v0.7.6 removal of the internal Album Art/Spectrum inset.
- Derived the final playlist edge from the remaining width to prevent rounding
  seams at unusual window sizes.
- Added validation ensuring the upper and lower layouts use matching divider
  geometry.
- DarkOneJSP3.fcl remains intentionally user-exported and is not patched.

## v0.7.6 - Centre visualiser gap fix

- Removed the obsolete 20-pixel horizontal inset from the Album Art/Spectrum
  JSplitter controller.
- Album Art and Spectrum now fill the complete centre column and sit flush with
  the neighbouring InfoStack and playlist areas.
- Added validation preventing the centre-column inset from returning.
- Corrected validator control flow so post-scan errors fail validation.
- DarkOneJSP3.fcl remains intentionally user-exported and is not patched.

## v0.7.5 - JScript Panel import hotfix

- Fixed an immediate startup error in customised JScript Panel samples where
  common.js attempted to call include(), which is unavailable inside an
  imported helper script.
- Moved reset_defaults.js loading into each sample entry script's preprocessor
  imports, before common.js is evaluated.
- Added validation preventing runtime include() calls from returning to
  imported JScript Panel helper files.
- DarkOneJSP3.fcl remains intentionally user-exported and is not patched.

## v0.7.4 - Reset architecture and package completion

- Included and renamed the complete customised JScript Panel sample tree.
- Removed inactive historical namespace identifiers from runtime files.
- Replaced duplicated global reset maps with one canonical per-panel registry.
- Reset this panel now restores only settings owned by the current panel.
- Added reset handling for Album Notes, MusicBrainz and Queue Viewer samples.
- Updated validation and repository documentation for source/full-package use.
- DarkOneJSP3.fcl remains intentionally user-exported and is not patched.

## v0.7.3 - Legacy property cleanup

- Removed active DARKONE2021.* property migration from the shared JScript Panel
  configuration code.
- Removed obsolete DarkOne2021.SetProperty and DarkOne2021.Settings.Changed
  notification aliases.
- Removed legacy-name normalisation from shared settings and reset handling.
- Renamed font-menu actions from Restore DarkOne2021 default to Restore default.
- Added validation preventing active DARKONE2021.* identifiers from returning.
- Historical DarkOne2021 references remain in credits, migration documentation
  and preserved reference material.
- Existing legacy properties can be deleted manually from the affected panel's
  Properties dialog; the component API does not provide a reliable
  deletion call.
- DarkOneJSP3.fcl remains intentionally untouched.

## v0.7.2 - Functional factory reset

- Replaced ineffective SetProperty(name, null) calls with explicit canonical
  defaults for every coordinated DarkOneJSP3 property.
- Reset this panel, appearance, behaviour and full-project reset commands now
  restore actual values before panels reload.
- Corrected InfoStack reset keys to use the live named tab properties such as
  Tab.Playlists.Label instead of obsolete numeric keys.
- Album Notes cache files and downloaded provider data remain untouched.
- Added validation that rejects null-based property reset implementations.
- DarkOneJSP3.fcl remains intentionally untouched.

## v0.7.1 - Coordinated property reset

- Added DarkOne Tools > Reset DarkOneJSP3 with panel-local, appearance,
  behaviour and full-project reset commands.
- Full-project resets are coordinated across JScript Panel and JSplitter
  instances through a single notification and reload cycle.
- Album Notes caches and downloaded data are preserved by design.
- Added confirmation before any multi-panel reset.
- DarkOneJSP3.fcl remains intentionally untouched.

## v0.6.15 - Refinement and hardening pass

- Batched shared-setting updates into one category-aware notification, so
  control and display panels rebuild only when relevant settings change.
- Clamped invalid negative display times and removed duplicate display-font
  construction.
- Hardened Dot Matrix and status-icon image generation so graphics contexts are
  always released, image inheritance is established once and unchanged values
  are not rendered repeatedly.
- Cleared volume-knob hover and drag state when the pointer leaves or the panel
  unloads.
- Cancelled pending AllMusic timers and request metadata before a manual
  refresh, preventing stale callbacks from an earlier attempt changing current
  state.
- Added a public MusicBrainz mode-switch API and routed Album Notes view changes
  through it, while preserving first-open initialisation and scroll state.
- Cached successful JSplitter child-panel lookups, avoided redundant waveform
  visibility repaints and clamped geometry for unusually small window sizes.
- Enforced the documented ten-character optional-button label limit.
- Added canonical-source mirror checking for Queue Viewer and DarkOneNetwork,
  plus a sync_mirrors.py maintenance utility.
- Made release validation derive the current version from build-info.json and
  added behavioural invariants for the refinements above.
- Confirmed the startup safety-timeout range was already correct at 500-10000 ms
  and added validation to prevent that range from regressing.
- Left the user-managed FCL unchanged and excluded it from the hotfix.
- Included all nine documentation files in the separate v0.6.15 hotfix.

## v0.6.14 - Optional-button message-box compatibility fix

- Fixed Optional buttons > Command guide failing with an
  MB_ICONINFORMATION is undefined runtime error.
- Replaced the unsupported alias with MB_ICONASTERISK, the information-icon
  constant supplied by JScript Panel 3.8.5 helpers.txt.
- Applied the same correction to the optional-button command-type reset
  confirmation in both control panels.
- Added release validation that rejects MB_ICONINFORMATION in active
  active DarkOneJSP3 JScript Panel code.
- Updated both control-panel wrappers to v3.0.10-jsp3-3.8.5.
- Left the user-managed FCL unchanged and excluded it from the hotfix.
- Included the complete documentation set in the separate v0.6.14 hotfix.

## v0.6.13 - Documentation structure and clarity refresh

- Reorganised README.md into a concise project overview and documentation map.
- Rewrote INSTALLATION.md as a version-neutral fresh-install, upgrade, hotfix
  and rollback guide, including the no-FCL-patching policy.
- Rebuilt CONFIGURATION_GUIDE.md around the actual right-click locations and
  current menu hierarchy, with duplicate legacy guidance removed.
- Reorganised TROUBLESHOOTING.md by topic, added a first-response checklist
  and clarified the difference between consolidated Album Notes and standalone
  AllMusic/MusicBrainz panels.
- Tidied the layout map, migration reference and credits while preserving exact
  identifiers and attribution.
- Moved the changelog title to the top, removed its duplicate mid-file heading
  and retained CHANGELOG.md as the sole release-history source.
- Added documentation-specific release validation and included the complete
  changed documentation set in the separate hotfix archive.
- Left all runtime scripts and the user-managed FCL unchanged from
  v0.6.12.

## v0.6.12 - InfoStack native colour-picker correction

- Corrected the InfoStack tab-font custom-colour action to use JSplitter's
  two-argument utils.ColourPicker(window_id, default_colour) signature.
- The Windows colour-selection dialog now opens directly instead of the manual
  hexadecimal/RGB text field.
- Cancelling a successfully opened native picker no longer falls through to the
  text-entry compatibility fallback.
- Kept the manual colour field only for hosts where the native picker cannot be
  invoked.
- Left the user-managed FCL unchanged and excluded it from the hotfix.
- Included every changed documentation and metadata file in the separate
  v0.6.12 hotfix archive.

## v0.6.11 - InfoStack tab font colour customisation

- Added a dedicated Tab font colour submenu to the InfoStack tab-row context
  menu.
- Added Default - DarkOne blue and Custom colour choices with a #RRGGBB preview
  of the remembered custom value.
- Applied the custom accent to normal inactive tab labels while preserving the
  existing white active label and grey hover feedback.
- Kept the selected custom colour when switching back to Default for quick
  toggling.
- Renamed the former Tab font submenu to Tab font size for clearer separation.
- Left the user-managed FCL unchanged and excluded it from the hotfix.
- Included every changed documentation and metadata file in the separate
  v0.6.11 hotfix archive.

## v0.6.10 - Display accent colour customisation

- Replaced the restrictive Blue/Green/Light Blue/Red/White/Yellow display
  palette with Default - DarkOne blue and Custom colour.
- Added the native JScript Panel colour picker and a #RRGGBB preview of the
  stored custom colour in the context menu.
- Added runtime tinting for the Dot Matrix glyph sheet and SAC/playback-order
  icons so custom colours apply consistently to both display styles.
- Preserved the chosen custom colour while Default is active for quick
  toggling.
- Migrated the old Display Colour (0-5) setting automatically: Blue maps to the
  default mode, while the other five legacy choices become equivalent custom
  colours.
- Left the user-managed FCL unchanged; a fresh backup can be exported
  layout when required.
- Included every changed documentation and metadata file in the separate
  v0.6.10 hotfix archive.

## v0.6.9 - Startup reveal sequencing refinement

- Rebased directly on the approved v0.6.6 baseline; discarded v0.6.7 and v0.6.8
  experiments are not included.
- Fixed the Display/Waveform container briefly exposing a native black first
  frame when Black reveal or Staged reveal completed.
- Changed optional reveal modes to repaint the hidden root to DarkOne grey,
  wait 150 ms for the backing frame and native child hierarchy to settle, and
  only then show the theme children.
- Kept Staged reveal functional while painting the unrevealed lower area with
  the prepared DarkOne-grey backing instead of retaining the black curtain.
- Changed the fresh-install and Restore startup defaults transition to Off.
  Existing saved transition choices remain untouched by the file update.
- Included all changed documentation, metadata and validation rules in the
  separate v0.6.9 hotfix archive.

## v0.6.6 - Graceful theme startup

- Hid every InfoStack child as soon as its JSplitter controller is evaluated,
  preventing the Album Notes or another FCL-visible child from flashing before
  the saved active tab is restored.
- Added a root startup curtain that waits for the five nested layout
  controllers to complete their first valid layout before revealing the theme.
- Added Off, Black reveal and Staged reveal startup modes under DarkOne Tools >
  Startup, plus configurable minimum black hold, safety timeout and live
  preview.
- Added a two-second default safety fallback so a missing or delayed component
  cannot leave the interface permanently black.
- Documented that JSplitter child windows do not expose opacity; Black reveal
  is a clean reveal from black rather than a simulated alpha fade.
- Included all changed documentation and release metadata in the v0.6.6 hotfix.

## v0.6.5 - Album Notes panel-title cleanup

- Made the consolidated Album Notes title the only supported title for the
  fourth InfoStack child.
- Removed retired information-source and provider-title runtime
  fallback aliases and simplified the InfoStack lookup to one exact title.
- Updated layout metadata and guidance to use DOJSP3.AlbumNotes.
- Removed documentation that recommended keeping a legacy title or placing the
  standalone MusicBrainz wrapper in the consolidated Album Notes slot.
- Added upgrade guidance and validation that catches deprecated titles in the
  active controller, manifest and exported layout.

## v0.6.4 - Documentation and package housekeeping

- Removed version-by-version release notes from README.md so CHANGELOG.md is
  the single maintained release-history source.
- Removed the obsolete docs\REMOVED_FILES_v0.5.0.txt inventory from the full
  package.
- Updated the separate hotfix archive to include every documentation and
  release- metadata file changed by the update.

## v0.6.3 - Album Notes context-menu tidy-up

- Kept Refresh enabled sources and Clear current source cache as prominent
  top-level actions.
- Grouped source-page, URL and retrieval-diagnostic commands under a compact
  Current source submenu.
- Left Copy displayed notes at the top level and shortened the nested action
  labels for quicker scanning.

## v0.6.2 - MusicBrainz view synchronisation hotfix

- Fixed View > MusicBrainz Links/Releases updating the selected menu state
  without immediately replacing the previously painted Album Notes content.
- Centralised consolidated-panel view changes so the hidden MusicBrainz object
  is resynchronised with the current track and requested mode before painting.
- Preserved MusicBrainz scroll state when leaving either MusicBrainz view and
  added an explicit repaint after every consolidated view change.

## v0.6.1 - Album Notes refinement

- Added configurable provider priority, single-source browsing, separate
  MusicBrainz resolver/view controls, stronger album identity matching,
  provider-specific caching/retries, retrieval diagnostics and independent
  API/HTML request identities.

## v0.6.0 - Consolidated Album Notes panel

- Consolidated album-note retrieval and MusicBrainz views into one configurable
  panel with independently enabled sources.

## v0.5.1 - Request identity profiles

- Standardised the default application identity and added a shared optional
  Google Chrome 150-style request profile for AllMusic and MusicBrainz.

## v0.5.0 - Release hardening

- Replaced the unsupported bundled Queue Viewer sample with the incremental
  maintained %queue_indexes% implementation.
- Added explicit handle-list cleanup, item-accurate progress and source-item
  navigation to both Queue Viewer entry points.
- Removed two obsolete JSP2 MusicBrainz wrappers.
- Added MusicBrainz request watchdogs, transient retries, ambiguity-safe artist
  matching, a consistent property namespace and shared cross-panel pacing.
- Bootstrapped shared network coordination through the common JSP3 helper so
  existing configured AllMusic/MusicBrainz panels benefit without reloading
  their stored wrapper text.
- Added a 30-minute shared AllMusic browser-verification backoff while
  retaining the explicit retry-once, browser-open and clipboard fallbacks; a
  successful review request clears the shared backoff immediately.
- Preserved optional-button configuration when disabled and added command
  re-detection, failure diagnostics and trusted-code guidance.
- Added generic information-source and MusicBrainz aliases while retaining
  AllMusic compatibility.
- Added measured DirectWrite button-text height, structured cross-panel setting
  payloads, central build metadata and a reproducible release validator.
- Refreshed embedded layout metadata for consistency with the maintained
  scripts.

## v0.4.14 - Maintenance update

- Refined project metadata and attribution consistency across the release.

## v0.4.13 - AllMusic MusicBrainz fallback-state and timeout fix

- Fixed the main cause of intermittent silent relationship lookups: the
  mb_fallback_started one-shot guard was not reset when the focused album
  changed after a blocked or failed lookup. The next album could print "Trying
  MusicBrainz relationship lookup..." and return immediately without issuing a
  MusicBrainz request.
- Scoped the fallback guard to the current album and resets it together with
  outstanding request state on every artist/album change.
- Added a 15-second watchdog around each asynchronous AllMusic/MusicBrainz
  resolver request so a genuinely missing JSP3 HTTP callback cannot hang
  forever.
- Added up to three total attempts for MusicBrainz timeouts and transient
  transport/HTTP failures (including 408, 425, 429 and 5xx responses).
- Kept every retry behind the existing MusicBrainz 1.1-second pacing logic.
- Added visible progress/retry/final-failure messages and precise console
  diagnostics. Timed-out task IDs are discarded so late callbacks are ignored.
- Clears pending watchdogs and delayed-request timers when the album changes,
  the object resets or either AllMusic panel unloads.

## v0.4.12 - Enhanced MusicBrainz InfoStack alternative

- Reworked samples\MusicBrainz.txt and samples\js\musicbrainz.js as a
  project-enhanced panel that can replace AllMusic in the same InfoStack
  slot.
- Added Track artist and Album artist source modes with support for standard
  MUSICBRAINZ_ARTISTID and MUSICBRAINZ_ALBUMARTISTID tag variants.
- Added optional exact-name/alias MusicBrainz artist resolution when files lack
  an artist MBID, with a persistent local artist-to-MBID mapping and manual
  override/clear tools.
- Added a serialized request queue with a minimum 1.1-second interval,
  meaningful project User-Agent, HTTP status checks and limited 429/503
  retries.
- Added configurable 1/7/30-day or manual-only cache refresh policies.
- Added 100/250/500/1000 release-group limits and Newest/Oldest/Title sorting.
- Replaced the fixed release-type matrix with dynamic primary/secondary
  grouping, preserving new or previously unknown MusicBrainz categories.
- Added release disambiguation text, robust missing-date handling and readable
  relationship-type/domain labels with an optional full-URL mode.
- Added persistent per-artist/per-mode scroll positions,
  refresh/delete/open-cache tools, artist-page/MBID actions and configurable
  maintainer contact text.

## v0.4.11 - Graceful AllMusic browser-verification fallback

- Detects Cloudflare challenge responses using Cf-Mitigated/CF-Ray headers and
  the "Just a moment..." challenge page instead of treating them as reviews.
- Stops repeated automatic requests for the affected album after a challenge.
- Persists the resolved AllMusic album URL and blocked state in a sidecar JSON
  file next to the normal review cache.
- Displays an explanatory message inside the AllMusic panel when retrieval is
  blocked.
- Adds "Open album on AllMusic", "Copy AllMusic album URL" and a clearly named
  "Paste review from clipboard" action.
- Normalises pasted plain text while preserving paragraph breaks, then stores
  it in the existing local review cache.
- "Refresh from AllMusic (retry once)" clears the blocked state and performs
  one explicit retry, using the cached album URL where available.
- Keeps the MusicBrainz relationship resolver but removes any need for browser-
  impersonation headers or challenge circumvention.

## v0.4.10 - JSP3 MusicBrainz timer API correction

- Replaced the unsupported browser-style setTimeout() call in allmusic.js with
  JScript Panel 3.8.5's documented window.SetTimeout(func, delay) API.
- Restored delayed MusicBrainz request chaining without a runtime exception.
- Audited the bundled JSP3 sample tree for other bare browser timer calls; none
  remain.
- Retained the v0.4.9 blocked-search and MusicBrainz relationship resolver.

## v0.4.9 - AllMusic blocked-search and MusicBrainz resolver fix

- Fixed a JSP3 callback bug where any server response was treated as successful
  even when HTTP status was 403 or another error.
- Added status/header forwarding to both AllMusic wrappers.
- Added a MusicBrainz fallback resolver for AllMusic album URLs.
- Uses MUSICBRAINZ_RELEASEGROUPID first, MUSICBRAINZ_ALBUMID second, then an
  artist/album release-group search.
- Observes MusicBrainz's one-request-per-second rate limit between chained
  lookups.
- Uses the AllMusic review endpoint first and retries the full album page when
  necessary.
- Ignores stale web responses when the focused album changes mid-request.

## v0.4.8 - Current AllMusic search-result matching

- Replaced the strict legacy div.info/title/artist parser with generic
  discovery of AllMusic album links.
- Matches album titles after project-specific cleanup and validates the nearest
  artist link or result-card text.
- Handles current and legacy AllMusic search layouts without relying on exact
  CSS class equality.
- Adds candidate-count and search-URL diagnostics when no match is found.

## v0.4.7 - Row-aware Playlist Manager scroll memory

- Replaced absolute-pixel-only manager scroll persistence with a versioned
  semantic anchor containing the top playlist row, row offset and playlist
  GUID.
- Preserved the same visible playlist when changing manager row height, CUI
  font or DPI scaling, header visibility and panel dimensions.
- Added bottom-of-list anchoring so resizing does not drift away from the end.
- Preserved the visible playlist across playlist rename/reorder/repopulation
  where the stored GUID remains available.
- Retained SMOOTH.PLAYLIST.MANAGER.SCROLL for backwards compatibility and added
  SMOOTH.PLAYLIST.MANAGER.SCROLL.STATE.V2 for the enhanced state.
- Added automatic one-time migration from the previous numeric scroll property.

## v0.4.6 - Credits and attribution

- Added a maintained CREDITS.md to the consolidated documentation set.
- Credited tedGo, DeViLhoOD, Br3tt / Falstaff, marc2003, dima-lur and
  additional bundled sample contributors.
- Documented the location of the original JScript Panel 3 licence files.
- Added clear third-party rights, endorsement and attribution notices.
- Recorded the use of AI-assisted development under DeViLhoOD's direction and
  testing.

## v0.4.5 - AllMusic paragraph preservation

- Replaced the first-paragraph-only AllMusic parser with complete review-body
  extraction.
- Preserved individual HTML paragraphs with a blank line between them.
- Preferred semantic itemprop=reviewBody markup and added a longest-container
  fallback for older/alternate AllMusic responses.
- Added a no-<p> fallback and duplicate-wrapper protection.
- Existing cached reviews must be deleted/refreshed once to regain paragraph
  formatting because lost breaks cannot be reconstructed from the cache.

## v0.4.4 - Extended free scrolling and scrollbar drag mode

- Increased the custom free-scroll wheel distance range from 4-120 to 4-240
  pixels per notch.
- Added a persistent "Snap scrollbar dragging to playlist rows" toggle.
- When disabled, dragging the main playlist scrollbar thumb uses a continuous
  pixel position and may settle between rows.
- Kept scrollbar-arrow, page-click, keyboard and drag-autoscroll navigation
  row-aligned.
- Kept both wheel and scrollbar dragging snapping enabled by default.
- Added safe synchronisation between free wheel scrolling and free scrollbar
  dragging, including correct continuous thumb positioning.

## v0.4.3 - Optional free wheel scrolling

- Added a persistent "Snap wheel scrolling to playlist rows" toggle to the main
  JS Playlist Smooth scrolling menu.
- Kept row snapping enabled by default, preserving existing behaviour.
- Added continuous pixel-position scrolling when row snapping is disabled.
- Added an automatic free-scroll distance equal to 65% of the current row
  height, plus a custom 4-120 pixel control.
- Kept keyboard, scrollbar and drag-autoscroll navigation row-aligned.
- Added timer cleanup and safe synchronisation when another navigation method
  changes the playlist offset.

## v0.4.2 - Independent control-button roundness

- Added Button roundness submenus to both DarkOne control panels.
- Added Automatic, Square, Subtle, Classic DarkOne, Rounded and Pill presets.
- Added a custom 0-100% corner-radius control.
- Kept Automatic as the default so existing Button style presets render exactly
  as before.
- Synchronised the shared roundness property between both control panels.
- Added a true square drawing path for a 0% radius.
- Elliptical appearance presets remain elliptical by design.

## v0.4.1 - Smooth Playlist Manager filter restoration

- Restored the DarkOne2021 playlist-name filter to the JSP3 manager header.
- Added live case-insensitive filtering with a 180 ms debounce.
- Restored the search/clear icon and end-of-filter divider.
- Added a persistent Playlist filter visibility toggle.
- Made filtered rows map safely to their real playlist indexes for activation,
  rename, removal, context menus, item drops and playlist reordering.
- Updated the counter to display "matching of total playlists" while filtered.
- Preserved compact row spacing, scroll-state and high-refresh enhancements.

## v0.4.0 - JS Playlist parity and documentation consolidation

- Restored smooth row transitions to the JSP3 JS Playlist.
- Added configurable repaint timing: 8/10/12/16 ms or custom 7-40 ms.
- Added configurable smoothness divisor, wheel throttle and wheel row step.
- Made scrollbar dragging use the selected repaint interval instead of 32 ms.
- Added a persistent Smooth scrolling context submenu.
- Added explicit unload cleanup for JS Playlist timers and wallpaper resources.
- Updated the JS Playlist wrapper name/version and embedded usage notes.
- Consolidated the fragmented docs folder into eight maintained documents.
- Updated the layout manifest from 0.2 to 0.4.0.

## v0.3.7 - Waveform anti-flash

- Kept Waveform Minibar hidden briefly after playback starts from stopped
  state.
- Added a persistent 0-2000 ms reveal delay; default 200 ms.
- Preserved immediate behaviour for ordinary track transitions.

## v0.3.6 - Playlist Manager row spacing

- Restored DarkOne2021-style compact playlist-manager density.
- Added Compact, Balanced, original JSP3 and custom row-height controls.
- Added SMOOTH.PLAYLIST.MANAGER.ROW.HEIGHT.

## v0.3.5 - DirectWrite font fidelity and customisation

- Restored Arial Black/Black 900 defaults for labels and captions.
- Added font family, weight and scale controls for controls, captions and
  values.
- Added DirectWrite font validation and cross-panel refresh.

## v0.3.4 - Waveform area

- Painted the unfilled waveform spacer and removed the accidental line/inset.
- Added waveform host-background options and blank-on-stop fallback.

## v0.3.3 - Quick Search appearance

- Recreated the original two-pixel #696969 frame and #1E1E1E interior.
- Restored the DarkOne QS.bmp icon resource and configuration guidance.

## v0.3.2 - InfoStack title-case and tab-area controls

- Made Title Case the default tab-label style.
- Added automatic/fixed tab-area height controls.

## v0.3.1 - InfoStack alignment

- Vertically centred labels over the complete reserved tab strip.

## v0.3.0 - InfoStack customisation

- Added visible-tab toggles, renameable labels, font controls and backgrounds.
- Prevented the final tab from being hidden.

## v0.2.8 - Queue paint-triggered lazy scan

- Started the deferred queue scan from the first real paint callback.

## v0.2.7 - Queue visibility revision

- Removed unreliable JSplitter-to-JSP3 visibility signalling.

## v0.2.6 - Lazy incremental queue scan

- Removed the multi-second synchronous startup scan.
- Added incremental scanning and deferred work until the Queue tab is opened.

## v0.2.5 - Queue index optimisation

- Used the runtime-confirmed %queue_indexes% field directly.

## v0.2.4 - JSP3 Queue Viewer reconstruction

- Rebuilt queue enumeration through EvalPlaylistItem and %queue_indexes%.

## v0.2.3 - Native Queue Viewer option

- Documented foo_queue_viewer as an interchangeable DOJSP3.Queue child.

## v0.2.2 - JSplitter menu fix

- Removed unsupported MenuObject.Dispose from JSplitter scripts.

## v0.2.1 - Initial runtime fixes

- Replaced undeclared JSplitter constants with local values.
- Removed unsupported JSP2 queue API calls.

## v0.2.0 - Full JSplitter layout-controller migration

- Replaced all six Panel Stack Splitters with six JSplitter controllers.
- Added stable child addressing through exact custom titles.
- Added Direct2D layout/background drawing and persistent InfoStack state.
- Migrated the three DarkOne control/display panels to JSP3.

## v0.1.x - JScript Panel 3 migration foundation

- Migrated the DarkOne panels from JSP2 GDI/ActiveX code to JSP3/DirectWrite.
- Carried forward AllMusic, Last.fm, Album Art and smooth-sample improvements.
