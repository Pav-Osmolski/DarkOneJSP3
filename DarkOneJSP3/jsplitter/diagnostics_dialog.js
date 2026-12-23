"use strict";

// The calling controller passes a snapshot. Never subscribe the dialog to the live bridge.
var pages = window.Dialog.data.pages;
var selected = window.Dialog.data.index;
var offset = 0, rowHeight = 22, topY = 62;
var regular = gdi.Font('Segoe UI', 14, 0);
var heading = gdi.Font('Segoe UI', 15, 1);
var lines = [];

function visibleRows() {
    return Math.max(1, Math.floor((window.Height - topY - 40) / rowHeight));
}

function rebuildLines() {
    var limit = Math.max(10, Math.floor((window.Width - 46) / 9));
    lines = [];
    pages[selected].lines.forEach(function (line) {
        while (line.length > limit) {
            var cut = line.lastIndexOf(' ', limit);
            if (cut < limit / 2) cut = limit;
            lines.push(line.slice(0, cut));
            line = line.slice(cut);
        }
        lines.push(line);
    });
    scrollByRows(0);
}

function scrollByRows(delta) {
    offset = Math.max(0, Math.min(offset + delta, lines.length - visibleRows()));
    window.Repaint();
}

function selectPage(index) {
    selected = (index + pages.length) % pages.length;
    offset = 0;
    rebuildLines();
}

function on_size() { rebuildLines(); }
function on_mouse_wheel(step) { scrollByRows(-3 * step); }
function on_mouse_lbtn_up(x, y) {
    if (y >= 0 && y < 46 && x >= 0 && x < window.Width) {
        selectPage(Math.floor(x * pages.length / window.Width));
    }
}
function on_key_down(key) {
    if (key === 27) window.Dialog.close();
    if (key === 37 || key === 39) selectPage(selected + key - 38);
    if (key === 38 || key === 40) scrollByRows(key - 39);
    if (key === 33 || key === 34) scrollByRows(key === 33 ? -visibleRows() : visibleRows());
    if (key === 36 || key === 35) scrollByRows(key === 36 ? -lines.length : lines.length);
}

function on_paint(gr) {
    var w = window.Width, h = window.Height;
    if (w < 1 || h < 1) return;
    gr.FillSolidRect(0, 0, w, h, 0xff181b1f);
    gr.FillSolidRect(0, 0, w, 46, 0xff282d33);
    var flags = 4 | 32 | 2048 | 0x8000;
    for (var i = 0; i < pages.length; i++) {
        var x = Math.ceil(i * w / pages.length);
        var width = Math.ceil((i + 1) * w / pages.length) - x;
        if (width < 1) continue;
        if (selected === i) gr.FillSolidRect(x, 43, width, 3, 0xff50b6ee);
        gr.GdiDrawText(pages[i].name, heading, selected === i ? 0xffffffff : 0xffb7c3cd, x, 0, width, 43, flags | 1);
    }
    var end = Math.min(lines.length, offset + visibleRows());
    for (var j = offset; j < end; j++) {
        var line = lines[j], warning = /^(CHECK|Missing|Unexpected|Unreadable|No controller)/.test(line);
        gr.GdiDrawText(line, regular, warning ? 0xffffbf70 : 0xffe1e8ed, 18,
            topY + (j-offset) * rowHeight, Math.max(1,w-36), rowHeight, flags);
    }
    gr.GdiDrawText('Wheel to scroll     /     Left and right to switch pages     /     Esc to close',
        regular, 0xff9daeba, 18, h-36, Math.max(1,w-130), 32, flags);
    gr.GdiDrawText((offset+1) + '-' + end + ' / ' + lines.length, regular, 0xff9daeba,
        Math.max(0,w-112), h-36, 94, 32, flags | 2);
}
rebuildLines();
