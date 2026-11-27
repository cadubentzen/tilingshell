#!/usr/bin/env -S gjs -m
// A libadwaita window that is maximized when it is shown, for the focus mode
// tests: like most libadwaita apps, its corners are square while maximized
// and rounded (with an animation) once unmaximized.
//
//   tools/headless/ctl.py run tools/headless/maximized_window.js
import Adw from 'gi://Adw?version=1';
import Gtk from 'gi://Gtk?version=4.0';

const app = new Adw.Application({
    application_id: 'org.tilingshell.MaximizedTest',
});
app.connect('activate', () => {
    const window = new Adw.ApplicationWindow({
        application: app,
        title: 'Maximized',
        default_width: 800,
        default_height: 600,
        maximized: true,
        content: new Adw.ToolbarView({ content: new Gtk.Label() }),
    });
    window.get_content().add_top_bar(new Adw.HeaderBar());
    window.present();
});
app.run([]);
