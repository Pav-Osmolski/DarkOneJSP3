"use strict";

// Root-only. Read the enhanced files on demand, never inside a paint or timer.
function darkOneInstallationChecks() {
    var lines = [];
    try {
        lines.push(utils.CheckComponent('foo_jscript_panel3', true)
            ? 'OK   JScript Panel detected. Verify 3.8.5 in Preferences > Components.'
            : 'CHECK   JScript Panel was not detected. Install 3.8.5 first.');
    } catch (e) { lines.push('CHECK   Verify JScript Panel 3.8.5 in Preferences > Components.'); }
    var folder = fb.ProfilePath + 'user-components-x64\\foo_jscript_panel3\\';
    var checks = [
        ['helpers.txt', 'DARKONE_PERFORMANCE_UTILS_VERSION'],
        ['samples\\js\\jsp3_enhanced_reset.js', 'function jsp3EnhancedHandleSampleReset('],
        ['samples\\js\\combined_artwork.js', 'function _combined_artwork('],
        ['samples\\js\\album_notes.js', 'function _album_notes('],
        ['samples\\jsplaylist\\main.js', 'g_js_playlist_cadence_reporter'],
        ['samples\\smooth\\jsspm.js', 'g_playlist_manager_cadence_reporter']
    ];
    var failed = false;
    checks.forEach(function (pair) {
        var path = folder + pair[0], status = 'Missing';
        try {
            if (utils.IsFile(path)) {
                status = String(utils.ReadTextFile(path, 65001)).indexOf(pair[1]) >= 0 ? 'OK' : 'Unexpected contents';
            }
        } catch (e) { status = 'Unreadable'; }
        if (status !== 'OK') failed = true;
        lines.push(status + '   ' + pair[0]);
    });
    if (failed) {
        lines.push('Close foobar2000 and merge both theme folders into the active profile',
            'after installing JScript Panel. Replace the supplied scripts and restart.');
    } else lines.push('Sample markers checked. This does not verify every file or version.');
    return lines;
}

function darkOneReportPages(report) {
    var system = [report.package, 'foobar2000   ' + fb.Version, 'JSplitter   ' + utils.Version,
        'High-resolution timers   ' + report.highResolutionTimers,
        'Fullscreen   ' + (fb.Window.Fullscreen ? 'on' : 'off'),
        'System details'].concat(JSON.stringify(report.system, null, 2).split('\n'));
    var health = (report.health || []).slice();
    var panels = [], timing = ['Milliseconds per callback    /    count, average, peak, last'],
        bridges = ['Controller messages    /    sent, received, fallbacks'];
    var s = report.playlistResize;
    if (s) {
        timing.push('JS Playlist resize    /    whole milliseconds, initial layout excluded',
            '    Calls ' + s.calls + '    average ' + ms(s.totalMs / Math.max(1, s.calls)) + ' ms    peak ' + s.peakMs + ' ms',
            '    Width only ' + s.widthOnly + '    height only ' + s.heightOnly + '    duplicates skipped ' + s.duplicates,
            '    Hidden settings skipped ' + s.settingsSkipped + '    hidden manager skipped ' + s.managerSkipped,
            '    Viewport reused ' + s.viewportHits + '    row passes ' + s.rowPasses,
            '    Items reused ' + s.reused + '    created ' + s.created,
            '    Scrollbar cache hits ' + s.imageHits + '    builds ' + s.imageBuilds);
    } else timing.push('JS Playlist resize    /    no matching sample received');
    timing.push('Child move times overlap their parent layout. Do not add them together.');
    var roles = ['root','main-columns','info-stack','art-spectrum','bottom-controls','display-waveform'];
    var seen = {};
    function ms(n) { return Number(n).toFixed(3); }
    report.panels.forEach(function (panel) {
        var detail = panel.details || {}, role = detail.role || panel.panel;
        seen[role] = true;
        var visibility = typeof panel.visible === 'boolean' ? (panel.visible ? 'visible' : 'hidden') : 'visibility unknown';
        panels.push(role + '    /    ' + visibility + '    /    ' + (panel.source || 'source unknown'));
        if (panel.container) panels.push('    Host    ' + panel.container);
        if (detail.themeManager !== undefined) panels.push('    Theme Manager    ' + (detail.themeManager ? 'detected' : 'optional, not detected'));
        (detail.missing || []).forEach(function (name) { health.push('Missing child    ' + name); });
        panels.push('    Memory    ' + JSON.stringify(panel.memory));
        timing.push(role);
        Object.keys(panel.timingsMs || {}).forEach(function (key) {
            var m = panel.timingsMs[key];
            timing.push('    ' + key + '    ' + [m.count, ms(m.average), ms(m.maximum), ms(m.last)].join('    /    '));
        });
        var fields = Object.keys(panel.counters || {});
        for (var i = 0; i < fields.length; i += 3) {
            timing.push('    ' + fields.slice(i, i + 3).map(function (k) { return k + ' ' + panel.counters[k]; }).join('    '));
        }
        var m = panel.messages || {};
        bridges.push(role + '    /    ' + panel.transport + '    /    ' + [m.sent,m.received,m.fallbacks].join(', '));
        if (detail.queuePublished !== undefined) {
            bridges.push('    Queue generation    ' + detail.queuePublished +
                (detail.queueError ? '    error' : detail.queuePending ? '    retry pending' : ''));
        }
        if (detail.bottomPoll !== undefined) {
            bridges.push('    Control polling    ' + (detail.bottomPoll ? 'active' : 'inactive') +
                (detail.themePending ? '    theme pending' : ''));
        }
    });
    roles.forEach(function (r) {
        if (!seen[r]) {
            panels.push(r + '    /    no response');
            health.push('No controller response    ' + r + ' (check visibility and scripts)');
        }
    });
    return [
        {name:'System', lines:system}, {name:'Installation', lines:health},
        {name:'Panels', lines:panels}, {name:'Performance', lines:timing},
        {name:'Bridges', lines:bridges}
    ];
}

var darkOneResizeReportTimer = 0;
function darkOneCancelResizeReport() {
    if (darkOneResizeReportTimer) clearTimeout(darkOneResizeReportTimer);
    darkOneResizeReportTimer = 0;
}

function darkOneReadResizeReport(token) {
    if (!/^\d{10,16}-\d{1,8}$/.test(String(token))) return null;
    try {
        var path = fb.ProfilePath + 'js_data\\darkonejsp3.playlist-resize.json';
        var raw = String(utils.ReadTextFile(path, 65001) || '');
        if (!raw || raw.length > 2048) return null;
        var entry = JSON.parse(raw);
        if (!entry || entry.id !== token || !entry.stats) return null;
        var stats = {};
        var keys = 'calls duplicates widthOnly heightOnly totalMs peakMs settingsSkipped managerSkipped viewportHits rowPasses reused created imageHits imageBuilds'.split(' ');
        for (var i = 0; i < keys.length; i++) {
            var n = entry.stats[keys[i]];
            if (typeof n !== 'number' || !isFinite(n) || n < 0) return null;
            stats[keys[i]] = n;
        }
        return stats;
    } catch (e) { return null; }
}

function darkOneOpenDiagnostics(text, section, token, attempt) {
    darkOneCancelResizeReport();
    var report = JSON.parse(text);
    if (token) {
        report.playlistResize = darkOneReadResizeReport(token);
        if (!report.playlistResize && (attempt || 0) < 3) {
            darkOneResizeReportTimer = setTimeout(function () {
                darkOneResizeReportTimer = 0;
                darkOneOpenDiagnostics(text, section, token, (attempt || 0) + 1);
            }, 30);
            return;
        }
    }
    console.log(JSON.stringify(report, null, 2));
    var index = ['diagnostics','diagnostics-health','diagnostics-panels','diagnostics-performance','diagnostics-bridges'].indexOf(section);
    if (index < 0) index = 0;
    var pages = darkOneReportPages(report);
    function fallback() {
        fb.ShowPopupMessage(pages[index].lines.join('\n'), 'DarkOneJSP3 / ' + pages[index].name);
    }
    var path = fb.ProfilePath + 'DarkOneJSP3\\jsplitter\\diagnostics_dialog.js';
    try {
        var dialog = utils.ShowScriptDialog({file:path}, 'DarkOneJSP3 diagnostics', 760, 490,
            {pages:pages, index:index}, true);
        dialog.closed.then(function () {}, fallback);
        return;
    } catch (e) { console.log('[DarkOneJSP3] Diagnostics dialog: ' + e.message); }
    fallback();
}
