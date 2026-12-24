// =========================================================================================================
// Panel: Display - v2.0build20191019-jscript-panel3-phase2-v0617
// =========================================================================================================

var DARKONE_DISPLAY_ACCENT_MENU_OPTIONS = [
	{ id : 20, mode : DARKONE_DISPLAY_ACCENT_DEFAULT, label : "Default - DarkOne blue" },
	{ id : 22, mode : DARKONE_DISPLAY_ACCENT_COLUMNS_UI_SELECTED, label : "Columns UI selected-item background" },
	{ id : 21, mode : DARKONE_DISPLAY_ACCENT_CUSTOM, custom : true }
];

// ----- DRAW -----
function on_paint(gr) {
	darkOnePaintBottomAreaBackground(gr);
	display_system.draw(gr);
	if (typeof darkOneJsp3ThemePainted == 'function') darkOneJsp3ThemePainted();
}

// ----- MOUSE ACTIONS -----
function on_mouse_rbtn_up(x, y) {
	if (display_system.traceMouse(x, y)) {
		var a = {};
		var menus = [];

		try {
		for (var i = 0; i < 3; i++) {
			a[i] = window.CreatePopupMenu();
			menus.push(a[i]);
		}

		a[1].AppendMenuItem(MF_STRING, 1, "Plain Font");
		a[1].AppendMenuItem(MF_STRING, 2, "Dot Matrix");
		a[1].CheckMenuRadioItem(1, 2, display_system.display_style + 1);

		DarkOneColour.appendRadioOptions(
			a[2],
			DARKONE_DISPLAY_ACCENT_MENU_OPTIONS,
			display_system.accent_mode,
			display_system.custom_accent_colour,
			MF_STRING
		);

		a[1].AppendTo(a[0], MF_STRING, "Display Style");
		a[2].AppendMenuSeparator();
		a[2].AppendMenuItem(MF_STRING, 23, "Set custom colour...");
		a[2].AppendTo(a[0], MF_STRING, "Display accent colour");

		var idx = a[0].TrackPopupMenu(x, y);

		switch (idx) {
			case 1:
			case 2:
				display_system.setDisplayStyle(idx - 1);
				break;

			case 20:
			case 21:
			case 22:
				var accent_option = DarkOneColour.optionForId(
					DARKONE_DISPLAY_ACCENT_MENU_OPTIONS,
					idx
				);
				display_system.setAccent(accent_option.mode);
				window.Repaint();
				break;

			case 23:
				var chosen = DarkOneColour.pickJscript(
					display_system.custom_accent_colour,
					window.Name,
					'Enter a display accent colour as #RRGGBB or R,G,B.'
				);
				if (chosen === null) break;
				display_system.setAccent(DARKONE_DISPLAY_ACCENT_CUSTOM, chosen);
				window.Repaint();
				break;

		}

		} finally {
			for (var j = menus.length - 1; j >= 0; j--) {
				try { menus[j].Dispose(); } catch (e) {}
			}
		}

		return true;
	}
}

// ----- EVENTS -----
function on_size() {
	ww = window.Width;
	wh = window.Height;
	display_system.initPos(display_system.w === ww);
	darkOneRequestBottomAreaState();
}

function on_volume_change(val) {
	display_system.VolumeChange(val);
}

function darkOneRefreshDisplayTheme(change) {
	ww = window.Width;
	wh = window.Height;
	get_colours();
	display_system.display_style = Number(window.GetProperty("Display Style", 0)) == 1 ? 1 : 0;
	darkOneApplyBottomAreaAppearance(false);
	if (darkOneJsp3ThemeHasChanges(change, ['Display Style', 'DARKONEJSP3.DISPLAY.FONT.',
		'DARKONEJSP3.DISPLAY.LABEL.', 'DARKONEJSP3.DISPLAY.VALUE.'])) {
		display_system.initPos();
		display_system.setTrackNo();
		display_system.setPBTime();
		display_system.setBitrate();
	}
	window.Repaint();
	return true;
}

function on_notify_data(name, info) {
	if (typeof darkOneJsp3HandleTheme == 'function' && darkOneJsp3HandleTheme(
		name, info, DARKONEJSP3_RESET_ROLE, darkOneRefreshDisplayTheme)) return;
	if (darkOneDisplayVolumeCadence && darkOneDisplayVolumeCadence.handleNotification(name, info)) return;
	if (darkOneHandleResetNotification(name, info)) return;
	if (typeof darkOneHandleNotify == 'function') {
		var change = darkOneHandleNotify(name, info);
		if (change) {
					if (darkOneNotifyAffects(change, 'display')) {
				var accent_changed = darkOneNotifyMatches(change, 'DARKONEJSP3.DISPLAY.ACCENT.');
				var font_changed = change.all;
				for (var i = 0; !font_changed && i < change.names.length; i++) {
					var property_name = change.names[i];
					font_changed = property_name.indexOf('DARKONEJSP3.DISPLAY.') === 0 &&
						property_name.indexOf('DARKONEJSP3.DISPLAY.ACCENT.') !== 0;
				}
				if (font_changed) display_system.InitFonts(true);
				if (accent_changed) {
					display_system.InitColours();
					display_system.setColours();
				}
				window.Repaint();
			}
			return;
		}
	}
	display_system.NotifyData(name, info);
}

function on_playlist_stop_after_current_changed(state) {
	display_system.repaint(section.sac);
}

function on_playback_order_changed(new_order) {
	display_system.repaint(section.pbo);
}

function on_playback_new_track(metadb) {
	display_system.init();
	window.Repaint();
}

function on_playback_time(time) {
	display_system.PlayTime(time);
}

function on_playback_dynamic_info() {
	display_system.PlayDynInfo();
}

function on_playback_edited() {
	display_system.PlayEdited();
}

function on_playback_pause(state) {
	display_system.repaint(section.pbt);
}

function on_playback_stop(reason) {
	display_system.onStop(reason);
}

function on_script_unload() {
	if (typeof darkOneJsp3DisposeThemeStage == 'function') darkOneJsp3DisposeThemeStage();
	if (typeof darkOneDisposeBottomAreaBridge == 'function') darkOneDisposeBottomAreaBridge();
	display_system.onUnload();
}

function on_colours_changed() {
	get_colours();
	darkOneApplyBottomAreaAppearance();
}
