#!/usr/bin/env -S gjs -m
// A stand-in for a small app the user keeps beside the focused window in focus
// mode (the focus-mode-side-apps setting), for the focus mode tests.
//
//   tools/headless/ctl.py run tools/headless/side_window.js [WIDTH HEIGHT]
import Gtk from 'gi://Gtk?version=4.0';

const [width, height] = [
    parseInt(ARGV[0] ?? '340'),
    parseInt(ARGV[1] ?? '300'),
];

const app = new Gtk.Application({ application_id: 'org.tilingshell.SideTest' });
app.connect('activate', () => {
    const window = new Gtk.ApplicationWindow({
        application: app,
        title: 'Side app',
        default_width: width,
        default_height: height,
    });
    window.present();
});
app.run([]);
