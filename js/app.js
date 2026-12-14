/*! Gerai Es Teh Poci — frontend (GitHub Pages) • backend: Google Apps Script REST API
 * Ikon: Lucide (ISC License) — hanya yang dipakai. */
const ICONS = {"archive":"<rect width=\"20\" height=\"5\" x=\"2\" y=\"3\" rx=\"1\"/><path d=\"M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8\"/><path d=\"M10 12h4\"/>","archive-restore":"<rect width=\"20\" height=\"5\" x=\"2\" y=\"3\" rx=\"1\"/><path d=\"M4 8v11a2 2 0 0 0 2 2h2\"/><path d=\"M20 8v11a2 2 0 0 1-2 2h-2\"/><path d=\"m9 15 3-3 3 3\"/><path d=\"M12 12v9\"/>","arrow-left":"<path d=\"m12 19-7-7 7-7\"/><path d=\"M19 12H5\"/>","arrow-right":"<path d=\"M5 12h14\"/><path d=\"m12 5 7 7-7 7\"/>","badge-check":"<path d=\"M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z\"/><path d=\"m9 12 2 2 4-4\"/>","badge-dollar-sign":"<path d=\"M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z\"/><path d=\"M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8\"/><path d=\"M12 18V6\"/>","ban":"<circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"m4.9 4.9 14.2 14.2\"/>","banknote":"<rect width=\"20\" height=\"12\" x=\"2\" y=\"6\" rx=\"2\"/><circle cx=\"12\" cy=\"12\" r=\"2\"/><path d=\"M6 12h.01M18 12h.01\"/>","bell":"<path d=\"M10.268 21a2 2 0 0 0 3.464 0\"/><path d=\"M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326\"/>","bell-off":"<path d=\"M10.268 21a2 2 0 0 0 3.464 0\"/><path d=\"M17 17H4a1 1 0 0 1-.74-1.673C4.59 13.956 6 12.499 6 8a6 6 0 0 1 .258-1.742\"/><path d=\"m2 2 20 20\"/><path d=\"M8.668 3.01A6 6 0 0 1 18 8c0 2.687.77 4.653 1.707 6.05\"/>","bell-ring":"<path d=\"M10.268 21a2 2 0 0 0 3.464 0\"/><path d=\"M22 8c0-2.3-.8-4.3-2-6\"/><path d=\"M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326\"/><path d=\"M4 2C2.8 3.7 2 5.7 2 8\"/>","bold":"<path d=\"M6 12h9a4 4 0 0 1 0 8H7a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h7a4 4 0 0 1 0 8\"/>","boxes":"<path d=\"M2.97 12.92A2 2 0 0 0 2 14.63v3.24a2 2 0 0 0 .97 1.71l3 1.8a2 2 0 0 0 2.06 0L12 19v-5.5l-5-3-4.03 2.42Z\"/><path d=\"m7 16.5-4.74-2.85\"/><path d=\"m7 16.5 5-3\"/><path d=\"M7 16.5v5.17\"/><path d=\"M12 13.5V19l3.97 2.38a2 2 0 0 0 2.06 0l3-1.8a2 2 0 0 0 .97-1.71v-3.24a2 2 0 0 0-.97-1.71L17 10.5l-5 3Z\"/><path d=\"m17 16.5-5-3\"/><path d=\"m17 16.5 4.74-2.85\"/><path d=\"M17 16.5v5.17\"/><path d=\"M7.97 4.42A2 2 0 0 0 7 6.13v4.37l5 3 5-3V6.13a2 2 0 0 0-.97-1.71l-3-1.8a2 2 0 0 0-2.06 0l-3 1.8Z\"/><path d=\"M12 8 7.26 5.15\"/><path d=\"m12 8 4.74-2.85\"/><path d=\"M12 13.5V8\"/>","calculator":"<rect width=\"16\" height=\"20\" x=\"4\" y=\"2\" rx=\"2\"/><line x1=\"8\" x2=\"16\" y1=\"6\" y2=\"6\"/><line x1=\"16\" x2=\"16\" y1=\"14\" y2=\"18\"/><path d=\"M16 10h.01\"/><path d=\"M12 10h.01\"/><path d=\"M8 10h.01\"/><path d=\"M12 14h.01\"/><path d=\"M8 14h.01\"/><path d=\"M12 18h.01\"/><path d=\"M8 18h.01\"/>","calendar":"<path d=\"M8 2v4\"/><path d=\"M16 2v4\"/><rect width=\"18\" height=\"18\" x=\"3\" y=\"4\" rx=\"2\"/><path d=\"M3 10h18\"/>","calendar-check":"<path d=\"M8 2v4\"/><path d=\"M16 2v4\"/><rect width=\"18\" height=\"18\" x=\"3\" y=\"4\" rx=\"2\"/><path d=\"M3 10h18\"/><path d=\"m9 16 2 2 4-4\"/>","calendar-clock":"<path d=\"M21 7.5V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h3.5\"/><path d=\"M16 2v4\"/><path d=\"M8 2v4\"/><path d=\"M3 10h5\"/><path d=\"M17.5 17.5 16 16.3V14\"/><circle cx=\"16\" cy=\"16\" r=\"6\"/>","calendar-days":"<path d=\"M8 2v4\"/><path d=\"M16 2v4\"/><rect width=\"18\" height=\"18\" x=\"3\" y=\"4\" rx=\"2\"/><path d=\"M3 10h18\"/><path d=\"M8 14h.01\"/><path d=\"M12 14h.01\"/><path d=\"M16 14h.01\"/><path d=\"M8 18h.01\"/><path d=\"M12 18h.01\"/><path d=\"M16 18h.01\"/>","camera":"<path d=\"M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z\"/><circle cx=\"12\" cy=\"13\" r=\"3\"/>","chart-column":"<path d=\"M3 3v16a2 2 0 0 0 2 2h16\"/><path d=\"M18 17V9\"/><path d=\"M13 17V5\"/><path d=\"M8 17v-3\"/>","check":"<path d=\"M20 6 9 17l-5-5\"/>","chevron-down":"<path d=\"m6 9 6 6 6-6\"/>","chevron-right":"<path d=\"m9 18 6-6-6-6\"/>","chevron-up":"<path d=\"m18 15-6-6-6 6\"/>","circle":"<circle cx=\"12\" cy=\"12\" r=\"10\"/>","circle-alert":"<circle cx=\"12\" cy=\"12\" r=\"10\"/><line x1=\"12\" x2=\"12\" y1=\"8\" y2=\"12\"/><line x1=\"12\" x2=\"12.01\" y1=\"16\" y2=\"16\"/>","circle-check":"<circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"m9 12 2 2 4-4\"/>","circle-dollar-sign":"<circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8\"/><path d=\"M12 18V6\"/>","circle-x":"<circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"m15 9-6 6\"/><path d=\"m9 9 6 6\"/>","clipboard-check":"<rect width=\"8\" height=\"4\" x=\"8\" y=\"2\" rx=\"1\" ry=\"1\"/><path d=\"M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2\"/><path d=\"m9 14 2 2 4-4\"/>","clipboard-list":"<rect width=\"8\" height=\"4\" x=\"8\" y=\"2\" rx=\"1\" ry=\"1\"/><path d=\"M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2\"/><path d=\"M12 11h4\"/><path d=\"M12 16h4\"/><path d=\"M8 11h.01\"/><path d=\"M8 16h.01\"/>","clock":"<circle cx=\"12\" cy=\"12\" r=\"10\"/><polyline points=\"12 6 12 12 16 14\"/>","cloud":"<path d=\"M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z\"/>","cloud-off":"<path d=\"m2 2 20 20\"/><path d=\"M5.782 5.782A7 7 0 0 0 9 19h8.5a4.5 4.5 0 0 0 1.307-.193\"/><path d=\"M21.532 16.5A4.5 4.5 0 0 0 17.5 10h-1.79A7.008 7.008 0 0 0 10 5.07\"/>","cloud-upload":"<path d=\"M12 13v8\"/><path d=\"M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242\"/><path d=\"m8 17 4-4 4 4\"/>","coffee":"<path d=\"M10 2v2\"/><path d=\"M14 2v2\"/><path d=\"M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1\"/><path d=\"M6 2v2\"/>","contact-round":"<path d=\"M16 2v2\"/><path d=\"M17.915 22a6 6 0 0 0-12 0\"/><path d=\"M8 2v2\"/><circle cx=\"12\" cy=\"12\" r=\"4\"/><rect x=\"3\" y=\"4\" width=\"18\" height=\"18\" rx=\"2\"/>","copy":"<rect width=\"14\" height=\"14\" x=\"8\" y=\"8\" rx=\"2\" ry=\"2\"/><path d=\"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2\"/>","cup-soda":"<path d=\"m6 8 1.75 12.28a2 2 0 0 0 2 1.72h4.54a2 2 0 0 0 2-1.72L18 8\"/><path d=\"M5 8h14\"/><path d=\"M7 15a6.47 6.47 0 0 1 5 0 6.47 6.47 0 0 0 5 0\"/><path d=\"m12 8 1-6h2\"/>","delete":"<path d=\"M10 5a2 2 0 0 0-1.344.519l-6.328 5.74a1 1 0 0 0 0 1.481l6.328 5.741A2 2 0 0 0 10 19h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2z\"/><path d=\"m12 9 6 6\"/><path d=\"m18 9-6 6\"/>","download":"<path d=\"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4\"/><polyline points=\"7 10 12 15 17 10\"/><line x1=\"12\" x2=\"12\" y1=\"15\" y2=\"3\"/>","droplet":"<path d=\"M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z\"/>","ellipsis-vertical":"<circle cx=\"12\" cy=\"12\" r=\"1\"/><circle cx=\"12\" cy=\"5\" r=\"1\"/><circle cx=\"12\" cy=\"19\" r=\"1\"/>","eye-off":"<path d=\"M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49\"/><path d=\"M14.084 14.158a3 3 0 0 1-4.242-4.242\"/><path d=\"M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143\"/><path d=\"m2 2 20 20\"/>","file-text":"<path d=\"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z\"/><path d=\"M14 2v4a2 2 0 0 0 2 2h4\"/><path d=\"M10 9H8\"/><path d=\"M16 13H8\"/><path d=\"M16 17H8\"/>","flame":"<path d=\"M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z\"/>","flower-2":"<path d=\"M12 5a3 3 0 1 1 3 3m-3-3a3 3 0 1 0-3 3m3-3v1M9 8a3 3 0 1 0 3 3M9 8h1m5 0a3 3 0 1 1-3 3m3-3h-1m-2 3v-1\"/><circle cx=\"12\" cy=\"8\" r=\"2\"/><path d=\"M12 10v12\"/><path d=\"M12 22c4.2 0 7-1.667 7-5-4.2 0-7 1.667-7 5Z\"/><path d=\"M12 22c-4.2 0-7-1.667-7-5 4.2 0 7 1.667 7 5Z\"/>","hand-coins":"<path d=\"M11 15h2a2 2 0 1 0 0-4h-3c-.6 0-1.1.2-1.4.6L3 17\"/><path d=\"m7 21 1.6-1.4c.3-.4.8-.6 1.4-.6h4c1.1 0 2.1-.4 2.8-1.2l4.6-4.4a2 2 0 0 0-2.75-2.91l-4.2 3.9\"/><path d=\"m2 16 6 6\"/><circle cx=\"16\" cy=\"9\" r=\"2.9\"/><circle cx=\"6\" cy=\"5\" r=\"3\"/>","history":"<path d=\"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8\"/><path d=\"M3 3v5h5\"/><path d=\"M12 7v5l4 2\"/>","hourglass":"<path d=\"M5 22h14\"/><path d=\"M5 2h14\"/><path d=\"M17 22v-4.172a2 2 0 0 0-.586-1.414L12 12l-4.414 4.414A2 2 0 0 0 7 17.828V22\"/><path d=\"M7 2v4.172a2 2 0 0 0 .586 1.414L12 12l4.414-4.414A2 2 0 0 0 17 6.172V2\"/>","image":"<rect width=\"18\" height=\"18\" x=\"3\" y=\"3\" rx=\"2\" ry=\"2\"/><circle cx=\"9\" cy=\"9\" r=\"2\"/><path d=\"m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21\"/>","image-off":"<line x1=\"2\" x2=\"22\" y1=\"2\" y2=\"22\"/><path d=\"M10.41 10.41a2 2 0 1 1-2.83-2.83\"/><line x1=\"13.5\" x2=\"6\" y1=\"13.5\" y2=\"21\"/><line x1=\"18\" x2=\"21\" y1=\"12\" y2=\"15\"/><path d=\"M3.59 3.59A1.99 1.99 0 0 0 3 5v14a2 2 0 0 0 2 2h14c.55 0 1.052-.22 1.41-.59\"/><path d=\"M21 15V5a2 2 0 0 0-2-2H9\"/>","inbox":"<polyline points=\"22 12 16 12 14 15 10 15 8 12 2 12\"/><path d=\"M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z\"/>","info":"<circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"M12 16v-4\"/><path d=\"M12 8h.01\"/>","key-round":"<path d=\"M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z\"/><circle cx=\"16.5\" cy=\"7.5\" r=\".5\" fill=\"currentColor\"/>","layout-dashboard":"<rect width=\"7\" height=\"9\" x=\"3\" y=\"3\" rx=\"1\"/><rect width=\"7\" height=\"5\" x=\"14\" y=\"3\" rx=\"1\"/><rect width=\"7\" height=\"9\" x=\"14\" y=\"12\" rx=\"1\"/><rect width=\"7\" height=\"5\" x=\"3\" y=\"16\" rx=\"1\"/>","layout-grid":"<rect width=\"7\" height=\"7\" x=\"3\" y=\"3\" rx=\"1\"/><rect width=\"7\" height=\"7\" x=\"14\" y=\"3\" rx=\"1\"/><rect width=\"7\" height=\"7\" x=\"14\" y=\"14\" rx=\"1\"/><rect width=\"7\" height=\"7\" x=\"3\" y=\"14\" rx=\"1\"/>","leaf":"<path d=\"M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z\"/><path d=\"M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12\"/>","lightbulb":"<path d=\"M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5\"/><path d=\"M9 18h6\"/><path d=\"M10 22h4\"/>","link-2-off":"<path d=\"M9 17H7A5 5 0 0 1 7 7\"/><path d=\"M15 7h2a5 5 0 0 1 4 8\"/><line x1=\"8\" x2=\"12\" y1=\"12\" y2=\"12\"/><line x1=\"2\" x2=\"22\" y1=\"2\" y2=\"22\"/>","list":"<path d=\"M3 12h.01\"/><path d=\"M3 18h.01\"/><path d=\"M3 6h.01\"/><path d=\"M8 12h13\"/><path d=\"M8 18h13\"/><path d=\"M8 6h13\"/>","lock":"<rect width=\"18\" height=\"11\" x=\"3\" y=\"11\" rx=\"2\" ry=\"2\"/><path d=\"M7 11V7a5 5 0 0 1 10 0v4\"/>","lock-open":"<rect width=\"18\" height=\"11\" x=\"3\" y=\"11\" rx=\"2\" ry=\"2\"/><path d=\"M7 11V7a5 5 0 0 1 9.9-1\"/>","log-in":"<path d=\"M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4\"/><polyline points=\"10 17 15 12 10 7\"/><line x1=\"15\" x2=\"3\" y1=\"12\" y2=\"12\"/>","log-out":"<path d=\"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4\"/><polyline points=\"16 17 21 12 16 7\"/><line x1=\"21\" x2=\"9\" y1=\"12\" y2=\"12\"/>","menu":"<line x1=\"4\" x2=\"20\" y1=\"12\" y2=\"12\"/><line x1=\"4\" x2=\"20\" y1=\"6\" y2=\"6\"/><line x1=\"4\" x2=\"20\" y1=\"18\" y2=\"18\"/>","minus":"<path d=\"M5 12h14\"/>","moon":"<path d=\"M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z\"/>","package":"<path d=\"M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z\"/><path d=\"M12 22V12\"/><path d=\"m3.3 7 7.703 4.734a2 2 0 0 0 1.994 0L20.7 7\"/><path d=\"m7.5 4.27 9 5.15\"/>","package-check":"<path d=\"m16 16 2 2 4-4\"/><path d=\"M21 10V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l2-1.14\"/><path d=\"m7.5 4.27 9 5.15\"/><polyline points=\"3.29 7 12 12 20.71 7\"/><line x1=\"12\" x2=\"12\" y1=\"22\" y2=\"12\"/>","package-open":"<path d=\"M12 22v-9\"/><path d=\"M15.17 2.21a1.67 1.67 0 0 1 1.63 0L21 4.57a1.93 1.93 0 0 1 0 3.36L8.82 14.79a1.655 1.655 0 0 1-1.64 0L3 12.43a1.93 1.93 0 0 1 0-3.36z\"/><path d=\"M20 13v3.87a2.06 2.06 0 0 1-1.11 1.83l-6 3.08a1.93 1.93 0 0 1-1.78 0l-6-3.08A2.06 2.06 0 0 1 4 16.87V13\"/><path d=\"M21 12.43a1.93 1.93 0 0 0 0-3.36L8.83 2.2a1.64 1.64 0 0 0-1.63 0L3 4.57a1.93 1.93 0 0 0 0 3.36l12.18 6.86a1.636 1.636 0 0 0 1.63 0z\"/>","palette":"<circle cx=\"13.5\" cy=\"6.5\" r=\".5\" fill=\"currentColor\"/><circle cx=\"17.5\" cy=\"10.5\" r=\".5\" fill=\"currentColor\"/><circle cx=\"8.5\" cy=\"7.5\" r=\".5\" fill=\"currentColor\"/><circle cx=\"6.5\" cy=\"12.5\" r=\".5\" fill=\"currentColor\"/><path d=\"M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z\"/>","pencil":"<path d=\"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z\"/><path d=\"m15 5 4 4\"/>","pin":"<path d=\"M12 17v5\"/><path d=\"M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z\"/>","plus":"<path d=\"M5 12h14\"/><path d=\"M12 5v14\"/>","printer":"<path d=\"M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2\"/><path d=\"M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6\"/><rect x=\"6\" y=\"14\" width=\"12\" height=\"8\" rx=\"1\"/>","qr-code":"<rect width=\"5\" height=\"5\" x=\"3\" y=\"3\" rx=\"1\"/><rect width=\"5\" height=\"5\" x=\"16\" y=\"3\" rx=\"1\"/><rect width=\"5\" height=\"5\" x=\"3\" y=\"16\" rx=\"1\"/><path d=\"M21 16h-3a2 2 0 0 0-2 2v3\"/><path d=\"M21 21v.01\"/><path d=\"M12 7v3a2 2 0 0 1-2 2H7\"/><path d=\"M3 12h.01\"/><path d=\"M12 3h.01\"/><path d=\"M12 16v.01\"/><path d=\"M16 12h1\"/><path d=\"M21 12v.01\"/><path d=\"M12 21v-1\"/>","receipt":"<path d=\"M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z\"/><path d=\"M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8\"/><path d=\"M12 17.5v-11\"/>","receipt-text":"<path d=\"M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z\"/><path d=\"M14 8H8\"/><path d=\"M16 12H8\"/><path d=\"M13 16H8\"/>","refresh-cw":"<path d=\"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8\"/><path d=\"M21 3v5h-5\"/><path d=\"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16\"/><path d=\"M8 16H3v5\"/>","rotate-ccw":"<path d=\"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8\"/><path d=\"M3 3v5h5\"/>","rotate-cw":"<path d=\"M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8\"/><path d=\"M21 3v5h-5\"/>","save":"<path d=\"M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z\"/><path d=\"M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7\"/><path d=\"M7 3v4a1 1 0 0 0 1 1h7\"/>","scale":"<path d=\"m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z\"/><path d=\"m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z\"/><path d=\"M7 21h10\"/><path d=\"M12 3v18\"/><path d=\"M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2\"/>","search":"<circle cx=\"11\" cy=\"11\" r=\"8\"/><path d=\"m21 21-4.3-4.3\"/>","search-x":"<path d=\"m13.5 8.5-5 5\"/><path d=\"m8.5 8.5 5 5\"/><circle cx=\"11\" cy=\"11\" r=\"8\"/><path d=\"m21 21-4.3-4.3\"/>","send":"<path d=\"M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z\"/><path d=\"m21.854 2.147-10.94 10.939\"/>","settings":"<path d=\"M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z\"/><circle cx=\"12\" cy=\"12\" r=\"3\"/>","share-2":"<circle cx=\"18\" cy=\"5\" r=\"3\"/><circle cx=\"6\" cy=\"12\" r=\"3\"/><circle cx=\"18\" cy=\"19\" r=\"3\"/><line x1=\"8.59\" x2=\"15.42\" y1=\"13.51\" y2=\"17.49\"/><line x1=\"15.41\" x2=\"8.59\" y1=\"6.51\" y2=\"10.49\"/>","sheet":"<rect width=\"18\" height=\"18\" x=\"3\" y=\"3\" rx=\"2\" ry=\"2\"/><line x1=\"3\" x2=\"21\" y1=\"9\" y2=\"9\"/><line x1=\"3\" x2=\"21\" y1=\"15\" y2=\"15\"/><line x1=\"9\" x2=\"9\" y1=\"9\" y2=\"21\"/><line x1=\"15\" x2=\"15\" y1=\"9\" y2=\"21\"/>","shield-check":"<path d=\"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z\"/><path d=\"m9 12 2 2 4-4\"/>","shield-x":"<path d=\"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z\"/><path d=\"m14.5 9.5-5 5\"/><path d=\"m9.5 9.5 5 5\"/>","shopping-bag":"<path d=\"M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z\"/><path d=\"M3 6h18\"/><path d=\"M16 10a4 4 0 0 1-8 0\"/>","shopping-basket":"<path d=\"m15 11-1 9\"/><path d=\"m19 11-4-7\"/><path d=\"M2 11h20\"/><path d=\"m3.5 11 1.6 7.4a2 2 0 0 0 2 1.6h9.8a2 2 0 0 0 2-1.6l1.7-7.4\"/><path d=\"M4.5 15.5h15\"/><path d=\"m5 11 4-7\"/><path d=\"m9 11 1 9\"/>","shopping-cart":"<circle cx=\"8\" cy=\"21\" r=\"1\"/><circle cx=\"19\" cy=\"21\" r=\"1\"/><path d=\"M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12\"/>","sliders-horizontal":"<line x1=\"21\" x2=\"14\" y1=\"4\" y2=\"4\"/><line x1=\"10\" x2=\"3\" y1=\"4\" y2=\"4\"/><line x1=\"21\" x2=\"12\" y1=\"12\" y2=\"12\"/><line x1=\"8\" x2=\"3\" y1=\"12\" y2=\"12\"/><line x1=\"21\" x2=\"16\" y1=\"20\" y2=\"20\"/><line x1=\"12\" x2=\"3\" y1=\"20\" y2=\"20\"/><line x1=\"14\" x2=\"14\" y1=\"2\" y2=\"6\"/><line x1=\"8\" x2=\"8\" y1=\"10\" y2=\"14\"/><line x1=\"16\" x2=\"16\" y1=\"18\" y2=\"22\"/>","snowflake":"<path d=\"m10 20-1.25-2.5L6 18\"/><path d=\"M10 4 8.75 6.5 6 6\"/><path d=\"m14 20 1.25-2.5L18 18\"/><path d=\"m14 4 1.25 2.5L18 6\"/><path d=\"m17 21-3-6h-4\"/><path d=\"m17 3-3 6 1.5 3\"/><path d=\"M2 12h6.5L10 9\"/><path d=\"m20 10-1.5 2 1.5 2\"/><path d=\"M22 12h-6.5L14 15\"/><path d=\"m4 10 1.5 2L4 14\"/><path d=\"m7 21 3-6-1.5-3\"/><path d=\"m7 3 3 6h4\"/>","sparkles":"<path d=\"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z\"/><path d=\"M20 3v4\"/><path d=\"M22 5h-4\"/><path d=\"M4 17v2\"/><path d=\"M5 18H3\"/>","sticky-note":"<path d=\"M16 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V8Z\"/><path d=\"M15 3v4a2 2 0 0 0 2 2h4\"/>","store":"<path d=\"m2 7 4.41-4.41A2 2 0 0 1 7.83 2h8.34a2 2 0 0 1 1.42.59L22 7\"/><path d=\"M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8\"/><path d=\"M15 22v-4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4\"/><path d=\"M2 7h20\"/><path d=\"M22 7v3a2 2 0 0 1-2 2a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 16 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 12 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 8 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 4 12a2 2 0 0 1-2-2V7\"/>","sun":"<circle cx=\"12\" cy=\"12\" r=\"4\"/><path d=\"M12 2v2\"/><path d=\"M12 20v2\"/><path d=\"m4.93 4.93 1.41 1.41\"/><path d=\"m17.66 17.66 1.41 1.41\"/><path d=\"M2 12h2\"/><path d=\"M20 12h2\"/><path d=\"m6.34 17.66-1.41 1.41\"/><path d=\"m19.07 4.93-1.41 1.41\"/>","tag":"<path d=\"M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z\"/><circle cx=\"7.5\" cy=\"7.5\" r=\".5\" fill=\"currentColor\"/>","trash-2":"<path d=\"M3 6h18\"/><path d=\"M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6\"/><path d=\"M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2\"/><line x1=\"10\" x2=\"10\" y1=\"11\" y2=\"17\"/><line x1=\"14\" x2=\"14\" y1=\"11\" y2=\"17\"/>","trending-down":"<polyline points=\"22 17 13.5 8.5 8.5 13.5 2 7\"/><polyline points=\"16 17 22 17 22 11\"/>","trending-up":"<polyline points=\"22 7 13.5 15.5 8.5 10.5 2 17\"/><polyline points=\"16 7 22 7 22 13\"/>","triangle-alert":"<path d=\"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3\"/><path d=\"M12 9v4\"/><path d=\"M12 17h.01\"/>","truck":"<path d=\"M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2\"/><path d=\"M15 18H9\"/><path d=\"M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14\"/><circle cx=\"17\" cy=\"18\" r=\"2\"/><circle cx=\"7\" cy=\"18\" r=\"2\"/>","user-plus":"<path d=\"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2\"/><circle cx=\"9\" cy=\"7\" r=\"4\"/><line x1=\"19\" x2=\"19\" y1=\"8\" y2=\"14\"/><line x1=\"22\" x2=\"16\" y1=\"11\" y2=\"11\"/>","user-round":"<circle cx=\"12\" cy=\"8\" r=\"5\"/><path d=\"M20 21a8 8 0 0 0-16 0\"/>","users":"<path d=\"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2\"/><circle cx=\"9\" cy=\"7\" r=\"4\"/><path d=\"M22 21v-2a4 4 0 0 0-3-3.87\"/><path d=\"M16 3.13a4 4 0 0 1 0 7.75\"/>","utensils-crossed":"<path d=\"m16 2-2.3 2.3a3 3 0 0 0 0 4.2l1.8 1.8a3 3 0 0 0 4.2 0L22 8\"/><path d=\"M15 15 3.3 3.3a4.2 4.2 0 0 0 0 6l7.3 7.3c.7.7 2 .7 2.8 0L15 15Zm0 0 7 7\"/><path d=\"m2.1 21.8 6.4-6.3\"/><path d=\"m19 5-7 7\"/>","wallet":"<path d=\"M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1\"/><path d=\"M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4\"/>","wifi-off":"<path d=\"M12 20h.01\"/><path d=\"M8.5 16.429a5 5 0 0 1 7 0\"/><path d=\"M5 12.859a10 10 0 0 1 5.17-2.69\"/><path d=\"M19 12.859a10 10 0 0 0-2.007-1.523\"/><path d=\"M2 8.82a15 15 0 0 1 4.177-2.643\"/><path d=\"M22 8.82a15 15 0 0 0-11.288-3.764\"/><path d=\"m2 2 20 20\"/>","wrench":"<path d=\"M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z\"/>","x":"<path d=\"M18 6 6 18\"/><path d=\"m6 6 12 12\"/>","zoom-in":"<circle cx=\"11\" cy=\"11\" r=\"8\"/><line x1=\"21\" x2=\"16.65\" y1=\"21\" y2=\"16.65\"/><line x1=\"11\" x2=\"11\" y1=\"8\" y2=\"14\"/><line x1=\"8\" x2=\"14\" y1=\"11\" y2=\"11\"/>","zoom-out":"<circle cx=\"11\" cy=\"11\" r=\"8\"/><line x1=\"21\" x2=\"16.65\" y1=\"21\" y2=\"16.65\"/><line x1=\"8\" x2=\"14\" y1=\"11\" y2=\"11\"/>"};
'use strict';
/* =====================================================================
   INTI: utilitas, ikon, format, penyimpanan lokal, panggilan server,
   toast, bottom sheet/panel/modal, pemuat pustaka (lazy CDN)
   ===================================================================== */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const esc = s => String(s === undefined || s === null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const num = v => { const n = Number(v); return isFinite(n) ? n : 0; };
const rp = (n, sign) => { n = Math.round(num(n)); const s = 'Rp' + Math.abs(n).toLocaleString('id-ID'); return n < 0 ? '−' + s : (sign && n > 0 ? '+' + s : s); };
const rpShort = n => { n = num(n); if (Math.abs(n) >= 1e6) return (Math.round(n / 1e5) / 10).toLocaleString('id-ID') + 'jt'; if (Math.abs(n) >= 1e3) return Math.round(n / 1e3) + 'rb'; return String(n); };
const fmtN = (n, d = 2) => { n = num(n); return (Math.round(n * 10 ** d) / 10 ** d).toLocaleString('id-ID', { maximumFractionDigits: d }); };
const parseRp = s => num(String(s || '').replace(/[^\d-]/g, ''));
const HARI = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'];
const BULAN = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
const BULAN_P = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
const _fmtJkt = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Jakarta', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' });
function jktParts(d = new Date()) { const o = {}; _fmtJkt.formatToParts(d).forEach(p => { o[p.type] = p.value; }); return o; }
const todayStr = () => { const p = jktParts(); return `${p.year}-${p.month}-${p.day}`; };
const nowJam = () => { const p = jktParts(); return `${p.hour}:${p.minute}`; };
const addDays = (t, n) => { const d = new Date(t + 'T12:00:00Z'); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); };
const dObj = t => new Date(String(t).slice(0, 10) + 'T12:00:00Z');
const tglPanjang = t => { if (!t) return '-'; const d = dObj(t); return `${HARI[d.getUTCDay()]}, ${d.getUTCDate()} ${BULAN[d.getUTCMonth()]} ${d.getUTCFullYear()}`; };
const tglPendek = t => { if (!t) return '-'; const d = dObj(t); return `${('0' + d.getUTCDate()).slice(-2)} ${BULAN[d.getUTCMonth()]} ${d.getUTCFullYear()}`; };
const tglHari = t => { if (!t) return '-'; const d = dObj(t); return `${HARI[d.getUTCDay()]}, ${d.getUTCDate()} ${BULAN[d.getUTCMonth()]}`; };
const tglDM = t => { const d = dObj(t); return `${('0' + d.getUTCDate()).slice(-2)} ${BULAN[d.getUTCMonth()]}`; };
const blnPanjang = p => { const [y, m] = String(p).split('-'); return `${BULAN_P[Number(m) - 1]} ${y}`; };
const inisial = n => String(n || '?').split(/\s+/).filter(Boolean).slice(0, 2).map(x => x[0]).join('').toUpperCase();
const debounce = (fn, ms = 250) => { let t; return (...a) => { clearTimeout(t); t = setTimeout(() => fn(...a), ms); }; };
const uniq = a => Array.from(new Set(a));
const sum = (a, f) => a.reduce((s, x) => s + num(f ? f(x) : x), 0);
const isOwner = () => S.user && S.user.Peran === 'Pemilik';
const isDesk = () => window.matchMedia('(min-width:1024px)').matches;

/** Ikon Lucide (outline 1.75px) dari kamus tertanam — tanpa unduhan tambahan. */
function I(name, cls = '') {
  const body = ICONS[name] || ICONS['circle'];
  return `<svg class="ic ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;
}

/** localStorage aman (bisa gagal di mode privat / iframe). */
const ls = {
  get(k, def) { try { const v = localStorage.getItem(k); return v === null ? def : JSON.parse(v); } catch (e) { return def; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } },
  del(k) { try { localStorage.removeItem(k); } catch (e) { } }
};

/* ---------------- Panggilan REST API GAS (GAS-PRO-API) ----------------
   Semua POST memakai Content-Type text/plain agar browser TIDAK mengirim
   preflight OPTIONS (yang ditolak Google Apps Script). Respons selalu JSON. */
const GAS_URL = String((window.APP_CONFIG || {}).GAS_URL || '').trim();
const gasUrlOk = () => !!GAS_URL && !/GANTI|XXXX|ISI_URL/i.test(GAS_URL) && /^https?:\/\//.test(GAS_URL);
async function gasFetch(url, init = {}, timeoutMs = 60000) {
  if (!gasUrlOk()) { const e = new Error('URL backend belum diisi. Buka js/config.js lalu isi GAS_URL dengan URL Web App /exec.'); e.code = 'CONFIG'; throw e; }
  const ctrl = window.AbortController ? new AbortController() : null;
  const timer = ctrl ? setTimeout(() => ctrl.abort(), timeoutMs) : 0;
  let res;
  try {
    res = await fetch(url, Object.assign({ redirect: 'follow', cache: 'no-store', credentials: 'omit', signal: ctrl ? ctrl.signal : undefined }, init));
  } catch (e) {
    const err = new Error(navigator.onLine === false ? 'Tidak ada koneksi internet. Coba lagi setelah sinyal kembali.' : (e && e.name === 'AbortError') ? 'Server terlalu lama merespons. Coba lagi.' : 'Gagal menghubungi server. Periksa koneksi atau URL backend di js/config.js.');
    err.code = 'NET'; throw err;
  } finally { if (timer) clearTimeout(timer); }
  const txt = await res.text();
  try { return JSON.parse(txt); }
  catch (e) {
    const err = new Error(/<!doctype|<html/i.test(txt) ? 'Backend membalas halaman HTML, bukan JSON. Pastikan Web App di-deploy dengan akses "Siapa saja" (Anyone) dan URL /exec di js/config.js benar.' : 'Respons server tidak valid (HTTP ' + res.status + ').');
    err.code = 'NET'; throw err;
  }
}
/** POST JSON sebagai text/plain → {success, data, message, code} */
const gasPost = (action, payload, token) => gasFetch(GAS_URL, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ action, token: token || '', payload: payload || {} }) });
/** GET publik (config, verifikasi QR) */
const gasGet = params => gasFetch(GAS_URL + (GAS_URL.includes('?') ? '&' : '?') + new URLSearchParams(params).toString());
/** Satu pintu ke server untuk aksi bersesi. Melempar Error berisi pesan yang ramah. */
async function api(action, payload = {}) {
  const res = await gasPost(action, payload, S.token);
  if (!res || !res.success) {
    const err = new Error((res && res.message) || 'Terjadi kesalahan di server.'); err.code = res && res.code;
    if (err.code === 'SESI') { toast(err.message, 'err'); logout(true); }
    throw err;
  }
  return res.data;
}
const appBaseUrl = () => location.origin + location.pathname.replace(/index\.html$/, '');
const verifUrl = st => appBaseUrl() + '?v=' + encodeURIComponent((st && (st.KodeQR || (st.ID && st.KodeVerifikasi ? st.ID + '.' + st.KodeVerifikasi : st.ID))) || '');
/** Jalankan aksi dengan status memuat pada tombol + toast error otomatis. */
async function withBtn(btn, fn) {
  if (btn) { btn.classList.add('loading'); btn.disabled = true; }
  try { return await fn(); }
  catch (e) { if (e.code !== 'SESI') toast(e.message, 'err', 5200); return undefined; }
  finally { if (btn && btn.isConnected) { btn.classList.remove('loading'); btn.disabled = false; } }
}

/* ---------------- Toast ---------------- */
function toast(msg, type = 'ok', ms = 3200) {
  const icon = { ok: 'circle-check', err: 'circle-alert', info: 'info', warn: 'triangle-alert' }[type] || 'info';
  const el = document.createElement('div');
  el.className = 'toast ' + (type === 'ok' ? '' : type);
  el.setAttribute('role', type === 'err' ? 'alert' : 'status');
  el.innerHTML = `${I(icon, 'ic-24')}<span>${esc(msg)}</span><button class="x" type="button" aria-label="Tutup notifikasi">${I('x')}</button>`;
  const close = () => { el.classList.add('out'); setTimeout(() => el.remove(), 200); };
  el.querySelector('.x').onclick = close;
  $('#toasts').appendChild(el);
  setTimeout(close, ms);
  while ($('#toasts').children.length > 3) $('#toasts').firstChild.remove();
}

/* ---------------- Sheet / Panel / Modal ---------------- */
const SHEETS = [];
/**
 * @param o {id,title,sub,body,foot,panel(desktop: panel kanan),wide,onClose,cls}
 */
function openSheet(o) {
  closeSheet(o.id, true);
  const root = $('#sheetRoot');
  const ov = document.createElement('div'); ov.className = 'ov'; ov.dataset.sheet = o.id;
  const el = document.createElement('div');
  el.className = 'sheet' + (o.panel ? ' panel' : '') + (o.wide ? ' wide' : '') + (o.cls ? ' ' + o.cls : '');
  el.id = 'sh-' + o.id; el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-label', o.title || 'Dialog');
  el.innerHTML = `<div class="sh-handle"></div>
    <div class="sh-head"><div class="flex-1"><div class="sh-title">${esc(o.title || '')}</div>${o.sub ? `<div class="sh-sub">${o.sub}</div>` : ''}</div>
    <button class="sh-x" type="button" data-act="sheetClose" data-id="${o.id}" aria-label="Tutup">${I('x', 'ic-24')}</button></div>
    <div class="sh-body">${o.body || ''}</div>${o.foot ? `<div class="sh-foot">${o.foot}</div>` : ''}`;
  root.appendChild(ov); root.appendChild(el);
  ov.addEventListener('click', () => closeSheet(o.id));
  SHEETS.push({ id: o.id, el, ov, onClose: o.onClose });
  document.body.style.overflow = 'hidden';
  requestAnimationFrame(() => { ov.classList.add('on'); el.classList.add('on'); });
  setTimeout(() => { const f = el.querySelector('[autofocus]'); if (f && isDesk()) f.focus(); }, 280);
  return el;
}
function closeSheet(id, instant) {
  const i = SHEETS.findIndex(s => s.id === id);
  if (i < 0) return;
  const s = SHEETS.splice(i, 1)[0];
  s.el.classList.remove('on'); s.ov.classList.remove('on');
  const rm = () => { s.el.remove(); s.ov.remove(); };
  if (instant) rm(); else setTimeout(rm, 260);
  if (!SHEETS.length) document.body.style.overflow = '';
  if (s.onClose) s.onClose();
}
const sheetEl = id => $('#sh-' + id);
const topSheet = () => SHEETS[SHEETS.length - 1];

function confirmBox({ title = 'Konfirmasi', text = '', ok = 'Ya, lanjutkan', cancel = 'Batal', danger = false, input = null }) {
  return new Promise(resolve => {
    const id = 'cf' + Date.now();
    let done = false;
    const fin = v => { if (done) return; done = true; closeSheet(id); resolve(v); };
    const el = openSheet({
      id, title, onClose: () => { if (!done) { done = true; resolve(input ? null : false); } },
      body: `<p class="fs-15" style="margin:0 0 ${input ? 14 : 4}px">${text}</p>${input ? `<div class="fld"><label class="lbl" for="cfIn">${esc(input.label || '')} ${input.required ? '<span class="req">*</span>' : ''}</label>
        <textarea class="txa" id="cfIn" placeholder="${esc(input.placeholder || '')}" autofocus>${esc(input.value || '')}</textarea><div class="ferr d-none" id="cfErr">${I('circle-alert', 'ic-16')} Wajib diisi.</div></div>` : ''}`,
      foot: `<button class="bt bt-sec flex-1" type="button" data-x="no">${esc(cancel)}</button><button class="bt ${danger ? 'bt-dan-s' : 'bt-pri'} flex-1" type="button" data-x="ok">${esc(ok)}</button>`
    });
    el.querySelector('[data-x=no]').onclick = () => fin(input ? null : false);
    el.querySelector('[data-x=ok]').onclick = () => {
      if (input) {
        const v = $('#cfIn').value.trim();
        if (input.required && !v) { $('#cfIn').classList.add('err'); $('#cfErr').classList.remove('d-none'); return; }
        fin(v);
      } else fin(true);
    };
  });
}

/** Pratinjau gambar dalam modal (tidak membuka tab baru) + Tutup & Unduh. */
function previewImg(url, title = 'Pratinjau') {
  if (!url) return toast('Tidak ada foto.', 'info');
  const src = url.startsWith('data:') ? url : driveThumb(url, 1600);
  let z = 1, rot = 0;
  const el = openSheet({
    id: 'img', title, wide: true,
    body: `<div class="d-flex justify-content-center gap-2 mb-12"><button class="bt bt-sec bt-sm bt-ic" data-z="-" aria-label="Perkecil">${I('zoom-out')}</button><button class="bt bt-sec bt-sm bt-ic" data-z="+" aria-label="Perbesar">${I('zoom-in')}</button><button class="bt bt-sec bt-sm bt-ic" data-z="r" aria-label="Putar">${I('rotate-cw')}</button></div>
      <div style="overflow:auto;max-height:66vh;text-align:center"><img class="modal-img" id="pvImg" src="${esc(src)}" alt="${esc(title)}" loading="lazy" referrerpolicy="no-referrer"></div>`,
    foot: `<button class="bt bt-sec flex-1" type="button" data-act="sheetClose" data-id="img">Tutup</button>${url.startsWith('data:') ? '' : `<a class="bt bt-pri flex-1" href="${esc(url)}" target="_blank" rel="noopener">${I('download')} Unduh</a>`}`
  });
  el.querySelectorAll('[data-z]').forEach(b => b.onclick = () => {
    if (b.dataset.z === '+') z = Math.min(3, z + .25); else if (b.dataset.z === '-') z = Math.max(.5, z - .25); else rot = (rot + 90) % 360;
    $('#pvImg').style.transform = `scale(${z}) rotate(${rot}deg)`;
  });
}
const driveId = url => { const m = String(url || '').match(/\/d\/([\w-]{10,})|[?&]id=([\w-]{10,})/); return m ? (m[1] || m[2]) : ''; };
const driveThumb = (url, w = 800) => { const id = driveId(url); return id ? `https://drive.google.com/thumbnail?id=${id}&sz=w${w}` : url; };

/* ---------------- Pustaka berat dimuat saat dibutuhkan ---------------- */
const LIBS = {
  chart: 'https://cdn.jsdelivr.net/npm/chart.js@4.4.7/dist/chart.umd.js',
  xlsx: 'https://cdn.jsdelivr.net/npm/xlsx@0.18.5/dist/xlsx.full.min.js',
  jspdf: 'https://cdn.jsdelivr.net/npm/jspdf@2.5.2/dist/jspdf.umd.min.js',
  autotable: 'https://cdn.jsdelivr.net/npm/jspdf-autotable@3.8.4/dist/jspdf.plugin.autotable.min.js',
  h2c: 'https://cdn.jsdelivr.net/npm/html2canvas@1.4.1/dist/html2canvas.min.js',
  qr: 'https://cdn.jsdelivr.net/npm/qrcode-generator@1.4.4/qrcode.js'
};
const _libP = {};
function lib(name) {
  if (!_libP[name]) _libP[name] = new Promise((res, rej) => {
    const s = document.createElement('script'); s.src = LIBS[name]; s.async = true;
    s.onload = () => res(); s.onerror = () => { delete _libP[name]; rej(new Error('Gagal memuat pustaka (' + name + '). Periksa koneksi.')); };
    document.head.appendChild(s);
  });
  return _libP[name];
}
async function libs(...names) { for (const n of names) await lib(n); }

/* ---------------- Foto: kompres di HP (≤1280px, JPEG 70%, <500KB) ---------------- */
function compressImage(file, maxSide = 1280, q = 0.7) {
  return new Promise((resolve, reject) => {
    if (!file) return resolve('');
    if (!/^image\//.test(file.type)) return reject(new Error('Berkas harus berupa gambar (JPG/PNG).'));
    const fr = new FileReader();
    fr.onerror = () => reject(new Error('Gagal membaca foto.'));
    fr.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Format foto tidak didukung.'));
      img.onload = () => {
        const sc = Math.min(1, maxSide / Math.max(img.width, img.height));
        const c = document.createElement('canvas'); c.width = Math.round(img.width * sc); c.height = Math.round(img.height * sc);
        const g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height); g.drawImage(img, 0, 0, c.width, c.height);
        let out = c.toDataURL('image/jpeg', q);
        if (out.length > 680000) out = c.toDataURL('image/jpeg', 0.55);
        resolve(out);
      };
      img.src = fr.result;
    };
    fr.readAsDataURL(file);
  });
}
function downloadBlob(blob, name) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a'); a.href = url; a.download = name; a.rel = 'noopener';
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 4000);
}
const dataUrlToBlob = du => { const [h, b] = du.split(','); const mime = h.match(/:(.*?);/)[1]; const bin = atob(b); const u = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i); return new Blob([u], { type: mime }); };
const blobToDataUrl = b => new Promise(r => { const f = new FileReader(); f.onload = () => r(f.result); f.readAsDataURL(b); });
/** Buka tautan luar (WhatsApp, Drive) lewat anchor — aman di iframe. */
function openExternal(url) { const a = document.createElement('a'); a.href = url; a.target = '_blank'; a.rel = 'noopener'; document.body.appendChild(a); a.click(); a.remove(); }
const waLink = (no, text) => `https://wa.me/${String(no || '').replace(/\D/g, '')}?text=${encodeURIComponent(text)}`;

/* ---------------- Komponen kecil ---------------- */
const bdgMetode = m => `<span class="bdg sm ${m === 'Tunai' ? 'bdg-ok' : ''}">${esc(m)}</span>`;
const bdgStatus = s => {
  const map = { 'Menunggu': 'bdg-warn', 'Menunggu Verifikasi': 'bdg-warn', 'Menunggu Batal': 'bdg-warn', 'Disetujui': 'bdg-ok', 'Dikonfirmasi': 'bdg-ok', 'Terverifikasi': 'bdg-ok', 'Ditolak': 'bdg-dan', 'Batal': 'bdg-dan', 'Diedit': 'bdg-ok', 'Aktif': 'bdg-ok', 'Lunas': 'bdg-dark', 'Selesai': 'bdg-ok', 'Dipesan': 'bdg-warn', 'Diproses': 'bdg-info', 'Buka': 'bdg-ok', 'Tutup': '', 'Dibayar': 'bdg-ok', 'Belum': 'bdg-warn', 'Potong Gaji': 'bdg-dan', 'Abaikan': '', 'Aman': 'bdg-ok', 'Menipis': 'bdg-warn', 'Habis': 'bdg-dan', 'Nonaktif': 'bdg-dan' };
  return `<span class="bdg sm ${map[s] || ''}">${esc(s)}</span>`;
};
const trend = p => p === null || p === undefined ? '<span class="cap">Belum ada pembanding</span>' : `<span class="pill-trend ${p >= 0 ? 'up' : 'down'}">${I(p >= 0 ? 'trending-up' : 'trending-down', 'ic-16')} ${p >= 0 ? '+' : ''}${p}% vs kemarin</span>`;
const skel = (h = 120, n = 3) => Array.from({ length: n }, () => `<div class="sk" style="height:${h}px;margin-bottom:14px"></div>`).join('');
const emptyState = (icon, t, sub = '') => `<div class="empty">${I(icon)}<div class="fw-6" style="color:var(--text)">${esc(t)}</div>${sub ? `<div class="fs-14 mt-6">${sub}</div>` : ''}</div>`;
function stepper(act, val, attrs = '', cls = '') {
  return `<div class="stepper ${cls}"><button type="button" class="sb" data-act="${act}" data-d="-1" ${attrs} aria-label="Kurangi">${I('minus')}</button><span class="sv num" aria-live="polite">${val}</span><button type="button" class="sb plus" data-act="${act}" data-d="1" ${attrs} aria-label="Tambah">${I('plus')}</button></div>`;
}
function fld(label, inner, o = {}) {
  return `<div class="fld ${o.cls || ''}"><label class="lbl" ${o.for ? `for="${o.for}"` : ''}><span>${label}${o.req ? ' <span class="req">*</span>' : ''}${o.opt ? ` <span class="opt">${o.opt}</span>` : ''}</span>${o.right || ''}</label>${inner}${o.hint ? `<div class="fhint">${o.hint}</div>` : ''}<div class="ferr d-none" data-err="${o.for || ''}">${I('circle-alert', 'ic-16')} <span></span></div></div>`;
}
function fieldErr(id, msg) {
  const inp = document.getElementById(id); const e = $(`[data-err="${id}"]`);
  if (inp) inp.classList.toggle('err', !!msg);
  if (e) { e.classList.toggle('d-none', !msg); e.querySelector('span').textContent = msg || ''; }
  if (msg && inp) inp.focus({ preventScroll: false });
  return !msg;
}
const rpInput = (id, val = '', attrs = '') => `<div class="inp-g has-pre"><span class="pre">Rp</span><input class="inp num" id="${id}" inputmode="numeric" autocomplete="off" value="${val === '' || val === null ? '' : Number(val).toLocaleString('id-ID')}" data-rp ${attrs}></div>`;
const getRp = id => parseRp(($('#' + id) || {}).value);
function uploadPrev(id, du) { return `<div class="upload-prev"><img src="${du}" alt="Foto terpilih"><div class="flex-1"><div class="fw-6 fs-14">Foto siap diunggah</div><div class="cap">${Math.round(du.length * 0.75 / 1024)} KB setelah dikompres</div></div><button type="button" class="bt bt-gh bt-sm" data-act="rmUpload" data-id="${id}">${I('trash-2')} Hapus</button></div>`; }
function uploadBox(id, label = 'Ketuk untuk unggah foto nota') {
  if (typeof UPLOADS !== 'undefined' && UPLOADS[id]) return `<div id="${id}Wrap">${uploadPrev(id, UPLOADS[id])}</div>`;
  return `<div id="${id}Wrap"><label class="upload" for="${id}">${I('camera')}<span>${esc(label)}</span><input type="file" id="${id}" accept="image/*" capture="environment" data-upload="${id}"></label></div>`;
}
const UPLOADS = {};

/* ===== LOGIKA BERSAMA NOTA — disalin otomatis dari Kode.gs (identik dengan server) ===== */
function indexMaster(M) {
  const X = { menu: {}, ukuran: {}, bahan: {}, takaran: {}, resep: {}, jenis: {} };
  (M.menu || []).forEach(m => { X.menu[m.ID] = m; });
  (M.ukuran || []).forEach(u => { X.ukuran[u.ID] = u; });
  (M.bahan || []).forEach(b => { X.bahan[b.ID] = b; });
  (M.takaran || []).forEach(t => { (X.takaran[t.IDUkuran] = X.takaran[t.IDUkuran] || []).push(t); });
  (M.resep || []).forEach(r => { (X.resep[r.IDMenu] = X.resep[r.IDMenu] || []).push(r); });
  ((M.settings && M.settings.JENIS_TEH) || []).forEach(j => { X.jenis[j.nama] = j; });
  return X;
}
function promoAktif(p, tanggal, jam) {
  if (!p.Aktif) return false;
  if (p.TglMulai && tanggal < String(p.TglMulai).slice(0, 10)) return false;
  if (p.TglSelesai && tanggal > String(p.TglSelesai).slice(0, 10)) return false;
  if (p.Hari) {
    const d = new Date(tanggal + 'T12:00:00Z').getUTCDay();
    if (String(p.Hari).split(',').map(s => s.trim()).indexOf(String(d)) < 0) return false;
  }
  if (p.JamMulai && jam < String(p.JamMulai).slice(0, 5)) return false;
  if (p.JamSelesai && jam >= String(p.JamSelesai).slice(0, 5)) return false;
  return true;
}
function promoCocok(p, m, qty) {
  const menus = String(p.MenuBerlaku || '').split(',').map(s => s.trim()).filter(Boolean);
  const uk = String(p.UkuranBerlaku || '').split(',').map(s => s.trim()).filter(Boolean);
  if (menus.length && menus.indexOf(m.ID) < 0) return false;
  if (uk.length && uk.indexOf(m.IDUkuran) < 0) return false;
  if (qty < (Number(p.MinBeli) || 1)) return false;
  return true;
}
function diskonPromo(p, harga, qty) {
  const n = Number(p.Nilai) || 0;
  if (p.Jenis === 'Potongan Rp') return { diskon: Math.min(n, harga) * qty, gratis: 0 };
  if (p.Jenis === 'Potongan %') return { diskon: Math.round(harga * Math.min(n, 100) / 100) * qty, gratis: 0 };
  if (p.Jenis === 'Harga Spesial') return { diskon: Math.max(0, harga - n) * qty, gratis: 0 };
  if (p.Jenis === 'Beli X Gratis Y') {
    const x = Number(p.BeliX) || 1, y = Number(p.GratisY) || 1;
    const gratis = Math.floor(qty / (x + y)) * y;
    return { diskon: gratis * harga, gratis: gratis };
  }
  return { diskon: 0, gratis: 0 };
}
/** Batas diskon manual karyawan per nota (yang lebih kecil dari % dan Rp). 0 = tidak boleh. */
function batasDiskon(setelahPromo, S) {
  const pct = Number(S.DISKON_MAKS_PERSEN) || 0, rp = Number(S.DISKON_MAKS_RP) || 0;
  const a = pct > 0 ? Math.round(setelahPromo * pct / 100) : Infinity;
  const b = rp > 0 ? rp : Infinity;
  const c = Math.min(a, b);
  return c === Infinity ? 0 : c;
}
/**
 * @param items [{IDMenu, Qty}]  @param diskon {tipe:'rp'|'pct', nilai}
 */
function hitungNota(items, M, X, tanggal, jam, diskon) {
  const promos = (M.promo || []).filter(p => promoAktif(p, tanggal, jam));
  const lines = []; const agg = {};
  (items || []).forEach(it => { const q = Math.floor(Number(it.Qty) || 0); if (q > 0) agg[it.IDMenu] = (agg[it.IDMenu] || 0) + q; });
  Object.keys(agg).forEach(id => {
    const m = X.menu[id];
    if (!m) throw new Error('Menu tidak ditemukan: ' + id);
    const qty = agg[id], harga = Number(m.HargaJual) || 0;
    let best = { diskon: 0, p: null, gratis: 0 };
    promos.forEach(p => {
      if (!promoCocok(p, m, qty)) return;
      const d = diskonPromo(p, harga, qty);
      if (d.diskon > best.diskon) best = { diskon: d.diskon, p: p, gratis: d.gratis };
    });
    lines.push({
      IDMenu: m.ID, NamaMenu: m.NamaMenu, IDUkuran: m.IDUkuran, Qty: qty, HargaSatuan: harga,
      Diskon: best.diskon, IDPromo: best.p ? best.p.ID : '', NamaPromo: best.p ? best.p.Nama : '', Gratis: best.gratis,
      Subtotal: harga * qty - best.diskon
    });
  });
  const subtotal = lines.reduce((s, l) => s + l.HargaSatuan * l.Qty, 0);
  const diskonPromoTot = lines.reduce((s, l) => s + l.Diskon, 0);
  const setelah = subtotal - diskonPromoTot;
  let dm = 0;
  if (diskon && Number(diskon.nilai) > 0) dm = diskon.tipe === 'pct' ? Math.round(setelah * Math.min(Number(diskon.nilai), 100) / 100) : Math.round(Number(diskon.nilai));
  dm = Math.max(0, Math.min(dm, setelah));
  const ids = []; lines.forEach(l => { if (l.IDPromo && ids.indexOf(l.IDPromo) < 0) ids.push(l.IDPromo); });
  return {
    lines: lines, subtotal: subtotal, diskonPromo: diskonPromoTot, setelahPromo: setelah, diskonManual: dm,
    total: setelah - dm, cup: lines.reduce((s, l) => s + l.Qty, 0), promoIds: ids
  };
}
/** Resep efektif menu: takaran dasar ukuran + gelas cup + perasa/khusus menu (Resep menimpa). */
function resepEfektif(idMenu, X) {
  const m = X.menu[idMenu]; const r = {};
  if (!m) return r;
  const uk = X.ukuran[m.IDUkuran];
  if (uk && uk.IDBahanCup) r[uk.IDBahanCup] = 1;
  const jt = X.jenis[m.JenisTeh]; const biang = jt ? jt.idBahan : '';
  const kb = jt && Number(jt.kantong) > 0 ? Number(jt.kantong) : 1;   // kantong teh per 1x pembuatan biang
  (X.takaran[m.IDUkuran] || []).forEach(t => {
    const c = Number(t.CupPerSatuan) || 0; if (c <= 0) return;
    if (t.IDBahan === 'BIANG') { if (biang) r[biang] = c / kb; } else r[t.IDBahan] = c;
  });
  (X.resep[idMenu] || []).forEach(t => {
    const id = t.IDBahan === 'BIANG' ? biang : t.IDBahan;
    if (!id) return;
    const c = Number(t.CupPerSatuan) || 0;
    if (c > 0) r[id] = t.IDBahan === 'BIANG' ? c / kb : c; else delete r[id];   // negatif = tidak dipakai di menu ini
  });
  return r;
}
/** Pemakaian bahan (satuan stok) untuk baris nota + kresek + permen kembalian. */
function pemakaianBahan(lines, X, kresek, permen, idKresek) {
  const use = {};
  const add = (id, q) => { if (!id || !q) return; use[id] = Math.round(((use[id] || 0) + q) * 1e6) / 1e6; };
  (lines || []).forEach(l => {
    const r = resepEfektif(l.IDMenu, X);
    Object.keys(r).forEach(id => add(id, l.Qty / r[id]));
  });
  if (Number(kresek) > 0 && idKresek) add(idKresek, Number(kresek));
  (permen || []).forEach(p => add(p.IDBahan, Number(p.Pcs) || 0));
  return use;
}
function modalPerCup(idMenu, X) {
  const r = resepEfektif(idMenu, X); let s = 0;
  Object.keys(r).forEach(id => { const b = X.bahan[id]; if (b) s += (Number(b.HargaModalRata2) || 0) / r[id]; });
  return Math.round(s);
}
function namaDasarMenu(m, X) {
  if (!m) return '';
  const pr = [m.Perasa1, m.Perasa2].filter(Boolean).map(id => namaPerasa(X.bahan[id] ? X.bahan[id].Nama : id));
  return (m.JenisTeh || '') + ' ' + (pr.length ? pr.join('-') : 'Original');
}
function namaPerasa(n) { return String(n || '').replace(/^(perasa|sirup|bubuk|rasa)\s+/i, ''); }

/* =====================================================================
   STATE, BOOT, ROUTER SPA (0 ms), SINKRON LATAR BELAKANG, NOTIFIKASI
   ===================================================================== */
const S = {
  cfg: Object.assign({ nama: (window.APP_CONFIG || {}).APP_NAME || 'Gerai Es Teh Poci', logo: '', siap: true, versi: '' }, ls.get('getp.cfg', {})), token: null, exp: 0, user: null, master: null, X: null, live: null, dash: null,
  cart: {}, queue: [], rejected: [], route: null, params: {}, stack: [], ui: {}, cache: {}, syncing: false, retry: 0, pinBawaan: false
};
const K_SESS = 'getp.sess', K_MASTER = 'getp.master', K_THEME = 'getp.theme', K_DEV = 'getp.dev';
const kLive = () => 'getp.live.' + (S.user ? S.user.ID : '-');
const kQueue = () => 'getp.q.' + (S.user ? S.user.ID : '-');
const kCart = () => 'getp.cart.' + (S.user ? S.user.ID : '-');

/* ---------------- Tema ---------------- */
function applyTheme(t) {
  t = t || ls.get(K_THEME, null) || (document.documentElement.getAttribute('data-theme') || 'light');
  document.documentElement.setAttribute('data-theme', t);
  const m = $('meta[name=theme-color]'); if (m) m.content = t === 'dark' ? '#1E5F24' : '#2E7D32';
}
function toggleTheme() {
  const t = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  ls.set(K_THEME, t); applyTheme(t); updateChrome();
  if (S.route) render(S.route);
}

/* ---------------- Master & sesi ---------------- */
function setMaster(m) { S.master = m; S.X = indexMaster(m); }
function setSession(s) { S.token = s.token; S.exp = s.exp; S.user = s.user; }
function saveLocal() {
  if (!S.user) return;
  ls.set(kLive(), { live: S.live, dash: S.dash, t: Date.now() });
  ls.set(kQueue(), S.queue);
}
const saveQueue = () => ls.set(kQueue(), S.queue);
const saveCart = () => ls.set(kCart(), S.cart);
function devId() {
  let d = ls.get(K_DEV, null);
  if (!d) { d = Array.from({ length: 3 }, () => 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'[Math.floor(Math.random() * 32)]).join(''); ls.set(K_DEV, d); }
  return d;
}
/** ID nota dibuat di HP → kirim ulang tidak menggandakan nota (idempoten). */
function newNotaId() {
  const t = todayStr(); const key = 'getp.seq.' + t;
  const n = (ls.get(key, 0) || 0) + 1; ls.set(key, n);
  return `N-${t.slice(2).replace(/-/g, '')}-${devId()}${('00' + n).slice(-3)}`;
}
const notaNo = id => { const s = String(id || ''); const t = s.split('-').pop() || s; return '#' + (t.length > 4 ? t.slice(0, -3) + '-' + t.slice(-3) : t); };

/* ---------------- Boot ---------------- */
async function start() {
  applyTheme();
  bindGlobal();
  registerSW();
  $('#splashName').textContent = S.cfg.nama || 'Gerai Es Teh Poci';
  $('#splashLogo').innerHTML = S.cfg.logo ? `<img src="${esc(driveThumb(S.cfg.logo, 200))}" alt="">` : I('cup-soda', 'ic-32');
  const v = new URLSearchParams(location.search).get('v');
  if (v) { hideSplash(); return go('verifpub', { kode: v }); }
  if (!gasUrlOk()) { hideSplash(); return go('setup', { mode: 'url' }); }
  refreshCfg();
  const sess = ls.get(K_SESS, null);
  if (sess && sess.exp > Date.now() + 60000) {
    setSession(sess);
    S.queue = ls.get(kQueue(), []); S.cart = ls.get(kCart(), {});
    const m = ls.get(K_MASTER, null), lv = ls.get(kLive(), null);
    if (m && lv && lv.live) {
      setMaster(m); S.live = lv.live; S.dash = lv.dash || null;
      if (lv.live.tanggal !== todayStr()) S.live = Object.assign({}, lv.live, { notas: [], kas: { row: null, sisaKemarin: 0, mutasi: [] }, belanja: [] });
      enterApp(); hideSplash();
      refresh({ silent: true }).then(() => { if (S.queue.length) flush(); });
      return;
    }
    try { await bootServer(); } catch (e) { hideSplash(); toast(e.message, 'err', 6000); go('login'); }
  } else { hideSplash(); go('login'); }
}
/** Ambil identitas gerai (nama, logo, status setup) di latar belakang; disimpan untuk pembukaan berikutnya. */
function refreshCfg() {
  gasGet({ action: 'config' }).then(r => {
    if (!r || !r.success) return;
    const beda = S.cfg.nama !== r.data.nama || S.cfg.logo !== r.data.logo;
    S.cfg = Object.assign({}, S.cfg, r.data); ls.set('getp.cfg', S.cfg);
    if (r.data.siap === false) return go('setup', { mode: 'setup' });
    // Gambar ulang halaman login hanya bila nama/logo berubah — isian username tidak boleh hilang
    if (S.route === 'login' && beda) { const u = $('#lgUser'); const val = u ? u.value : ''; const foc = u && document.activeElement === u; const pin = PIN; render('login'); PIN = pin; $$('#pinDots .pin-dot').forEach((d, i) => d.classList.toggle('on', i < PIN.length)); const u2 = $('#lgUser'); if (u2) { u2.value = val; if (foc) u2.focus(); } }
  }).catch(() => { });
}
/** Service worker: aplikasi tetap bisa dibuka saat offline; versi baru dipakai pada pembukaan berikutnya. */
function registerSW() {
  if (!('serviceWorker' in navigator) || !/^https?:$/.test(location.protocol)) return;
  navigator.serviceWorker.register('sw.js').then(reg => {
    reg.addEventListener('updatefound', () => {
      const nw = reg.installing; if (!nw) return;
      nw.addEventListener('statechange', () => { if (nw.state === 'installed' && navigator.serviceWorker.controller) toast('Versi baru aplikasi siap. Tutup lalu buka lagi aplikasi untuk memakainya.', 'info', 7000); });
    });
  }).catch(() => { });
}
function hideSplash() { const s = $('#splash'); if (s) { s.classList.add('hide'); setTimeout(() => s.remove(), 300); } }
async function bootServer(pre) {
  const d = pre || await api('boot', { ver: S.master ? S.master.ver : '' });
  if (d.master) { setMaster(d.master); ls.set(K_MASTER, d.master); }
  if (d.verif) S.cache.verif = { t: Date.now(), data: d.verif };   // dashboard & verifikasi langsung lengkap
  S.live = d.live; S.dash = d.dash || null; S.pinBawaan = !!d.pinBawaan;
  saveLocal(); enterApp(); hideSplash();
  if (S.queue.length) flush();
}
function enterApp() {
  pcLoad();
  document.body.className = isOwner() ? 'role-P' : 'role-K';
  renderShell();
  const r = S.route && !['login', 'setup'].includes(S.route) ? S.route : home();
  S.stack = []; go(r, S.params || {}, { replace: true });
  if (S.pinBawaan) setTimeout(() => { toast('Demi keamanan, ganti PIN bawaan 123456 sekarang.', 'warn', 6000); sheetGantiPin(); }, 600);
  if (isOwner()) { setTimeout(() => lib('chart').catch(() => { }), 1200); setTimeout(() => prefetchOwner(true), 150); }
  else setTimeout(() => { if (PAGES.akun && PAGES.akun.after && !S.cache.akun) PAGES.akun.after(); }, 400);   // data Akun Saya disiapkan di latar
  startTimers();
}
const home = () => isOwner() ? 'dashboard' : (kasRow() ? 'kasir' : 'bukakas');
function logout(force) {
  const go2 = () => {
    if (S.user) { ls.del(kLive()); ls.del(kPC()); }
    S.cache = {};
    ls.del(K_SESS); S.token = null; S.user = null; S.live = null; S.dash = null; S.cart = {}; S.stack = []; S.route = null;
    document.body.className = 'role-none no-nav'; $('#sidebar').innerHTML = ''; $('#topbarD').innerHTML = ''; $('#bnav').classList.add('d-none');
    $('#cartbarRoot').innerHTML = ''; SHEETS.slice().forEach(s => closeSheet(s.id, true));
    go('login');
  };
  if (force) return go2();
  const pend = S.queue.length;
  confirmBox({ title: 'Keluar dari aplikasi?', text: pend ? `<b>${pend} nota belum terkirim</b> dan tetap tersimpan di HP ini. Nota akan dikirim saat Anda masuk lagi.` : 'Anda perlu memasukkan PIN untuk masuk kembali.', ok: 'Keluar' }).then(ok => { if (ok) go2(); });
}

/* ---------------- Data gabungan (server + antrean lokal) ---------------- */
function pendingDelta() {
  let tunai = 0, non = 0; const use = {};
  S.queue.forEach(q => {
    const v = q.view;
    if (v.MetodeBayar === 'Tunai') tunai += num(v.UangDiterima) - num(v.KembalianUang); else non += num(v.Total);
    Object.keys(q.pakai || {}).forEach(k => { use[k] = (use[k] || 0) + q.pakai[k]; });
  });
  return { tunai, non, use };
}
const kasRow = () => S.live && S.live.kas ? S.live.kas.row : null;
const kasBuka = () => { const k = kasRow(); return !!k && k.Status === 'Buka'; };
function kasView() {
  const k = kasRow(); if (!k) return null;
  const p = pendingDelta(); const o = Object.assign({}, k);
  o.PenjualanTunai = num(o.PenjualanTunai) + p.tunai; o.PenjualanNonTunai = num(o.PenjualanNonTunai) + p.non; o.KasAkhirSistem = num(o.KasAkhirSistem) + p.tunai;
  return o;
}
function statusStokC(stok, batas) { if (stok <= 0) return 'Habis'; if (batas !== '' && batas !== null && num(batas) > 0 && stok <= num(batas)) return 'Menipis'; return 'Aman'; }
function stokView() {
  const p = pendingDelta();
  return ((S.live && S.live.stok) || []).map(s => {
    const u = p.use[s.ID] || 0; if (!u) return s;
    const st = Math.round((num(s.Stok) - u) * 10000) / 10000;
    return Object.assign({}, s, { Stok: st, StatusStok: statusStokC(st, s.BatasMenipis), HabisDalam: s.RataHarian > 0 ? Math.round(st / s.RataHarian * 10) / 10 : s.HabisDalam });
  });
}
function notasView() {
  const ids = new Set(S.queue.map(q => q.view.IDNota));
  const pend = S.queue.map(q => Object.assign({}, q.view, { _pending: true })).reverse();
  return pend.concat(S.rejected, ((S.live && S.live.notas) || []).filter(n => !ids.has(n.IDNota)));
}
function upsertNota(n) {
  const arr = S.live.notas || (S.live.notas = []);
  const i = arr.findIndex(x => x.IDNota === n.IDNota);
  if (i >= 0) { if (!n.items || !n.items.length) n.items = arr[i].items; arr[i] = n; } else arr.unshift(n);
}

/* ---------------- Antrean offline & sinkron latar belakang ---------------- */
async function flush() {
  if (S.syncing || !S.queue.length || !S.token) return;
  if (navigator.onLine === false) { updateChrome(); return; }
  S.syncing = true; updateChrome();
  const batch = S.queue.slice(0, 25);
  let again = false;
  try {
    const r = await api('nota.sync', { notas: batch.map(q => q.data) });
    const done = new Set(r.synced.map(n => n.IDNota).concat(r.rejected.map(x => x.IDNota)));
    const byId = {}; batch.forEach(q => { byId[q.data.IDNota] = q; });
    S.queue = S.queue.filter(q => !done.has(q.data.IDNota));
    r.synced.forEach(n => upsertNota(n));
    r.rejected.forEach(x => {
      const q = byId[x.IDNota];
      if (q) S.rejected.unshift(Object.assign({}, q.view, { Status: 'Ditolak', AlasanBatal: x.alasan, _rejected: true }));
      toast(`Nota ${notaNo(x.IDNota)} ditolak server: ${x.alasan}`, 'err', 8000);
    });
    if (r.kas) S.live.kas = r.kas; if (r.stok) S.live.stok = r.stok;
    if (r.menipis && r.menipis.length) toast('Stok menipis: ' + r.menipis.map(b => b.Nama).join(', '), 'warn', 5000);
    S.retry = 0; saveLocal(); again = S.queue.length > 0;
  } catch (e) {
    S.retry = Math.min(S.retry + 1, 6);
    setTimeout(flush, Math.min(60000, 1500 * Math.pow(2, S.retry)));
  } finally {
    S.syncing = false; updateChrome(); rerenderLive();
  }
  if (again) setTimeout(flush, 200);
}
/** Segarkan data hidup tanpa mengganggu input pengguna. */
async function refresh(o = {}) {
  if (!S.token) return;
  try {
    const d = await api('live', { ver: S.master ? S.master.ver : '', dash: isOwner() });
    if (d.master) { setMaster(d.master); ls.set(K_MASTER, d.master); }
    S.live = d.live; if (d.dash) S.dash = d.dash;
    saveLocal(); updateChrome(); rerenderLive(o.force);
  } catch (e) { if (!o.silent && e.code !== 'SESI') toast(e.message, 'err'); }
}
const LIVE_PAGES = new Set(['nota', 'kas', 'stok', 'pesanan', 'belanja', 'dashboard', 'akun', 'data']);
function rerenderLive(force) {
  if (!S.route) return;
  const typing = document.activeElement && /INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName) && $('#view').contains(document.activeElement);
  if (S.route === 'kasir') { renderKasirStatus(); return; }
  if (S.route === 'bukakas' && kasRow()) return go('kasir', {}, { replace: true });
  if ((LIVE_PAGES.has(S.route) && !typing && !SHEETS.length) || force) render(S.route);
}
let _timers = false;
function startTimers() {
  if (_timers) return; _timers = true;
  setInterval(() => { if (document.visibilityState === 'visible' && S.token && !S.syncing) { if (S.queue.length) flush(); else refresh({ silent: true }); } }, 60000);
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible' && S.token) { flush(); refresh({ silent: true }); prefetchOwner(); } });
  window.addEventListener('online', () => { toast('Koneksi kembali. Mengirim data…', 'info'); flush(); });
  window.addEventListener('offline', () => { toast('Koneksi terputus. Nota tetap tersimpan di HP.', 'warn'); updateChrome(); });
}

/* ---------------- Router (navigasi instan tanpa server) ---------------- */
const OWNER_ONLY = new Set(['dashboard', 'verifikasi', 'laporan', 'menu', 'bahan', 'pembelian', 'promo', 'karyawan', 'pengaturan', 'data']);
const NO_NAV = new Set(['login', 'setup', 'verifpub', 'bukakas', 'editnota', 'tutupkas', 'laporanharian']);
const PAGES = {};
function go(r, params = {}, opt = {}) {
  if (!S.user && !['login', 'setup', 'verifpub'].includes(r)) r = 'login';
  if (S.user && !isOwner() && OWNER_ONLY.has(r)) r = 'kasir';
  if (r === 'kasir' && S.user && !isOwner() && !kasRow()) r = 'bukakas';
  if (!opt.replace && S.route && S.route !== r && !NO_NAV.has(S.route)) { S.stack.push(S.route); if (S.stack.length > 30) S.stack.shift(); }
  if (!opt.replace && S.route && NO_NAV.has(S.route) && S.route !== r) { /* halaman alur tidak masuk riwayat */ }
  S.route = r; S.params = params || {};
  $$('.page').forEach(p => p.classList.toggle('on', p.id === 'pg-' + r));
  document.body.classList.toggle('no-nav', NO_NAV.has(r) || !S.user);
  render(r);
  updateChrome();
  window.scrollTo(0, 0);
}
function back(def) { const r = S.stack.pop() || def || home(); go(r, {}, { replace: true }); }
function render(r) {
  const el = $('#pg-' + r); if (!el || !PAGES[r]) return;
  if (r === S.route) S._used = new Set();   // kunci cache yang dipakai halaman ini
  try { el.innerHTML = PAGES[r](S.params || {}); if (PAGES[r].after) PAGES[r].after(el, S.params || {}); }
  catch (e) { console.error(e); el.innerHTML = `<div class="wrap">${emptyState('circle-alert', 'Halaman gagal ditampilkan', esc(e.message))}</div>`; }
}

/* ---------------- Kerangka: sidebar, topbar, bottom nav ---------------- */
const NAV_P = [['dashboard', 'layout-dashboard', 'Dashboard'], ['verifikasi', 'badge-check', 'Verifikasi'], ['laporan', 'chart-column', 'Laporan'], ['kasir', 'calculator', 'Kasir'], ['menu', 'utensils-crossed', 'Menu & Resep'], ['bahan', 'archive', 'Bahan & Takaran'], ['pembelian', 'shopping-cart', 'Pembelian Stok & Opname'], ['promo', 'tag', 'Promo'], ['pesanan', 'receipt-text', 'Pesanan'], ['karyawan', 'contact-round', 'Karyawan & Gaji'], ['pengaturan', 'settings', 'Pengaturan']];
const BNAV_K = [['kasir', 'calculator', 'Kasir'], ['kas', 'wallet', 'Kas'], ['belanja', 'shopping-cart', 'Belanja'], ['stok', 'archive', 'Stok'], ['akun', 'user-round', 'Akun']];
const BNAV_P = [['dashboard', 'layout-dashboard', 'Dashboard'], ['laporan', 'chart-column', 'Laporan'], ['verifikasi', 'badge-check', 'Verifikasi'], ['data', 'layout-grid', 'Data'], ['pengaturan', 'settings', 'Pengaturan']];
const NAV_GROUP = { nota: 'kasir', editnota: 'kasir', tutupkas: 'kas', laporanharian: 'kas', dokumen: 'karyawan', bukakas: 'kas' };
const navOf = r => (r === 'pesanan' ? (isOwner() ? 'pesanan' : 'kasir') : (NAV_GROUP[r] || r));
const navOfM = r => { if (!isOwner()) return navOf(r); return ({ menu: 'data', bahan: 'data', pembelian: 'data', promo: 'data', pesanan: 'data', karyawan: 'data', dokumen: 'data', kasir: 'data', nota: 'data', kas: 'data', stok: 'data', belanja: 'data', akun: 'pengaturan', tutupkas: 'data', laporanharian: 'data', editnota: 'data' })[r] || r; };
function gerai() { return (S.master && S.master.settings.NAMA_GERAI) || S.cfg.nama || 'Gerai Es Teh Poci'; }
function logoHtml(size = 'ic-24') { const u = S.master && S.master.settings.LOGO_URL; return u ? `<img src="${esc(driveThumb(u, 160))}" alt="Logo ${esc(gerai())}">` : I('cup-soda', size); }
function renderShell() {
  if (isOwner()) {
    $('#sidebar').innerHTML = `<div class="sb-brand"><div class="sb-logo">${logoHtml('ic-28')}</div><div class="flex-1" style="min-width:0"><div class="sb-name ellip">${esc(gerai())}</div><div class="sb-sub">Owner Panel</div></div></div>
      <nav class="sb-nav">${NAV_P.map(([r, ic, t]) => `<button type="button" class="sb-link" data-act="go" data-r="${r}" data-nav="${r}">${I(ic, 'ic-24')}<span>${t}</span>${r === 'verifikasi' ? '<span class="sb-badge d-none" id="sbVerif"></span>' : ''}</button>`).join('')}</nav>
      <div class="sb-foot"><button type="button" class="sb-link" data-act="logout">${I('log-out', 'ic-24')}<span>Keluar</span></button></div>`;
    $('#topbarD').innerHTML = `<div class="tb-title" id="tbTitle"></div><div id="tbRight" class="d-flex align-items-center gap-12"></div>
      <span class="tb-pill">${I('calendar', 'ic-18')} <span id="tbDate"></span></span>
      <button type="button" class="bt bt-gh bt-ic" data-act="theme" aria-label="Ganti tema terang/gelap" id="tbTheme"></button>
      <button type="button" class="bt bt-gh bt-ic position-relative" data-act="notif" aria-label="Notifikasi">${I('bell', 'ic-24')}<span class="mh-dot d-none" id="tbDot" style="border-color:var(--surface);background:var(--danger)"></span></button>
      <div class="d-flex align-items-center gap-12" style="padding-left:16px;border-left:1px solid var(--line)"><div class="avatar">${esc(inisial(S.user.Nama))}</div><div class="lh-1"><div class="fw-6 fs-15">${esc(S.user.Nama)}</div><div class="cap">Pemilik</div></div></div>`;
  }
  const items = isOwner() ? BNAV_P : BNAV_K;
  $('#bnav').innerHTML = items.map(([r, ic, t]) => `<button type="button" class="bnav-i" data-act="go" data-r="${r}" data-bnav="${r}"><span class="bubble">${I(ic, 'ic-24')}</span>${t}${r === 'verifikasi' ? '<span class="nb d-none" id="bnVerif"></span>' : ''}</button>`).join('');
  $('#bnav').classList.remove('d-none');
}
const TITLES = { dashboard: 'Dashboard', verifikasi: 'Verifikasi', laporan: 'Laporan', kasir: 'Kasir', menu: 'Menu & Resep', bahan: 'Bahan & Takaran', pembelian: 'Pembelian Stok & Opname', promo: 'Promo', pesanan: 'Pesanan', karyawan: 'Karyawan & Gaji', pengaturan: 'Pengaturan', dokumen: 'Pratinjau Dokumen', nota: 'Nota Hari Ini', kas: 'Kas Hari Ini', stok: 'Stok Bahan', belanja: 'Belanja Harian', akun: 'Akun Saya', data: 'Data', tutupkas: 'Tutup Kas', laporanharian: 'Pratinjau Laporan', bukakas: 'Buka Kas', editnota: 'Edit Nota' };
function updateChrome() {
  if (!S.user) return;
  const b = (S.live && S.live.badge) || {};
  const r = S.route;
  $$('[data-nav]').forEach(a => a.classList.toggle('on', a.dataset.nav === navOf(r)));
  $$('[data-bnav]').forEach(a => a.classList.toggle('on', a.dataset.bnav === navOfM(r)));
  const setB = (id, n) => { const e = document.getElementById(id); if (e) { e.textContent = n; e.classList.toggle('d-none', !n); } };
  setB('sbVerif', b.verif || 0); setB('bnVerif', b.verif || 0);
  const tt = $('#tbTitle'); if (tt) tt.textContent = TITLES[r] || '';
  const td = $('#tbDate'); if (td) td.textContent = tglPanjang(todayStr());
  const th = $('#tbTheme'); if (th) th.innerHTML = I(document.documentElement.getAttribute('data-theme') === 'dark' ? 'sun' : 'moon', 'ic-24');
  const dot = $('#tbDot'); if (dot) dot.classList.toggle('d-none', !notifList().length);
  $$('.js-notifdot').forEach(d => d.classList.toggle('d-none', !notifList().length));
  $$('.js-q').forEach(e => { e.innerHTML = qPill(); });
  const tr = $('#tbRight'); if (tr) tr.innerHTML = (r === 'menu' ? `<button class="bt bt-pri" data-act="menuEdit" data-id="">${I('plus')} Tambah Menu</button>` : r === 'promo' ? `<button class="bt bt-pri" data-act="promoEdit" data-id="">${I('plus')} Buat Promo</button>` : '');
  renderCartbar();
}
function qPill() {
  const n = S.queue.length;
  if (navigator.onLine === false) return `<span class="mh-pill warn">${I('cloud-off', 'ic-16')} Offline${n ? ' · ' + n + ' menunggu' : ''}</span>`;
  if (n) return `<span class="mh-pill warn">${I(S.syncing ? 'refresh-cw' : 'cloud-off', 'ic-16')} ${n} menunggu dikirim</span>`;
  return `<span class="mh-pill">${I('cloud', 'ic-16')} Tersinkron</span>`;
}
/** Header hijau HP: varian merek (logo + nama + lonceng) atau varian kembali. */
function mHead(o = {}) {
  if (o.back !== undefined) {
    return `<header class="mhead"><div class="mh-row"><button type="button" class="mh-btn" data-act="${o.backAct || 'back'}" ${o.backR ? `data-r="${o.backR}"` : ''} aria-label="Kembali">${I('arrow-left', 'ic-28')}</button>
      <div class="flex-1" style="min-width:0"><div class="mh-title sm ellip">${esc(o.title)}</div>${o.sub ? `<div class="mh-sub">${esc(o.sub)}</div>` : ''}</div>${o.right || ''}</div></header>`;
  }
  return `<header class="mhead"><div class="mh-row"><div class="mh-logo">${logoHtml('ic-28')}</div><div class="mh-title sm ellip">${esc(gerai())}</div>
    <button type="button" class="mh-btn" data-act="notif" aria-label="Notifikasi">${I('bell', 'ic-24')}<span class="mh-dot js-notifdot ${notifList().length ? '' : 'd-none'}"></span></button></div></header>`;
}

/* ---------------- Notifikasi (lonceng) ---------------- */
function notifList() {
  if (!S.live) return [];
  const b = S.live.badge || {}; const out = [];
  if (isOwner()) {
    if (b.setoran) out.push(['wallet', `${b.setoran} setoran menunggu konfirmasi`, 'verifikasi', 'Setoran']);
    if (b.belanja) out.push(['shopping-cart', `${b.belanja} belanja harian menunggu verifikasi`, 'verifikasi', 'Belanja Harian']);
    if (b.kasbon) out.push(['hand-coins', `${b.kasbon} pengajuan kasbon`, 'verifikasi', 'Kasbon']);
    if (b.batal) out.push(['receipt-text', `${b.batal} pengajuan batal nota`, 'verifikasi', 'Batal Nota']);
    (S.live.ubahModal || []).forEach(m => out.push(['info', `Modal awal diubah oleh ${m.Oleh}: ${rp(m.NilaiLama)} → ${rp(m.NilaiBaru)}`, 'kas']));
  }
  const tipis = stokView().filter(s => s.StatusStok !== 'Aman');
  if (tipis.length) out.push(['triangle-alert', `Stok ${tipis.length === 1 ? 'menipis' : 'menipis/habis'}: ${tipis.map(s => s.Nama).slice(0, 4).join(', ')}`, 'stok']);
  if (b.besok) out.push(['calendar-clock', `Besok: ${b.besok} pesanan diambil`, 'pesanan']);
  if (b.hariIni) out.push(['package-check', `Hari ini: ${b.hariIni} pesanan dijadwalkan`, 'pesanan']);
  if (!isOwner()) {
    (S.live.setoranHariIni || []).filter(s => s.IDKaryawan === S.user.ID && s.Status !== 'Menunggu').forEach(s => out.push([s.Status === 'Dikonfirmasi' ? 'circle-check' : 'circle-x', `Setoran ${rp(s.Jumlah)} ${s.Status.toLowerCase()}`, 'akun']));
    (S.live.myKasbon || []).filter(k => k.Status === 'Menunggu').forEach(k => out.push(['hourglass', `Kasbon ${rp(k.Jumlah)} menunggu persetujuan`, 'akun']));
  }
  return out;
}
function showNotif() {
  const L = notifList();
  const el = openSheet({
    id: 'notif', title: 'Notifikasi',
    body: L.length ? L.map(([ic, t, r, tab]) => `<button type="button" class="notif-item" data-go="${r}" data-tab="${tab || ''}"><span class="ic-circle xs">${I(ic, 'ic-18')}</span><span class="flex-1">${esc(t)}</span>${I('chevron-right', 'ic-18 muted')}</button>`).join('') : emptyState('bell-off', 'Tidak ada notifikasi baru')
  });
  el.querySelectorAll('[data-go]').forEach(b => b.onclick = () => { closeSheet('notif'); if (b.dataset.tab) S.ui.verifTab = b.dataset.tab; go(b.dataset.go); });
}

/* ---------------- Cache halaman tersimpan di HP ----------------
   Buka ulang aplikasi → laporan, verifikasi, riwayat langsung tampil (diperbarui di latar). */
const kPC = () => 'getp.pc.' + (S.user ? S.user.ID : '-');
let _pcT = 0;
function pcSave(segera) {
  clearTimeout(_pcT);
  const tulis = () => {
    if (!S.user) return;
    const ent = Object.keys(S.cache).map(k => [k, S.cache[k]])
      .filter(([, c]) => c && !c.err && c.data !== undefined && c.data !== null && typeof c.data === 'object' && c.t)
      .sort((a, b) => b[1].t - a[1].t);
    const out = {}; let size = 0;
    for (const [k, c] of ent) { const s = JSON.stringify(c.data); if (s.length > 400000) continue; if (size + s.length > 2500000) break; size += s.length; out[k] = { t: c.t, data: c.data }; }
    try { localStorage.setItem(kPC(), JSON.stringify(out)); } catch (e) { try { localStorage.removeItem(kPC()); } catch (e2) { } }
  };
  if (segera) tulis(); else _pcT = setTimeout(tulis, 900);
}
// aplikasi ditutup/dipindah → simpan cache saat itu juga
window.addEventListener('pagehide', () => pcSave(true));
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') pcSave(true); });
function pcLoad() {
  const o = ls.get(kPC(), null) || {};
  Object.keys(o).forEach(k => { const c = S.cache[k]; if ((!c || c.data === undefined) && o[k] && o[k].data !== undefined) S.cache[k] = { t: o[k].t || 0, data: o[k].data }; });
}
/** Data cache berubah → gambar ulang halaman yang memakainya saja (tidak mengganggu yang sedang mengetik). */
function cacheChanged(key, before, after) {
  if (!S.route || !S._used || !S._used.has(key)) return;
  if (before !== undefined && before !== null && JSON.stringify(before) === JSON.stringify(after)) return;
  rerenderSafe();
}
let _rrT = 0;
function rerenderSafe(tries = 0) {
  clearTimeout(_rrT);
  if (!S.route) return;
  const a = document.activeElement;
  const typing = a && /INPUT|TEXTAREA|SELECT/.test(a.tagName) && $('#view').contains(a);
  if (typing) { if (tries < 40) _rrT = setTimeout(() => rerenderSafe(tries + 1), 500); return; }
  const y = window.scrollY; render(S.route); window.scrollTo(0, y);
}

/* ---------------- Simpan optimistis ----------------
   Tampilan langsung berubah (0 ms); permintaan ke server dijalankan berurutan di latar belakang.
   Bila server menolak, data dikembalikan seperti semula dan alasannya ditampilkan. */
let _saveChain = Promise.resolve(); S.saving = 0;
const cloneM = () => JSON.parse(JSON.stringify(S.master));
function setMasterLocal(m) { setMaster(m); ls.set(K_MASTER, m); }
function setMasterServer(m) { if (!m) return; setMaster(m); ls.set(K_MASTER, m); rerenderSafe(); }
function newId(pfx) { let s = ''; for (let i = 0; i < 10; i++) s += 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'[Math.floor(Math.random() * 32)]; return pfx + '-' + s; }
function optimis(o) {
  const snap = { master: S.master, live: S.live ? JSON.parse(JSON.stringify(S.live)) : null };
  try { o.apply(); } catch (e) { console.error(e); toast(e.message, 'err'); return; }
  S.saving++; updateSaving();
  _saveChain = _saveChain.then(() => o.call()).then(r => { if (o.ok) o.ok(r); }, e => {
    setMaster(snap.master); ls.set(K_MASTER, snap.master);
    if (snap.live) { S.live = snap.live; saveLocal(); }
    try { if (o.rollback) o.rollback(e); } catch (er) { console.error(er); }
    toast((o.label ? o.label + ' gagal: ' : '') + e.message, 'err', 8000);
    if (S.route) render(S.route);
  }).then(() => { S.saving--; updateSaving(); });
}
let _svT = 0;
function updateSaving() {
  clearTimeout(_svT);
  let el = $('#savingPill');
  if (!el) { el = document.createElement('div'); el.id = 'savingPill'; el.className = 'saving-pill'; el.setAttribute('role', 'status'); el.innerHTML = `<span class="sp-dot"></span> Menyimpan ke server…`; document.body.appendChild(el); }
  if (S.saving > 0) _svT = setTimeout(() => el.classList.add('on'), 350); else el.classList.remove('on');
}

/* ---------------- Event global (delegasi) ---------------- */
const ACT = {
  go: el => go(el.dataset.r, Object.assign({}, el.dataset)),
  back: el => back(el.dataset.r),
  sheetClose: el => closeSheet(el.dataset.id),
  theme: () => toggleTheme(),
  notif: () => showNotif(),
  logout: () => logout(),
  refresh: el => withBtn(el, () => refresh({ force: true }).then(() => toast('Data diperbarui.')))
};
const INP = {};
function bindGlobal() {
  document.addEventListener('click', e => {
    const el = e.target.closest('[data-act]');
    if (!el || el.disabled) return;
    const fn = ACT[el.dataset.act];
    if (fn) { e.preventDefault(); fn(el, e); }
  });
  document.addEventListener('input', e => {
    const t = e.target;
    if (t.hasAttribute && t.hasAttribute('data-rp')) {
      const pos = t.value.length - t.selectionStart; const v = parseRp(t.value);
      t.value = t.value.trim() === '' ? '' : v.toLocaleString('id-ID');
      try { const p = Math.max(0, t.value.length - pos); t.setSelectionRange(p, p); } catch (er) { }
    }
    const k = t.dataset && t.dataset.inp; if (k && INP[k]) INP[k](t, e);
  });
  document.addEventListener('change', async e => {
    const t = e.target;
    if (t.dataset && t.dataset.upload) {
      const id = t.dataset.upload; const f = t.files && t.files[0];
      if (!f) return;
      try {
        const du = await compressImage(f); UPLOADS[id] = du;
        const wrap = document.getElementById(id + 'Wrap');
        if (wrap) wrap.innerHTML = uploadPrev(id, du);
      } catch (er) { toast(er.message, 'err'); }
      return;
    }
    const k = t.dataset && t.dataset.chg; if (k && INP[k]) INP[k](t, e);
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && SHEETS.length) { closeSheet(topSheet().id); return; }
    if (S.route === 'login' && !SHEETS.length && document.activeElement && document.activeElement.id !== 'lgUser') {
      if (/^\d$/.test(e.key)) { pinPress(e.key); e.preventDefault(); }
      else if (e.key === 'Backspace') { pinPress('del'); e.preventDefault(); }
      else if (e.key === 'Enter') { doLogin(); }
    }
  });
  window.addEventListener('resize', debounce(() => { if (S.route && ['dashboard', 'laporan'].includes(S.route)) drawCharts(); }, 300));
}
ACT.rmUpload = el => { const id = el.dataset.id; delete UPLOADS[id]; const w = document.getElementById(id + 'Wrap'); if (w) w.outerHTML = uploadBox(id); };

/* ---------------- Halaman: setup belum siap & verifikasi QR publik ---------------- */
PAGES.setup = p => p.mode === 'url'
  ? `<div class="verif-pub"><div class="cd cd-lg" style="max-width:560px;width:100%;overflow-wrap:anywhere">${I('link-2-off', 'ic-32 t-pri')}<h2 class="mt-12">URL backend belum diisi</h2>
    <p class="mt-12">Buka file <b>js/config.js</b> di folder frontend, isi <code>GAS_URL</code> dengan URL Web App Google Apps Script yang berakhiran <code>/exec</code>, lalu <i>commit</i> dan <i>push</i> ulang ke GitHub.</p>
    <pre class="cd cd-sand fs-13 mt-12" style="white-space:pre-wrap;word-break:break-all;margin:12px 0 0">window.APP_CONFIG = {\n  GAS_URL: 'https://script.google.com/macros/s/ID_ANDA/exec'\n};</pre></div></div>`
  : `<div class="verif-pub"><div class="cd cd-lg" style="max-width:520px;width:100%">${I('wrench', 'ic-32 t-pri')}<h2 class="mt-12">Backend belum di-setup</h2>
    <p class="mt-12">Buka editor Apps Script, pilih fungsi <b>setup</b>, lalu klik <b>Jalankan</b>. Setelah selesai, muat ulang halaman ini.</p><button class="bt bt-pri mt-12" onclick="location.reload()">${I('refresh-cw')} Muat ulang</button></div></div>`;
PAGES.verifpub = p => `<div class="verif-pub"><div class="cd cd-lg" style="max-width:460px;width:100%" id="vpBox">${skel(40, 4)}</div></div>`;
PAGES.verifpub.after = (el, p) => {
  gasGet({ action: 'verif', v: p.kode }).then(r => {
    const d = r && r.data;
    $('#vpBox').innerHTML = d && d.valid ? `<div class="text-center"><div class="ic-circle mx-auto">${I('shield-check', 'ic-32')}</div><h2 class="mt-12">Bukti Setoran Asli</h2><div class="cap">${esc(d.Gerai)}</div></div><div class="hr"></div>
      ${[['No. Bukti', d.ID], ['Tanggal', tglPanjang(d.Tanggal) + ' · ' + d.Jam], ['Karyawan', d.Karyawan], ['Metode', d.Metode], ['Dikonfirmasi', d.Dikonfirmasi]].map(([k, v]) => `<div class="row-kv"><span class="muted">${k}</span><span class="fw-6">${esc(v)}</span></div>`).join('')}
      <div class="row-kv mt-12"><span class="fw-6">Jumlah</span><span class="big-amt t-pri">${rp(d.Jumlah)}</span></div>`
      : `<div class="text-center"><div class="ic-circle mx-auto" style="background:var(--danger-bg);color:var(--danger)">${I('shield-x', 'ic-32')}</div><h2 class="mt-12">Dokumen Tidak Valid</h2><p class="muted mt-12">Kode verifikasi tidak cocok dengan data setoran yang dikonfirmasi pemilik. Dokumen ini kemungkinan palsu atau sudah diubah.</p></div>`;
  }).catch(e => { $('#vpBox').innerHTML = emptyState('circle-alert', 'Gagal memeriksa', esc(e.message)); });
};

/* ---------------- LOGIN ---------------- */
let PIN = '';
PAGES.login = () => {
  PIN = '';
  const last = ls.get('getp.lastUser', '');
  return `<div class="login-bg"><div class="login-card">
    <div class="login-ic">${S.cfg.logo ? `<img src="${esc(driveThumb(S.cfg.logo, 200))}" alt="">` : I('cup-soda', 'ic-32')}</div>
    <h1 class="login-t">${esc(S.cfg.nama || 'Gerai Es Teh Poci')}</h1>
    <p class="text-center muted mt-6" style="margin-bottom:28px">Masuk untuk mulai berjualan</p>
    ${fld('Username', `<div class="inp-g has-ico"><span class="pre">${I('user-round')}</span><input class="inp" id="lgUser" autocomplete="username" autocapitalize="off" spellcheck="false" value="${esc(last)}" placeholder="contoh: rina_kasir"></div>`, { for: 'lgUser' })}
    <div class="lbl" style="margin-top:4px"><span>PIN</span><span class="muted fs-15" id="pinCnt">0/6 digit</span></div>
    <div class="pin-dots" id="pinDots" aria-label="PIN 6 digit">${'<span class="pin-dot"></span>'.repeat(6)}</div>
    <div class="ferr d-none" id="lgErr" style="margin:-12px 0 16px;justify-content:center"></div>
    <div class="keypad">${[1, 2, 3, 4, 5, 6, 7, 8, 9].map(n => `<button type="button" class="key" data-act="pin" data-k="${n}">${n}</button>`).join('')}
      <button type="button" class="key alt" data-act="pin" data-k="clr">Hapus</button><button type="button" class="key" data-act="pin" data-k="0">0</button>
      <button type="button" class="key alt" data-act="pin" data-k="del" aria-label="Hapus satu digit">${I('delete', 'ic-28')}</button></div>
    <button type="button" class="bt bt-pri bt-blk bt-lg" data-act="login" id="lgBtn">Masuk ${I('arrow-right', 'ic-24')}</button>
    <p class="text-center mt-20 mb-0 fs-15">Lupa PIN? Hubungi pemilik</p>
  </div></div>`;
};
function pinPress(k) {
  if (k === 'del') PIN = PIN.slice(0, -1); else if (k === 'clr') PIN = ''; else if (PIN.length < 6) PIN += k;
  $$('#pinDots .pin-dot').forEach((d, i) => d.classList.toggle('on', i < PIN.length));
  $('#pinCnt').textContent = PIN.length + '/6 digit';
  $('#lgErr').classList.add('d-none');
  if (PIN.length === 6 && k !== 'del' && k !== 'clr') setTimeout(doLogin, 120);
}
ACT.pin = el => pinPress(el.dataset.k);
ACT.login = () => doLogin();
let _logging = false;
async function doLogin() {
  if (_logging) return;
  const u = ($('#lgUser') || {}).value || '';
  const err = m => { const e = $('#lgErr'); e.innerHTML = I('circle-alert', 'ic-16') + ' ' + esc(m); e.classList.remove('d-none'); $('#pinDots').classList.add('shake'); setTimeout(() => $('#pinDots') && $('#pinDots').classList.remove('shake'), 400); PIN = ''; $$('#pinDots .pin-dot').forEach(d => d.classList.remove('on')); $('#pinCnt').textContent = '0/6 digit'; };
  if (!u.trim()) { fieldErr('lgUser', 'Isi username terlebih dahulu.'); return; }
  if (PIN.length !== 6) return err('PIN harus 6 digit.');
  _logging = true; const btn = $('#lgBtn'); btn.classList.add('loading');
  try {
    const mc = ls.get(K_MASTER, null);
    const r = await gasPost('login', { username: u.trim(), pin: PIN, boot: true, ver: mc ? mc.ver : '' });
    if (!r.success) { err(r.message); return; }
    ls.set(K_SESS, r.data); ls.set('getp.lastUser', u.trim().toLowerCase());
    setSession(r.data);
    S.queue = ls.get(kQueue(), []); S.cart = ls.get(kCart(), {});
    S.master = null; const m = ls.get(K_MASTER, null); if (m) setMaster(m);
    S.route = null;
    await bootServer(r.data.boot);
    toast('Selamat datang, ' + S.user.Nama.split(' ')[0] + '!');
  } catch (e) { err(e.message || 'Gagal masuk.'); }
  finally { _logging = false; if (btn.isConnected) btn.classList.remove('loading'); }
}

/* ---------------- Ganti PIN (semua pengguna) ---------------- */
function sheetGantiPin() {
  const el = openSheet({
    id: 'pin', title: 'Ganti PIN',
    body: fld('PIN lama', `<input class="inp num" id="pnOld" inputmode="numeric" maxlength="6" type="password" autocomplete="current-password">`, { for: 'pnOld', req: true }) +
      fld('PIN baru (6 digit)', `<input class="inp num" id="pnNew" inputmode="numeric" maxlength="6" type="password" autocomplete="new-password">`, { for: 'pnNew', req: true }) +
      fld('Ulangi PIN baru', `<input class="inp num" id="pnNew2" inputmode="numeric" maxlength="6" type="password" autocomplete="new-password">`, { for: 'pnNew2', req: true }),
    foot: `<button class="bt bt-pri bt-blk" data-act="pinSave">Simpan PIN</button>`
  });
  return el;
}
ACT.gantiPin = () => sheetGantiPin();
ACT.pinSave = el => {
  const o = $('#pnOld').value, n = $('#pnNew').value, n2 = $('#pnNew2').value;
  if (!/^\d{6}$/.test(o)) return fieldErr('pnOld', 'PIN lama 6 digit.');
  if (!/^\d{6}$/.test(n)) return fieldErr('pnNew', 'PIN baru harus 6 digit angka.');
  if (n !== n2) return fieldErr('pnNew2', 'PIN tidak sama.');
  withBtn(el, async () => { await api('pin.ganti', { pinLama: o, pinBaru: n }); S.pinBawaan = false; closeSheet('pin'); toast('PIN berhasil diganti.'); });
};

window.addEventListener('load', () => start());

/* =====================================================================
   HALAMAN OPERASIONAL (karyawan & pemilik): Buka Kas, Kasir, Bayar,
   Nota, Edit Nota, Kas, Setor, Tutup Kas, Laporan Harian, Belanja,
   Stok, Bahan Rusak, Pesanan, Akun
   ===================================================================== */
const M_ = () => S.master || { menu: [], bahan: [], ukuran: [], promo: [], settings: {}, users: [] };
const ST_ = () => M_().settings || {};
const ukById = id => S.X && S.X.ukuran[id];
const bahanById = id => S.X && S.X.bahan[id];
const userNama = id => { const u = (M_().users || []).find(x => x.ID === id); return u ? u.Nama : (id === (S.user && S.user.ID) ? S.user.Nama : id || '-'); };
const jenisIdx = j => Math.max(0, (ST_().JENIS_TEH || []).findIndex(x => x.nama === j));
const jenisCls = j => ['', 'v', 'o'][Math.min(2, jenisIdx(j))];
const jenisIcon = j => ['leaf', 'flower-2', 'coffee'][Math.min(2, jenisIdx(j))];
const varianOf = m => m.Perasa2 ? '2 Rasa' : (m.Perasa1 ? '1 Rasa' : 'Original');
const ukLabel = id => { const u = ukById(id); return u ? `${u.Nama}${u.Volume ? ' (' + u.Volume + ')' : ''}` : '-'; };
const baseKey = m => `${m.JenisTeh}|${m.Perasa1 || ''}|${m.Perasa2 || ''}`;

/* ======================== BUKA KAS ======================== */
PAGES.bukakas = () => {
  const info = (S.live && S.live.kas) || {}; const sisa = num(info.sisaKemarin);
  const sel = S.ui.bkModal !== undefined ? S.ui.bkModal : sisa;
  const presets = uniq([100000, 200000, num(ST_().MODAL_DISISAKAN)].filter(x => x > 0 && x !== sisa)).sort((a, b) => a - b);
  return `${mHead({ back: true, backAct: isOwner() ? 'back' : 'logout', title: 'Buka Kas', sub: tglPanjang(todayStr()), right: `<div class="mh-btn solid">${I('cup-soda', 'ic-24')}</div>` })}
  <div class="wrap" style="padding-bottom:120px">
    <div class="cd cd-lg d-flex align-items-center gap-12"><div class="flex-1"><div class="fs-15">Sisa kas kemarin${info.tglKemarin ? ` <span class="cap">(${tglHari(info.tglKemarin)})</span>` : ''}</div><div class="big-amt mt-6" style="font-size:32px">${rp(sisa)}</div></div><div class="ic-circle" style="width:64px;height:64px">${I('wallet', 'ic-28')}</div></div>
    <div class="cd cd-lg mt-20 text-center">
      <label class="fs-18" for="bkModal" style="font-weight:500">Modal Awal</label>
      <div class="d-flex align-items-end justify-content-center gap-12 mt-12" style="border-bottom:2px solid var(--line);padding-bottom:10px">
        <span class="ff-h fs-18" style="font-size:26px;padding-bottom:6px;color:var(--muted)">Rp</span>
        <input id="bkModal" class="num ff-h" data-rp data-inp="bkModal" inputmode="numeric" value="${sel.toLocaleString('id-ID')}" aria-label="Modal awal dalam rupiah" style="border:0;background:transparent;font-size:46px;font-weight:700;width:100%;max-width:300px;text-align:center;color:var(--text);outline:none">
      </div>
      <div class="chips wrapx justify-content-center mt-16" id="bkChips">
        <button type="button" class="chip ${sel === sisa ? 'on' : ''}" data-act="bkSet" data-v="${sisa}">Sama dengan kemarin</button>
        ${presets.map(v => `<button type="button" class="chip sand ${sel === v ? 'on' : ''}" data-act="bkSet" data-v="${v}">${rp(v)}</button>`).join('')}
      </div>
      <div id="bkKet" class="${sel === sisa ? 'd-none' : ''} text-start mt-20">${fld('Keterangan perubahan modal', `<textarea class="txa" id="bkKetIn" placeholder="Contoh: tambahan dari pemilik">${esc(S.ui.bkKet || '')}</textarea>`, { for: 'bkKetIn', req: true, hint: 'Wajib karena berbeda dari sisa kas kemarin.' })}</div>
    </div>
    <div class="banner sand mt-20">${I('info', 'ic-24 t-pri')}<span class="fs-15">${isOwner() ? 'Kas dibuka atas nama pemilik.' : 'Kasir aktif setelah kas dibuka. Absen masuk tercatat otomatis.'}</span></div>
  </div>
  <div style="position:fixed;left:0;right:0;bottom:0;background:var(--surface);padding:16px 16px calc(16px + var(--safe-b));border-top:1px solid var(--line);z-index:20">
    <div style="max-width:608px;margin:0 auto"><button type="button" class="bt bt-pri bt-blk bt-lg" data-act="bukaKas" id="bkBtn">Buka Kas</button></div></div>`;
};
INP.bkModal = t => {
  const v = parseRp(t.value); S.ui.bkModal = v; const sisa = num(((S.live || {}).kas || {}).sisaKemarin);
  $('#bkKet').classList.toggle('d-none', v === sisa);
  $$('#bkChips .chip').forEach(c => c.classList.toggle('on', num(c.dataset.v) === v));
};
ACT.bkSet = el => { const v = num(el.dataset.v); $('#bkModal').value = v.toLocaleString('id-ID'); INP.bkModal($('#bkModal')); };
ACT.bukaKas = el => {
  const modal = parseRp($('#bkModal').value); const sisa = num(((S.live || {}).kas || {}).sisaKemarin);
  const ket = ($('#bkKetIn') || {}).value || '';
  if (modal !== sisa && !ket.trim()) return fieldErr('bkKetIn', 'Tulis alasan modal berbeda dari kemarin.');
  withBtn(el, async () => {
    const kas = await api('kas.buka', { modalAwal: modal, keterangan: ket.trim() });
    S.live.kas = kas; S.ui.bkModal = undefined; S.ui.bkKet = '';
    if (!isOwner()) S.live.myShift = { JamMasuk: nowJam(), JamPulang: '' };
    saveLocal(); toast(isOwner() ? 'Kas dibuka.' : 'Kas dibuka · absen masuk tercatat.');
    go('kasir', {}, { replace: true });
  });
};

/* ======================== KASIR ======================== */
const MENU_F = { jenis: ['Jasmine', 'Vanila'], varian: ['Original', '1 Rasa', '2 Rasa'] };
function kasirChips() {
  const f = S.ui.kf || (S.ui.kf = {});
  const jenis = (ST_().JENIS_TEH || []).map(j => j.nama);
  const uk = (M_().ukuran || []).map(u => u.Nama);
  const all = !f.jenis && !f.varian && !f.ukuran;
  const c = (g, v) => `<button type="button" class="chip ${f[g] === v ? 'on' : ''}" data-act="kf" data-g="${g}" data-v="${esc(v)}">${esc(v)}</button>`;
  return `<button type="button" class="chip ${all ? 'on' : ''}" data-act="kf" data-g="all">Semua</button>${jenis.map(v => c('jenis', v)).join('')}${MENU_F.varian.map(v => c('varian', v)).join('')}${uk.map(v => c('ukuran', v)).join('')}`;
}
function menuFiltered() {
  const f = S.ui.kf || {}; const q = (S.ui.kq || '').toLowerCase().trim();
  return (M_().menu || []).filter(m => m.Aktif).filter(m =>
    (!f.jenis || m.JenisTeh === f.jenis) && (!f.varian || varianOf(m) === f.varian) &&
    (!f.ukuran || (ukById(m.IDUkuran) || {}).Nama === f.ukuran) && (!q || m.NamaMenu.toLowerCase().includes(q)));
}
/** Info promo yang aktif sekarang untuk sebuah menu (untuk label kartu). */
function promoInfo(m) {
  const t = todayStr(), j = nowJam(); let best = null;
  (M_().promo || []).filter(p => promoAktif(p, t, j) && promoCocok(p, m, Math.max(1, num(p.MinBeli)))).forEach(p => {
    const d = diskonPromo(p, m.HargaJual, Math.max(1, num(p.MinBeli)) + (p.Jenis === 'Beli X Gratis Y' ? num(p.GratisY) || 1 : 0));
    if (!best || d.diskon > best.d) best = { p, d: d.diskon };
  });
  if (!best) return null;
  const p = best.p; let harga = null, note = '';
  if (p.Jenis === 'Beli X Gratis Y') note = `Beli ${p.BeliX || 1} gratis ${p.GratisY || 1}`;
  else { harga = m.HargaJual - diskonPromo(p, m.HargaJual, 1).diskon; if (num(p.MinBeli) > 1) note = `Min. ${p.MinBeli} cup`; }
  return { p, harga, note };
}
function mcard(m) {
  const q = S.cart[m.ID] || 0; const pi = promoInfo(m); const cls = jenisCls(m.JenisTeh);
  return `<div class="mcard ${q ? 'sel' : ''}" data-mid="${m.ID}" role="button" tabindex="0" data-act="cartAdd" data-id="${m.ID}" aria-label="${esc(m.NamaMenu)}, ${rp(m.HargaJual)}${q ? ', jumlah ' + q : ''}">
    <div class="mc-top ${cls}">${I(jenisIcon(m.JenisTeh))}${pi ? '<span class="bdg bdg-promo">PROMO</span>' : ''}</div>
    <div class="mc-body"><div class="mc-name">${esc(m.NamaMenu)}</div><div class="mc-meta">${varianOf(m)} · ${esc(ukLabel(m.IDUkuran))}</div>
      ${pi && pi.note ? `<div class="mc-promo-note">${esc(pi.note)}</div>` : ''}
      <div class="mc-price">${pi && pi.harga !== null && pi.harga < m.HargaJual && num(pi.p.MinBeli) <= 1 ? `<s>${rp(m.HargaJual)}</s>${rp(pi.harga)}` : rp(m.HargaJual)}</div>
      ${q ? `<div class="mc-step" data-stop="1"><button type="button" class="sb" data-act="cartQty" data-id="${m.ID}" data-d="-1" aria-label="Kurangi">${I('minus', 'ic-24')}</button><span class="q num">${q}</span><button type="button" class="sb plus" data-act="cartQty" data-id="${m.ID}" data-d="1" aria-label="Tambah">${I('plus', 'ic-24')}</button></div>` : ''}
    </div></div>`;
}
function kasirBanner() {
  const tipis = stokView().filter(s => s.StatusStok !== 'Aman');
  if (!tipis.length) return '';
  const habis = tipis.filter(s => s.StatusStok === 'Habis');
  return `<div class="banner warn">${I('triangle-alert', 'ic-24')}<span class="flex-1"><b>${habis.length ? 'Stok habis/menipis:' : 'Stok menipis:'}</b> ${esc(tipis.map(s => s.Nama).slice(0, 3).join(', '))}${tipis.length > 3 ? ' +' + (tipis.length - 3) : ''}</span><button type="button" class="link-btn u" data-act="go" data-r="stok">Lihat</button></div>`;
}
PAGES.kasir = () => {
  const k = kasRow(); const b = (S.live && S.live.badge) || {};
  const pesN = (b.besok || 0) + (b.hariIni || 0);
  const head = `<header class="mhead kasir-head"><div class="mh-row"><div class="mh-title">Kasir</div>
      <button type="button" class="mh-pill ${kasBuka() ? '' : 'warn'}" data-act="go" data-r="kas"><span class="dot"></span>Kas: ${kasBuka() ? 'Buka' : (k ? 'Tutup' : 'Belum')}</button><span class="flex-1"></span>
      <button type="button" class="mh-btn" data-act="go" data-r="nota" aria-label="Nota hari ini">${I('history', 'ic-24')}</button>
      <button type="button" class="mh-btn" data-act="go" data-r="pesanan" aria-label="Pesanan partai besar">${I('clipboard-list', 'ic-24')}${pesN ? `<span class="mh-count">${pesN}</span>` : ''}</button></div>
    <div class="mh-row" style="min-height:38px"><span class="js-q">${qPill()}</span><span class="mh-date">${tglPanjang(todayStr())}</span></div></header>`;
  const deskBar = `<div class="only-d d-flex-d align-items-center gap-12 mb-16"><span class="bdg ${kasBuka() ? 'bdg-ok' : 'bdg-warn'}">Kas: ${kasBuka() ? 'Buka' : (k ? 'Tutup' : 'Belum dibuka')}</span><span class="js-q-d cap">${S.queue.length ? S.queue.length + ' nota menunggu dikirim' : 'Semua nota tersinkron'}</span><span class="flex-1"></span>
    <button class="bt bt-out bt-sm" data-act="go" data-r="kas">${I('wallet')} Kas Hari Ini</button><button class="bt bt-out bt-sm" data-act="go" data-r="nota">${I('history')} Nota Hari Ini</button><button class="bt bt-out bt-sm" data-act="go" data-r="pesanan">${I('clipboard-list')} Pesanan</button></div>`;
  if (!kasBuka()) {
    return head + `<div class="wrap">${deskBar}<div class="cd lock-card"><div class="ic-circle mx-auto" style="width:72px;height:72px">${I('lock', 'ic-32')}</div>
      <h2 class="sec-t mt-16">${k ? 'Kas hari ini sudah ditutup' : 'Kas belum dibuka'}</h2><p class="muted mt-6">${k ? `Ditutup ${esc(k.JamTutup || '')} oleh ${esc(k.NamaPenutup || '')}. Penjualan baru dicatat besok.` : 'Buka kas terlebih dahulu untuk mulai berjualan.'}</p>
      ${k ? `<button class="bt bt-pri mt-16" data-act="lapHarian">${I('file-text')} Lihat Laporan Harian</button>` : `<button class="bt bt-pri mt-16" data-act="go" data-r="bukakas">${I('lock-open')} Buka Kas</button>`}</div></div>`;
  }
  return head + `<div class="wrap">${deskBar}
    <div id="ksBanner" class="mb-16">${kasirBanner()}</div>
    <div class="search mb-16">${I('search', 'ic-24')}<input class="inp" id="ksQ" data-inp="ksQ" type="search" placeholder="Cari menu…" value="${esc(S.ui.kq || '')}" aria-label="Cari menu" autocomplete="off"></div>
    <div class="chips mb-16" id="ksChips">${kasirChips()}</div>
    <div class="mgrid" id="ksGrid">${menuFiltered().map(mcard).join('') || emptyState('search-x', 'Menu tidak ditemukan', 'Ubah kata kunci atau filter.')}</div>
    <div class="kasir-pad"></div></div>`;
};
function renderKasirStatus() {
  const bn = $('#ksBanner'); if (bn) bn.innerHTML = kasirBanner();
  $$('.js-q').forEach(e => { e.innerHTML = qPill(); });
  const qd = $('.js-q-d'); if (qd) qd.textContent = S.queue.length ? S.queue.length + ' nota menunggu dikirim' : 'Semua nota tersinkron';
}
INP.ksQ = debounce(t => { S.ui.kq = t.value; const g = $('#ksGrid'); if (g) g.innerHTML = menuFiltered().map(mcard).join('') || emptyState('search-x', 'Menu tidak ditemukan', 'Ubah kata kunci atau filter.'); }, 150);
ACT.kf = el => {
  const f = S.ui.kf || (S.ui.kf = {});
  if (el.dataset.g === 'all') S.ui.kf = {}; else f[el.dataset.g] = f[el.dataset.g] === el.dataset.v ? '' : el.dataset.v;
  $('#ksChips').innerHTML = kasirChips();
  $('#ksGrid').innerHTML = menuFiltered().map(mcard).join('') || emptyState('search-x', 'Menu tidak ditemukan', 'Ubah filter.');
};
function setCart(id, q) {
  if (q > 0) S.cart[id] = Math.min(99, q); else delete S.cart[id];
  saveCart();
  const card = document.querySelector(`.mcard[data-mid="${id}"]`); const m = S.X.menu[id];
  if (card && m) card.outerHTML = mcard(m);
  renderCartbar();
}
ACT.cartAdd = (el, e) => { if (e.target.closest('[data-stop]')) return; setCart(el.dataset.id, (S.cart[el.dataset.id] || 0) + 1); };
ACT.cartQty = (el, e) => { e.stopPropagation(); setCart(el.dataset.id, (S.cart[el.dataset.id] || 0) + num(el.dataset.d)); };
const cartItems = () => Object.keys(S.cart).filter(id => S.X.menu[id] && S.cart[id] > 0).map(id => ({ IDMenu: id, Qty: S.cart[id] }));
function renderCartbar() {
  const root = $('#cartbarRoot'); if (!root) return;
  const items = S.route === 'kasir' && kasBuka() ? cartItems() : [];
  if (!items.length) { root.innerHTML = ''; return; }
  const h = hitungNota(items, M_(), S.X, todayStr(), nowJam(), null);
  const html = `<div class="cartbar">${I('shopping-bag', 'ic-28')}<div class="cb-t">${h.cup} item · ${rp(h.total)}</div><button type="button" class="bt bt-lem" data-act="bayar">Bayar</button></div>`;
  if (root.innerHTML !== html) root.innerHTML = html;
}

/* ---------- Sheet Pembayaran ---------- */
function payState() { return S.pay || (S.pay = { dt: 'rp', dn: 0, alasan: 'Pelanggan tetap', kresek: 0, metode: 'Tunai', uang: '', permen: {}, ringkas: true }); }
function payCalc() {
  const p = payState(); const items = cartItems(); const t = todayStr(), j = nowJam();
  const h = hitungNota(items, M_(), S.X, t, j, p.dn > 0 ? { tipe: p.dt, nilai: p.dn } : null);
  const cap = isOwner() ? Infinity : batasDiskon(h.setelahPromo, ST_());
  const permenList = (M_().bahan || []).filter(b => b.Aktif && num(b.NilaiKembalian) > 0);
  const permen = permenList.map(b => ({ IDBahan: b.ID, Pcs: p.permen[b.ID] || 0, nilai: num(b.NilaiKembalian), nama: b.Nama })).filter(x => x.Pcs > 0);
  const permenNilai = sum(permen, x => x.Pcs * x.nilai);
  const uang = p.metode === 'Tunai' ? (p.uang === '' ? h.total : num(p.uang)) : 0;
  const kembali = p.metode === 'Tunai' ? uang - h.total - permenNilai : 0;
  let err = '';
  if (!items.length) err = 'Keranjang kosong.';
  else if (p.dn > 0 && h.diskonManual > cap) err = `Diskon manual melebihi batas (maks ${rp(cap)} per nota).`;
  else if (p.metode === 'Tunai' && uang < h.total) err = 'Uang diterima kurang dari total.';
  else if (p.metode === 'Tunai' && permenNilai > uang - h.total) err = 'Nilai permen melebihi kembalian.';
  return { h, cap, permenList, permen, permenNilai, uang, kembali, err, t, j, items };
}
ACT.bayar = () => {
  if (!kasBuka()) return toast('Kas belum dibuka.', 'err');
  S.pay = null; payState();
  openSheet({ id: 'bayar', title: 'Pembayaran', body: '<div id="payBody"></div>', foot: `<button type="button" class="bt bt-pri bt-blk bt-lg" data-act="paySave" id="paySave">${I('circle-check', 'ic-24')} Simpan Nota</button>` });
  payRender();
};
function payRender() {
  const p = payState(); const c = payCalc(); const body = $('#payBody'); if (!body) return;
  const promoRows = {}; c.h.lines.filter(l => l.Diskon > 0).forEach(l => { promoRows[l.NamaPromo] = (promoRows[l.NamaPromo] || 0) + l.Diskon; });
  const capTxt = isOwner() ? 'Pemilik: tanpa batas' : (c.cap > 0 ? `Maks ${rp(c.cap)} per nota (${ST_().DISKON_MAKS_PERSEN || 0}%${ST_().DISKON_MAKS_RP ? ' / ' + rp(ST_().DISKON_MAKS_RP) : ''})` : 'Diskon manual tidak diizinkan');
  const quick = uniq([c.h.total, 5000, 10000, 20000, 50000, 100000]).filter(v => v >= c.h.total);
  body.innerHTML = `
    <div class="cd cd-sand" style="padding:0;overflow:hidden">
      <button type="button" class="d-flex align-items-center gap-12 w-100" data-act="payRingkas" style="border:0;background:none;padding:16px 18px;color:var(--text)">${I('receipt-text', 'ic-24 t-pri')}<span class="fw-6 flex-1 text-start fs-18">Ringkasan pesanan (${c.h.cup} item)</span>${I(p.ringkas ? 'chevron-up' : 'chevron-down')}</button>
      ${p.ringkas ? `<div style="border-top:1px solid var(--line);padding:8px 18px 12px">${c.h.lines.map(l => `<div class="row-kv fs-18"><span class="k">${esc(l.NamaMenu)} × ${l.Qty}</span><span class="v">${rp(l.HargaSatuan * l.Qty)}</span></div>`).join('')}</div>` : ''}
    </div>
    <div class="row-kv fs-18 mt-16"><span class="muted">Subtotal</span><span class="v fw-6">${rp(c.h.subtotal)}</span></div>
    <div id="payPromo">${Object.keys(promoRows).map(n => `<div class="banner warn mt-6" style="border-left-width:1px">${I('tag', 'ic-24')}<span class="flex-1 fs-18">Promo: ${esc(n)}</span><span class="fw-6 fs-18 num">−${rp(promoRows[n])}</span></div>`).join('')}</div>
    <div class="cd cd-sand mt-16">
      <div class="d-flex align-items-center justify-content-between mb-12"><span class="fw-6 fs-18">Diskon manual</span>
        <div class="seg mini" role="group" aria-label="Tipe diskon"><button type="button" class="${p.dt === 'rp' ? 'on' : ''}" data-act="payDt" data-v="rp">Rp</button><button type="button" class="${p.dt === 'pct' ? 'on' : ''}" data-act="payDt" data-v="pct">%</button></div></div>
      <div class="d-flex gap-12"><div class="flex-1"><div class="inp-g ${p.dt === 'rp' ? 'has-pre' : 'has-suf'}">${p.dt === 'rp' ? '<span class="pre">Rp</span>' : '<span class="suf">%</span>'}<input class="inp num" id="payDn" inputmode="numeric" placeholder="0" value="${p.dn ? (p.dt === 'rp' ? p.dn.toLocaleString('id-ID') : p.dn) : ''}" ${p.dt === 'rp' ? 'data-rp' : ''} data-inp="payDn" style="background:var(--surface)" aria-label="Nilai diskon manual"></div></div>
        <select class="sel flex-1" id="payAlasan" data-chg="payAlasan" style="background-color:var(--surface)" aria-label="Alasan diskon">${['Pelanggan tetap', 'Komplain', 'Keluarga/karyawan', 'Lainnya'].map(a => `<option ${p.alasan === a ? 'selected' : ''}>${a}</option>`).join('')}</select></div>
      <div class="fhint" id="payCap">${esc(capTxt)}</div>
    </div>
    <div class="cd mt-16 d-flex align-items-center gap-12"><span class="ic-circle sm" style="background:var(--sand);color:var(--text);border-radius:12px">${I('shopping-bag')}</span><div class="flex-1"><div class="fw-6 fs-18">+ Kresek</div><div class="muted fs-15">Gratis · potong stok kresek</div></div>
      ${stepper('payKresek', p.kresek, '', 'round')}</div>
    <div class="hr mt-20"></div>
    <div class="d-flex align-items-end justify-content-between"><span class="over" style="font-size:14px">Total</span><span class="ff-h num" id="payTotal" style="font-size:40px;font-weight:700;line-height:1">${rp(c.h.total)}</span></div>
    <div class="seg mt-20" role="group" aria-label="Metode bayar">${['Tunai', 'QRIS', 'Transfer'].map(m => `<button type="button" class="${p.metode === m ? 'on' : ''}" data-act="payMetode" data-v="${m}">${m}</button>`).join('')}</div>
    ${p.metode === 'Tunai' ? `
      ${fld('Uang diterima', rpInput('payUang', p.uang === '' ? '' : p.uang, 'data-inp="payUang" placeholder="' + c.h.total.toLocaleString('id-ID') + '" style="font-size:22px;min-height:60px"'), { for: 'payUang', cls: 'mt-20' })}
      <div class="chips wrapx" style="margin-top:-6px">${quick.map((v, i) => `<button type="button" class="chip sm sand" data-act="payQuick" data-v="${v}">${i === 0 && v === c.h.total ? 'Uang Pas' : rpShort(v)}</button>`).join('')}</div>
      ${c.permenList.length ? `<div class="mt-16"><div class="lbl"><span>Kembalian permen</span></div><div class="d-flex flex-column gap-10">${c.permenList.map(b => `<div class="d-flex align-items-center gap-12"><span class="flex-1">${esc(b.Nama)} <span class="muted">(${rp(b.NilaiKembalian)})</span></span>${stepper('payPermen', p.permen[b.ID] || 0, `data-id="${b.ID}"`, 'round')}</div>`).join('')}</div></div>` : ''}
      <div class="cd cd-mint mt-16" id="payKembali"></div>`
      : `<div class="banner sand mt-16">${I('qr-code', 'ic-24 t-pri')}<span class="fs-15">Pembayaran ${p.metode} masuk langsung ke rekening pemilik dan tidak menambah kas laci.</span></div>`}
    <div class="ferr ${c.err ? '' : 'd-none'} mt-12" id="payErr">${I('circle-alert', 'ic-16')} <span>${esc(c.err)}</span></div>
    <div style="height:8px"></div>`;
  payUpdate();
}
function payUpdate() {
  const c = payCalc(); const p = payState();
  const t = $('#payTotal'); if (t) t.textContent = rp(c.h.total);
  const k = $('#payKembali');
  if (k) k.innerHTML = `<div class="row-kv fs-18"><span>Kembalian uang</span><span class="v fw-7 ${c.kembali < 0 ? 't-dan' : ''}">${rp(Math.max(0, c.kembali))}</span></div>${c.permenNilai ? `<div class="row-kv"><span class="muted">Permen ${sum(c.permen, x => x.Pcs)} pcs</span><span class="v">${rp(c.permenNilai)}</span></div>` : ''}`;
  const e = $('#payErr'); if (e) { e.classList.toggle('d-none', !c.err); e.querySelector('span').textContent = c.err; }
  const dn = $('#payDn'); if (dn) dn.classList.toggle('err', p.dn > 0 && c.h.diskonManual > c.cap);
  const b = $('#paySave'); if (b) b.disabled = !!c.err;
}
ACT.payRingkas = () => { payState().ringkas = !payState().ringkas; payRender(); };
ACT.payDt = el => { const p = payState(); p.dt = el.dataset.v; p.dn = 0; payRender(); };
INP.payDn = t => { const p = payState(); p.dn = p.dt === 'rp' ? parseRp(t.value) : Math.min(100, num(t.value)); payUpdate(); };
INP.payAlasan = t => { payState().alasan = t.value; };
INP.payUang = t => { payState().uang = t.value.trim() === '' ? '' : parseRp(t.value); payUpdate(); };
ACT.payKresek = el => { const p = payState(); p.kresek = Math.max(0, p.kresek + num(el.dataset.d)); el.parentElement.querySelector('.sv').textContent = p.kresek; payUpdate(); };
ACT.payPermen = el => { const p = payState(); const id = el.dataset.id; p.permen[id] = Math.max(0, (p.permen[id] || 0) + num(el.dataset.d)); el.parentElement.querySelector('.sv').textContent = p.permen[id]; payUpdate(); };
ACT.payMetode = el => { payState().metode = el.dataset.v; payRender(); };
ACT.payQuick = el => { const p = payState(); p.uang = num(el.dataset.v); $('#payUang').value = p.uang.toLocaleString('id-ID'); payUpdate(); };
ACT.paySave = () => {
  const p = payState(); const c = payCalc();
  if (c.err) return toast(c.err, 'err');
  if (c.h.diskonManual > 0 && !p.alasan) return toast('Pilih alasan diskon.', 'err');
  const before = new Set(stokView().filter(s => s.StatusStok !== 'Aman').map(s => s.ID));
  const id = newNotaId();
  const permen = c.permen.map(x => ({ IDBahan: x.IDBahan, Pcs: x.Pcs }));
  const pakai = pemakaianBahan(c.h.lines, S.X, p.kresek, permen, ST_().BAHAN_KRESEK_ID);
  const data = { IDNota: id, Tanggal: c.t, Jam: c.j, items: c.items, diskon: p.dn > 0 ? { tipe: p.dt, nilai: p.dn } : null, alasanDiskon: c.h.diskonManual > 0 ? p.alasan : '', MetodeBayar: p.metode, UangDiterima: p.metode === 'Tunai' ? c.uang : 0, permen, JumlahKresek: p.kresek };
  const view = {
    IDNota: id, Tanggal: c.t, Jam: c.j, IDKaryawan: S.user.ID, NamaKaryawan: S.user.Nama, Subtotal: c.h.subtotal, DiskonPromo: c.h.diskonPromo, DiskonManual: c.h.diskonManual, AlasanDiskon: data.alasanDiskon,
    Total: c.h.total, MetodeBayar: p.metode, UangDiterima: data.UangDiterima, KembalianUang: p.metode === 'Tunai' ? c.kembali : 0, KembalianPermenPcs: sum(permen, x => x.Pcs), KembalianPermenNilai: c.permenNilai,
    JumlahKresek: p.kresek, Status: 'Aktif', JumlahCup: c.h.cup, items: c.h.lines
  };
  S.queue.push({ data, view, pakai }); saveQueue();
  S.cart = {}; saveCart(); S.pay = null; S.ui.lastNota = id;
  closeSheet('bayar');
  go('nota');
  toast(`Nota ${notaNo(id)} tersimpan`);
  const after = stokView().filter(s => s.StatusStok !== 'Aman' && !before.has(s.ID));
  if (after.length) setTimeout(() => toast('Stok menipis: ' + after.map(s => s.Nama).join(', '), 'warn', 5000), 400);
  flush();
};

/* ======================== NOTA HARI INI ======================== */
PAGES.nota = () => {
  const all = notasView().filter(n => n.Tanggal === todayStr() || n._pending);
  const f = S.ui.nf || 'Semua';
  const list = all.filter(n => f === 'Semua' || (f === 'Diedit' ? n.Status === 'Diedit' : f === 'Belum terkirim' ? n._pending : n.MetodeBayar === f));
  const aktif = all.filter(n => n.Status !== 'Batal' && !n._rejected);
  const tot = sum(aktif, n => n.Total);
  const filters = ['Semua', 'Tunai', 'QRIS', 'Transfer', 'Diedit'].concat(S.queue.length ? ['Belum terkirim'] : []);
  return `${mHead()}<div class="wrap">
    <div class="d-flex align-items-baseline justify-content-between gap-12 mb-16"><h1 class="pg-title">Nota Hari Ini</h1><span class="muted fs-15 nowrap">${tglPanjang(todayStr())}</span></div>
    <div class="cd cd-lg d-flex align-items-center gap-12 mb-16"><div class="flex-1"><div class="fs-15">Ringkasan Penjualan</div><div class="ff-h mt-6" style="font-size:24px;font-weight:600">${aktif.length} nota · <span class="t-pri">${rp(tot)}</span></div></div><div class="ic-circle">${I('receipt-text', 'ic-28')}</div></div>
    <div class="chips mb-16">${filters.map(x => `<button type="button" class="chip ${f === x ? 'on' : ''}" data-act="nf" data-v="${x}">${x}</button>`).join('')}</div>
    <div class="list">${list.map(notaCard).join('') || emptyState('receipt', 'Belum ada nota', f === 'Semua' ? 'Nota yang disimpan dari Kasir tampil di sini.' : 'Tidak ada nota untuk filter ini.')}</div></div>`;
};
function notaCard(n) {
  const items = (n.items || []).map(i => `${i.Qty}x ${esc(i.NamaMenu)}`).join(', ');
  const canEdit = !n._pending && !n._rejected && n.Status !== 'Batal' && n.Status !== 'Menunggu Batal' && (isOwner() || kasBuka());
  return `<div class="cd nota-card ${n._pending ? 'pending' : ''}" ${S.ui.lastNota === n.IDNota ? 'style="border-color:var(--primary)"' : ''}>
    <div class="d-flex justify-content-between gap-12"><div><div class="muted fs-15 num">${esc(n.Jam)}</div><div class="fw-6 fs-18">${notaNo(n.IDNota)}</div></div><div class="ff-h num" style="font-size:22px;font-weight:600;${n.Status === 'Batal' ? 'text-decoration:line-through;color:var(--muted)' : ''}">${rp(n.Total)}</div></div>
    <div class="items">${items || '<span class="muted">—</span>'}</div>
    <div class="foot">${bdgMetode(n.MetodeBayar)}${n.Status !== 'Aktif' ? bdgStatus(n.Status) : ''}${n._pending ? `<span class="bdg sm bdg-warn">${I('cloud-off', 'ic-16')} Belum terkirim</span>` : ''}${n.DiskonManual ? `<span class="bdg sm">Diskon ${rp(n.DiskonManual)}</span>` : ''}
      <span class="flex-1"></span>${canEdit ? `<button type="button" class="bt bt-gh bt-sm" data-act="notaEdit" data-id="${n.IDNota}">${I('pencil', 'ic-18')} Edit</button>` : ''}
      <button type="button" class="bt bt-gh bt-sm bt-ic" data-act="notaMore" data-id="${n.IDNota}" aria-label="Opsi nota" style="color:var(--text)">${I('ellipsis-vertical', 'ic-24')}</button></div>
    ${n._rejected ? `<div class="ferr">${I('circle-alert', 'ic-16')} Ditolak server: ${esc(n.AlasanBatal)}</div>` : ''}${n.Status === 'Menunggu Batal' && n.AlasanBatal ? `<div class="cap mt-6">Alasan batal: ${esc(n.AlasanBatal)}</div>` : ''}</div>`;
}
ACT.nf = el => { S.ui.nf = el.dataset.v; render('nota'); };
const findNota = id => notasView().find(n => n.IDNota === id);
ACT.notaMore = el => { const n = findNota(el.dataset.id); if (n) showNota(n); };
function showNota(n) {
  S.ui.notaObj = n;
  const canCancel = !n._pending && !n._rejected && ['Aktif', 'Diedit'].includes(n.Status) && (isOwner() || (kasBuka() && n.Tanggal === todayStr()));
  const canEdit = canCancel;
  const sh = openSheet({
    id: 'notaMore', title: 'Nota ' + notaNo(n.IDNota), sub: `${tglPanjang(n.Tanggal)} · ${esc(n.Jam)} · ${esc(n.NamaKaryawan || userNama(n.IDKaryawan))}`,
    body: `${(n.items || []).map(i => `<div class="row-kv"><span>${esc(i.NamaMenu)} × ${i.Qty}${i.Diskon ? ` <span class="bdg sm bdg-warn">−${rp(i.Diskon)}</span>` : ''}</span><span class="v">${rp(i.Subtotal !== undefined ? i.Subtotal : i.HargaSatuan * i.Qty)}</span></div>`).join('')}
      <div class="hr"></div><div class="row-kv"><span class="muted">Subtotal</span><span class="v">${rp(n.Subtotal)}</span></div>${n.DiskonPromo ? `<div class="row-kv"><span class="muted">Promo</span><span class="v">−${rp(n.DiskonPromo)}</span></div>` : ''}${n.DiskonManual ? `<div class="row-kv"><span class="muted">Diskon manual (${esc(n.AlasanDiskon || '-')})</span><span class="v">−${rp(n.DiskonManual)}</span></div>` : ''}
      <div class="row-kv fw-7 fs-18"><span>Total</span><span class="v">${rp(n.Total)}</span></div>
      <div class="row-kv"><span class="muted">Metode</span><span>${esc(n.MetodeBayar)}</span></div>${n.MetodeBayar === 'Tunai' ? `<div class="row-kv"><span class="muted">Uang diterima</span><span class="v">${rp(n.UangDiterima)}</span></div><div class="row-kv"><span class="muted">Kembalian uang</span><span class="v">${rp(n.KembalianUang)}</span></div>${n.KembalianPermenNilai ? `<div class="row-kv"><span class="muted">Kembalian permen</span><span class="v">${n.KembalianPermenPcs} pcs (${rp(n.KembalianPermenNilai)})</span></div>` : ''}` : ''}
      ${n.JumlahKresek ? `<div class="row-kv"><span class="muted">Kresek</span><span>${n.JumlahKresek} lembar</span></div>` : ''}`,
    foot: canCancel ? `<button type="button" class="bt bt-dan flex-1" data-act="notaBatal" data-id="${n.IDNota}">${I('ban')} ${isOwner() ? 'Batalkan Nota' : 'Ajukan Batal'}</button>${canEdit ? `<button type="button" class="bt bt-pri flex-1" data-act="notaEdit" data-id="${n.IDNota}">${I('pencil')} Edit</button>` : ''}` : `<button type="button" class="bt bt-sec flex-1" data-act="sheetClose" data-id="notaMore">Tutup</button>`
  });
  return sh;
}
const findNotaAny = id => findNota(id) || (S.ui.notaObj && S.ui.notaObj.IDNota === id ? S.ui.notaObj : null);
ACT.notaBatal = async el => {
  const n = findNotaAny(el.dataset.id); if (!n) return;
  const alasan = await confirmBox({ title: isOwner() ? 'Batalkan seluruh nota?' : 'Ajukan pembatalan nota?', text: isOwner() ? 'Stok dan kas laci dikembalikan otomatis.' : 'Pemilik akan menyetujui atau menolak. Stok dan kas dikembalikan setelah disetujui.', ok: isOwner() ? 'Batalkan Nota' : 'Ajukan', danger: true, input: { label: 'Alasan pembatalan', required: true, placeholder: 'Contoh: pelanggan batal membeli' } });
  if (!alasan) return;
  closeSheet('notaMore');
  await withBtn(null, async () => {
    const r = await api('nota.ajukanBatal', { IDNota: n.IDNota, Tanggal: n.Tanggal, alasan });
    if (r.nota.Tanggal === todayStr()) upsertNota(r.nota); if (r.kas) S.live.kas = r.kas; if (r.stok) S.live.stok = r.stok;
    if (S.route === 'laporan') invalidate('lp'); saveLocal(); render(S.route); toast(isOwner() ? 'Nota dibatalkan.' : 'Pengajuan batal terkirim ke pemilik.');
  });
};

/* ======================== EDIT NOTA ======================== */
ACT.notaEdit = el => {
  const n = findNotaAny(el.dataset.id); if (!n) return;
  closeSheet('notaMore');
  if (n._pending) { flush(); return toast('Nota belum terkirim. Tunggu sinkron selesai lalu coba lagi.', 'info'); }
  S.edit = {
    id: n.IDNota, tgl: n.Tanggal, lama: n.Total, items: (n.items || []).map(i => ({ IDMenu: i.IDMenu, Qty: i.Qty })),
    metode: n.MetodeBayar, dm: num(n.DiskonManual), alasanDiskon: n.AlasanDiskon || 'Pelanggan tetap', uang: num(n.UangDiterima),
    permenOn: num(n.KembalianPermenPcs) > 0, permenPcs: num(n.KembalianPermenPcs) || 1, kresekOn: num(n.JumlahKresek) > 0, kresek: num(n.JumlahKresek) || 1, alasan: '', from: S.route
  };
  go('editnota');
};
function editBases() {
  const map = {};
  (M_().menu || []).forEach(m => { const k = baseKey(m); if (!map[k]) map[k] = { key: k, label: namaDasarMenu(m, S.X), menus: [] }; map[k].menus.push(m); });
  return Object.values(map);
}
function editCalc() {
  const E = S.edit; const items = E.items.filter(i => i.Qty > 0);
  const h = hitungNota(items, M_(), S.X, E.tgl, nowJam(), E.dm > 0 ? { tipe: 'rp', nilai: E.dm } : null);
  const permenB = (M_().bahan || []).find(b => b.Aktif && num(b.NilaiKembalian) > 0);
  const permen = E.permenOn && permenB && E.metode === 'Tunai' ? [{ IDBahan: permenB.ID, Pcs: E.permenPcs }] : [];
  const permenNilai = permen.length ? E.permenPcs * num(permenB.NilaiKembalian) : 0;
  if (E.metode === 'Tunai' && E.uang < h.total + permenNilai) E.uang = h.total + permenNilai; // total naik → default uang pas
  const uang = E.uang;
  return { h, items, permen, permenNilai, uang };
}
PAGES.editnota = () => {
  const E = S.edit; if (!E) { setTimeout(() => go('nota', {}, { replace: true })); return ''; }
  const bases = editBases(); const c = editCalc();
  const rows = E.items.map((it, i) => {
    const m = S.X.menu[it.IDMenu] || {}; const bk = baseKey(m); const b = bases.find(x => x.key === bk) || { menus: [] };
    const line = c.h.lines.find(l => l.IDMenu === it.IDMenu);
    return `<div class="${i ? 'mt-16' : ''}" style="${i ? 'border-top:1px solid var(--line);padding-top:16px' : ''}">
      <div class="d-flex gap-10 align-items-center"><select class="sel flex-1" data-chg="enBase" data-i="${i}" aria-label="Menu">${bases.map(x => `<option value="${esc(x.key)}" ${x.key === bk ? 'selected' : ''}>${esc(x.label)}</option>`).join('')}</select>
        <button type="button" class="bt bt-gh bt-ic" data-act="enDel" data-i="${i}" aria-label="Hapus item" style="color:var(--danger)">${I('trash-2', 'ic-24')}</button></div>
      <div class="d-flex align-items-center gap-10 mt-12"><select class="sel" style="width:112px;flex:none" data-chg="enUk" data-i="${i}" aria-label="Ukuran">${b.menus.map(mm => `<option value="${mm.ID}" ${mm.ID === it.IDMenu ? 'selected' : ''}>${esc((ukById(mm.IDUkuran) || {}).Nama || '-')}</option>`).join('')}</select>
        <span class="fs-15 muted num flex-1 text-end nowrap">${rp(line ? line.Subtotal : (m.HargaJual || 0) * it.Qty)}</span>${stepper('enQty', it.Qty, `data-i="${i}"`, 'pill sm')}</div></div>`;
  }).join('');
  return `${mHead({ back: true, title: 'Nota ' + notaNo(E.id), right: `<span class="mh-datepill">${tglPendek(E.tgl)}</span>` })}
  <div class="wrap" style="padding-bottom:120px">
    ${isOwner() ? '' : `<div class="banner warn mb-16" style="border-left-width:1px">${I('info', 'ic-24')}<span>Edit hanya bisa hari ini sebelum Tutup Kas</span></div>`}
    <div class="cd cd-lg"><div class="d-flex align-items-center justify-content-between mb-16"><span class="fw-6 fs-18">Daftar Item</span><span class="bdg bdg-pri">${c.h.cup} item</span></div>
      ${rows || emptyState('package-open', 'Belum ada item')}
      <div class="text-center mt-16"><button type="button" class="link-btn" data-act="enAdd">${I('plus', 'ic-18')} Tambah item</button></div></div>
    <div class="cd cd-lg mt-16"><div class="d-flex gap-12">
      <div class="flex-1">${fld('Metode bayar', `<select class="sel" id="enMetode" data-chg="enMetode">${['Tunai', 'QRIS', 'Transfer'].map(x => `<option ${E.metode === x ? 'selected' : ''}>${x}</option>`).join('')}</select>`, { for: 'enMetode' })}</div>
      <div class="flex-1">${fld('Diskon manual', rpInput('enDm', E.dm || 0, 'data-inp="enDm"'), { for: 'enDm' })}</div></div>
      ${E.metode === 'Tunai' ? fld('Uang diterima', rpInput('enUang', c.uang, 'data-inp="enUang"'), { for: 'enUang' }) : ''}
      <div class="d-flex flex-wrap gap-20">${E.metode === 'Tunai' ? `<label class="chk"><input type="checkbox" data-chg="enPermen" ${E.permenOn ? 'checked' : ''}> Kembalian permen</label>` : ''}<label class="chk"><input type="checkbox" data-chg="enKresek" ${E.kresekOn ? 'checked' : ''}> Kresek</label></div></div>
    <div class="cd cd-lg mt-16">${fld('Alasan edit', `<textarea class="txa" id="enAlasan" data-inp="enAlasan" placeholder="Contoh: Salah input ukuran cup atau pelanggan ganti pesanan…">${esc(E.alasan)}</textarea>`, { for: 'enAlasan', req: true, cls: 'mb-0' })}</div>
    <div class="cd cd-lg mt-16 d-flex align-items-center justify-content-between"><div><div class="muted fs-15">Total lama</div><div class="fs-18 num" style="text-decoration:line-through">${rp(E.lama)}</div></div>${I('arrow-right', 'ic-28')}<div class="text-end"><div class="muted fs-15">Total baru</div><div class="ff-h t-pri num" id="enTotal" style="font-size:28px;font-weight:700">${rp(c.h.total)}</div></div></div>
  </div>
  <div style="position:fixed;left:0;right:0;bottom:0;background:var(--surface);padding:14px 16px calc(14px + var(--safe-b));border-top:1px solid var(--line);z-index:20"><div class="d-flex gap-12" style="max-width:608px;margin:0 auto">
    <button type="button" class="bt bt-sec bt-lg flex-1" data-act="back">Batal</button><button type="button" class="bt bt-pri bt-lg" style="flex:1.5" data-act="enSave">Simpan Perubahan</button></div></div>`;
};
const enRe = () => { const y = window.scrollY; render('editnota'); window.scrollTo(0, y); };
INP.enBase = t => { const E = S.edit; const it = E.items[num(t.dataset.i)]; const cur = S.X.menu[it.IDMenu] || {}; const b = editBases().find(x => x.key === t.value); if (!b) return; const same = b.menus.find(m => m.IDUkuran === cur.IDUkuran) || b.menus[0]; it.IDMenu = same.ID; enRe(); };
INP.enUk = t => { S.edit.items[num(t.dataset.i)].IDMenu = t.value; enRe(); };
ACT.enQty = el => { const it = S.edit.items[num(el.dataset.i)]; it.Qty = Math.max(1, it.Qty + num(el.dataset.d)); enRe(); };
ACT.enDel = el => { if (S.edit.items.length <= 1) return toast('Nota minimal berisi 1 item. Gunakan Ajukan Batal untuk membatalkan nota.', 'info'); S.edit.items.splice(num(el.dataset.i), 1); enRe(); };
ACT.enAdd = () => { const m = (M_().menu || []).find(x => x.Aktif); if (m) { S.edit.items.push({ IDMenu: m.ID, Qty: 1 }); enRe(); } };
INP.enMetode = t => { S.edit.metode = t.value; enRe(); };
INP.enDm = t => { S.edit.dm = parseRp(t.value); const c = editCalc(); $('#enTotal').textContent = rp(c.h.total); const u = $('#enUang'); if (u && document.activeElement !== u) u.value = c.uang.toLocaleString('id-ID'); };
INP.enUang = t => { S.edit.uang = parseRp(t.value); };
INP.enPermen = t => { S.edit.permenOn = t.checked; };
INP.enKresek = t => { S.edit.kresekOn = t.checked; };
INP.enAlasan = t => { S.edit.alasan = t.value; };
ACT.enSave = el => {
  const E = S.edit; const c = editCalc();
  if (!E.alasan.trim()) return fieldErr('enAlasan', 'Alasan edit wajib diisi.');
  if (!c.items.length) return toast('Nota minimal berisi 1 item.', 'err');
  if (!isOwner() && E.dm > 0 && E.dm > batasDiskon(c.h.setelahPromo, ST_())) return fieldErr('enDm', 'Diskon melebihi batas ' + rp(batasDiskon(c.h.setelahPromo, ST_())) + '.');
  if (E.metode === 'Tunai' && E.uang && E.uang < c.h.total) return fieldErr('enUang', 'Uang diterima kurang dari total baru.');
  withBtn(el, async () => {
    const r = await api('nota.edit', { IDNota: E.id, Tanggal: E.tgl, items: c.items, MetodeBayar: E.metode, diskon: E.dm > 0 ? { tipe: 'rp', nilai: E.dm } : null, alasanDiskon: E.alasanDiskon, UangDiterima: E.metode === 'Tunai' ? Math.max(c.uang, E.uang || 0) : 0, permen: c.permen, JumlahKresek: E.kresekOn ? E.kresek : 0, alasan: E.alasan.trim() });
    if (r.nota.Tanggal === todayStr()) upsertNota(r.nota); S.live.kas = r.kas; S.live.stok = r.stok; saveLocal();
    const from = E.from; S.edit = null; S.ui.lastNota = r.nota.IDNota;
    if (from === 'laporan') { invalidate('lp'); go('laporan', {}, { replace: true }); } else go('nota', {}, { replace: true });
    toast('Perubahan nota tersimpan.');
  });
};

/* ======================== KAS HARI INI ======================== */
PAGES.kas = () => {
  const k = kasView(); const info = (S.live && S.live.kas) || {};
  if (!k) return `${mHead()}<div class="wrap"><h1 class="pg-title mb-16">Kas Hari Ini</h1><div class="cd lock-card"><div class="ic-circle mx-auto">${I('wallet', 'ic-28')}</div><h2 class="sec-t mt-16">Kas belum dibuka</h2><p class="muted">Sisa kas kemarin ${rp(info.sisaKemarin)}.</p><button class="bt bt-pri mt-12" data-act="go" data-r="bukakas">${I('lock-open')} Buka Kas</button></div></div>`;
  const tutup = k.Status === 'Tutup';
  const row = (lbl, v, kind) => `<div class="row-kv fs-18"><span class="${kind === '+' ? 't-up' : kind === '-' ? 't-dan' : ''}">${kind ? kind + ' ' : ''}${lbl}</span><span class="v ${kind === '+' ? 't-up' : kind === '-' ? 't-dan' : ''}">${kind === '-' ? '−' + rp(v) : kind === '+' ? '+' + rp(v) : rp(v)}</span></div>`;
  const mut = (info.mutasi || []).slice();
  S.queue.slice().reverse().forEach(q => { if (q.view.MetodeBayar === 'Tunai') mut.unshift({ Waktu: q.view.Jam, Keterangan: 'Penjualan Tunai ' + notaNo(q.view.IDNota) + ' (belum terkirim)', Masuk: num(q.view.UangDiterima) - num(q.view.KembalianUang), Keluar: 0 }); });
  const showAll = S.ui.kasAll;
  return `${mHead()}<div class="wrap">
    <div class="d-flex align-items-start justify-content-between gap-12 mb-16"><div><h1 class="pg-title">Kas Hari Ini</h1><div class="muted fs-15">Dibuka ${esc(k.JamBuka)} oleh ${esc(k.NamaPembuka || userNama(k.DibukaOleh))}</div></div>
      ${!tutup ? `<button type="button" class="link-btn" data-act="ubahModal">Ubah Modal Awal</button>` : bdgStatus('Tutup')}</div>
    <div class="cd cd-hero cd-lg"><div class="d-flex justify-content-between align-items-center"><span class="fs-15" style="opacity:.9">Kas di laci (sistem)</span>${I('calculator', 'ic-24')}</div><div class="hero-amt mt-12">${rp(k.KasAkhirSistem)}</div>
      ${tutup ? `<div class="mt-12 fs-15" style="opacity:.92">Ditutup ${esc(k.JamTutup)} · Kas fisik ${rp(k.KasFisik)} · Selisih ${rp(k.Selisih)}</div>` : ''}</div>
    <div class="cd cd-lg mt-16"><div class="fs-18 mb-12">Rincian Perhitungan Kas</div>
      ${row('Modal Awal', k.ModalAwal)}${row('Penjualan Tunai', k.PenjualanTunai, '+')}${row('DP/Pelunasan Pesanan', k.DPMasuk, '+')}${row('Belanja Harian', k.BelanjaDariKas, '-')}${row('Kasbon', k.KasbonDariKas, '-')}${k.PengeluaranLain ? row('Pengeluaran Lain', k.PengeluaranLain, '-') : ''}${row('Setoran', k.Setoran, '-')}
      <div class="hr"></div><div class="row-kv"><span class="ff-h fs-18" style="font-size:20px">Kas Akhir Seharusnya</span><span class="ff-h num" style="font-size:22px">${rp(k.KasAkhirSistem)}</span></div></div>
    <div class="cd cd-sand mt-16 d-flex align-items-center gap-12"><div class="ic-circle sm">${I('qr-code')}</div><div class="fs-18">Penjualan QRIS/Transfer <b class="num">${rp(k.PenjualanNonTunai)}</b> <span class="muted">(rekening pemilik)</span></div></div>
    <div class="d-flex align-items-baseline justify-content-between mt-24 mb-12"><h2 class="sec-t">Mutasi Kas Hari Ini</h2><span class="muted fs-15">${mut.length} transaksi</span></div>
    <div class="cd" style="padding:0">${(showAll ? mut : mut.slice(0, 8)).map(m => `<div class="lrow"><span class="tm">${esc(String(m.Waktu).slice(0, 5))}</span><span class="ds fs-15">${esc(m.Keterangan || m.Jenis)}</span><span class="am ${m.Masuk ? 'am-in' : 'am-out'}">${m.Masuk ? '+' + rp(m.Masuk) : '−' + rp(m.Keluar)}</span></div>`).join('') || emptyState('list', 'Belum ada mutasi')}
      ${mut.length > 8 && !showAll ? `<div class="text-center p-2"><button class="link-btn" data-act="kasAll">Lihat semua (${mut.length})</button></div>` : ''}</div>
    <div class="d-flex gap-12 mt-20">${tutup ? `<button type="button" class="bt bt-pri bt-lg flex-1" data-act="lapHarian">${I('file-text')} Laporan Harian</button>` : `
      <button type="button" class="bt bt-out bt-lg flex-1" data-act="setor">${I('banknote')} Setor ke Pemilik</button>
      <button type="button" class="bt bt-pri bt-lg flex-1" data-act="go" data-r="tutupkas">${I('lock')} Tutup Kas</button>`}</div></div>`;
};
ACT.kasAll = () => { S.ui.kasAll = true; render('kas'); };
ACT.ubahModal = () => {
  const k = kasView();
  openSheet({
    id: 'modal', title: 'Ubah Modal Awal', sub: 'Setiap perubahan tercatat dan dilaporkan ke pemilik.',
    body: `<div class="row-kv fs-18 mb-12"><span class="muted">Modal awal saat ini</span><span class="v fw-6">${rp(k.ModalAwal)}</span></div>
      ${fld('Modal awal baru', rpInput('umBaru', k.ModalAwal, 'autofocus'), { for: 'umBaru', req: true })}
      ${fld('Alasan perubahan', `<textarea class="txa" id="umAlasan" placeholder="Contoh: tambahan uang receh dari pemilik"></textarea>`, { for: 'umAlasan', req: true })}`,
    foot: `<button class="bt bt-pri bt-blk" data-act="umSave">Simpan Perubahan</button>`
  });
};
ACT.umSave = el => {
  const v = getRp('umBaru'), a = $('#umAlasan').value.trim();
  if (!a) return fieldErr('umAlasan', 'Alasan wajib diisi.');
  withBtn(el, async () => { S.live.kas = await api('kas.ubahModal', { modalBaru: v, alasan: a }); saveLocal(); closeSheet('modal'); render(S.route); toast('Modal awal diperbarui.'); });
};
ACT.setor = () => {
  const k = kasView(); const sisakan = num(ST_().MODAL_DISISAKAN); const saran = Math.max(0, k.KasAkhirSistem - sisakan);
  S.ui.setMetode = 'Tunai';
  openSheet({
    id: 'setor', title: 'Setor ke Pemilik',
    body: `<div class="cd cd-sand"><div class="row-kv"><span>Saldo kas laci</span><span class="v fw-7">${rp(k.KasAkhirSistem)}</span></div><div class="row-kv"><span class="muted">Disisakan untuk modal besok</span><span class="v">${rp(sisakan)}</span></div>
      <div class="row-kv"><span class="fw-6">Saran setoran</span><button type="button" class="chip sm on" data-act="setSaran" data-v="${saran}">${rp(saran)}</button></div></div>
      ${fld('Jumlah setoran', rpInput('stJml', saran), { for: 'stJml', req: true, cls: 'mt-16' })}
      <div class="fld"><div class="lbl">Metode</div><div class="seg" id="stSeg"><button type="button" class="on" data-act="stMetode" data-v="Tunai">Tunai langsung</button><button type="button" data-act="stMetode" data-v="Transfer">Transfer</button></div></div>
      ${fld('Foto bukti', uploadBox('stFoto', 'Ketuk untuk foto bukti transfer / serah terima'), { opt: '(disarankan)' })}
      ${fld('Catatan', `<input class="inp" id="stCat" placeholder="Opsional">`, { for: 'stCat' })}
      <div class="banner sand fs-14">${I('info', 'ic-18 t-pri')} Kas laci langsung berkurang. Status menjadi Menunggu sampai pemilik mengonfirmasi.</div>`,
    foot: `<button class="bt bt-pri bt-blk bt-lg" data-act="stSave">${I('send')} Ajukan Setoran</button>`
  });
};
ACT.setSaran = el => { $('#stJml').value = num(el.dataset.v).toLocaleString('id-ID'); };
ACT.stMetode = el => { S.ui.setMetode = el.dataset.v; $$('#stSeg button').forEach(b => b.classList.toggle('on', b === el)); };
ACT.stSave = async el => {
  const j = getRp('stJml'); const k = kasView();
  if (j <= 0) return fieldErr('stJml', 'Jumlah harus lebih dari Rp0.');
  if (j > k.KasAkhirSistem) return fieldErr('stJml', 'Melebihi saldo kas laci ' + rp(k.KasAkhirSistem) + '.');
  if (!await confirmBox({ title: 'Ajukan setoran ' + rp(j) + '?', text: 'Kas laci berkurang sebesar jumlah ini.', ok: 'Ajukan Setoran' })) return;
  withBtn(el, async () => {
    const r = await api('setoran.ajukan', { jumlah: j, metode: S.ui.setMetode, foto: UPLOADS.stFoto || '', catatan: $('#stCat').value });
    delete UPLOADS.stFoto; S.live.kas = r.kas; saveLocal(); closeSheet('setor'); render(S.route); toast('Setoran diajukan · menunggu konfirmasi pemilik.');
  });
};

/* ======================== TUTUP KAS ======================== */
const PECAHAN = [100000, 50000, 20000, 10000, 5000, 2000, 1000];
function tkState() { const key = 'getp.tk.' + todayStr(); if (!S.tk) S.tk = ls.get(key, null) || { cnt: {}, koin: 0, catatan: '', absen: true }; return S.tk; }
const tkSave = () => ls.set('getp.tk.' + todayStr(), S.tk);
const tkFisik = () => { const t = tkState(); return sum(PECAHAN, p => p * (t.cnt[p] || 0)) + num(t.koin); };
PAGES.tutupkas = () => {
  const k = kasView(); if (!k) { setTimeout(() => go('kas', {}, { replace: true })); return ''; }
  if (k.Status === 'Tutup') { setTimeout(() => go('kas', {}, { replace: true })); return ''; }
  const t = tkState(); const fis = tkFisik(); const started = fis > 0;
  const shift = Number(nowJam().slice(0, 2)) < 14 ? 'Shift Pagi' : 'Shift Sore';
  return `${mHead({ back: true, title: 'Tutup Kas', right: `<span class="mh-datepill" style="background:var(--primary-d)">${tglPanjang(todayStr())}</span>` })}
  <div class="stepbar"><span class="st on"><b>1</b>Hitung Uang</span>${I('arrow-right', 'ic-16 muted')}<span class="st ${started ? 'on' : ''}"><b>2</b>Cek Selisih</span>${I('arrow-right', 'ic-16 muted')}<span class="st"><b>3</b>Laporan</span></div>
  <div class="wrap">
    <div class="d-flex align-items-center justify-content-between mb-12"><h2 class="sec-t">Hitung Pecahan Uang</h2><span class="muted fs-14">${shift} • ${esc(S.user.Nama.split(' ')[0])}</span></div>
    <div class="d-flex flex-column gap-10">${PECAHAN.map(p => `<div class="cd pec"><span class="lb">${rp(p)}</span>
      <div class="stepper"><button type="button" class="sb" data-act="tkCnt" data-p="${p}" data-d="-1" aria-label="Kurangi ${rp(p)}">${I('minus')}</button><input class="sv num" inputmode="numeric" value="${t.cnt[p] || 0}" data-inp="tkCntIn" data-p="${p}" aria-label="Jumlah lembar ${rp(p)}"><button type="button" class="sb plus" data-act="tkCnt" data-p="${p}" data-d="1" aria-label="Tambah ${rp(p)}">${I('plus')}</button></div>
      <span class="tot" id="tkT${p}">${rp(p * (t.cnt[p] || 0))}</span></div>`).join('')}
      <div class="cd pec"><span class="ic-circle xs lemon" style="border-radius:10px">${I('circle-dollar-sign')}</span><span class="flex-1"><span class="fw-6">Koin</span><br><span class="cap">Total uang logam</span></span><div style="width:150px">${rpInput('tkKoin', t.koin || 0, 'data-inp="tkKoin" style="background:var(--surface)"')}</div></div></div>
    <div class="cd cd-hero mt-16 d-flex align-items-center justify-content-between"><div><div class="fs-14" style="opacity:.9">Total Uang Dihitung</div><div class="ff-h fs-18" style="font-size:22px">Kas Fisik</div></div><div class="hero-amt" id="tkFisik" style="font-size:32px">${rp(fis)}</div></div>
    <div class="cd mt-16" id="tkSel"></div>
    ${fld('Catatan selisih', `<textarea class="txa" id="tkCat" data-inp="tkCat" placeholder="Tulis alasan selisih kas…">${esc(t.catatan)}</textarea>`, { for: 'tkCat', cls: 'mt-16', opt: '(wajib bila ada selisih)' })}
    ${isOwner() ? '' : `<label class="chk"><input type="checkbox" id="tkAbsen" data-chg="tkAbsen" ${t.absen ? 'checked' : ''}> Absen pulang sekarang</label>`}
    <button type="button" class="bt bt-pri bt-blk bt-lg mt-16" data-act="tkSave">${I('lock')} Tutup Kas</button></div>`;
};
PAGES.tutupkas.after = () => tkUpd();
function tkUpd() {
  const k = kasView(); if (!k) return; const fis = tkFisik(); const sel = fis - k.KasAkhirSistem;
  const f = $('#tkFisik'); if (f) f.textContent = rp(fis);
  const el = $('#tkSel'); if (el) el.innerHTML = `<div class="row-kv fs-18"><span>Kas Akhir Seharusnya</span><span class="v fw-7">${rp(k.KasAkhirSistem)}</span></div><div class="hr" style="margin:8px 0"></div>
    <div class="row-kv fs-18"><span>Selisih</span>${sel === 0 ? `<span class="bdg bdg-ok">${I('circle-check', 'ic-16')} Pas</span>` : `<span class="bdg ${sel < 0 ? 'bdg-dan' : 'bdg-warn'}">${I('triangle-alert', 'ic-16')} Selisih ${sel > 0 ? '+' : ''}${rp(sel)}</span>`}</div>`;
  $$('.stepbar .st')[1] && $$('.stepbar .st')[1].classList.toggle('on', fis > 0);
}
ACT.tkCnt = el => { const t = tkState(); const p = el.dataset.p; t.cnt[p] = Math.max(0, (t.cnt[p] || 0) + num(el.dataset.d)); tkSave(); el.parentElement.querySelector('.sv').value = t.cnt[p]; $('#tkT' + p).textContent = rp(p * t.cnt[p]); tkUpd(); };
INP.tkCntIn = t => { const s = tkState(); const p = t.dataset.p; s.cnt[p] = Math.max(0, Math.floor(num(t.value.replace(/\D/g, '')))); tkSave(); $('#tkT' + p).textContent = rp(p * s.cnt[p]); tkUpd(); };
INP.tkKoin = t => { tkState().koin = parseRp(t.value); tkSave(); tkUpd(); };
INP.tkCat = t => { tkState().catatan = t.value; tkSave(); };
INP.tkAbsen = t => { tkState().absen = t.checked; tkSave(); };
ACT.tkSave = async el => {
  if (S.queue.length) { flush(); return toast(`Masih ada ${S.queue.length} nota belum terkirim. Tunggu sinkron selesai, lalu tutup kas.`, 'warn', 6000); }
  const k = kasView(); const fis = tkFisik(); const sel = fis - k.KasAkhirSistem; const t = tkState();
  if (fis <= 0 && !await confirmBox({ title: 'Kas fisik Rp0?', text: 'Anda belum menghitung uang. Lanjutkan dengan kas fisik Rp0?', ok: 'Lanjutkan' })) return;
  if (sel !== 0 && !isOwner() && !t.catatan.trim()) return fieldErr('tkCat', 'Ada selisih ' + rp(sel) + '. Tulis catatan selisih.');
  if (!await confirmBox({ title: 'Tutup kas sekarang?', text: `Kas fisik <b>${rp(fis)}</b>, selisih <b>${rp(sel)}</b>. Setelah ditutup, nota hari ini tidak bisa diedit karyawan.`, ok: 'Ya, Tutup Kas' })) return;
  withBtn(el, async () => {
    const lap = await api('kas.tutup', { kasFisik: fis, pecahan: t.cnt, catatan: t.catatan, absenPulang: !isOwner() && t.absen });
    ls.del('getp.tk.' + todayStr()); S.tk = null; S.lap = lap;
    refresh({ silent: true });
    go('laporanharian', {}, { replace: true }); toast('Kas ditutup. Laporan harian siap dikirim.');
  });
};

/* ======================== LAPORAN HARIAN (JPG → WhatsApp) ======================== */
ACT.lapHarian = el => withBtn(el, async () => { S.lap = await api('laporan.harian', { tanggal: (el && el.dataset.tgl) || todayStr() }); go('laporanharian'); });
function lapCardHtml(L) {
  const k = L.kas || {}; const P = L.penjualan || {};
  const totU = Math.max(1, sum(P.perUkuran || [], u => u.cup)); const col = ['#86D98A', '#3E9B43', '#1B5E20', '#0F3D14'];
  const selCls = k.selisih === null || k.selisih === undefined ? '' : (k.selisih === 0 ? 'ok' : (k.selisih < 0 ? 'bad' : 'ok'));
  const tr = (a, b, cls = '') => `<tr class="${cls}"><td>${a}</td><td>${b}</td></tr>`;
  return `<div class="lap" id="lapCard">
    <div class="lap-h"><div class="d-flex justify-content-between align-items-start"><div><h3>${esc(L.namaGerai)}</h3><div style="font-size:12.5px;opacity:.92">Laporan Harian · ${tglPanjang(L.tanggal)}</div></div><span style="opacity:.95">${I('cup-soda', 'ic-24')}</span></div>
      <div class="d-flex justify-content-between mt-12 pt-2" style="border-top:1px solid rgba(255,255,255,.25);font-size:12px;opacity:.95;padding-top:8px"><span>${I('clock', 'ic-16')} ${esc(L.jamBuka || '-')} - ${esc(L.jamTutup || '…')} WIB</span><span>${I('user-round', 'ic-16')} Petugas: ${esc((L.petugasList && L.petugasList.length ? L.petugasList.join(', ') : L.petugas) || '-')}</span></div></div>
    <div class="lap-b">
      <div class="lap-sec">KAS HARIAN</div>
      <table class="lap-tbl">${tr('Modal Awal', rp(k.modalAwal))}${tr('Kas Masuk (Tunai)', rp(k.kasMasukTunai))}${k.dp ? tr('DP/Pelunasan Pesanan', rp(k.dp)) : ''}${tr('Belanja Harian', `<span style="color:#DC2626">−${rp(k.belanja)}</span>`)}${tr('Kasbon', `<span style="color:#DC2626">−${rp(k.kasbon)}</span>`)}${k.lain ? tr('Pengeluaran Lain', `<span style="color:#DC2626">−${rp(k.lain)}</span>`) : ''}${tr('Setoran', `<span style="color:#DC2626">−${rp(k.setoran)}</span>`)}
        ${tr('Kas Seharusnya', rp(k.sistem), 'hl')}${tr('Kas Fisik', k.fisik === null || k.fisik === undefined ? '—' : rp(k.fisik), 'hl')}${tr('Selisih', k.selisih === null || k.selisih === undefined ? '—' : (k.selisih === 0 ? 'Rp0 (Pas)' : rp(k.selisih)), selCls)}</table>
      <div class="lap-sec">PENDAPATAN</div>
      <div class="lap-boxes"><div class="lap-box"><div style="font-size:11px">Tunai</div><div class="v">${rp(L.pendapatan.tunai)}</div></div><div class="lap-box"><div style="font-size:11px">QRIS/Transfer</div><div class="v">${rp(L.pendapatan.nonTunai)}</div></div><div class="lap-box tot"><div style="font-size:11px">Total</div><div class="v">${rp(L.pendapatan.total)}</div></div></div>
      ${L.labaKotor !== undefined ? `<table class="lap-tbl mt-6" style="margin-top:6px">${tr('Laba Kotor (pemilik)', `<b>${rp(L.labaKotor)}</b>`, 'ok')}</table>` : ''}
      <div class="lap-sec">PENJUALAN</div>
      <div class="lap-tbl" style="padding:10px 12px;display:block"><div class="d-flex justify-content-between align-items-baseline"><span style="font-family:Poppins;font-weight:700;font-size:26px">${P.cup} Cup</span><span style="font-size:11.5px">${P.nota} nota</span></div>
        <div class="lap-stack">${(P.perUkuran || []).map((u, i) => `<i style="display:block;width:${u.cup / totU * 100}%;background:${col[i % 4]}"></i>`).join('')}</div>
        <div class="d-flex justify-content-between" style="font-size:11px">${(P.perUkuran || []).map((u, i) => `<span><span style="display:inline-block;width:8px;height:8px;border-radius:50%;background:${col[i % 4]}"></span> ${esc(u.nama)} (${u.cup})</span>`).join('')}</div>
        <div style="border-top:1px solid #EFEBE2;margin:8px 0 6px"></div><div style="font-size:11.5px;color:#4B5563;margin-bottom:4px">5 Menu Terlaris</div>
        ${(P.top5 || []).map((t, i) => `<div class="d-flex justify-content-between" style="padding:2px 0"><span>${i + 1}. ${esc(t.nama)}</span><span>${t.cup} cup</span></div>`).join('') || '<div style="color:#6B7280">Belum ada penjualan</div>'}</div>
      ${L.diskon && L.diskon.length ? `<div class="lap-sec">DISKON</div><table class="lap-tbl">${L.diskon.map(d => tr(esc(d.nama), `<span style="color:#DC2626">−${rp(d.nilai)}</span>`)).join('')}</table>` : ''}
      ${L.belanja && L.belanja.length ? `<div class="lap-sec">BELANJA HARIAN</div><table class="lap-tbl">${L.belanja.map(b => tr(esc(b.nama), rp(b.harga))).join('')}${tr('Total Belanja', rp(L.totalBelanja), 'hl')}</table>` : ''}
      ${L.kasbon && L.kasbon.length ? `<div class="lap-sec">KASBON</div><table class="lap-tbl">${L.kasbon.map(b => tr(esc(b.nama), rp(b.jumlah))).join('')}</table>` : ''}
      ${L.stokMenipis && L.stokMenipis.length ? `<div class="lap-sec">STOK MENIPIS</div><div>${L.stokMenipis.map(s => `<span class="lap-chip">${esc(s.nama)} (Sisa ${fmtN(s.sisa)} ${esc(s.satuan)})</span>`).join('')}</div>` : ''}
      ${L.ubahModal && L.ubahModal.length ? `<div class="lap-sec">PERUBAHAN MODAL</div><table class="lap-tbl">${L.ubahModal.map(m => tr(`${esc(m.oleh)}: ${esc(m.alasan)}`, `${rp(m.lama)} → ${rp(m.baru)}`)).join('')}</table>` : ''}
      ${L.notaDiedit ? `<div class="lap-sec">NOTA DIEDIT</div><table class="lap-tbl">${tr('Jumlah nota diedit', L.notaDiedit)}</table>` : ''}
      ${L.catatan ? `<div class="lap-sec">CATATAN</div><div class="lap-tbl" style="display:block;padding:10px 12px;color:#4B5563">${esc(L.catatan)}</div>` : ''}
      <div style="height:10px"></div></div>
    <div class="lap-foot"><span>Kode laporan: ${esc(L.kode)}</span><span>${esc(L.namaGerai)}</span></div></div>`;
}
PAGES.laporanharian = () => {
  const L = S.lap; if (!L) { setTimeout(() => go('kas', {}, { replace: true })); return ''; }
  return `${mHead({ back: true, title: 'Pratinjau Laporan', right: `<button type="button" class="mh-btn" data-act="lapShare" aria-label="Bagikan laporan">${I('share-2', 'ic-24')}</button>` })}
    <div class="wrap" style="background:var(--sand-2);min-height:100vh;padding-bottom:120px">${lapCardHtml(L)}</div>
    <div style="position:fixed;left:0;right:0;bottom:0;background:var(--surface);padding:14px 16px calc(14px + var(--safe-b));border-top:1px solid var(--line);z-index:20"><div class="d-flex gap-12" style="max-width:608px;margin:0 auto">
      <button type="button" class="bt bt-sec bt-lg flex-1" data-act="lapJpg">${I('download')} Unduh JPG</button><button type="button" class="bt bt-pri bt-lg" style="flex:1.4" data-act="lapShare">${I('send')} Kirim ke WA Pemilik</button></div></div>`;
};
async function lapToBlob() {
  await lib('h2c');
  const node = $('#lapCard'); const sc = 1080 / node.offsetWidth;
  const canvas = await html2canvas(node, { scale: sc, backgroundColor: '#ffffff', useCORS: true, logging: false });
  return new Promise(r => canvas.toBlob(b => r(b), 'image/jpeg', 0.8));
}
function lapRingkas(L) {
  const k = L.kas || {};
  return `*${L.namaGerai}* — Laporan Harian ${tglPanjang(L.tanggal)}\nOmzet ${rp(L.pendapatan.total)} (Tunai ${rp(L.pendapatan.tunai)}, QRIS/Transfer ${rp(L.pendapatan.nonTunai)})\n${L.penjualan.cup} cup · ${L.penjualan.nota} nota\nKas seharusnya ${rp(k.sistem)} · Kas fisik ${k.fisik === null ? '-' : rp(k.fisik)} · Selisih ${k.selisih === null ? '-' : rp(k.selisih)}\nKode ${L.kode}`;
}
function lapDrive(blob) { if (S.lap && S.lap._drive) return; blobToDataUrl(blob).then(du => api('laporan.simpanJpg', { tanggal: S.lap.tanggal, base64: du })).then(() => { if (S.lap) S.lap._drive = true; }).catch(() => { }); }
ACT.lapJpg = el => withBtn(el, async () => { const b = await lapToBlob(); downloadBlob(b, `Laporan-Harian-${S.lap.tanggal}.jpg`); lapDrive(b); toast(`JPG tersimpan (${Math.round(b.size / 1024)} KB).`); });
ACT.lapShare = el => withBtn(el, async () => {
  const L = S.lap; const b = await lapToBlob(); const name = `Laporan-Harian-${L.tanggal}.jpg`;
  const file = new File([b], name, { type: 'image/jpeg' }); lapDrive(b);
  let shared = false;
  try { if (navigator.canShare && navigator.canShare({ files: [file] })) { await navigator.share({ files: [file], text: lapRingkas(L) }); shared = true; } }
  catch (e) { if (e && e.name === 'AbortError') return; }
  if (!shared) {
    downloadBlob(b, name);
    const wa = ST_().WA_PEMILIK;
    if (wa) openExternal(waLink(wa, lapRingkas(L) + '\n\n(Gambar laporan tersimpan di galeri — lampirkan di chat ini)'));
    else toast('Nomor WhatsApp pemilik belum diatur di Pengaturan.', 'warn');
  }
});

/* ======================== BELANJA HARIAN ======================== */
function belanjaItems() {
  const items = (M_().bahan || []).filter(b => b.Aktif && b.BolehDibeliKaryawan).map(b => ({ id: b.ID, nama: b.Nama.replace(/^Gelas /, ''), satuan: b.SatuanBeli, b }));
  if (ST_().BELANJA_GAS) items.push({ id: 'GAS', nama: 'Gas', satuan: 'tabung' });
  items.push({ id: 'LAINNYA', nama: 'Lainnya', satuan: 'pcs' });
  return items;
}
const itemIcon = n => { n = String(n).toLowerCase(); if (/air/.test(n)) return 'droplet'; if (/es/.test(n)) return 'snowflake'; if (/gula|pemanis/.test(n)) return 'archive'; if (/kresek|plastik|kantong/.test(n)) return 'shopping-bag'; if (/gas/.test(n)) return 'flame'; if (/lainnya/.test(n)) return 'plus'; if (/cup|gelas/.test(n)) return 'cup-soda'; if (/teh|biang/.test(n)) return 'leaf'; return 'package'; };
PAGES.belanja = (p) => {
  const items = belanjaItems(); if (p && p.item) { S.ui.blItem = p.item; delete p.item; }
  const sel = items.find(i => i.id === S.ui.blItem) || items[0]; S.ui.blItem = sel.id;
  const k = kasView(); const list = (S.live && S.live.belanja) || [];
  return `${mHead()}<div class="wrap">
    <h1 class="pg-title">Belanja Harian</h1><div class="mt-6 mb-16"><span class="bdg bdg-pri" style="height:34px;font-size:14px">${I('wallet', 'ic-16')} Saldo kas ${k ? rp(k.KasAkhirSistem) : '—'}</span></div>
    ${!kasBuka() ? `<div class="banner warn mb-16">${I('lock', 'ic-24')}<span>Kas belum dibuka / sudah ditutup. Belanja dari kas laci tidak bisa dicatat.</span></div>` : ''}
    <div class="tile-grid">${items.map(i => `<button type="button" class="tile ${i.id === sel.id ? 'on' : ''}" data-act="blPick" data-id="${i.id}"><span class="ic-circle">${I(itemIcon(i.nama), 'ic-28')}</span>${esc(i.nama)}</button>`).join('')}</div>
    <div class="cd cd-lg mt-20"><div class="d-flex align-items-center justify-content-between mb-16"><h2 class="sec-t">Detail Belanja</h2><span class="bdg bdg-pri">${esc(sel.nama)}</span></div>
      ${sel.id === 'LAINNYA' ? fld('Nama barang', `<input class="inp" id="blNama" placeholder="Contoh: Sabun cuci gelas">`, { for: 'blNama', req: true }) : ''}
      ${fld('Jumlah', `<div class="inp-g has-suf"><input class="inp num" id="blQty" inputmode="decimal" value="1"><span class="suf">${esc(sel.satuan)}</span></div>`, { for: 'blQty', req: true, hint: sel.b ? `1 ${esc(sel.b.SatuanBeli)} = ${fmtN(sel.b.IsiPerSatuanBeli)} ${esc(sel.b.SatuanStok)} masuk stok` : '' })}
      ${fld('Total Harga', rpInput('blHarga', ''), { for: 'blHarga', req: true })}
      ${fld('Toko', `<input class="inp" id="blToko" placeholder="Contoh: Agen Es Batu Jaya">`, { for: 'blToko', opt: '(opsional)' })}
      ${fld('Foto nota', uploadBox('blFoto', 'Ketuk untuk unggah foto nota'), { opt: '(bila ada)' })}
      <button type="button" class="bt bt-pri bt-blk bt-lg" data-act="blSave" ${kasBuka() ? '' : 'disabled'}>${I('save')} Simpan Belanja</button></div>
    <div class="d-flex align-items-baseline justify-content-between mt-24 mb-12"><h2 class="sec-t">Daftar Belanja Hari Ini</h2><span class="muted fs-14">${tglPanjang(todayStr())}</span></div>
    <div class="list">${list.map(b => `<div class="cd d-flex align-items-center gap-12"><span class="ic-circle sm">${I(itemIcon(b.Nama), 'ic-24')}</span><div class="flex-1" style="min-width:0"><div class="fw-6 fs-18 ellip">${esc(b.Nama)} • ${fmtN(b.Qty)} ${esc(b.Satuan || '')}</div><div class="muted fs-14 ellip">${esc(b.Toko || (b.Jenis === 'Stok' ? 'Pembelian pemilik' : '-'))} • ${esc(b.Jam || '')}</div></div>
      <div class="text-end"><div class="fw-6 num fs-18">${rp(b.HargaTotal)}</div>${bdgStatus(b.Status)}</div>${b.FotoNotaURL ? `<button class="bt bt-gh bt-ic" data-act="img" data-u="${esc(b.FotoNotaURL)}" aria-label="Lihat foto nota">${I('image')}</button>` : ''}</div>`).join('') || emptyState('shopping-cart', 'Belum ada belanja hari ini')}</div></div>`;
};
ACT.img = el => previewImg(el.dataset.u, el.dataset.t || 'Foto Nota');
ACT.blPick = el => { S.ui.blItem = el.dataset.id; render('belanja'); };
ACT.blSave = el => {
  const id = S.ui.blItem; const qty = num(String($('#blQty').value).replace(',', '.')); const harga = getRp('blHarga');
  if (id === 'LAINNYA' && !$('#blNama').value.trim()) return fieldErr('blNama', 'Isi nama barang.');
  if (qty <= 0) return fieldErr('blQty', 'Jumlah harus lebih dari 0.');
  if (harga <= 0) return fieldErr('blHarga', 'Total harga harus lebih dari 0.');
  const k = kasView(); if (k && harga > k.KasAkhirSistem) return fieldErr('blHarga', 'Melebihi saldo kas laci ' + rp(k.KasAkhirSistem) + '.');
  withBtn(el, async () => {
    const r = await api('belanja.simpan', { item: id, qty, harga, toko: $('#blToko').value, namaLainnya: ($('#blNama') || {}).value || '', foto: UPLOADS.blFoto || '' });
    delete UPLOADS.blFoto; S.live.kas = r.kas; S.live.stok = r.stok; S.live.belanja = r.belanja; saveLocal(); render('belanja');
    toast(isOwner() ? 'Belanja tersimpan.' : 'Belanja tersimpan · menunggu verifikasi pemilik.');
  });
};

/* ======================== STOK BAHAN ======================== */
PAGES.stok = () => {
  const all = stokView(); const tab = S.ui.stTab || 'Semua';
  const menipis = all.filter(s => s.StatusStok === 'Menipis'), habis = all.filter(s => s.StatusStok === 'Habis');
  const list = tab === 'Menipis' ? menipis : tab === 'Habis' ? habis : all.slice().sort((a, b) => ({ Habis: 0, Menipis: 1, Aman: 2 }[a.StatusStok] - { Habis: 0, Menipis: 1, Aman: 2 }[b.StatusStok]));
  const shift = Number(nowJam().slice(0, 2)) < 14 ? 'Shift Pagi' : 'Shift Sore';
  return `${mHead()}<div style="background:var(--surface);border-bottom:1px solid var(--line)"><div class="wrap" style="padding-bottom:0">
    <div class="d-flex align-items-start justify-content-between"><div><h1 class="pg-title">Stok Bahan</h1><div class="muted fs-15">${tglPanjang(todayStr())} • ${shift}</div></div><span class="bdg" style="height:34px;font-size:14px">${all.length} Bahan</span></div>
    <div class="tabs fill mt-12" role="tablist">${['Semua', 'Menipis', 'Habis'].map(t => `<button type="button" role="tab" class="${tab === t ? 'on' : ''}" data-act="stTab" data-v="${t}">${t}${t === 'Menipis' && menipis.length ? ` <span class="bdg sm bdg-warn" style="height:22px;padding:0 8px">${menipis.length}</span>` : ''}${t === 'Habis' && habis.length ? ` <span class="bdg sm bdg-dan" style="height:22px;padding:0 8px">${habis.length}</span>` : ''}</button>`).join('')}</div></div></div>
  <div class="wrap"><div class="list ${isOwner() ? 'g2' : ''}">${list.map(stokCard).join('') || emptyState('package-check', 'Tidak ada bahan di kategori ini')}</div><div style="height:72px"></div></div>
  <button type="button" class="bt bt-pri fab" data-act="rusak">${I('plus', 'ic-24')} Bahan Rusak</button>`;
};
function stokCard(s) {
  const b = num(s.BatasMenipis); const ref = b > 0 ? b * 3 : Math.max(s.Stok, 1);
  const pct = s.Stok <= 0 ? 3 : Math.min(100, Math.max(4, s.Stok / ref * 100));
  const est = s.StatusStok === 'Habis' ? `<span class="t-dan d-inline-flex align-items-center gap-6">${I('triangle-alert', 'ic-18')} Stok kosong di gerai</span>`
    : s.HabisDalam !== null && s.HabisDalam !== undefined ? (s.StatusStok === 'Menipis' ? `<span class="d-inline-flex align-items-center gap-6">${I('clock', 'ic-18 t-warn')} ± habis dalam ${fmtN(s.HabisDalam, 1)} hari</span>` : `<span class="d-inline-flex align-items-center gap-6">${I('circle-check', 'ic-18 t-ok')} Cukup untuk ± ${Math.floor(s.HabisDalam)} hari</span>`)
      : `<span class="muted">Belum ada data pemakaian</span>`;
  const act = s.StatusStok === 'Aman' ? '' : (isOwner() ? `<button class="bt bt-sec bt-sm" data-act="go" data-r="pembelian" data-bahan="${s.ID}">Beli Stok</button>` : s.BolehDibeliKaryawan ? `<button class="bt bt-sec bt-sm" data-act="go" data-r="belanja" data-item="${s.ID}">Beli Sekarang</button>` : `<button class="link-btn u" style="color:var(--warning)" data-act="lapor" data-id="${s.ID}">Laporkan ke pemilik</button>`);
  return `<div class="cd cd-lg stok-card"><div class="d-flex justify-content-between align-items-start gap-12"><div><div class="fs-18 fw-6">${esc(s.Nama)}</div><div class="qty mt-6 ${s.StatusStok === 'Habis' ? 't-dan' : ''}">${fmtN(s.Stok)} ${esc(s.SatuanStok)}</div></div>${bdgStatus(s.StatusStok)}</div>
    <div class="pbar"><i class="${s.StatusStok === 'Menipis' ? 'w' : s.StatusStok === 'Habis' ? 'd' : ''}" style="width:${pct}%"></i></div>
    <div class="d-flex align-items-center justify-content-between gap-12 fs-15"><span>${est}</span>${act}</div>
    ${isOwner() ? `<div class="cap mt-12">Batas ${s.BatasMenipis === '' ? '—' : fmtN(s.BatasMenipis) + ' ' + esc(s.SatuanStok)} · Rata-rata ${fmtN(s.RataHarian)}/hari · Nilai ${rp(s.Nilai)}</div>${s.StatusStok === 'Habis' ? `<div class="banner sand mt-12 fs-14">${I('clipboard-check', 'ic-18 t-pri')}<span class="flex-1">Stok sistem habis. Cocokkan dengan stok fisik lewat stok opname.</span><button class="link-btn" data-act="goOpname">Opname</button></div>` : ''}` : ''}</div>`;
}
ACT.goOpname = () => { S.ui.pbTab = 'Stok Opname'; go('pembelian'); };
ACT.stTab = el => { S.ui.stTab = el.dataset.v; render('stok'); };
ACT.lapor = el => {
  const s = stokView().find(x => x.ID === el.dataset.id); const wa = ST_().WA_PEMILIK;
  const t = `Halo, stok *${s.Nama}* di ${gerai()} ${s.StatusStok === 'Habis' ? 'sudah habis' : 'menipis'} (sisa ${fmtN(s.Stok)} ${s.SatuanStok}). Mohon dibelikan. — ${S.user.Nama}`;
  if (wa) openExternal(waLink(wa, t)); else toast('Nomor WhatsApp pemilik belum diatur.', 'warn');
};
ACT.rusak = () => {
  S.ui.rsAlasan = 'Mencair';
  const opts = (M_().bahan || []).filter(b => b.Aktif).map(b => `<option value="${b.ID}">${esc(b.Nama)} (${esc(b.SatuanStok)})</option>`).join('');
  openSheet({
    id: 'rusak', title: 'Catat Bahan Rusak / Terbuang',
    body: fld('Bahan', `<select class="sel" id="rsBahan" data-chg="rsBahan">${opts}</select>`, { for: 'rsBahan', req: true }) +
      fld('Jumlah', `<div class="inp-g has-suf"><input class="inp num" id="rsQty" inputmode="decimal" placeholder="0"><span class="suf" id="rsSat">${esc(((M_().bahan || []).find(b => b.Aktif) || {}).SatuanStok || '')}</span></div>`, { for: 'rsQty', req: true, hint: 'Dalam satuan stok.' }) +
      `<div class="fld"><div class="lbl">Alasan</div><div class="chips wrapx" id="rsChips">${['Mencair', 'Basi', 'Tumpah', 'Sobek/Rusak', 'Lainnya'].map(a => `<button type="button" class="chip sm ${a === 'Mencair' ? 'on' : ''}" data-act="rsAlasan" data-v="${a}">${a}</button>`).join('')}</div></div>` +
      fld('Keterangan', `<input class="inp" id="rsCat" placeholder="Opsional">`, { for: 'rsCat' }) + fld('Foto', uploadBox('rsFoto', 'Ketuk untuk foto bahan'), { opt: '(opsional)' }),
    foot: `<button class="bt bt-pri bt-blk bt-lg" data-act="rsSave">${I('save')} Simpan</button>`
  });
};
INP.rsBahan = t => { $('#rsSat').textContent = (bahanById(t.value) || {}).SatuanStok || ''; };
ACT.rsAlasan = el => { S.ui.rsAlasan = el.dataset.v; $$('#rsChips .chip').forEach(c => c.classList.toggle('on', c === el)); };
ACT.rsSave = el => {
  const q = num(String($('#rsQty').value).replace(',', '.'));
  if (q <= 0) return fieldErr('rsQty', 'Jumlah harus lebih dari 0.');
  withBtn(el, async () => { const r = await api('rusak.simpan', { idBahan: $('#rsBahan').value, qty: q, alasan: S.ui.rsAlasan, catatan: $('#rsCat').value, foto: UPLOADS.rsFoto || '' }); delete UPLOADS.rsFoto; S.live.stok = r.stok; saveLocal(); closeSheet('rusak'); render(S.route); toast('Bahan rusak tercatat, stok dikurangi.'); });
};

/* ======================== PESANAN PARTAI BESAR ======================== */
const PS_ST = ['Dipesan', 'Diproses', 'Selesai', 'Lunas'];
PAGES.pesanan = () => {
  const all = (S.live && S.live.pesanan) || []; const tab = S.ui.psTab || 'Dipesan'; const b = (S.live && S.live.badge) || {};
  const list = all.filter(p => p.Status === tab);
  return `${mHead()}<div class="wrap">
    <div class="d-flex align-items-start justify-content-between gap-12 mb-16"><div><h1 class="pg-title">Partai Besar</h1><div class="muted fs-15">Pre-order & pesanan acara</div></div><button type="button" class="bt bt-pri" data-act="psNew">${I('plus')} Pesanan Baru</button></div>
    <div class="chips mb-16">${PS_ST.map(s => `<button type="button" class="chip sand ${tab === s ? 'on' : ''}" data-act="psTab" data-v="${s}">${s} <span class="cnt">${all.filter(p => p.Status === s).length}</span></button>`).join('')}</div>
    ${b.besok ? `<div class="banner info mb-16">${I('info', 'ic-24')}<span>Besok: ${b.besok} pesanan diambil</span></div>` : ''}
    <div class="list ${isOwner() ? 'g2' : ''}">${list.map(psCard).join('') || emptyState('clipboard-list', 'Tidak ada pesanan ' + tab.toLowerCase())}</div></div>`;
};
function psCard(p) {
  const cls = { Dipesan: 'bdg-warn', Diproses: 'bdg-info', Selesai: 'bdg-ok', Lunas: 'bdg-dark', Batal: 'bdg-dan' }[p.Status];
  return `<div class="cd cd-lg"><div class="d-flex justify-content-between align-items-start gap-12"><div class="fs-18 fw-6">${esc(p.NamaPemesan)}${p.Acara ? ' – ' + esc(p.Acara) : ''}</div><span class="bdg ${cls}">${p.Status}</span></div>
    <div class="d-flex align-items-center gap-6 mt-6 fs-15">${I('calendar', 'ic-18')} ${tglHari(p.TglAmbil)} · ${esc(p.JamAmbil || '-')}${p.AmbilAtauAntar === 'Antar' ? ` · ${I('truck', 'ic-18')} Antar` : ''}</div>
    <div class="hr"></div><div class="d-flex justify-content-between align-items-start"><div><div class="fs-18">${p.JumlahCup} cup</div><div class="muted fs-15">${p.DP ? `DP ${rp(p.DP)} · ${esc(p.MetodeDP)}` : 'Tanpa DP'}${p.SisaBayar && p.Status !== 'Lunas' ? ` · Sisa ${rp(p.SisaBayar)}` : ''}</div></div><div class="ff-h num" style="font-size:24px">${rp(p.Total)}</div></div>
    <div class="text-end mt-12"><button type="button" class="bt bt-sec" data-act="psStatus" data-id="${p.IDPesanan}">Ubah Status</button></div></div>`;
}
ACT.psTab = el => { S.ui.psTab = el.dataset.v; render('pesanan'); };
ACT.psNew = () => {
  S.ps = { items: [{ IDMenu: ((M_().menu || []).find(m => m.Aktif) || {}).ID, Qty: 10 }], antar: 'Ambil', metode: 'Tunai' };
  openSheet({ id: 'ps', title: 'Pesanan Baru', panel: true, body: '<div id="psBody"></div>', foot: `<button class="bt bt-sec flex-1" data-act="sheetClose" data-id="ps">Batal</button><button class="bt bt-pri flex-1" data-act="psSave">Simpan Pesanan</button>` });
  psRender();
};
function psTotal() { return sum(S.ps.items, i => num(i.Qty) * num((S.X.menu[i.IDMenu] || {}).HargaJual)); }
function psRender() {
  const P = S.ps; const menus = (M_().menu || []).filter(m => m.Aktif);
  const keep = {}; ['psNama', 'psAcara', 'psWA', 'psTgl', 'psJam', 'psAlamat', 'psCat', 'psDP', 'psKhusus'].forEach(id => { const e = $('#' + id); if (e) keep[id] = e.value; });
  $('#psBody').innerHTML = `<div class="g2" style="gap:12px">${fld('Nama pemesan', `<input class="inp" id="psNama" placeholder="Contoh: Ibu Sari">`, { for: 'psNama', req: true })}${fld('Acara', `<input class="inp" id="psAcara" placeholder="Contoh: Pengajian">`, { for: 'psAcara' })}</div>
    ${fld('No. WhatsApp', `<input class="inp" id="psWA" inputmode="tel" placeholder="08xxxxxxxxxx">`, { for: 'psWA' })}
    <div class="lbl"><span>Menu & jumlah <span class="req">*</span></span></div>
    ${P.items.map((it, i) => `<div class="d-flex gap-10 mb-12"><select class="sel flex-1" data-chg="psMenu" data-i="${i}" aria-label="Menu">${menus.map(m => `<option value="${m.ID}" ${m.ID === it.IDMenu ? 'selected' : ''}>${esc(m.NamaMenu)} · ${rp(m.HargaJual)}</option>`).join('')}</select>
      <input class="inp num" style="width:96px" inputmode="numeric" value="${it.Qty}" data-inp="psQty" data-i="${i}" aria-label="Jumlah cup"><button class="bt bt-gh bt-ic" data-act="psDel" data-i="${i}" aria-label="Hapus" style="color:var(--danger)">${I('trash-2')}</button></div>`).join('')}
    <button class="link-btn mb-16" data-act="psAdd">${I('plus', 'ic-18')} Tambah menu</button>
    <div class="g2" style="gap:12px">${fld('Tanggal ambil', `<input class="inp" type="date" id="psTgl" min="${todayStr()}" value="${addDays(todayStr(), 1)}">`, { for: 'psTgl', req: true })}${fld('Jam', `<input class="inp" type="time" id="psJam" value="10:00">`, { for: 'psJam' })}</div>
    <div class="fld"><div class="seg sm">${['Ambil', 'Antar'].map(x => `<button type="button" class="${P.antar === x ? 'on' : ''}" data-act="psAntar" data-v="${x}">${x}</button>`).join('')}</div></div>
    ${P.antar === 'Antar' ? fld('Alamat antar', `<textarea class="txa" id="psAlamat" style="min-height:72px"></textarea>`, { for: 'psAlamat' }) : ''}
    ${isOwner() ? fld('Harga khusus (total)', rpInput('psKhusus', ''), { for: 'psKhusus', opt: '(opsional, khusus pemilik)' }) : ''}
    <div class="cd cd-sand mb-16"><div class="row-kv fs-18"><span>Total harga menu</span><span class="v fw-7" id="psTot">${rp(psTotal())}</span></div><div class="cap">${sum(P.items, i => num(i.Qty))} cup</div></div>
    <div class="g2" style="gap:12px">${fld('DP', rpInput('psDP', ''), { for: 'psDP' })}<div class="fld"><div class="lbl">Metode DP</div><div class="seg sm">${['Tunai', 'QRIS', 'Transfer'].map(x => `<button type="button" class="${P.metode === x ? 'on' : ''}" data-act="psMet" data-v="${x}">${x}</button>`).join('')}</div></div></div>
    ${fld('Catatan', `<textarea class="txa" id="psCat" style="min-height:72px" placeholder="Contoh: gula sedikit, es dipisah"></textarea>`, { for: 'psCat' })}`;
  Object.keys(keep).forEach(id => { const e = $('#' + id); if (e) e.value = keep[id]; });
}
INP.psMenu = t => { S.ps.items[num(t.dataset.i)].IDMenu = t.value; $('#psTot').textContent = rp(psTotal()); };
INP.psQty = t => { S.ps.items[num(t.dataset.i)].Qty = Math.max(0, Math.floor(num(t.value))); $('#psTot').textContent = rp(psTotal()); };
ACT.psAdd = () => { S.ps.items.push({ IDMenu: S.ps.items[0].IDMenu, Qty: 10 }); psRender(); };
ACT.psDel = el => { if (S.ps.items.length > 1) { S.ps.items.splice(num(el.dataset.i), 1); psRender(); } };
ACT.psAntar = el => { S.ps.antar = el.dataset.v; psRender(); };
ACT.psMet = el => { S.ps.metode = el.dataset.v; $$('[data-act=psMet]').forEach(b => b.classList.toggle('on', b === el)); };
ACT.psSave = el => {
  const P = S.ps; const nama = $('#psNama').value.trim(); const tgl = $('#psTgl').value; const dp = getRp('psDP');
  const total = getRp('psKhusus') || psTotal();
  if (!nama) return fieldErr('psNama', 'Nama pemesan wajib diisi.');
  if (!P.items.some(i => i.Qty > 0)) return toast('Isi minimal 1 menu.', 'err');
  if (!tgl || tgl < todayStr()) return fieldErr('psTgl', 'Tanggal tidak boleh sebelum hari ini.');
  if (dp > total) return fieldErr('psDP', 'DP tidak boleh melebihi total.');
  if (dp > 0 && P.metode === 'Tunai' && !kasBuka()) return fieldErr('psDP', 'DP tunai butuh kas yang sedang Buka.');
  withBtn(el, async () => {
    const r = await api('pesanan.simpan', { pesanan: { NamaPemesan: nama, Acara: $('#psAcara').value, NoWA: $('#psWA').value, TglAmbil: tgl, JamAmbil: $('#psJam').value, AmbilAtauAntar: P.antar, Alamat: ($('#psAlamat') || {}).value || '', DP: dp, MetodeDP: P.metode, Catatan: $('#psCat').value }, items: P.items, hargaKhusus: getRp('psKhusus') });
    S.live.pesanan = r.pesanan; S.live.kas = r.kas; saveLocal(); closeSheet('ps'); S.ui.psTab = 'Dipesan'; render('pesanan');
    toast('Pesanan tersimpan.');
    if (r.peringatanStok && r.peringatanStok.length) setTimeout(() => toast('Stok kurang: ' + r.peringatanStok.join('; '), 'warn', 9000), 300);
  });
};
ACT.psStatus = el => {
  const p = ((S.live && S.live.pesanan) || []).find(x => x.IDPesanan === el.dataset.id); if (!p) return;
  const next = PS_ST[PS_ST.indexOf(p.Status) + 1];
  const label = { Diproses: 'Mulai Proses', Selesai: 'Tandai Selesai (stok dipotong)', Lunas: `Lunasi ${rp(p.SisaBayar)}` }[next];
  S.ui.psLunas = 'Tunai';
  openSheet({
    id: 'psSt', title: p.NamaPemesan + (p.Acara ? ' – ' + p.Acara : ''), sub: `${tglPanjang(p.TglAmbil)} · ${esc(p.JamAmbil)} · ${p.JumlahCup} cup`,
    body: `<div class="row-kv"><span class="muted">Status</span>${bdgStatus(p.Status)}</div><div class="row-kv"><span class="muted">Total</span><span class="v fw-6">${rp(p.Total)}</span></div>
      <div class="row-kv"><span class="muted">DP</span><span class="v">${rp(p.DP)} ${p.MetodeDP ? '· ' + esc(p.MetodeDP) : ''}</span></div><div class="row-kv"><span class="muted">Sisa bayar</span><span class="v fw-6">${rp(p.SisaBayar)}</span></div>
      ${p.NoWA ? `<div class="row-kv"><span class="muted">WhatsApp</span><span>${esc(p.NoWA)}</span></div>` : ''}${p.Alamat ? `<div class="row-kv"><span class="muted">Alamat</span><span class="text-end">${esc(p.Alamat)}</span></div>` : ''}${p.Catatan ? `<div class="banner sand mt-12 fs-14">${I('sticky-note', 'ic-18')} ${esc(p.Catatan)}</div>` : ''}
      ${next === 'Lunas' && p.SisaBayar > 0 ? `<div class="fld mt-16"><div class="lbl">Metode pelunasan</div><div class="seg sm">${['Tunai', 'QRIS', 'Transfer'].map(x => `<button type="button" class="${x === 'Tunai' ? 'on' : ''}" data-act="psLunas" data-v="${x}">${x}</button>`).join('')}</div></div>` : ''}
      ${p.NoWA ? `<button class="bt bt-out bt-blk mt-16" data-act="psNota" data-id="${p.IDPesanan}">${I('send')} Kirim Nota Pesanan (WA)</button>` : ''}
      ${isOwner() && ['Dipesan', 'Diproses'].includes(p.Status) ? `<div class="hr"></div><div class="fw-6 mb-12">Batalkan pesanan</div><div class="d-flex gap-10"><button class="bt bt-dan flex-1" data-act="psBatal" data-id="${p.IDPesanan}" data-k="Kembalikan">DP dikembalikan</button><button class="bt bt-dan flex-1" data-act="psBatal" data-id="${p.IDPesanan}" data-k="Hangus">DP hangus</button></div>` : ''}`,
    foot: next ? `<button class="bt bt-pri bt-blk bt-lg" data-act="psNext" data-id="${p.IDPesanan}" data-s="${next}">${esc(label)}</button>` : `<button class="bt bt-sec bt-blk" data-act="sheetClose" data-id="psSt">Tutup</button>`
  });
};
ACT.psLunas = el => { S.ui.psLunas = el.dataset.v; $$('[data-act=psLunas]').forEach(b => b.classList.toggle('on', b === el)); };
ACT.psNext = el => withBtn(el, async () => {
  if (el.dataset.s === 'Lunas' && S.ui.psLunas === 'Tunai' && !kasBuka()) throw new Error('Pelunasan tunai butuh kas yang sedang Buka.');
  const r = await api('pesanan.status', { id: el.dataset.id, status: el.dataset.s, metode: S.ui.psLunas });
  S.live.pesanan = r.pesanan; S.live.kas = r.kas; S.live.stok = r.stok; saveLocal(); closeSheet('psSt'); S.ui.psTab = el.dataset.s; render('pesanan'); toast('Status pesanan: ' + el.dataset.s);
});
ACT.psBatal = async el => {
  if (!await confirmBox({ title: 'Batalkan pesanan?', text: el.dataset.k === 'Hangus' ? 'DP dicatat sebagai pendapatan lain (DP hangus).' : 'DP dikembalikan ke pemesan (DP tunai keluar dari kas laci).', ok: 'Batalkan', danger: true })) return;
  withBtn(el, async () => { const r = await api('pesanan.status', { id: el.dataset.id, status: 'Batal', keputusanDP: el.dataset.k }); S.live.pesanan = r.pesanan; S.live.kas = r.kas; saveLocal(); closeSheet('psSt'); render('pesanan'); toast('Pesanan dibatalkan.'); });
};
function notaPesananHtml(p) {
  const tr = (a, b, cls = '') => `<tr class="${cls}"><td>${a}</td><td>${b}</td></tr>`;
  return `<div class="lap" style="max-width:360px"><div class="lap-h"><h3>${esc(gerai())}</h3><div style="font-size:12.5px;opacity:.92">Nota Pesanan · ${esc(p.IDPesanan)}</div></div><div class="lap-b">
    <div class="lap-sec">PEMESAN</div><table class="lap-tbl">${tr('Nama', esc(p.NamaPemesan))}${p.Acara ? tr('Acara', esc(p.Acara)) : ''}${tr(p.AmbilAtauAntar === 'Antar' ? 'Diantar' : 'Diambil', esc(tglPanjang(p.TglAmbil) + ' · ' + p.JamAmbil))}${p.Alamat ? tr('Alamat', esc(p.Alamat)) : ''}</table>
    <div class="lap-sec">PESANAN</div><table class="lap-tbl">${(p.items || []).map(i => tr(esc(i.NamaMenu) + ' × ' + i.Qty, rp(i.Subtotal))).join('') || tr('Jumlah', p.JumlahCup + ' cup')}${tr('Total', rp(p.Total), 'hl')}${tr('DP' + (p.MetodeDP ? ' (' + esc(p.MetodeDP) + ')' : ''), rp(p.DP))}${tr('Sisa bayar', rp(p.SisaBayar), p.SisaBayar ? 'bad' : 'ok')}</table>
    ${p.Catatan ? `<div class="lap-sec">CATATAN</div><div class="lap-tbl" style="display:block;padding:8px 10px">${esc(p.Catatan)}</div>` : ''}<div style="height:10px"></div></div><div class="lap-foot"><span>Status: ${esc(p.Status)}</span><span>Terima kasih 🙏</span></div></div>`;
}
ACT.psNota = el => withBtn(el, async () => {
  const p = ((S.live && S.live.pesanan) || []).find(x => x.IDPesanan === el.dataset.id);
  await lib('h2c');
  const box = document.createElement('div'); box.style.cssText = 'position:fixed;left:-10000px;top:0;width:360px'; box.innerHTML = notaPesananHtml(p); document.body.appendChild(box);
  let blob; try { const c = await html2canvas(box.firstElementChild, { scale: 3, backgroundColor: '#ffffff', logging: false }); blob = await new Promise(r => c.toBlob(r, 'image/jpeg', 0.85)); } finally { box.remove(); }
  const file = new File([blob], `Nota-Pesanan-${p.IDPesanan}.jpg`, { type: 'image/jpeg' });
  const teks = `Nota pesanan ${gerai()} — ${p.NamaPemesan}, ${p.JumlahCup} cup, ambil ${tglPanjang(p.TglAmbil)} ${p.JamAmbil}. Total ${rp(p.Total)}, DP ${rp(p.DP)}, sisa ${rp(p.SisaBayar)}.`;
  try { if (navigator.canShare && navigator.canShare({ files: [file] })) { await navigator.share({ files: [file], text: teks }); return; } } catch (e) { if (e.name === 'AbortError') return; }
  downloadBlob(blob, file.name); openExternal(waLink(p.NoWA, teks + '\n(Gambar nota terlampir)'));
});

/* ======================== AKUN ======================== */
PAGES.akun = () => {
  const u = S.user; const sh = S.live && S.live.myShift; const kb = (S.live && S.live.myKasbon) || [];
  const sisaKb = sum(kb.filter(k => k.Status === 'Disetujui'), k => k.Sisa); const A = S.cache.akun;
  const dark = document.documentElement.getAttribute('data-theme') === 'dark';
  return `${mHead()}<div class="wrap">
    <div class="cd cd-lg d-flex align-items-center gap-16"><div class="avatar lg">${esc(inisial(u.Nama))}</div><div class="flex-1"><div class="ff-h fs-18" style="font-size:22px">${esc(u.Nama)}</div><div class="muted">${esc(u.Jabatan || u.Peran)} · @${esc(u.Username)}</div></div></div>
    ${isOwner() ? '' : `<div class="cd cd-lg mt-16"><div class="d-flex align-items-center justify-content-between mb-12"><h2 class="sec-t">Absensi Hari Ini</h2>${I('calendar-check', 'ic-24 t-pri')}</div>
      <div class="d-flex gap-12"><div class="cd cd-sand flex-1 text-center"><div class="cap">Masuk</div><div class="ff-h fs-18">${esc(sh && sh.JamMasuk || '—')}</div></div><div class="cd cd-sand flex-1 text-center"><div class="cap">Pulang</div><div class="ff-h fs-18">${esc(sh && sh.JamPulang || '—')}</div></div></div>
      ${!sh ? `<button class="bt bt-pri bt-blk mt-16" data-act="absen" data-t="masuk">${I('log-in')} Absen Masuk</button>` : !sh.JamPulang ? `<button class="bt bt-out bt-blk mt-16" data-act="absen" data-t="pulang">${I('log-out')} Absen Pulang</button>` : '<div class="cap mt-12 text-center">Absensi hari ini lengkap.</div>'}
      ${A ? `<div class="cap mt-12">Hari kerja bulan ini: <b>${A.hariKerjaBulanIni}</b> hari</div>` : ''}</div>
    <div class="cd cd-lg mt-16"><div class="d-flex align-items-center justify-content-between"><h2 class="sec-t">Kasbon</h2><button class="bt bt-sec bt-sm" data-act="kbAjukan">${I('plus')} Ajukan</button></div>
      <div class="row-kv fs-18 mt-12"><span>Sisa kasbon</span><span class="v fw-7 ${sisaKb ? 't-dan' : ''}">${rp(sisaKb)}</span></div>
      ${kb.slice(0, 5).map(k => `<div class="row-kv" style="border-top:1px solid var(--line)"><span><span class="fw-6">${rp(k.Jumlah)}</span><br><span class="cap">${tglPendek(k.TglAjukan)} · ${esc(k.Alasan)}</span></span><span class="text-end">${bdgStatus(k.Status)}${k.Status === 'Disetujui' ? `<br><span class="cap">Sisa ${rp(k.Sisa)}</span>` : ''}</span></div>`).join('')}</div>
    <div class="cd cd-lg mt-16"><h2 class="sec-t mb-12">Slip Gaji</h2>${A ? (A.gaji.length ? A.gaji.map(g => `<button class="notif-item" data-act="slipLihat" data-id="${g.ID}"><span class="ic-circle xs">${I('file-text', 'ic-18')}</span><span class="flex-1">${blnPanjang(g.Periode)}<br><span class="cap">${g.HariKerja} hari kerja</span></span><span class="fw-6 num">${rp(g.Total)}</span></button>`).join('') : '<div class="cap">Belum ada slip gaji.</div>') : skel(48, 2)}</div>
    <div class="cd cd-lg mt-16"><h2 class="sec-t mb-12">Setoran Saya (30 hari)</h2>${A ? (A.setoran.length ? A.setoran.slice(0, 8).map(s => `<div class="row-kv" style="border-bottom:1px solid var(--line)"><span>${rp(s.Jumlah)} · ${esc(s.Metode)}<br><span class="cap">${tglPendek(s.Tanggal)} ${esc(s.Jam)}</span></span>${bdgStatus(s.Status)}</div>`).join('') : '<div class="cap">Belum ada setoran.</div>') : skel(40, 2)}</div>`}
    <div class="cd mt-16" style="padding:4px 16px">
      <div class="row-kv" style="min-height:56px"><span class="d-flex align-items-center gap-12">${I('moon')} Mode gelap</span><label class="tgl"><input type="checkbox" data-chg="themeTgl" ${dark ? 'checked' : ''} aria-label="Mode gelap"><span></span></label></div>
      <button class="notif-item" data-act="gantiPin">${I('key-round')}<span class="flex-1">Ganti PIN</span>${I('chevron-right', 'ic-18 muted')}</button>
      <button class="notif-item" data-act="refresh">${I('refresh-cw')}<span class="flex-1">Muat ulang data</span>${I('chevron-right', 'ic-18 muted')}</button>
      <button class="notif-item" data-act="logout" style="color:var(--danger)">${I('log-out')}<span class="flex-1">Keluar</span></button></div>
    <p class="text-center cap mt-16">${esc(gerai())} · versi ${esc(S.cfg.versi || '')}</p></div>`;
};
PAGES.akun.after = () => { if (!isOwner() && !S.cache.akunLoading) { S.cache.akunLoading = true; api('akun.info', {}).then(a => { S.cache.akun = a; if (S.route === 'akun') render('akun'); }).catch(() => { }).finally(() => { S.cache.akunLoading = false; }); } };
INP.themeTgl = () => toggleTheme();
ACT.absen = el => withBtn(el, async () => { S.live = await api(el.dataset.t === 'masuk' ? 'absen.masuk' : 'absen.pulang', {}); saveLocal(); render('akun'); toast(el.dataset.t === 'masuk' ? 'Absen masuk tercatat.' : 'Absen pulang tercatat.'); });
ACT.kbAjukan = () => openSheet({
  id: 'kb', title: 'Ajukan Kasbon', body: fld('Jumlah', rpInput('kbJml', '', 'autofocus'), { for: 'kbJml', req: true }) + fld('Alasan', `<textarea class="txa" id="kbAlasan" placeholder="Contoh: uang makan"></textarea>`, { for: 'kbAlasan', req: true }) + `<div class="banner sand fs-14">${I('info', 'ic-18 t-pri')} Setelah disetujui pemilik, uang diambil dari laci dan dipotong saat gajian.</div>`,
  foot: `<button class="bt bt-pri bt-blk" data-act="kbSave">Ajukan Kasbon</button>`
});
ACT.kbSave = el => {
  const j = getRp('kbJml'), a = $('#kbAlasan').value.trim();
  if (j <= 0) return fieldErr('kbJml', 'Jumlah harus lebih dari 0.'); if (!a) return fieldErr('kbAlasan', 'Alasan wajib diisi.');
  withBtn(el, async () => { const r = await api('kasbon.ajukan', { jumlah: j, alasan: a }); S.live.myKasbon = r.myKasbon; saveLocal(); closeSheet('kb'); render('akun'); toast('Kasbon diajukan ke pemilik.'); });
};
ACT.slipLihat = el => withBtn(el, async () => { const s = await api('dok.slip', { id: el.dataset.id }); S.doc = { slip: s }; if (isOwner()) go('dokumen'); else docSlipPdf(s); });

/* =====================================================================
   HALAMAN PEMILIK: Dashboard, Verifikasi, Laporan, Menu & Resep,
   Bahan & Takaran, Pembelian/Opname/Biaya, Promo, Karyawan & Gaji,
   Dokumen, Pengaturan, Data (hub HP)
   ===================================================================== */
const ownerWrap = (inner) => `${mHead()}<div class="wrap"><h1 class="pg-title mb-16 only-m">${esc(TITLES[S.route] || '')}</h1>${inner}</div>`;
/* ---------- Cache halaman (stale-while-revalidate) ----------
   Data tampil seketika dari cache (juga setelah aplikasi dibuka ulang), lalu diperbarui diam-diam.
   Halaman hanya digambar ulang bila datanya benar-benar berubah dan pengguna tidak sedang mengetik. */
S._used = new Set();
function cached(key, loader, maxAgeMs = 60000) {
  S._used.add(key);
  const c = S.cache[key];
  if (c && c.loading) return c.data;
  if (!c || Date.now() - c.t > maxAgeMs) {
    const before = c ? c.data : undefined;
    S.cache[key] = { t: c ? c.t : 0, data: before, loading: true };
    loader().then(d => { S.cache[key] = { t: Date.now(), data: d }; pcSave(); cacheChanged(key, before, d); })
      .catch(e => {
        S.cache[key] = { t: Date.now(), data: before === undefined ? null : before, err: e.message };
        if (before === undefined || before === null) { toast(e.message, 'err'); cacheChanged(key, undefined, null); }
      });
  }
  return S.cache[key] && S.cache[key].data;
}
const invalidate = (...keys) => keys.forEach(k => { Object.keys(S.cache).forEach(c => { if (c === k || c.indexOf(k + '|') === 0) delete S.cache[c]; }); });

/** Siapkan data halaman pemilik di latar belakang (2 permintaan gabungan) → pindah halaman tanpa menunggu server. */
let _pfAt = 0;
function prefetchOwner(force) {
  if (!isOwner() || !S.token || navigator.onLine === false) return;
  if (!force && Date.now() - _pfAt < 45000) return; _pfAt = Date.now();
  const td = todayStr(), per = td.slice(0, 7), r = lpRange(), rr = { dari: r.dari, sampai: r.sampai };
  const r2 = S.ui.lpR2 || { dari: td.slice(0, 8) + '01', sampai: addDays(td, 30) };
  const kp = S.ui.kyPer || per, lr = S.ui.lrPer || per, lk = S.ui.lkPer || per;
  const L = [
    ['verif', 'verif.list', {}, 30000], [`lp|${r.dari}|${r.sampai}`, 'lap.penjualan', rr], ['lr|' + lr, 'lap.labarugi', { periode: lr }],
    ['riwayatBeli', 'stok.riwayat', {}], ['ky|' + kp, 'karyawan.data', { periode: kp }, 60000], ['gaji|' + kp, 'gaji.hitung', { periode: kp }, 60000],
    [`lk|${r.dari}|${r.sampai}`, 'lap.kas', rr], [`ls|${r.dari}|${r.sampai}`, 'lap.setoran', rr], [`lst2|${r.dari}|${r.sampai}`, 'lap.stok', rr],
    [`ld|${r.dari}|${r.sampai}`, 'lap.diskon', rr], ['lkr|' + lk, 'lap.karyawan', { periode: lk }], [`lpes|${r2.dari}|${r2.sampai}`, 'lap.pesanan', { dari: r2.dari, sampai: r2.sampai }],
    ['biaya', 'biaya.list', {}], ['promoCup', 'lap.diskon', { dari: addDays(td, -60), sampai: td }, 300000]
  ];
  const need = L.filter(([k, , , age]) => { const c = S.cache[k]; return !c || (!c.loading && Date.now() - c.t > (age || 120000) * 0.8); });
  if (!need.length) return;
  need.forEach(([k]) => { const c = S.cache[k]; S.cache[k] = { t: c ? c.t : 0, data: c ? c.data : undefined, loading: true }; });
  const parts = [need.slice(0, 6), need.slice(6)].filter(x => x.length);
  parts.forEach(async part => {   // 2 permintaan berjalan paralel
    {
      let res = null;
      try { res = await api('batch', { calls: part.map(([k, a, p]) => ({ k, a, p })) }); } catch (e) { res = null; }
      part.forEach(([k]) => {
        const c = S.cache[k] || {}; const before = c.data; const x = res && res[k];
        if (x && x.success) { S.cache[k] = { t: Date.now(), data: x.data }; cacheChanged(k, before, x.data); }
        else S.cache[k] = { t: c.t || 0, data: before };   // gagal: dicoba lagi saat halaman dibuka
      });
      pcSave();
    }
  });
}

/* ---------- Tabel data generik: urut kolom + halaman 50 baris ---------- */
S.dt = {};
function dataTable(key, cols, rows, o = {}) {
  const st = S.ui['dt_' + key] || (S.ui['dt_' + key] = { page: 1, sort: o.sort || null, dir: o.dir || -1 });
  const per = o.per || 50;
  let data = rows.slice();
  if (st.sort !== null && st.sort !== undefined) {
    const c = cols[st.sort]; const g = c.v || (r => r[c.k]);
    data.sort((a, b) => { const x = g(a), y = g(b); return (x > y ? 1 : x < y ? -1 : 0) * st.dir; });
  }
  const pages = Math.max(1, Math.ceil(data.length / per)); if (st.page > pages) st.page = pages;
  const slice = data.slice((st.page - 1) * per, st.page * per);
  const pgBtns = () => { const out = []; const s = Math.max(1, Math.min(st.page - 2, pages - 4)); for (let i = s; i <= Math.min(pages, s + 4); i++) out.push(i); return out; };
  return `<div class="tbl-wrap" ${o.style ? `style="${o.style}"` : ''}><table class="tbl ${o.cls || ''}"><thead><tr>${cols.map((c, i) => `<th class="${c.r ? 'r' : ''} ${c.c ? 'c' : ''} ${c.nosort ? '' : 'sortable'}" ${c.nosort ? '' : `data-act="dtSort" data-key="${key}" data-i="${i}"`} ${c.w ? `style="width:${c.w}"` : ''}>${c.t}${st.sort === i ? (st.dir > 0 ? ' ↑' : ' ↓') : ''}</th>`).join('')}</tr></thead>
    <tbody>${slice.map(r => `<tr ${o.rowAttr ? o.rowAttr(r) : ''}>${cols.map(c => `<td class="${c.r ? 'r' : ''} ${c.c ? 'c' : ''}">${c.f ? c.f(r) : esc(r[c.k])}</td>`).join('')}</tr>`).join('') || `<tr><td colspan="${cols.length}">${emptyState('inbox', o.empty || 'Tidak ada data')}</td></tr>`}</tbody></table>
    ${data.length > per ? `<div class="tbl-foot"><span class="muted fs-14">${((st.page - 1) * per + 1).toLocaleString('id-ID')}–${Math.min(st.page * per, data.length).toLocaleString('id-ID')} dari ${data.length.toLocaleString('id-ID')}</span>
      <div class="pager"><button data-act="dtPage" data-key="${key}" data-p="${st.page - 1}" ${st.page <= 1 ? 'disabled' : ''}>Sebelumnya</button>${pgBtns().map(i => `<button class="${i === st.page ? 'on' : ''}" data-act="dtPage" data-key="${key}" data-p="${i}">${i}</button>`).join('')}<button data-act="dtPage" data-key="${key}" data-p="${st.page + 1}" ${st.page >= pages ? 'disabled' : ''}>Berikutnya</button></div></div>` : ''}</div>`;
}
ACT.dtSort = el => { const st = S.ui['dt_' + el.dataset.key]; const i = num(el.dataset.i); if (st.sort === i) st.dir *= -1; else { st.sort = i; st.dir = 1; } st.page = 1; render(S.route); };
ACT.dtPage = el => { S.ui['dt_' + el.dataset.key].page = num(el.dataset.p); const y = window.scrollY; render(S.route); window.scrollTo(0, y); };

/* ======================== DASHBOARD ======================== */
function insights(D) {
  const out = []; const k = D.kpi;
  if (k.omzetPct !== null) out.push(`Omzet ${k.omzetPct >= 0 ? 'naik' : 'turun'} <b>${Math.abs(k.omzetPct)}%</b> dibanding kemarin pada jam yang sama.`);
  const pk = D.perJam.slice().sort((a, b) => b.cup - a.cup)[0];
  if (pk && pk.cup) out.push(`Jam tersibuk hari ini pukul <b>${pk.jam}</b> (${pk.cup} cup). Siapkan es batu dan cup sebelum jam ini.`);
  if (D.menuTop.length && k.cup) out.push(`<b>${esc(D.menuTop[0].nama)}</b> menyumbang ${Math.round(D.menuTop[0].cup / k.cup * 100)}% cup terjual hari ini.`);
  const kritis = stokView().filter(s => s.HabisDalam !== null && s.HabisDalam !== undefined && s.HabisDalam <= 2).sort((a, b) => a.HabisDalam - b.HabisDalam);
  if (kritis.length) out.push(`<b>${esc(kritis[0].Nama)}</b> diperkirakan habis dalam ±${fmtN(kritis[0].HabisDalam, 1)} hari. ${kritis.length > 1 ? kritis.length - 1 + ' bahan lain juga perlu dibeli.' : ''}`);
  const sel = (D.selisih7 || []); const minus = sel.filter(s => s.selisih < 0);
  if (sel.length) out.push(minus.length ? `Selisih kas 7 hari: <b>${rp(sum(minus, s => s.selisih))}</b> dari ${minus.length} hari minus. Tinjau di Karyawan & Gaji → Selisih Kas.` : 'Kas 7 hari terakhir selalu <b>pas</b>. 👍');
  if (D.rata30 && k.omzet) { const p = Math.round(k.omzet / D.rata30 * 100); out.push(`Omzet hari ini sudah ${p}% dari rata-rata harian 30 hari (${rp(D.rata30)}).`); }
  if (k.diskon && k.omzet) out.push(`Diskon hari ini ${rp(k.diskon)} (${Math.round(k.diskon / (k.omzet + k.diskon) * 100)}% dari penjualan kotor).`);
  return out.slice(0, 5);
}
PAGES.dashboard = () => {
  const D = S.dash; if (!D) { refresh({ silent: true }); return ownerWrap(skel(110, 1) + `<div class="g5">${skel(130, 5)}</div>`); }
  const k = D.kpi; const L = S.live || {}; const tipis = stokView().filter(s => s.StatusStok !== 'Aman'); const kas = kasView();
  const V = S.cache.verif && S.cache.verif.data;
  const vrows = V ? [].concat((V.setoran || []).map(s => ['Setoran ' + s.Metode, s.NamaKaryawan, rp(s.Jumlah), 'Setoran']), (V.belanja || []).map(b => ['Belanja ' + b.Nama, b.NamaKaryawan, rp(b.HargaTotal), 'Belanja Harian']), (V.kasbon || []).map(b => ['Kasbon', b.NamaKaryawan, rp(b.Jumlah), 'Kasbon']), (V.batal || []).map(n => ['Batal Nota', n.NamaKaryawan, rp(n.Total), 'Batal Nota'])) : null;
  const maxTop = Math.max(1, ...D.menuTop.map(m => m.cup));
  const jam = D.perJam.filter((j, i, a) => j.cup > 0 || (a.slice(0, i).some(x => x.cup) && a.slice(i).some(x => x.cup)));
  const jamShow = jam.length ? jam : D.perJam.filter(j => j.jam >= '09:00' && j.jam <= '18:00');
  const pk = jamShow.slice().sort((a, b) => b.cup - a.cup)[0] || { jam: '-', cup: 0 }; const maxJ = Math.max(1, pk.cup);
  const kpi = (t, ic, v, extra) => `<div class="cd kpi"><div class="k-t"><span>${t}</span>${I(ic, 'ic-24')}</div><div class="k-v" title="${esc(v)}">${v}</div>${extra}</div>`;
  return ownerWrap(`
    <div class="d-flex flex-column gap-12 mb-20">
      ${tipis.length ? `<div class="banner warn">${I('triangle-alert', 'ic-24')}<span class="flex-1">${tipis.length} bahan menipis${tipis.some(s => s.StatusStok === 'Habis') ? ' / habis' : ''}: ${esc(tipis.map(s => s.Nama).slice(0, 4).join(', '))}</span><button class="link-btn" data-act="go" data-r="stok">Lihat</button></div>` : ''}
      ${(L.ubahModal || []).map(m => `<div class="banner mint">${I('info', 'ic-24')}<span>Modal awal diubah hari ini oleh ${esc(m.Oleh)} (${rp(m.NilaiLama)} → ${rp(m.NilaiBaru)}) — ${esc(m.Alasan)}</span></div>`).join('')}
      ${(L.badge || {}).besok ? `<div class="banner sand">${I('calendar-days', 'ic-24')}<span class="flex-1">Besok: <b>${L.badge.besok} pesanan</b> diambil</span><button class="link-btn" data-act="go" data-r="pesanan">Lihat</button></div>` : ''}
    </div>
    <div class="g5">
      ${kpi('Omzet Hari Ini', 'banknote', rp(k.omzet), trend(k.omzetPct))}
      ${kpi('Cup Terjual', 'cup-soda', `${k.cup} Cup`, trend(k.cupPct))}
      ${kpi('Laba Kotor', 'wallet', rp(k.laba), trend(k.labaPct))}
      ${kpi('Kas di Laci', 'calculator', kas ? rp(kas.KasAkhirSistem) : '—', `<span class="cap fs-14">${kas ? 'Termasuk modal awal · ' + esc(kas.Status) : 'Kas belum dibuka'}</span>`)}
      ${kpi('Setoran Menunggu', 'clipboard-list', `${k.setoranMenunggu} Setoran`, k.setoranMenunggu ? `<span class="bdg bdg-warn">${rp(k.setoranNilai)}</span>` : '<span class="bdg bdg-ok">Beres</span>')}
    </div>
    <div class="cd cd-lg mt-24"><div class="d-flex align-items-center gap-10 mb-12">${I('sparkles', 'ic-24 t-pri')}<h2 class="cd-t">Insight Otomatis</h2><span class="cap ms-auto">diperbarui ${esc(nowJam())}</span></div>
      <ul class="insight mb-0 ps-3">${insights(D).map(t => `<li>${t}</li>`).join('') || '<li>Belum ada transaksi hari ini.</li>'}</ul></div>
    <div class="g-2-1 mt-24">
      <div class="cd cd-lg"><div class="d-flex justify-content-between align-items-start gap-12 mb-12"><div><h2 class="cd-t" style="font-size:20px">Penjualan 30 Hari (Rp)</h2><div class="cap fs-14">${tglDM(D.seri30[0].t)} – ${tglPendek(D.seri30[29].t)}</div></div><span class="bdg" style="height:32px">● Rata-rata ${rp(D.rata30)}/hari</span></div><div class="chart-box"><canvas id="chSeri" aria-label="Grafik penjualan 30 hari"></canvas></div></div>
      <div class="cd cd-lg"><h2 class="cd-t" style="font-size:20px">Menu Terlaris (cup)</h2><div class="cap fs-14 mb-16">Hari ini</div>
        ${D.menuTop.map(m => `<div class="d-flex justify-content-between fs-15"><span>${esc(m.nama)}</span><span class="fw-6 num">${m.cup} cup</span></div><div class="hbar"><i style="width:${m.cup / maxTop * 100}%"></i></div>`).join('') || emptyState('cup-soda', 'Belum ada penjualan')}</div></div>
    <div class="cd cd-lg mt-24"><div class="d-flex justify-content-between align-items-start gap-12"><div><h2 class="cd-t" style="font-size:20px">Jam Ramai (cup per jam)</h2><div class="cap fs-14">Puncak keramaian pukul ${pk.jam} (${pk.cup} cup)</div></div><span class="bdg bdg-warn">● Jam Puncak: ${pk.jam}</span></div>
      <div class="vbars" role="img" aria-label="Grafik cup per jam">${jamShow.map(j => { const isPk = j.jam === pk.jam && j.cup; const hi = !isPk && j.cup >= maxJ * 0.7; return `<div class="vbar"><span class="vl ${isPk ? 'pk' : ''}">${j.cup}</span><i class="${isPk ? 'pk' : hi ? 'hi' : ''}" style="height:${Math.max(2, j.cup / maxJ * 100)}%"></i><span class="lb ${isPk ? 'pk' : ''}">${j.jam}</span></div>`; }).join('')}</div></div>
    <div class="g-1-1-1 mt-24">
      <div class="cd cd-lg"><div class="d-flex align-items-center justify-content-between mb-12"><h2 class="cd-t" style="font-size:20px">Verifikasi Menunggu</h2><span class="bdg bdg-promo">${(L.badge || {}).verif || 0}</span></div>
        ${vrows === null ? skel(40, 2) : vrows.length ? `<table class="tbl compact"><thead><tr><th>Jenis</th><th>Dari</th><th class="r">Jumlah</th><th></th></tr></thead><tbody>${vrows.slice(0, 5).map(v => `<tr><td>${esc(v[0])}</td><td>${esc(v[1])}</td><td class="r">${v[2]}</td><td class="r"><button class="bt bt-out bt-xs" data-act="vGo" data-tab="${v[3]}">Tinjau</button></td></tr>`).join('')}</tbody></table>` : emptyState('badge-check', 'Semua sudah diverifikasi')}</div>
      <div class="cd cd-lg"><div class="d-flex align-items-center justify-content-between mb-12"><h2 class="cd-t" style="font-size:20px">Stok Menipis</h2><span class="bdg bdg-dan">${tipis.length} Bahan</span></div>
        ${tipis.length ? `<table class="tbl compact"><thead><tr><th>Bahan</th><th>Sisa / Min</th><th class="r">± habis dalam</th></tr></thead><tbody>${tipis.slice(0, 5).map(s => `<tr><td>${esc(s.Nama)}</td><td class="num">${fmtN(s.Stok)} / ${fmtN(s.BatasMenipis)} ${esc(s.SatuanStok)}</td><td class="r">${s.StatusStok === 'Habis' ? '<span class="bdg sm bdg-dan">Habis</span>' : s.HabisDalam !== null && s.HabisDalam !== undefined ? `<span class="bdg sm ${s.HabisDalam < 1 ? 'bdg-dan' : 'bdg-warn'}">${s.HabisDalam < 1 ? Math.max(1, Math.round(s.HabisDalam * 12)) + ' jam' : fmtN(s.HabisDalam, 1) + ' hari'}</span>` : '—'}</td></tr>`).join('')}</tbody></table>` : emptyState('package-check', 'Semua stok aman')}</div>
      <div class="cd cd-lg d-flex flex-column"><div class="d-flex align-items-center justify-content-between mb-12"><h2 class="cd-t" style="font-size:20px">Kas Hari Ini</h2>${kas ? bdgStatus(kas.Status) : '<span class="bdg">Belum dibuka</span>'}</div>
        ${kas ? `<div class="row-kv fs-15"><span>Modal Awal</span><span class="v fw-6">${rp(kas.ModalAwal)}</span></div><div class="row-kv fs-15"><span>Kas Masuk</span><span class="v fw-6">${rp(kas.PenjualanTunai + kas.DPMasuk)}</span></div><div class="row-kv fs-15"><span>Keluar</span><span class="v fw-6">${rp(kas.BelanjaDariKas + kas.KasbonDariKas + kas.PengeluaranLain + kas.Setoran)}</span></div><div class="hr"></div>
          <div class="row-kv fs-15"><span>Selisih</span>${kas.Status === 'Tutup' ? (num(kas.Selisih) === 0 ? '<span class="bdg sm bdg-ok">Rp0 (Pas)</span>' : `<span class="bdg sm bdg-dan">${rp(kas.Selisih)}</span>`) : '<span class="cap">Dihitung saat tutup kas</span>'}</div>` : `<p class="muted">Belum ada kas dibuka hari ini.</p>`}
        <div class="mt-auto pt-3 d-flex justify-content-between"><button class="link-btn" data-act="go" data-r="kas">Kelola Kas</button><button class="link-btn" data-act="lapHarian" data-tgl="${todayStr()}">Lihat Laporan Harian ${I('arrow-right', 'ic-18')}</button></div></div></div>`);
};
PAGES.dashboard.after = () => { drawCharts(); cached('verif', () => api('verif.list', {}), 45000); };
ACT.vGo = el => { S.ui.verifTab = el.dataset.tab; go('verifikasi'); };

/* ---------- Grafik (Chart.js dimuat malas) ---------- */
S.charts = {};
const cssv = n => getComputedStyle(document.documentElement).getPropertyValue(n).trim();
async function drawCharts() {
  const ids = ['chSeri', 'chHarian', 'chBulanan'].filter(id => document.getElementById(id));
  if (!ids.length) return;
  try { await lib('chart'); } catch (e) { ids.forEach(id => { const c = document.getElementById(id); if (c) c.parentElement.innerHTML = emptyState('wifi-off', 'Grafik gagal dimuat', 'Periksa koneksi internet.'); }); return; }
  Chart.defaults.font.family = 'Inter, system-ui, sans-serif'; Chart.defaults.color = cssv('--muted'); Chart.defaults.borderColor = cssv('--line');
  const green = cssv('--primary'); const ttip = { callbacks: { label: c => ' ' + rp(c.parsed.y) } };
  const mk = (id, cfg) => { const c = document.getElementById(id); if (!c) return; if (S.charts[id]) S.charts[id].destroy(); S.charts[id] = new Chart(c, cfg); };
  if (document.getElementById('chSeri') && S.dash) {
    const s = S.dash.seri30;
    mk('chSeri', { type: 'line', data: { labels: s.map(x => tglDM(x.t)), datasets: [{ data: s.map(x => x.omzet), borderColor: green, backgroundColor: 'rgba(46,125,50,.08)', fill: true, tension: .25, borderWidth: 2.5, pointRadius: s.map((x, i) => i === s.length - 1 ? 5 : 0), pointBackgroundColor: green }] },
      options: { maintainAspectRatio: false, plugins: { legend: { display: false }, tooltip: ttip }, scales: { x: { grid: { display: false }, ticks: { maxTicksLimit: 6 } }, y: { beginAtZero: true, ticks: { callback: v => rpShort(v) }, grid: { color: cssv('--line'), borderDash: [4, 4] } } } } });
  }
  const R = S.ui.lpView;
  if (R && document.getElementById('chHarian')) {
    mk('chHarian', { type: 'line', data: { labels: R.hari.map(x => tglDM(x.t)), datasets: [{ data: R.hari.map(x => x.v), borderColor: green, tension: .3, borderWidth: 2.5, pointRadius: R.hari.map((x, i) => i === R.hari.length - 1 ? 5 : 0), pointBackgroundColor: green, fill: false }] },
      options: { maintainAspectRatio: false, plugins: { legend: { display: false }, tooltip: ttip }, scales: { x: { grid: { display: false }, ticks: { maxTicksLimit: 7 } }, y: { beginAtZero: true, ticks: { callback: v => rpShort(v) } } } } });
  }
  if (R && document.getElementById('chBulanan')) {
    const cur = R.bulan.length - 1;
    mk('chBulanan', { type: 'bar', data: { labels: R.bulan.map(b => BULAN[Number(b.k.slice(5)) - 1]), datasets: [{ data: R.bulan.map(b => b.v), backgroundColor: R.bulan.map((b, i) => i === cur ? cssv('--primary-d') : '#5A9E5E'), borderRadius: 6 }] },
      options: { maintainAspectRatio: false, plugins: { legend: { display: false }, tooltip: ttip }, scales: { x: { grid: { display: false } }, y: { beginAtZero: true, ticks: { callback: v => rpShort(v) } } } } });
  }
}

/* ======================== VERIFIKASI ======================== */
function verifItems(V, tab) {
  if (!V) return [];
  if (tab === 'Setoran') return (V.setoran || []).map(s => ({ id: s.ID, raw: s, av: s.NamaKaryawan, title: 'Setoran ' + s.Metode, nama: s.NamaKaryawan, waktu: tglHari(s.Tanggal) + ' · ' + s.Jam, jumlah: s.Jumlah, foto: s.FotoBuktiURL, rows: [['Karyawan', s.NamaKaryawan], ['Waktu', tglPanjang(s.Tanggal) + ' · ' + s.Jam], ['Metode', s.Metode], ['Sumber Dana', 'Kas Gerai'], ['Catatan', s.Catatan || '—']], efek: `Kas laci sudah berkurang −${rp(s.Jumlah)}. Jika ditolak, kas dikembalikan.` }));
  if (tab === 'Belanja Harian') return (V.belanja || []).map(b => ({ id: b.ID, raw: b, av: b.NamaKaryawan, title: b.Nama, nama: b.NamaKaryawan, waktu: tglHari(b.Tanggal) + ' · ' + b.Jam, jumlah: b.HargaTotal, foto: b.FotoNotaURL, rows: [['Karyawan', b.NamaKaryawan], ['Waktu', tglPanjang(b.Tanggal) + ' · ' + b.Jam], ['Barang', b.Nama], ['Jumlah', fmtN(b.Qty) + ' ' + (b.Satuan || '')], ['Toko', b.Toko || '—'], ['Klasifikasi', b.Lainnya ? 'Belum (pilih di bawah)' : (b.Klasifikasi || 'Stok')]], efek: `Kas laci −${rp(b.HargaTotal)}${b.IDBahan ? ', stok sudah bertambah' : ''}. Jika ditolak, stok & kas dikoreksi.`, lainnya: b.Lainnya }));
  if (tab === 'Kasbon') return (V.kasbon || []).map(k => ({ id: k.ID, raw: k, av: k.NamaKaryawan, title: 'Kasbon', nama: k.NamaKaryawan, waktu: tglHari(k.TglAjukan), jumlah: k.Jumlah, rows: [['Karyawan', k.NamaKaryawan], ['Diajukan', tglPanjang(k.TglAjukan)], ['Alasan', k.Alasan]], kasbon: true, efek: 'Jika disetujui dari Kas Gerai, uang diambil dari laci hari ini.' }));
  if (tab === 'Batal Nota') return (V.batal || []).map(n => ({ id: n.IDNota, raw: n, av: n.NamaKaryawan, title: 'Batal Nota ' + notaNo(n.IDNota), nama: n.NamaKaryawan, waktu: tglHari(n.Tanggal) + ' · ' + n.Jam, jumlah: n.Total, rows: [['Karyawan', n.NamaKaryawan], ['Waktu', tglPanjang(n.Tanggal) + ' · ' + n.Jam], ['Metode', n.MetodeBayar], ['Item', (n.items || []).map(i => i.Qty + 'x ' + i.NamaMenu).join(', ')], ['Alasan batal', n.AlasanBatal || '—']], efek: 'Jika disetujui, stok dan kas dikembalikan otomatis.' }));
  return [];
}
PAGES.verifikasi = () => {
  const V = cached('verif', () => api('verif.list', {}), 30000);
  const tabs = [['Setoran', 'setoran'], ['Belanja Harian', 'belanja'], ['Kasbon', 'kasbon'], ['Batal Nota', 'batal']];
  const tab = S.ui.verifTab || 'Setoran';
  const items = verifItems(V, tab); const sel = items.find(i => i.id === S.ui.verifSel) || items[0];
  const bahanOpt = (M_().bahan || []).filter(b => b.Aktif).map(b => `<option value="${b.ID}">${esc(b.Nama)} (${esc(b.SatuanBeli)} → ${esc(b.SatuanStok)})</option>`).join('');
  const avC = n => ['', 'c2', 'c3'][String(n).length % 3];
  return ownerWrap(`<div class="tabs mb-20">${tabs.map(([t, k]) => `<button class="${tab === t ? 'on' : ''}" data-act="vTab" data-v="${t}">${t} <span class="cnt">${V ? (V[k] || []).length : '…'}</span></button>`).join('')}</div>
    ${V === undefined || V === null ? skel(90, 3) : !items.length ? emptyState('badge-check', 'Tidak ada pengajuan ' + tab.toLowerCase(), 'Semua sudah diproses.') : `<div class="vcol">
      <div class="d-flex flex-column gap-12">${items.map(it => `<button class="vitem ${sel && sel.id === it.id ? 'on' : ''}" data-act="vSel" data-id="${esc(it.id)}"><span class="avatar sm ${avC(it.av)}">${esc(inisial(it.av))}</span><span class="flex-1" style="min-width:0"><span class="fw-6 d-block ellip">${esc(it.title)}</span><span class="cap d-block">${esc(it.nama)}</span><span class="d-flex justify-content-between align-items-end mt-6 pt-2" style="border-top:1px solid var(--line)"><span class="cap">${esc(it.waktu)}</span><span class="fw-6 t-pri num">${rp(it.jumlah)}</span></span></span></button>`).join('')}</div>
      <div class="cd" style="padding:0;overflow:hidden"><div class="d-flex align-items-center gap-10 p-3" style="border-bottom:1px solid var(--line)">${I('image')}<span class="flex-1 fw-6">Bukti Transfer / Struk</span><button class="bt bt-gh bt-sm bt-ic" data-act="vZoom" data-d="-1" aria-label="Perkecil">${I('zoom-out')}</button><span class="fs-14 num" id="vZ">100%</span><button class="bt bt-gh bt-sm bt-ic" data-act="vZoom" data-d="1" aria-label="Perbesar">${I('zoom-in')}</button><button class="bt bt-gh bt-sm bt-ic" data-act="vZoom" data-d="r" aria-label="Putar">${I('rotate-cw')}</button></div>
        <div class="prev-box">${sel && sel.foto ? `<img id="vImg" src="${esc(driveThumb(sel.foto, 1200))}" alt="Bukti ${esc(sel.title)}" referrerpolicy="no-referrer" data-act="img" data-u="${esc(sel.foto)}">` : emptyState('image-off', 'Tidak ada foto bukti', sel && sel.kasbon ? 'Kasbon tidak memerlukan bukti.' : 'Karyawan tidak melampirkan foto.')}</div></div>
      <div class="cd cd-lg d-flex flex-column" style="min-height:420px">${sel ? `<div class="d-flex align-items-center justify-content-between pb-3 mb-2" style="border-bottom:1px solid var(--line)"><h2 class="cd-t" style="font-size:20px">Detail Pengajuan</h2><span class="bdg bdg-warn">Menunggu</span></div>
        ${sel.rows.map(([k2, v]) => `<div class="row-kv fs-15"><span class="muted">${k2}</span><span class="text-end">${esc(v)}</span></div>`).join('')}
        <div class="row-kv mt-6" style="border-top:1px solid var(--line);padding-top:12px"><span class="fs-15">Jumlah</span><span class="ff-h t-pri num" style="font-size:24px">${rp(sel.jumlah)}</span></div>
        <div class="cd cd-sand mt-12 d-flex gap-10 align-items-center fs-14">${I('wallet', 'ic-24 t-pri')}<span>${sel.efek}</span></div>
        ${sel.lainnya ? `<div class="mt-16"><div class="lbl">Klasifikasi barang "Lainnya"</div><div class="seg sm mb-12" id="vKlas"><button class="on" data-act="vKlas" data-v="Biaya">Biaya</button><button data-act="vKlas" data-v="Stok">Bahan stok</button></div>
          <div id="vKlasBiaya"><select class="sel" id="vKat">${((V.kategoriBiaya) || ['Lainnya']).map(k2 => `<option>${esc(k2)}</option>`).join('')}</select></div>
          <div id="vKlasStok" class="d-none"><select class="sel mb-12" id="vBahan">${bahanOpt}</select><input class="inp num" id="vQtyStok" inputmode="decimal" placeholder="Jumlah masuk stok (satuan stok)"></div></div>` : ''}
        ${sel.kasbon ? `<div class="mt-16"><div class="lbl">Sumber dana</div><div class="seg sm mb-12" id="vSumber"><button class="on" data-act="vSumber" data-v="Kas Gerai">Kas Gerai</button><button data-act="vSumber" data-v="Dana Pemilik">Dana Pemilik</button></div>
          ${fld('Cicilan per gajian', rpInput('vCicil', ''), { for: 'vCicil', hint: 'Kosongkan = dipotong lunas sekaligus saat gajian.' })}</div>` : ''}
        <div class="mt-auto pt-3" style="border-top:1px solid var(--line)"><button class="bt bt-pri bt-blk bt-lg" data-act="vOk" data-id="${esc(sel.id)}">${I('circle-check', 'ic-24')} SETUJUI</button><button class="bt bt-dan bt-blk bt-lg mt-12" data-act="vNo" data-id="${esc(sel.id)}">${I('circle-x', 'ic-24')} TOLAK</button></div>` : ''}</div></div>`}`);
};
ACT.vTab = el => { S.ui.verifTab = el.dataset.v; S.ui.verifSel = null; render('verifikasi'); };
ACT.vSel = el => { S.ui.verifSel = el.dataset.id; render('verifikasi'); if (!isDesk()) setTimeout(() => { const d = $('[data-act=vOk]'); if (d) d.scrollIntoView({ behavior: 'smooth', block: 'center' }); }, 50); };
let vZ = 1, vR = 0;
ACT.vZoom = el => { if (el.dataset.d === 'r') vR = (vR + 90) % 360; else vZ = Math.min(3, Math.max(.5, vZ + num(el.dataset.d) * .25)); const i = $('#vImg'); if (i) i.style.transform = `scale(${vZ}) rotate(${vR}deg)`; $('#vZ').textContent = Math.round(vZ * 100) + '%'; };
ACT.vKlas = el => { $$('#vKlas button').forEach(b => b.classList.toggle('on', b === el)); $('#vKlasBiaya').classList.toggle('d-none', el.dataset.v !== 'Biaya'); $('#vKlasStok').classList.toggle('d-none', el.dataset.v !== 'Stok'); };
ACT.vSumber = el => { $$('#vSumber button').forEach(b => b.classList.toggle('on', b === el)); };
async function vProses(el, setuju) {
  const tab = S.ui.verifTab || 'Setoran'; const id = el.dataset.id; const V = S.cache.verif.data;
  const it = verifItems(V, tab).find(x => x.id === id);
  let p = { id, setuju };
  if (!setuju && !await confirmBox({ title: 'Tolak pengajuan?', text: it.efek, ok: 'Tolak', danger: true })) return;
  await withBtn(el, async () => {
    let r;
    if (tab === 'Setoran') { r = await api('verif.setoran', p); if (setuju && r.dok) { S.doc = { setoran: r.dok }; toast('Setoran dikonfirmasi. Bukti setoran ber-QR siap.'); } }
    else if (tab === 'Belanja Harian') {
      if (setuju && it.lainnya) { const k = $('#vKlas .on').dataset.v; p.klasifikasi = k; if (k === 'Biaya') p.kategori = $('#vKat').value; else { p.idBahan = $('#vBahan').value; p.qtyStok = num(String($('#vQtyStok').value).replace(',', '.')); } }
      r = await api('verif.belanja', p);
    } else if (tab === 'Kasbon') { if (setuju) { p.sumber = $('#vSumber .on').dataset.v; p.cicilan = getRp('vCicil'); } r = await api('verif.kasbon', p); }
    else r = await api('verif.batal', { IDNota: id, Tanggal: it.raw.Tanggal, setuju });
    const key = { Setoran: 'setoran', 'Belanja Harian': 'belanja', Kasbon: 'kasbon', 'Batal Nota': 'batal' }[tab];
    V[key] = (V[key] || []).filter(x => (x.ID || x.IDNota) !== id); S.ui.verifSel = null;
    if (S.live && S.live.badge) { S.live.badge[key] = Math.max(0, (S.live.badge[key] || 1) - 1); S.live.badge.verif = Math.max(0, (S.live.badge.verif || 1) - 1); }
    render('verifikasi'); updateChrome(); if (!(tab === 'Setoran' && setuju)) toast(setuju ? 'Disetujui.' : 'Ditolak.');
    if (tab === 'Setoran' && setuju && S.doc) setTimeout(() => { confirmBox({ title: 'Lihat bukti setoran?', text: 'Bukti setoran PDF ber-QR sudah terbit.', ok: 'Buka Dokumen', cancel: 'Nanti' }).then(ok => { if (ok) go('dokumen'); }); }, 200);
    refresh({ silent: true });
  });
}
ACT.vOk = el => vProses(el, true);
ACT.vNo = el => vProses(el, false);

/* ======================== LAPORAN ======================== */
const LTABS = ['Penjualan', 'Laba Rugi', 'Kas', 'Setoran', 'Stok', 'Diskon & Promo', 'Karyawan', 'Pesanan'];
function lpRange() { const r = S.ui.lpR || (S.ui.lpR = { dari: todayStr().slice(0, 8) + '01', sampai: todayStr() }); return r; }
function rangePicker() {
  const r = lpRange();
  return `<div class="d-flex flex-wrap gap-10 align-items-center"><div class="d-flex align-items-center gap-6 tb-pill" style="background:var(--surface);height:46px">${I('calendar', 'ic-18')}<input type="date" class="num" value="${r.dari}" data-chg="lpDari" aria-label="Dari tanggal" style="border:0;background:transparent;color:var(--text)"> – <input type="date" class="num" value="${r.sampai}" data-chg="lpSampai" aria-label="Sampai tanggal" style="border:0;background:transparent;color:var(--text)"></div>
    <select class="sel" style="width:auto;min-height:46px" data-chg="lpPreset" aria-label="Rentang cepat"><option value="">Rentang cepat…</option><option value="hari">Hari ini</option><option value="7">7 hari terakhir</option><option value="bulan">Bulan ini</option><option value="lalu">Bulan lalu</option><option value="30">30 hari terakhir</option></select></div>`;
}
INP.lpDari = t => { lpRange().dari = t.value; render('laporan'); };
INP.lpSampai = t => { lpRange().sampai = t.value; render('laporan'); };
INP.lpPreset = t => {
  const r = lpRange(); const td = todayStr();
  if (t.value === 'hari') { r.dari = r.sampai = td; } else if (t.value === '7') { r.dari = addDays(td, -6); r.sampai = td; } else if (t.value === '30') { r.dari = addDays(td, -29); r.sampai = td; }
  else if (t.value === 'bulan') { r.dari = td.slice(0, 8) + '01'; r.sampai = td; } else if (t.value === 'lalu') { const a = addDays(td.slice(0, 8) + '01', -1); r.dari = a.slice(0, 8) + '01'; r.sampai = a; }
  render('laporan');
};
PAGES.laporan = () => {
  const tab = S.ui.lpTab || 'Penjualan';
  const body = { 'Penjualan': lapPenjualan, 'Laba Rugi': lapLabaRugi, 'Kas': lapKas, 'Setoran': lapSetoran, 'Stok': lapStok, 'Diskon & Promo': lapDiskon, 'Karyawan': lapKaryawan, 'Pesanan': lapPesanan }[tab]();
  return ownerWrap(`<div class="chips mb-20">${LTABS.map(t => `<button class="chip ${tab === t ? 'on' : ''}" style="${tab === t ? 'background:var(--primary);color:#fff;border-color:var(--primary)' : ''}" data-act="lpTab" data-v="${t}">${t}</button>`).join('')}</div>${body}`);
};
PAGES.laporan.after = () => drawCharts();
ACT.lpTab = el => { S.ui.lpTab = el.dataset.v; render('laporan'); };
const usersK = () => (M_().users || []).filter(u => u.Peran === 'Karyawan');
const exportBtns = (k) => `<div class="d-flex gap-10 ms-auto"><button class="bt bt-out" data-act="lpXls" data-k="${k}">${I('sheet', 'ic-18 t-pri')} Unduh Excel</button><button class="bt bt-out" data-act="lpPdf" data-k="${k}">${I('file-text', 'ic-18 t-dan')} Unduh PDF</button></div>`;
function lapPenjualan() {
  const r = lpRange(); const key = `lp|${r.dari}|${r.sampai}`;
  const d = cached(key, () => api('lap.penjualan', r), 120000);
  const f = S.ui.lpf || (S.ui.lpf = { kar: '', menu: '', uk: '', q: '' });
  const filt = `<div class="cd cd-lg mb-16"><div class="d-flex flex-wrap gap-10 align-items-center">${rangePicker()}
      <select class="sel" style="width:auto;min-height:46px" data-chg="lpKar">${['<option value="">Karyawan: Semua</option>'].concat((M_().users || []).map(u => `<option value="${u.ID}" ${f.kar === u.ID ? 'selected' : ''}>${esc(u.Nama)}</option>`)).join('')}</select>
      <select class="sel" style="width:auto;min-height:46px" data-chg="lpMenu"><option value="">Menu: Semua</option>${uniq((M_().menu || []).map(m => namaDasarMenu(m, S.X))).map(n => `<option ${f.menu === n ? 'selected' : ''}>${esc(n)}</option>`).join('')}</select>
      <select class="sel" style="width:auto;min-height:46px" data-chg="lpUk"><option value="">Ukuran: Semua</option>${(M_().ukuran || []).map(u => `<option ${f.uk === u.Nama ? 'selected' : ''}>${esc(u.Nama)}</option>`).join('')}</select>
      <div class="search" style="min-width:220px;flex:1"><span style="position:absolute;left:14px;top:50%;transform:translateY(-50%)">${I('search', 'ic-18')}</span><input class="inp" style="min-height:46px;padding-left:42px" placeholder="Cari no nota, menu…" value="${esc(f.q)}" data-inp="lpQ"></div>
      ${exportBtns('penjualan')}</div></div>`;
  if (!d) return filt + skel(70, 1) + `<div class="g2">${skel(260, 2)}</div>`;
  const K = d.kolom.reduce((o, c, i) => { o[c] = i; return o; }, {});
  const q = f.q.toLowerCase();
  const rows = d.rows.filter(x => (!f.kar || x[K.IDKaryawan] === f.kar) && (!f.menu || x[K.Menu] === f.menu) && (!f.uk || x[K.Ukuran] === f.uk) && (!q || (x[K.IDNota] + ' ' + x[K.Menu] + ' ' + userNama(x[K.IDKaryawan])).toLowerCase().includes(q)));
  const aktif = rows.filter(x => x[K.Status] !== 'Batal');
  const notaSet = new Set(aktif.map(x => x[K.IDNota]));
  const manual = sum(d.notas.filter(n => notaSet.has(n[0]) && n[8] !== 'Batal'), n => n[9]);
  const omzet = sum(aktif, x => x[K.Total]) - (f.menu || f.uk ? 0 : manual);
  const cup = sum(aktif, x => x[K.Qty]); const diskon = sum(aktif, x => x[K.Diskon]) + manual;
  // seri harian & bulanan, menu, jam
  const hari = []; for (let t = r.dari; t <= r.sampai; t = addDays(t, 1)) hari.push({ t, v: 0 });
  const hi = {}; hari.forEach((h, i) => { hi[h.t] = i; });
  aktif.forEach(x => { const i = hi[x[K.Tanggal]]; if (i !== undefined) hari[i].v += x[K.Total]; });
  const perMenu = {}; aktif.forEach(x => { perMenu[x[K.Menu]] = (perMenu[x[K.Menu]] || 0) + x[K.Qty]; });
  const top = Object.keys(perMenu).map(k => ({ k, v: perMenu[k] })).sort((a, b) => b.v - a.v).slice(0, 10); const maxT = Math.max(1, ...top.map(t => t.v));
  const jam = []; for (let h = 6; h <= 23; h++) jam.push({ j: ('0' + h).slice(-2), v: 0 });
  aktif.forEach(x => { const h = Number(String(x[K.Jam]).slice(0, 2)); if (h >= 6 && h <= 23) jam[h - 6].v += x[K.Qty]; });
  const maxJ = Math.max(1, ...jam.map(j => j.v)); const pkv = jam.slice().sort((a, b) => b.v - a.v).slice(0, 3).map(j => j.j);
  const bulan = []; const y = d.tahun; const lastM = Number(r.sampai.slice(5, 7));
  for (let m = Math.max(1, lastM - 5); m <= lastM; m++) { const k = `${y}-${('0' + m).slice(-2)}`; bulan.push({ k, v: num(d.bulanan[k]) }); }
  S.ui.lpView = { hari, bulan, rows, K };
  const cols = [{ t: 'Tanggal', v: x => x[K.Tanggal], f: x => tglPendek(x[K.Tanggal]) }, { t: 'Jam', v: x => x[K.Jam], f: x => esc(x[K.Jam]) }, { t: 'No Nota', v: x => x[K.IDNota], f: x => `<button class="link-btn num" style="min-height:auto;padding:0;font-weight:500" data-act="lpNota" data-id="${esc(x[K.IDNota])}" data-tgl="${esc(x[K.Tanggal])}">${esc(x[K.IDNota])}</button>` }, { t: 'Karyawan', v: x => userNama(x[K.IDKaryawan]), f: x => esc(userNama(x[K.IDKaryawan])) },
  { t: 'Menu', v: x => x[K.Menu], f: x => esc(x[K.Menu]) }, { t: 'Ukuran', v: x => x[K.Ukuran], f: x => esc(x[K.Ukuran]) }, { t: 'Qty', r: 1, v: x => x[K.Qty], f: x => x[K.Qty] }, { t: 'Diskon', r: 1, v: x => x[K.Diskon], f: x => x[K.Diskon] ? `<span class="t-dan">${rp(x[K.Diskon])}</span>` : 'Rp0' },
  { t: 'Total', r: 1, v: x => x[K.Total], f: x => `<b>${rp(x[K.Total])}</b>` }, { t: 'Metode', c: 1, v: x => x[K.Metode], f: x => `<span class="bdg sm ${x[K.Metode] === 'QRIS' ? 'bdg-ok' : x[K.Metode] === 'Transfer' ? 'bdg-warn' : ''}">${esc(x[K.Metode])}</span>` }, { t: 'Status', c: 1, v: x => x[K.Status], f: x => bdgStatus(x[K.Status]) }];
  return filt + `<div class="chips wrapx mb-20"><span class="chip on" style="background:var(--primary-d);color:#fff;border-color:var(--primary-d)">Omzet <b class="ms-2">${rp(omzet)}</b></span><span class="chip">Cup <b class="ms-2">${cup.toLocaleString('id-ID')}</b></span><span class="chip">Nota <b class="ms-2">${notaSet.size.toLocaleString('id-ID')}</b></span><span class="chip">Rata-rata per nota <b class="ms-2">${rp(notaSet.size ? omzet / notaSet.size : 0)}</b></span><span class="chip">Total diskon <b class="ms-2 t-dan">${rp(diskon)}</b></span></div>
    <div class="g2"><div class="cd cd-lg"><div class="d-flex justify-content-between mb-12"><h2 class="cd-t" style="font-size:20px">Penjualan Harian (Rp)</h2><span class="cap fs-14">${tglDM(r.dari)} – ${tglPendek(r.sampai)}</span></div><div class="chart-box"><canvas id="chHarian"></canvas></div></div>
      <div class="cd cd-lg"><div class="d-flex justify-content-between mb-12"><h2 class="cd-t" style="font-size:20px">Penjualan Bulanan (Rp)</h2><span class="cap fs-14">${y}</span></div><div class="chart-box"><canvas id="chBulanan"></canvas></div></div>
      <div class="cd cd-lg"><div class="d-flex justify-content-between mb-12"><h2 class="cd-t" style="font-size:20px">10 Menu Terlaris (cup)</h2><span class="cap fs-14">${top.length} ditampilkan</span></div>${top.map(t => `<div class="d-flex justify-content-between fs-14"><span>${esc(t.k)}</span><b class="num">${t.v.toLocaleString('id-ID')} cup</b></div><div class="hbar" style="margin:5px 0 12px"><i style="width:${t.v / maxT * 100}%"></i></div>`).join('') || emptyState('cup-soda', 'Tidak ada data')}</div>
      <div class="cd cd-lg"><div class="d-flex justify-content-between mb-12 flex-wrap gap-6"><h2 class="cd-t" style="font-size:20px">Jam Ramai (cup per jam, 06–23)</h2><span class="bdg bdg-warn">Puncak: ${pkv.sort().map(j => j + ':00').join(', ')}</span></div>
        <div class="vbars" style="height:220px;gap:4px">${jam.map(j => `<div class="vbar"><i class="${pkv.includes(j.j) && j.v ? 'pk' : j.v >= maxJ * .6 ? 'hi' : ''}" style="height:${Math.max(2, j.v / maxJ * 100)}%;border-radius:4px 4px 2px 2px" title="${j.j}:00 — ${j.v} cup"></i><span class="lb">${['06', '10', '14', '18', '23'].includes(j.j) ? j.j : ''}</span></div>`).join('')}</div></div></div>
    <div class="mt-24">${dataTable('lp', cols, rows, { sort: 0, dir: -1 })}</div>`;
}
ACT.lpNota = el => withBtn(null, async () => { const list = await api('nota.list', { tanggal: el.dataset.tgl }); const n = list.find(x => x.IDNota === el.dataset.id); if (!n) throw new Error('Nota tidak ditemukan.'); n.NamaKaryawan = n.NamaKaryawan || userNama(n.IDKaryawan); showNota(n); });
INP.lpKar = t => { S.ui.lpf.kar = t.value; S.ui.dt_lp && (S.ui.dt_lp.page = 1); render('laporan'); };
INP.lpMenu = t => { S.ui.lpf.menu = t.value; S.ui.dt_lp && (S.ui.dt_lp.page = 1); render('laporan'); };
INP.lpUk = t => { S.ui.lpf.uk = t.value; S.ui.dt_lp && (S.ui.dt_lp.page = 1); render('laporan'); };
INP.lpQ = debounce(t => { S.ui.lpf.q = t.value; S.ui.dt_lp && (S.ui.dt_lp.page = 1); const pos = t.selectionStart; render('laporan'); const n = $('[data-inp=lpQ]'); if (n) { n.focus(); n.setSelectionRange(pos, pos); } }, 350);
function lapLabaRugi() {
  const per = S.ui.lrPer || todayStr().slice(0, 7); const d = cached('lr|' + per, () => api('lap.labarugi', { periode: per }), 120000);
  const head = `<div class="d-flex flex-wrap gap-12 align-items-center mb-20"><div class="tb-pill" style="background:var(--surface);height:46px">${I('calendar', 'ic-18')}<input type="month" value="${per}" data-chg="lrPer" style="border:0;background:transparent;color:var(--text)" aria-label="Periode"></div>${exportBtns('labarugi')}</div>`;
  if (!d) return head + `<div class="g2">${skel(420, 2)}</div>`;
  const ln = (a, b, neg) => `<div class="row-kv fs-15"><span>${neg ? '– ' : ''}${a}</span><span class="v ${neg ? 't-dan' : ''}">${neg ? '−' : ''}${rp(b)}</span></div>`;
  const bk = (S.ui.bkF || 'Semua');
  const buku = d.buku.filter(b => bk === 'Semua' || (bk === 'Masuk' ? b[4] > 0 : bk === 'Keluar' ? b[4] < 0 && !/Setoran|Belanja/.test(b[1]) : new RegExp(bk).test(b[1])));
  return head + `<div><div class="g2 lr-grid" style="align-items:start">
    <div class="cd cd-lg"><div class="d-flex justify-content-between align-items-start mb-12"><div><h2 class="cd-t" style="font-size:20px">Laporan Laba Rugi</h2><div class="cap fs-14">Periode ${blnPanjang(per)}</div></div>${d.terverifikasi ? '<span class="bdg bdg-ok">Terverifikasi</span>' : `<span class="bdg bdg-warn">${d.pending} belum diverifikasi</span>`}</div><div class="hr"></div>
      <div class="over mb-12">Pendapatan</div>${ln('Penjualan setelah diskon', d.pendapatan.penjualan)}${ln('Penukaran permen', d.pendapatan.permen)}${ln('Pesanan selesai', d.pendapatan.pesanan)}${ln('DP hangus', d.pendapatan.dpHangus)}
      <div class="hr"></div><div class="over mb-12">Harga Pokok Penjualan</div>${ln('Modal Bahan Terjual', d.hpp.modalBahan, 1)}${ln('Bahan Terbuang', d.hpp.terbuang, 1)}
      <div class="cd cd-sand mt-12 mb-16 row-kv fs-18"><span class="fw-6">= Laba Kotor</span><span class="v fw-6">${rp(d.labaKotor)}</span></div>
      <div class="over mb-12">Biaya Operasional</div>${ln('Gaji & Bonus', d.biaya.gaji, 1)}${ln('Gas', d.biaya.gas, 1)}${ln('Biaya Operasional Lain', d.biaya.lain, 1)}
      <div class="cd cd-mint mt-16 d-flex justify-content-between align-items-center"><span class="ff-h fs-18" style="font-size:22px;color:var(--primary-d)">= Laba Bersih</span><span class="ff-h num ${d.labaBersih < 0 ? 't-dan' : 't-pri'}" style="font-size:28px">${rp(d.labaBersih)}</span></div></div>
    <div class="cd" style="padding:0;overflow:hidden"><div class="d-flex justify-content-between align-items-start p-4 pb-3"><div><h2 class="cd-t" style="font-size:20px">Kas Harian</h2><div class="cap fs-14">Rekonsiliasi kas tutup shift harian</div></div><span class="cap fs-14">7 hari terakhir</span></div>
      <table class="tbl"><thead><tr><th>Tanggal</th><th class="r">Modal Awal</th><th class="r">Kas Akhir Sistem</th><th class="r">Kas Fisik</th><th class="r">Selisih</th></tr></thead><tbody>${d.kas.slice(0, 7).map(k => `<tr><td>${tglPendek(k.Tanggal)}</td><td class="r">${rp(k.ModalAwal)}</td><td class="r">${rp(k.Sistem)}</td><td class="r">${k.Fisik === null ? '—' : rp(k.Fisik)}</td><td class="r">${k.Selisih === null ? bdgStatus(k.Status) : k.Selisih === 0 ? '<span class="bdg sm bdg-ok">Pas</span>' : `<span class="bdg sm ${k.Selisih < 0 ? 'bdg-dan' : 'bdg-warn'}">${k.Selisih > 0 ? '+' : ''}${rp(k.Selisih)}</span>`}</td></tr>`).join('') || `<tr><td colspan="5">${emptyState('wallet', 'Belum ada data kas')}</td></tr>`}</tbody></table></div></div>
    <div class="cd mt-24" style="padding:0;overflow:hidden"><div class="d-flex flex-wrap justify-content-between align-items-center gap-12 p-4 pb-3"><div><h2 class="cd-t" style="font-size:20px">Buku Kas</h2><div class="cap fs-14">Catatan arus kas masuk, keluar, setoran, dan belanja gerai</div></div>
      <div class="chips wrapx">${['Semua', 'Masuk', 'Keluar', 'Setoran', 'Belanja'].map(x => `<button class="chip sm ${bk === x ? 'on' : 'sand'}" data-act="bkF" data-v="${x}">${x}</button>`).join('')}</div></div>
      ${dataTable('bk', [{ t: 'Tanggal & Waktu', v: b => b[0], f: b => esc(tglPendek(b[0]) + ', ' + String(b[0]).slice(11, 16)) }, { t: 'Jenis', f: b => `<span class="bdg sm ${b[4] > 0 ? 'bdg-ok' : /Belanja/.test(b[1]) ? 'bdg-warn' : /Setoran/.test(b[1]) ? '' : 'bdg-dan'}">${esc(b[1])}</span>`, v: b => b[1] }, { t: 'Keterangan', f: b => esc(b[2]), v: b => b[2] }, { t: 'Petugas', f: b => esc(b[3]), v: b => b[3] }, { t: 'Nominal', r: 1, v: b => b[4], f: b => `<b class="${b[4] > 0 ? 't-up' : 't-dan'}">${b[4] > 0 ? '+' : ''}${rp(b[4])}</b>` }], buku, { style: 'border:0;border-radius:0;box-shadow:none;border-top:1px solid var(--line)' })}</div></div>`;
}
INP.lrPer = t => { S.ui.lrPer = t.value; render('laporan'); };
ACT.bkF = el => { S.ui.bkF = el.dataset.v; if (S.ui.dt_bk) S.ui.dt_bk.page = 1; render('laporan'); };
function lapKas() {
  const r = lpRange(); const d = cached(`lk|${r.dari}|${r.sampai}`, () => api('lap.kas', r), 120000);
  const head = `<div class="d-flex flex-wrap gap-12 align-items-center mb-20">${rangePicker()}${exportBtns('kas')}</div>`;
  if (!d) return head + skel(300, 1);
  return head + `<h2 class="sec-t mb-12">Kas Harian</h2>${dataTable('lk', [{ t: 'Tanggal', v: k => k.Tanggal, f: k => tglPendek(k.Tanggal) }, { t: 'Dibuka', f: k => esc((k.JamBuka || '') + ' · ' + (k.NamaPembuka || '')) , nosort: 1 }, { t: 'Modal', r: 1, v: k => k.ModalAwal, f: k => rp(k.ModalAwal) }, { t: 'Tunai Masuk', r: 1, v: k => k.PenjualanTunai, f: k => rp(k.PenjualanTunai) }, { t: 'Non-tunai', r: 1, v: k => k.PenjualanNonTunai, f: k => rp(k.PenjualanNonTunai) }, { t: 'Belanja', r: 1, v: k => k.BelanjaDariKas, f: k => rp(k.BelanjaDariKas) }, { t: 'Kasbon', r: 1, v: k => k.KasbonDariKas, f: k => rp(k.KasbonDariKas) }, { t: 'Setoran', r: 1, v: k => k.Setoran, f: k => rp(k.Setoran) }, { t: 'Sistem', r: 1, v: k => k.KasAkhirSistem, f: k => `<b>${rp(k.KasAkhirSistem)}</b>` }, { t: 'Fisik', r: 1, v: k => k.KasFisik, f: k => k.KasFisik === null ? '—' : rp(k.KasFisik) }, { t: 'Selisih', r: 1, v: k => k.Selisih, f: k => k.Selisih === null ? bdgStatus(k.Status) : `<span class="${k.Selisih < 0 ? 't-dan' : ''}">${rp(k.Selisih)}</span>` }], d.kas)}
    <h2 class="sec-t mt-24 mb-12">Buku Kas</h2>${dataTable('lkb', [{ t: 'Waktu', v: b => b[0], f: b => esc(tglPendek(b[0]) + ' ' + String(b[0]).slice(11, 16)) }, { t: 'Jenis', v: b => b[1], f: b => esc(b[1]) }, { t: 'Keterangan', v: b => b[2], f: b => esc(b[2]) }, { t: 'Petugas', v: b => b[3], f: b => esc(b[3]) }, { t: 'Nominal', r: 1, v: b => b[4], f: b => `<b class="${b[4] > 0 ? 't-up' : 't-dan'}">${b[4] > 0 ? '+' : ''}${rp(b[4])}</b>` }, { t: 'Saldo', r: 1, v: b => b[5], f: b => rp(b[5]) }], d.buku)}`;
}
function lapSetoran() {
  const r = lpRange(); const d = cached(`ls|${r.dari}|${r.sampai}`, () => api('lap.setoran', r), 120000);
  const head = `<div class="d-flex flex-wrap gap-12 align-items-center mb-20">${rangePicker()}${exportBtns('setoran')}</div>`;
  if (!d) return head + skel(300, 1);
  return head + `<div class="chips wrapx mb-16"><span class="chip">Total <b class="ms-2">${rp(sum(d.filter(s => s.Status !== 'Ditolak'), s => s.Jumlah))}</b></span><span class="chip">Dikonfirmasi <b class="ms-2">${d.filter(s => s.Status === 'Dikonfirmasi').length}</b></span><span class="chip">Menunggu <b class="ms-2">${d.filter(s => s.Status === 'Menunggu').length}</b></span></div>` +
    dataTable('lst', [{ t: 'No', v: s => s.ID, f: s => `<span class="num">${esc(s.ID)}</span>` }, { t: 'Tanggal', v: s => s.Tanggal + s.Jam, f: s => tglPendek(s.Tanggal) + ' ' + esc(s.Jam) }, { t: 'Karyawan', v: s => s.NamaKaryawan, f: s => esc(s.NamaKaryawan) }, { t: 'Metode', v: s => s.Metode, f: s => esc(s.Metode) }, { t: 'Jumlah', r: 1, v: s => s.Jumlah, f: s => `<b>${rp(s.Jumlah)}</b>` }, { t: 'Status', c: 1, v: s => s.Status, f: s => bdgStatus(s.Status) }, { t: 'Konfirmasi', v: s => s.WaktuKonfirmasi, f: s => esc(s.DikonfirmasiOleh ? s.DikonfirmasiOleh + ' · ' + String(s.WaktuKonfirmasi).slice(0, 16) : '—') },
    { t: '', nosort: 1, r: 1, f: s => `${s.FotoBuktiURL ? `<button class="bt bt-gh bt-xs" data-act="img" data-u="${esc(s.FotoBuktiURL)}" data-t="Bukti Setoran">${I('image', 'ic-16')} Bukti</button>` : ''}${s.Status === 'Dikonfirmasi' ? `<button class="bt bt-out bt-xs" data-act="docSetoran" data-id="${esc(s.ID)}">${I('qr-code', 'ic-16')} Dokumen</button>` : ''}` }], d);
}
ACT.docSetoran = el => withBtn(el, async () => { S.doc = { setoran: await api('dok.setoran', { id: el.dataset.id }) }; go('dokumen'); });
function lapStok() {
  const r = lpRange(); const d = cached(`lst2|${r.dari}|${r.sampai}`, () => api('lap.stok', r), 120000); const v = S.ui.lsV || 'Posisi';
  const head = `<div class="d-flex flex-wrap gap-12 align-items-center mb-16">${rangePicker()}${exportBtns('stok')}</div><div class="seg sm mb-16" style="max-width:520px">${['Posisi', 'Mutasi', 'Opname', 'Rusak'].map(x => `<button class="${v === x ? 'on' : ''}" data-act="lsV" data-v="${x}">${x}</button>`).join('')}</div>`;
  if (!d) return head + skel(300, 1);
  if (v === 'Posisi') return head + `<div class="chips wrapx mb-16"><span class="chip">Nilai persediaan <b class="ms-2">${rp(sum(d.stok, s => s.Nilai))}</b></span></div>` + dataTable('lsp', [{ t: 'Bahan', k: 'Nama', v: s => s.Nama }, { t: 'Kategori', k: 'Kategori', v: s => s.Kategori }, { t: 'Stok', r: 1, v: s => s.Stok, f: s => fmtN(s.Stok) + ' ' + esc(s.SatuanStok) }, { t: 'Batas', r: 1, v: s => s.BatasMenipis, f: s => s.BatasMenipis === '' ? '—' : fmtN(s.BatasMenipis) }, { t: 'Status', c: 1, v: s => s.StatusStok, f: s => bdgStatus(s.StatusStok) }, { t: 'Rata-rata/hari', r: 1, v: s => s.RataHarian, f: s => fmtN(s.RataHarian) }, { t: 'Habis dalam', r: 1, v: s => s.HabisDalam === null ? 9999 : s.HabisDalam, f: s => s.HabisDalam === null ? '—' : fmtN(s.HabisDalam, 1) + ' hari' }, { t: 'Harga modal', r: 1, v: s => s.HargaModalRata2, f: s => rp(s.HargaModalRata2) }, { t: 'Nilai', r: 1, v: s => s.Nilai, f: s => `<b>${rp(s.Nilai)}</b>` }], d.stok, { sort: 4, dir: 1 });
  if (v === 'Mutasi') return head + dataTable('lsm', ['Waktu', 'Bahan', 'Jenis', 'Masuk', 'Keluar', 'Saldo', 'Ref', 'Oleh'].map((t, i) => ({ t, r: [3, 4, 5].includes(i), v: x => x[i], f: x => i === 0 ? esc(String(x[0]).slice(0, 16)) : [3, 4, 5].includes(i) ? (x[i] === '' ? '—' : fmtN(x[i])) : esc(x[i]) })), d.mutasi);
  if (v === 'Opname') return head + dataTable('lso', ['Tanggal', 'Bahan', 'Stok Sistem', 'Stok Fisik', 'Selisih', 'Nilai Selisih', 'Oleh'].map((t, i) => ({ t, r: i >= 2 && i <= 5, v: x => x[i], f: x => i === 0 ? tglPendek(x[0]) : i === 5 ? `<span class="${x[5] < 0 ? 't-dan' : ''}">${rp(x[5])}</span>` : i >= 2 && i <= 4 ? fmtN(x[i]) : esc(x[i]) })), d.opname);
  return head + dataTable('lsr', ['Tanggal', 'Bahan', 'Jumlah', 'Alasan', 'Nilai', 'Oleh'].map((t, i) => ({ t, r: i === 2 || i === 4, v: x => x[i], f: x => i === 0 ? tglPendek(x[0]) : i === 4 ? rp(x[4]) : i === 2 ? fmtN(x[2]) : esc(x[i]) })), d.rusak);
}
ACT.lsV = el => { S.ui.lsV = el.dataset.v; render('laporan'); };
function lapDiskon() {
  const r = lpRange(); const d = cached(`ld|${r.dari}|${r.sampai}`, () => api('lap.diskon', r), 120000);
  const head = `<div class="d-flex flex-wrap gap-12 align-items-center mb-20">${rangePicker()}${exportBtns('diskon')}</div>`;
  if (!d) return head + skel(240, 2);
  return head + `<div class="chips wrapx mb-16"><span class="chip">Diskon promo <b class="ms-2 t-dan">${rp(sum(d.promo, p => p.Nilai))}</b></span><span class="chip">Diskon manual <b class="ms-2 t-dan">${rp(sum(d.manual, p => p.Nilai))}</b></span><span class="chip">Cup terjual saat promo <b class="ms-2">${sum(d.promo, p => p.Cup)}</b></span></div>
    <h2 class="sec-t mb-12">Hasil Promo</h2>${dataTable('ldp', [{ t: 'Promo', k: 'Nama', v: p => p.Nama }, { t: 'Jenis', k: 'Jenis', v: p => p.Jenis }, { t: 'Cup terjual', r: 1, k: 'Cup', v: p => p.Cup }, { t: 'Total diskon', r: 1, v: p => p.Nilai, f: p => `<span class="t-dan">${rp(p.Nilai)}</span>` }], d.promo)}
    <h2 class="sec-t mt-24 mb-12">Diskon Manual per Karyawan</h2>${dataTable('ldm', [{ t: 'Karyawan', k: 'Nama', v: p => p.Nama }, { t: 'Nota', r: 1, k: 'Nota', v: p => p.Nota }, { t: 'Total diskon', r: 1, v: p => p.Nilai, f: p => `<span class="t-dan">${rp(p.Nilai)}</span>` }, { t: 'Alasan', k: 'Alasan', v: p => p.Alasan }], d.manual)}`;
}
function lapKaryawan() {
  const per = S.ui.lkPer || todayStr().slice(0, 7); const d = cached('lkr|' + per, () => api('lap.karyawan', { periode: per }), 120000);
  const head = `<div class="d-flex flex-wrap gap-12 align-items-center mb-20"><div class="tb-pill" style="background:var(--surface);height:46px">${I('calendar', 'ic-18')}<input type="month" value="${per}" data-chg="lkPer" style="border:0;background:transparent;color:var(--text)"></div>${exportBtns('karyawan')}</div>`;
  if (!d) return head + skel(240, 1);
  const rows = d.hitung.map(h => { const kb = d.kasbon.filter(k => k.IDKaryawan === h.IDKaryawan && k.Status === 'Disetujui'); const sl = d.selisih.filter(s => s.IDKaryawan === h.IDKaryawan && s.Tanggal.slice(0, 7) === per); return Object.assign({}, h, { sisaKasbon: sum(kb, k => k.Sisa), selisih: sum(sl, s => s.Porsi) }); });
  return head + dataTable('lkrt', [{ t: 'Karyawan', v: x => x.Nama, f: x => `<b>${esc(x.Nama)}</b><br><span class="cap">${esc(x.Jabatan)}</span>` }, { t: 'Hari kerja', r: 1, k: 'HariKerja', v: x => x.HariKerja }, { t: 'Upah', r: 1, v: x => x.Upah, f: x => rp(x.Upah) }, { t: 'Bonus', r: 1, v: x => x.Bonus, f: x => rp(x.Bonus) }, { t: 'Sisa kasbon', r: 1, v: x => x.sisaKasbon, f: x => rp(x.sisaKasbon) }, { t: 'Selisih kas bulan ini', r: 1, v: x => x.selisih, f: x => `<span class="${x.selisih < 0 ? 't-dan' : ''}">${rp(x.selisih)}</span>` }, { t: 'Gaji', c: 1, v: x => x.SudahDibayar, f: x => x.SudahDibayar ? bdgStatus('Dibayar') : bdgStatus('Belum') }], rows);
}
INP.lkPer = t => { S.ui.lkPer = t.value; render('laporan'); };
function lapPesanan() {
  const r = S.ui.lpR2 || { dari: todayStr().slice(0, 8) + '01', sampai: addDays(todayStr(), 30) }; const d = cached(`lpes|${r.dari}|${r.sampai}`, () => api('lap.pesanan', r), 120000);
  const head = `<div class="d-flex flex-wrap gap-12 align-items-center mb-20"><span class="cap">Tanggal ambil ${tglPendek(r.dari)} – ${tglPendek(r.sampai)}</span>${exportBtns('pesanan')}</div>`;
  if (!d) return head + skel(240, 1);
  return head + dataTable('lpst', [{ t: 'ID', k: 'IDPesanan', v: p => p.IDPesanan }, { t: 'Pemesan', v: p => p.NamaPemesan, f: p => `<b>${esc(p.NamaPemesan)}</b><br><span class="cap">${esc(p.Acara || '')}</span>` }, { t: 'Ambil', v: p => p.TglAmbil + p.JamAmbil, f: p => tglPendek(p.TglAmbil) + ' ' + esc(p.JamAmbil) }, { t: 'Cup', r: 1, k: 'JumlahCup', v: p => p.JumlahCup }, { t: 'Total', r: 1, v: p => p.Total, f: p => rp(p.Total) }, { t: 'DP', r: 1, v: p => p.DP, f: p => rp(p.DP) }, { t: 'Sisa', r: 1, v: p => p.SisaBayar, f: p => rp(p.SisaBayar) }, { t: 'Status', c: 1, v: p => p.Status, f: p => bdgStatus(p.Status) + (p.KeputusanDP ? `<br><span class="cap">DP ${esc(p.KeputusanDP)}</span>` : '') }], d);
}

/* ======================== MENU & RESEP ======================== */
PAGES.menu = () => {
  const f = S.ui.mf || 'Semua'; const ms = M_().menu || [];
  const chips = ['Semua', ...(ST_().JENIS_TEH || []).map(j => j.nama), 'Original', '1 Rasa', '2 Rasa', ...(M_().ukuran || []).map(u => u.Nama), 'Aktif', 'Nonaktif'];
  const list = ms.filter(m => f === 'Semua' || m.JenisTeh === f || varianOf(m) === f || (ukById(m.IDUkuran) || {}).Nama === f || (f === 'Aktif' && m.Aktif) || (f === 'Nonaktif' && !m.Aktif));
  const nmP = id => id ? namaPerasa((bahanById(id) || {}).Nama || id) : '—';
  return ownerWrap(`<div class="d-flex flex-wrap gap-10 mb-20 align-items-center"><div class="chips wrapx flex-1">${chips.map(c => `<button class="chip sm ${f === c ? 'on' : ''}" data-act="mf" data-v="${esc(c)}">${esc(c)}</button>`).join('')}</div><button class="bt bt-pri only-m" data-act="menuEdit" data-id="">${I('plus')} Tambah</button></div>
    ${dataTable('menu', [{ t: 'Nama Menu', v: m => m.NamaMenu, f: m => `<div class="d-flex gap-10 align-items-center"><span class="dot-j ${jenisCls(m.JenisTeh)}"></span><span class="fw-6">${esc(m.NamaMenu)}</span></div>` }, { t: 'Jenis Teh', k: 'JenisTeh', v: m => m.JenisTeh }, { t: 'Perasa 1', v: m => nmP(m.Perasa1), f: m => esc(nmP(m.Perasa1)) }, { t: 'Perasa 2', v: m => nmP(m.Perasa2), f: m => esc(nmP(m.Perasa2)) }, { t: 'Ukuran', v: m => (ukById(m.IDUkuran) || {}).Nama, f: m => esc((ukById(m.IDUkuran) || {}).Nama || '-') },
      { t: 'Harga Jual', r: 1, v: m => m.HargaJual, f: m => `<b>${rp(m.HargaJual)}</b>` }, { t: 'Modal/cup', r: 1, v: m => modalPerCup(m.ID, S.X), f: m => rp(modalPerCup(m.ID, S.X)) }, { t: 'Untung', r: 1, v: m => m.HargaJual - modalPerCup(m.ID, S.X), f: m => { const u = m.HargaJual - modalPerCup(m.ID, S.X); return `<span class="${u < 0 ? 't-dan' : 't-up'}">${Math.round(u / Math.max(1, m.HargaJual) * 100)}%</span>`; } }, { t: 'Status', c: 1, v: m => m.Aktif, f: m => bdgStatus(m.Aktif ? 'Aktif' : 'Nonaktif') }],
      list, { rowAttr: m => `data-act="menuEdit" data-id="${m.ID}" style="cursor:pointer" class="${S.me && S.me.ID === m.ID ? 'sel' : ''}"`, per: 60 })}`);
};
ACT.mf = el => { S.ui.mf = el.dataset.v; render('menu'); };
ACT.menuEdit = el => {
  const m = el.dataset.id ? S.X.menu[el.dataset.id] : null; const j0 = (ST_().JENIS_TEH || [{}])[0].nama; const u0 = ((M_().ukuran || [])[0] || {}).ID;
  const res = {}; if (m) (S.X.resep[m.ID] || []).forEach(r => { res[r.IDBahan] = num(r.CupPerSatuan) > 0 ? num(r.CupPerSatuan) : -1; });
  S.me = m ? { ID: m.ID, JenisTeh: m.JenisTeh, Perasa1: m.Perasa1, Perasa2: m.Perasa2, IDUkuran: m.IDUkuran, HargaJual: m.HargaJual, NamaMenu: m.NamaMenu, manual: m.NamaMenu !== autoNama({ JenisTeh: m.JenisTeh, Perasa1: m.Perasa1, Perasa2: m.Perasa2, IDUkuran: m.IDUkuran }), Aktif: m.Aktif, res, mode: {} }
    : { ID: '', JenisTeh: j0, Perasa1: '', Perasa2: '', IDUkuran: u0, HargaJual: 5000, NamaMenu: '', manual: false, Aktif: true, res: {}, mode: {} };
  openSheet({ id: 'me', title: m ? 'Edit Menu' : 'Tambah Menu', panel: true, body: '<div id="meBody"></div>', foot: `${m ? `<button class="bt bt-dan" data-act="meDel" style="margin-right:auto">${I('trash-2')} Hapus</button>` : ''}<button class="bt bt-sec" data-act="sheetClose" data-id="me">Batal</button><button class="bt bt-pri" data-act="meSave">Simpan</button>`, onClose: () => { S.me = null; } });
  meRender(); if (S.route === 'menu') render('menu');
};
const autoNama = m => namaDasarMenu(m, S.X) + ' – ' + ((ukById(m.IDUkuran) || {}).Nama || '');
const kantongOf = jenis => { const j = (ST_().JENIS_TEH || []).find(x => x.nama === jenis); return j && num(j.kantong) > 0 ? num(j.kantong) : 1; };
const keyId = k => String(k).replace(/[^A-Za-z0-9_-]/g, '_');
const SAT_BIJI = /^(pcs|biji|bj|buah|batang|lembar|segel|sachet|sendok|sdm|sdt|gelas|kantong|butir)$/i;
/** Baris resep: takaran dasar ukuran (biang, air, es, gula, sealer, sedotan…), gelas, perasa, dan bahan khusus menu. */
function meRows() {
  const E = S.me; const rows = [];
  const jt = (ST_().JENIS_TEH || []).find(j => j.nama === E.JenisTeh); const uk = ukById(E.IDUkuran) || {};
  (S.X.takaran[E.IDUkuran] || []).forEach(t => rows.push({ key: t.IDBahan, id: t.IDBahan === 'BIANG' ? (jt && jt.idBahan) : t.IDBahan, dasar: t.CupPerSatuan, biang: t.IDBahan === 'BIANG' }));
  if (uk.IDBahanCup) rows.push({ key: uk.IDBahanCup, id: uk.IDBahanCup, dasar: 1, fixed: true });
  [E.Perasa1, E.Perasa2].filter(Boolean).forEach(p => { if (!rows.some(r => r.key === p)) rows.push({ key: p, id: p, dasar: null, perasa: true }); });
  Object.keys(E.res).forEach(k => { if (!rows.some(r => r.key === k)) rows.push({ key: k, id: k === 'BIANG' ? (jt && jt.idBahan) : k, dasar: null, biang: k === 'BIANG' }); });
  return rows;
}
function meRowInfo(r) {
  const E = S.me; const b = bahanById(r.id) || { Nama: r.biang ? 'Teh (pilih di Konversi)' : r.key, SatuanStok: '', HargaModalRata2: 0 };
  const raw = E.res[r.key];
  const off = raw !== undefined && raw !== '' && num(raw) < 0;
  const val = raw !== undefined && raw !== '' && num(raw) > 0 ? num(raw) : null;   // takaran khusus menu ini
  const eff = off ? 0 : (val || r.dasar || 0);                                       // cup per satuan stok (biang: cup per 1x biang)
  const kb = r.biang ? kantongOf(E.JenisTeh) : 1;
  return { b, off, val, eff, kb, per: eff > 0 ? num(b.HargaModalRata2) * kb / eff : 0 };
}
function meRowHtml(r) {
  const E = S.me; const x = meRowInfo(r); const sat = r.biang ? 'biang' : (x.b.SatuanStok || 'satuan');
  if (!E.mode[r.key]) E.mode[r.key] = r.biang ? 'cukup' : ((x.eff > 0 && x.eff <= 1) || (!x.eff && SAT_BIJI.test(sat)) ? 'pakai' : 'cukup');
  const mode = r.biang ? 'cukup' : E.mode[r.key];
  const shown = v => v > 0 ? String(+(mode === 'cukup' ? v : 1 / v).toFixed(4)).replace('.', ',') : '';
  const tag = r.fixed ? 'gelas sesuai ukuran' : r.perasa ? 'perasa' : r.dasar !== null ? 'takaran dasar ukuran' : 'khusus menu ini';
  const nama = r.biang ? `Biang ${E.JenisTeh || ''} <span class="cap">· ${esc(x.b.Nama)}</span>` : esc(x.b.Nama);
  const del = r.fixed || r.perasa ? '' : x.off ? `<button type="button" class="bt bt-gh bt-sm" data-act="meRowOn" data-k="${esc(r.key)}">${I('rotate-ccw', 'ic-16')} Pakai lagi</button>`
    : `<button type="button" class="bt bt-gh bt-ic bt-sm" data-act="meRowOff" data-k="${esc(r.key)}" aria-label="Keluarkan dari resep" title="Keluarkan dari resep" style="color:var(--danger)">${I('x')}</button>`;
  return `<div class="rs-row ${x.off ? 'off' : ''}"><div class="rs-top"><div class="flex-1" style="min-width:0"><div class="fw-6 ellip">${nama}</div><div class="cap">${tag}${r.biang ? ` · ${fmtN(x.kb)} ${esc(x.b.SatuanStok || 'kantong')} per 1x biang` : ''}</div></div>
      <b class="rs-cost" id="rsC_${keyId(r.key)}">${x.off ? '—' : rp(x.per)}</b>${del}</div>
    ${x.off ? '<div class="cap">Tidak dipakai di menu ini.</div>' : r.fixed ? `<div class="cap">1 ${esc(sat)} per cup · ${rp(x.b.HargaModalRata2)}/${esc(sat)}</div>` : `<div class="rs-in">
      ${r.biang ? '' : `<div class="seg mini" role="group" aria-label="Cara isi takaran"><button type="button" class="${mode === 'cukup' ? 'on' : ''}" data-act="meMode" data-k="${esc(r.key)}" data-v="cukup">Cukup untuk</button><button type="button" class="${mode === 'pakai' ? 'on' : ''}" data-act="meMode" data-k="${esc(r.key)}" data-v="pakai">Pakai per cup</button></div>`}
      <div class="d-flex align-items-center gap-6">${mode === 'cukup' ? `<span class="cap">1 ${esc(sat)} =</span>` : ''}<input class="inp num rs-inp ${!x.eff ? 'err' : ''}" inputmode="decimal" value="${x.val ? shown(x.val) : ''}" placeholder="${r.dasar ? shown(r.dasar) : 'isi'}" data-inp="meRes" data-k="${esc(r.key)}" aria-label="Takaran ${esc(x.b.Nama)}"><span class="cap">${mode === 'cukup' ? 'cup' : esc(sat) + ' / cup'}</span></div></div>
      <div class="rs-hint ${mode === 'cukup' && x.val && x.val < 1 ? '' : 'd-none'}" id="rsH_${keyId(r.key)}">${I('lightbulb', 'ic-16')} <span>Di bawah 1 cup per ${esc(sat)}. Maksudnya <b>pakai</b> sebanyak itu per cup?</span> <button type="button" class="link-btn" data-act="meFix" data-k="${esc(r.key)}">Ubah ke "Pakai per cup"</button></div>`}</div>`;
}
/** Pengguna mengetik jumlah pemakaian di mode "Cukup untuk" → tafsirkan sebagai "Pakai per cup". */
ACT.meFix = el => { const E = S.me; const k = el.dataset.k; const v = num(E.res[k]); if (v > 0) E.res[k] = 1 / v; E.mode[k] = 'pakai'; meRender(); };
function meModal() {
  const E = S.me; const tmp = '__tmp';
  const rs = Object.keys(E.res).filter(k => E.res[k] !== '' && num(E.res[k]) !== 0).map(k => ({ IDMenu: tmp, IDBahan: k, CupPerSatuan: num(E.res[k]) }));
  const X2 = Object.assign({}, S.X, { menu: Object.assign({}, S.X.menu, { [tmp]: { ID: tmp, JenisTeh: E.JenisTeh, Perasa1: E.Perasa1, Perasa2: E.Perasa2, IDUkuran: E.IDUkuran } }), resep: Object.assign({}, S.X.resep, { [tmp]: rs }) });
  return modalPerCup(tmp, X2);
}
const meSumHtml = () => {
  const E = S.me; const hpp = meModal(); const u = E.HargaJual - hpp; const pct = Math.round(u / Math.max(1, E.HargaJual) * 100);
  return `<div class="row-kv"><span class="fw-6">Biaya produksi (HPP) per cup</span><b class="fs-20">${rp(hpp)}</b></div><div class="row-kv"><span class="muted">Harga jual</span><span>${rp(E.HargaJual)}</span></div><div class="row-kv"><span class="muted">Laba per cup</span><b class="${u < 0 ? 't-dan' : 't-up'}">${rp(u)} (${pct}%)</b></div>`;
};
function meRender() {
  const E = S.me; const body = $('#meBody'); if (!body) return;
  const sb = body.closest('.sh-body'); const y = sb ? sb.scrollTop : 0;
  const perasa = (M_().bahan || []).filter(b => b.Aktif && /perasa|sirup/i.test(b.Kategori + ' ' + b.Nama));
  const rows = meRows();
  const other = (M_().bahan || []).filter(b => b.Aktif && !rows.some(r => r.id === b.ID || r.key === b.ID));
  if (!E.manual) E.NamaMenu = autoNama(E);
  body.innerHTML = `<div class="lbl">Jenis Teh</div><div class="g2 mb-16" style="gap:12px">${(ST_().JENIS_TEH || []).map(j => `<button type="button" class="radio-card ${E.JenisTeh === j.nama ? 'on' : ''}" data-act="meJenis" data-v="${esc(j.nama)}"><span class="dot-j ${jenisCls(j.nama)}" style="margin-top:6px"></span><span class="fw-6 fs-18">${esc(j.nama)}</span></button>`).join('')}</div>
    <div class="g2" style="gap:12px">${fld('Perasa 1', `<select class="sel" data-chg="meP1"><option value="">— Original —</option>${perasa.map(b => `<option value="${b.ID}" ${E.Perasa1 === b.ID ? 'selected' : ''}>${esc(namaPerasa(b.Nama))}</option>`).join('')}</select>`)}
      ${fld('Perasa 2', `<select class="sel" data-chg="meP2" ${E.Perasa1 ? '' : 'disabled'}><option value="">Tanpa perasa</option>${perasa.filter(b => b.ID !== E.Perasa1).map(b => `<option value="${b.ID}" ${E.Perasa2 === b.ID ? 'selected' : ''}>${esc(namaPerasa(b.Nama))}</option>`).join('')}</select>`, { opt: '(Opsional)' })}
      ${fld('Ukuran', `<select class="sel" data-chg="meUk">${(M_().ukuran || []).map(u => `<option value="${u.ID}" ${E.IDUkuran === u.ID ? 'selected' : ''}>${esc(u.Nama)}</option>`).join('')}</select>`)}
      ${fld('Harga Jual', rpInput('meHarga', E.HargaJual, 'data-inp="meHarga"'), { for: 'meHarga' })}</div>
    ${fld('Nama Menu', `<input class="inp" id="meNama" data-inp="meNama" value="${esc(E.NamaMenu)}">`, { for: 'meNama', hint: E.manual ? `<button class="link-btn" data-act="meAutoNama" style="min-height:auto;padding:0">Kembalikan nama otomatis</button>` : 'Terbentuk otomatis, bisa diubah.' })}
    <div class="d-flex align-items-center justify-content-between"><div class="fw-6 fs-18">Resep & Biaya Produksi</div><span class="cap">${rows.filter(r => !meRowInfo(r).off).length} bahan dipakai</span></div>
    <div class="cap mb-12">Isi takaran tiap bahan dengan <b>Cukup untuk</b> (1 satuan cukup untuk berapa cup) atau <b>Pakai per cup</b>. Kosong = ikut takaran dasar di <b>Konversi Biaya per Cup</b>. Biaya per cup dihitung otomatis dari harga bahan.</div>
    <div class="rs-list" id="meTb">${rows.map(meRowHtml).join('')}</div>
    <div class="d-flex gap-10 mt-12"><select class="sel flex-1" id="meAddB" aria-label="Tambah bahan ke resep"><option value="">+ Tambah bahan ke resep…</option>${other.map(b => `<option value="${b.ID}">${esc(b.Nama)} · ${rp(b.HargaModalRata2)}/${esc(b.SatuanStok)}</option>`).join('')}</select><button class="bt bt-sec" data-act="meAdd">${I('plus')} Tambah</button></div>
    <div class="cd cd-mint mt-16" id="meSum">${meSumHtml()}</div>
    <div class="d-flex align-items-center justify-content-between mt-16"><label class="chk"><input type="checkbox" data-chg="meAktif" ${E.Aktif ? 'checked' : ''}> Menu aktif (tampil di Kasir)</label></div>
    ${E.ID ? `<button class="bt bt-out bt-blk mt-12" data-act="meSalin">${I('copy')} Salin ke ukuran lain</button>` : '<div class="cap mt-12">Simpan menu dulu untuk menyalin ke ukuran lain.</div>'}`;
  if (sb) sb.scrollTop = y;
}
const meUpd = () => { const s = $('#meSum'); if (s) s.innerHTML = meSumHtml(); };
ACT.meJenis = el => { S.me.JenisTeh = el.dataset.v; meRender(); };
INP.meP1 = t => { S.me.Perasa1 = t.value; if (!t.value) S.me.Perasa2 = ''; if (t.value && !S.me.res[t.value]) S.me.res[t.value] = [30, 25, 20][Math.max(0, (M_().ukuran || []).findIndex(u => u.ID === S.me.IDUkuran))] || 25; meRender(); };
INP.meP2 = t => { const old = S.me.Perasa2; if (old && old !== S.me.Perasa1) delete S.me.res[old]; S.me.Perasa2 = t.value; if (t.value) { const b = [60, 50, 40][Math.max(0, (M_().ukuran || []).findIndex(u => u.ID === S.me.IDUkuran))] || 50; S.me.res[t.value] = b; if (S.me.Perasa1) S.me.res[S.me.Perasa1] = b; } meRender(); };
INP.meUk = t => { S.me.IDUkuran = t.value; meRender(); };
INP.meHarga = t => { S.me.HargaJual = parseRp(t.value); meUpd(); };
INP.meNama = t => { S.me.NamaMenu = t.value; S.me.manual = true; };
ACT.meAutoNama = () => { S.me.manual = false; meRender(); };
INP.meRes = t => {
  const E = S.me; const k = t.dataset.k; const r = meRows().find(x => x.key === k); if (!r) return;
  const v = pnum(t.value); const mode = r.biang ? 'cukup' : (E.mode[k] || 'cukup');
  if (v > 0) E.res[k] = mode === 'pakai' ? 1 / v : v; else if (r.dasar !== null) delete E.res[k]; else E.res[k] = '';
  const x = meRowInfo(r); t.classList.toggle('err', !x.eff);
  const hh = $('#rsH_' + keyId(k)); if (hh) hh.classList.toggle('d-none', !(mode === 'cukup' && x.val && x.val < 1));
  const c = $('#rsC_' + keyId(k)); if (c) c.textContent = x.off ? '—' : rp(x.per);
  meUpd();
};
ACT.meMode = el => { S.me.mode[el.dataset.k] = el.dataset.v; meRender(); const i = $(`#meTb [data-inp=meRes][data-k="${CSS.escape(el.dataset.k)}"]`); if (i) i.focus(); };
ACT.meRowOff = el => { const E = S.me; const k = el.dataset.k; const r = meRows().find(x => x.key === k); if (!r) return; if (r.dasar !== null) E.res[k] = -1; else { delete E.res[k]; delete E.mode[k]; } meRender(); };
ACT.meRowOn = el => { delete S.me.res[el.dataset.k]; meRender(); };
INP.meAktif = t => { S.me.Aktif = t.checked; };
ACT.meAdd = () => {
  const v = $('#meAddB').value; if (!v) return toast('Pilih bahan yang akan ditambahkan.', 'err');
  const b = bahanById(v) || {}; S.me.res[v] = ''; S.me.mode[v] = SAT_BIJI.test(b.SatuanStok || '') ? 'pakai' : 'cukup';
  meRender(); const i = $(`#meTb [data-inp=meRes][data-k="${CSS.escape(v)}"]`); if (i) { i.focus(); i.scrollIntoView({ block: 'center' }); }
};
ACT.meSave = () => {
  const E = S.me; if (E.HargaJual <= 0) return fieldErr('meHarga', 'Harga jual harus lebih dari 0.');
  if (!E.ID && (M_().menu || []).some(m => m.JenisTeh === E.JenisTeh && m.Perasa1 === E.Perasa1 && m.Perasa2 === E.Perasa2 && m.IDUkuran === E.IDUkuran)) return toast('Menu dengan jenis, perasa, dan ukuran yang sama sudah ada.', 'err');
  const kosong = meRows().filter(r => !r.fixed && E.res[r.key] === '');
  if (kosong.length) return toast('Isi takaran untuk: ' + kosong.map(r => (bahanById(r.id) || {}).Nama || r.key).join(', ') + ' — atau keluarkan dari resep.', 'err', 6000);
  const isNew = !E.ID; const id = E.ID || newId('M');
  const menu = { ID: id, JenisTeh: E.JenisTeh, Perasa1: E.Perasa1, Perasa2: E.Perasa2, IDUkuran: E.IDUkuran, HargaJual: Math.round(E.HargaJual), NamaMenu: E.manual ? E.NamaMenu : '', Aktif: E.Aktif };
  const resep = Object.keys(E.res).filter(k => E.res[k] !== '' && num(E.res[k]) !== 0).map(k => ({ IDBahan: k, CupPerSatuan: num(E.res[k]) > 0 ? num(E.res[k]) : -1 }));
  const nama = (E.manual && String(E.NamaMenu).trim()) || autoNama(E);
  optimis({
    label: 'Simpan menu',
    apply: () => {
      const M = cloneM(); const old = M.menu.find(m => m.ID === id);
      const row = Object.assign({}, menu, { NamaMenu: nama, Urutan: old ? old.Urutan : M.menu.length + 1 });
      M.menu = old ? M.menu.map(m => m.ID === id ? row : m) : M.menu.concat([row]);
      M.resep = M.resep.filter(r => r.IDMenu !== id).concat(resep.map(r => Object.assign({ IDMenu: id }, r)));
      setMasterLocal(M); closeSheet('me'); if (S.route === 'menu') render('menu');
    },
    call: () => api('menu.simpan', { menu, resep }),
    ok: r => { setMasterServer(r.master); toast(isNew ? 'Menu baru tersimpan.' : 'Menu tersimpan.'); }
  });
};
ACT.meDel = async () => {
  const E = S.me; if (!E || !E.ID) return; const id = E.ID; const nama = E.NamaMenu || autoNama(E);
  const pr = (M_().promo || []).filter(p => String(p.MenuBerlaku || '').split(',').map(s => s.trim()).includes(id));
  if (!await confirmBox({ title: 'Hapus menu?', text: `<b>${esc(nama)}</b> akan hilang dari Kasir dan daftar menu. Riwayat penjualan & laporan tetap tersimpan.${pr.length ? `<br><br>Menu ini juga dikeluarkan dari promo: <b>${pr.map(p => esc(p.Nama)).join(', ')}</b>.` : ''}`, ok: 'Hapus Menu', danger: true })) return;
  optimis({
    label: 'Hapus menu',
    apply: () => {
      const M = cloneM(); M.menu = M.menu.filter(m => m.ID !== id);
      M.promo = M.promo.map(p => { const l = String(p.MenuBerlaku || '').split(',').map(s => s.trim()).filter(Boolean); if (!l.includes(id)) return p; const l2 = l.filter(x => x !== id); return l2.length ? Object.assign({}, p, { MenuBerlaku: l2.join(',') }) : Object.assign({}, p, { Aktif: false }); });
      setMasterLocal(M); if (S.cart[id]) { delete S.cart[id]; saveCart(); } closeSheet('me'); if (S.route === 'menu') render('menu');
    },
    call: () => api('menu.hapus', { id }),
    ok: r => { setMasterServer(r.master); toast(`Menu "${nama}" dihapus.` + (r.promoNonaktif && r.promoNonaktif.length ? ' Promo dinonaktifkan: ' + r.promoNonaktif.join(', ') + '.' : '')); }
  });
};
ACT.meSalin = () => {
  const E = S.me; const others = (M_().ukuran || []).filter(u => u.ID !== E.IDUkuran);
  openSheet({
    id: 'salin', title: 'Salin ke Ukuran Lain', sub: esc(namaDasarMenu(E, S.X)),
    body: others.map((u, i) => { const ada = (M_().menu || []).some(m => m.JenisTeh === E.JenisTeh && m.Perasa1 === E.Perasa1 && m.Perasa2 === E.Perasa2 && m.IDUkuran === u.ID); const idxS = (M_().ukuran || []).findIndex(x => x.ID === E.IDUkuran), idxT = (M_().ukuran || []).findIndex(x => x.ID === u.ID); return `<div class="cd mb-12 d-flex align-items-center gap-12 ${ada ? 'opacity-50' : ''}"><label class="chk flex-1"><input type="checkbox" data-u="${u.ID}" ${ada ? 'disabled' : 'checked'}> ${esc(u.Nama)} ${ada ? '<span class="cap">(sudah ada)</span>' : ''}</label><div style="width:160px">${rpInput('slH' + u.ID, Math.max(1000, E.HargaJual + (idxT - idxS) * 1000))}</div></div>`; }).join('') + `<div class="cap">Takaran perasa disalin apa adanya. Periksa kembali "cukup untuk __ cup" pada menu hasil salinan.</div>`,
    foot: `<button class="bt bt-pri bt-blk" data-act="slSave">${I('copy')} Salin Menu</button>`
  });
};
ACT.slSave = el => {
  const target = $$('#sh-salin input[type=checkbox]:checked').map(c => ({ IDUkuran: c.dataset.u, HargaJual: getRp('slH' + c.dataset.u) }));
  if (!target.length) return toast('Pilih minimal satu ukuran.', 'err');
  withBtn(el, async () => { const r = await api('menu.salin', { idMenu: S.me.ID, target }); setMaster(r.master); ls.set(K_MASTER, r.master); closeSheet('salin'); toast(`${r.jumlah} menu baru dibuat.`); if (S.route === 'menu') render('menu'); });
};

/* ======================== BAHAN BAKU & KONVERSI BIAYA PER CUP ======================== */
const BH_TABS = ['Bahan Baku', 'Konversi Biaya per Cup'];
/** Angka dari input pengguna: "0,5" → 0.5 · "2.000" → 2000 · "2.5" → 2.5 */
const pnum = s => { s = String(s === undefined || s === null ? '' : s).trim(); if (/^\d{1,3}(\.\d{3})+(,\d+)?$/.test(s)) s = s.replace(/\./g, ''); return num(s.replace(',', '.')); };
/** Bulatkan sisa pembagian (59,99999999 → 60) tanpa mengubah nilai yang memang berdesimal panjang (1/60). */
const snapN = x => { const r = Math.round(x * 1e4) / 1e4; return Math.abs(r - x) <= Math.abs(x) * 1e-7 ? r : x; };
const fmtIn = v => num(v) > 0 ? String(+num(v).toFixed(4)).replace('.', ',') : '';
PAGES.bahan = () => {
  let tab = S.ui.bhTab || 'Bahan Baku'; if (!BH_TABS.includes(tab)) tab = S.ui.bhTab = 'Konversi Biaya per Cup';
  const B = M_().bahan || []; const stok = {}; stokView().forEach(s => { stok[s.ID] = s; });
  const katCls = k => ({ 'Teh & Biang': 'bdg-ok', 'Pemanis': 'bdg-warn', 'Kembalian': 'bdg-warn', 'Perasa': 'bdg-info' }[k] || '');
  const head = `<div class="d-flex align-items-center gap-16 mb-20"><div class="tabs flex-1">${BH_TABS.map(t => `<button class="${tab === t ? 'on' : ''}" data-act="bhTab" data-v="${t}">${t}</button>`).join('')}</div>${tab === 'Bahan Baku' ? `<button class="bt bt-pri" data-act="bhEdit" data-id="">${I('plus')} Tambah Bahan</button>` : ''}</div>`;
  if (tab === 'Bahan Baku') return ownerWrap(head + dataTable('bahan', [{ t: 'Nama', v: b => b.Nama, f: b => `<span class="fw-6 ${b.Aktif ? '' : 'muted'}">${esc(b.Nama)}</span>` }, { t: 'Kategori', v: b => b.Kategori, f: b => `<span class="bdg sm ${katCls(b.Kategori)}">${esc(b.Kategori)}</span>` }, { t: 'Dibeli per', k: 'SatuanBeli', v: b => b.SatuanBeli }, { t: 'Isi per satuan beli', v: b => b.IsiPerSatuanBeli, f: b => `${fmtN(b.IsiPerSatuanBeli)} ${esc(b.SatuanStok)}` },
    { t: 'Stok', r: 1, v: b => (stok[b.ID] || {}).Stok, f: b => stok[b.ID] ? `${fmtN(stok[b.ID].Stok)} ${esc(b.SatuanStok)}` : '—' }, { t: 'Batas', r: 1, v: b => b.BatasMenipis, f: b => b.BatasMenipis === '' ? '—' : fmtN(b.BatasMenipis) }, { t: 'Harga modal', r: 1, v: b => b.HargaModalRata2, f: b => `${rp(b.HargaModalRata2)}<span class="cap">/${esc(b.SatuanStok)}</span>` }, { t: 'Belanja harian', c: 1, v: b => b.BolehDibeliKaryawan, f: b => b.BolehDibeliKaryawan ? I('check', 'ic-18 t-ok') : '' }, { t: 'Status', c: 1, v: b => b.Aktif, f: b => bdgStatus(b.Aktif ? 'Aktif' : 'Nonaktif') }],
    B, { rowAttr: b => `data-act="bhEdit" data-id="${b.ID}" style="cursor:pointer" class="${S.bh && S.bh.ID === b.ID ? 'sel' : ''}"`, per: 100 }));
  return ownerWrap(head + kvHtml());
};
ACT.bhTab = el => { S.ui.bhTab = el.dataset.v; S.kv = null; render('bahan'); };

/* ---- State konversi: dibentuk dari master, disimpan sekaligus (1 panggilan server) ---- */
function kvState() {
  if (S.kv && S.kv.dirty) return S.kv;
  const M = M_(); const tk = {};
  (M.takaran || []).forEach(t => { (tk[t.IDBahan] = tk[t.IDBahan] || {})[t.IDUkuran] = num(t.CupPerSatuan); });
  return (S.kv = {
    dirty: false,
    jenis: (ST_().JENIS_TEH || []).map(j => ({ nama: j.nama, idBahan: j.idBahan || '', kantong: num(j.kantong) > 0 ? num(j.kantong) : 1 })),
    uk: (M.ukuran || []).map(u => ({ ID: u.ID, Nama: u.Nama, Volume: u.Volume || '', IDBahanCup: u.IDBahanCup || '' })),
    biang: Object.assign({}, tk.BIANG || {}),
    items: Object.keys(tk).filter(id => id !== 'BIANG' && bahanById(id)).map(id => kvItem(id, tk[id]))
  });
}
/** Baris takaran → tampilan per KEMASAN: "1 Galon cukup N cup" atau "pakai N segel per cup". */
function kvItem(id, per) {
  const b = bahanById(id) || {}; const isi = num(b.IsiPerSatuanBeli) > 0 ? num(b.IsiPerSatuanBeli) : 1;
  const vals = Object.values(per || {}).filter(v => v > 0);
  const mode = vals.length ? (vals.every(v => v <= 1) ? 'pakai' : 'cukup') : (SAT_BIJI.test(b.SatuanStok || '') ? 'pakai' : 'cukup');
  const v = {}; Object.keys(per || {}).forEach(u => { const c = per[u]; if (c > 0) v[u] = snapN(mode === 'cukup' ? c * isi : 1 / c); });
  const harga = Math.round(num(b.HargaModalRata2) * isi);
  return { id, mode, v, sb: b.SatuanBeli || '', isi, ss: b.SatuanStok || '', harga, o: { sb: b.SatuanBeli || '', isi, ss: b.SatuanStok || '', harga } };
}
const kvIsi = it => num(it.isi) > 0 ? num(it.isi) : 1;
const kvHs = it => num(it.harga) / kvIsi(it);                                   // harga per satuan stok
function kvPer(it, u) { const v = num(it.v[u]); if (!(v > 0)) return null; return it.mode === 'cukup' ? num(it.harga) / v : kvHs(it) * v; }
function kvHargaBahan(id) { const it = S.kv.items.find(x => x.id === id); if (it) return kvHs(it); const b = bahanById(id); return b ? num(b.HargaModalRata2) : 0; }
function kvBiangPer(j, u) { const y = num(S.kv.biang[u]); if (!(y > 0) || !j.idBahan) return null; return kvHargaBahan(j.idBahan) * (num(j.kantong) || 1) / y; }
const kvGelas = u => u.IDBahanCup ? kvHargaBahan(u.IDBahanCup) : 0;
function kvHpp(j, u) { let s = (kvBiangPer(j, u.ID) || 0) + kvGelas(u); S.kv.items.forEach(it => { s += kvPer(it, u.ID) || 0; }); return s; }
const kvUnitChange = it => !!it.o && String(it.ss).trim().toLowerCase() !== String(it.o.ss).trim().toLowerCase() && kvIsi(it) !== it.o.isi;
const kvJCap = j => { const tb = bahanById(j.idBahan); if (!tb) return 'Pilih bahan teh yang dipakai untuk biang ini.'; const h = kvHargaBahan(tb.ID); return `${esc(tb.Nama)}: ${rp(h)}/${esc(tb.SatuanStok)} → <b>${rp(h * (num(j.kantong) || 0))}</b> per 1x pembuatan biang`; };
const kvHsCap = it => `= ${rp(kvHs(it))} per ${esc(it.ss || 'satuan')}${it.o && num(it.harga) !== it.o.harga ? ' · <b class="t-pri">harga diubah</b>' : ' · dari rata-rata pembelian'}`;
const kvChips = vals => `<div class="kv-chips">${S.kv.uk.map((u, i) => `<span class="kv-chip"><span class="cap">${esc(u.Nama)}</span><b>${vals[i] === null ? '—' : rp(vals[i])}</b></span>`).join('')}</div>`;
const kvItemRes = it => `<div class="kv-res"><div class="kv-res-h">Biaya per cup</div>${kvChips(S.kv.uk.map(u => kvPer(it, u.ID)))}</div>`;
const kvBiangRes = () => `<div class="kv-res"><div class="kv-res-h">Biaya biang per cup</div>${S.kv.jenis.map(j => `<div class="kv-jr"><span class="fw-6">${esc(j.nama)}</span>${kvChips(S.kv.uk.map(u => kvBiangPer(j, u.ID)))}</div>`).join('')}</div>`;
const kvSumHtml = () => `<div class="tbl-wrap"><table class="tbl compact"><thead><tr><th>Menu dasar</th>${S.kv.uk.map(u => `<th class="r">${esc(u.Nama)}</th>`).join('')}</tr></thead><tbody>${S.kv.jenis.map(j => `<tr><td class="fw-6">${esc(j.nama)} Original</td>${S.kv.uk.map(u => `<td class="r"><b>${rp(kvHpp(j, u))}</b></td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const kvUkIn = (val, attrs, suf, label) => `<label class="kv-ukc"><span class="cap">${label}</span><span class="d-flex align-items-center gap-6"><input class="inp num" inputmode="decimal" value="${fmtIn(val)}" ${attrs}><span class="cap">${suf}</span></span></label>`;
function kvItemCard(it, i) {
  const b = bahanById(it.id) || {};
  return `<section class="cd kv-card"><div class="kv-h"><span class="kv-no">${i + 2}</span><div class="flex-1" style="min-width:0"><h2 class="cd-t ellip">${esc(b.Nama)}</h2><div class="cap">${esc(b.Kategori || '')}</div></div><button type="button" class="bt bt-gh bt-ic bt-sm" data-act="kvDel" data-i="${i}" aria-label="Keluarkan ${esc(b.Nama)} dari konversi" title="Keluarkan dari konversi" style="color:var(--danger)">${I('trash-2')}</button></div>
    <div class="kv-line"><span class="cap">Dibeli per</span><input class="inp kv-w-sm" value="${esc(it.sb)}" data-inp="kvSb" data-i="${i}" aria-label="Kemasan beli ${esc(b.Nama)}"><span class="cap">isi</span><input class="inp num kv-w-xs" inputmode="decimal" value="${fmtIn(it.isi)}" data-inp="kvIsi" data-i="${i}" aria-label="Isi per kemasan ${esc(b.Nama)}"><input class="inp kv-w-sm" value="${esc(it.ss)}" data-inp="kvSs" data-i="${i}" aria-label="Satuan isi ${esc(b.Nama)}"></div>
    <div class="kv-warn ${kvUnitChange(it) ? '' : 'd-none'}" id="kvW${i}">${I('triangle-alert', 'ic-16')} Satuan berubah: stok, harga modal & takaran dikonversi otomatis saat disimpan.</div>
    <div class="kv-line"><span class="cap">Harga beli per <span id="kvSbL${i}">${esc(it.sb || 'kemasan')}</span></span><div style="width:170px">${rpInput('kvH' + i, it.harga, `data-inp="kvH" data-i="${i}" aria-label="Harga beli ${esc(b.Nama)}"`)}</div></div>
    <div class="cap" id="kvHs${i}">${kvHsCap(it)}</div>
    <div class="seg mini mt-12" role="group" aria-label="Cara hitung ${esc(b.Nama)}"><button type="button" class="${it.mode === 'cukup' ? 'on' : ''}" data-act="kvMode" data-i="${i}" data-v="cukup">Cukup untuk … cup</button><button type="button" class="${it.mode === 'pakai' ? 'on' : ''}" data-act="kvMode" data-i="${i}" data-v="pakai">Pakai … per cup</button></div>
    <div class="lbl mt-12"><span>${it.mode === 'cukup' ? `1 <span class="js-sb${i}">${esc(it.sb || 'kemasan')}</span> cukup untuk` : `Dipakai per cup (${esc(it.ss || 'satuan')})`}</span></div>
    <div class="kv-uk">${S.kv.uk.map(u => kvUkIn(it.v[u.ID], `data-inp="kvV" data-i="${i}" data-u="${u.ID}" aria-label="${esc(b.Nama)} ukuran ${esc(u.Nama)}"`, it.mode === 'cukup' ? 'cup' : esc(it.ss || ''), esc(u.Nama))).join('')}</div>
    <div class="rs-hint ${kvKecil(it) ? '' : 'd-none'}" id="kvK${i}">${I('lightbulb', 'ic-16')} <span>Nilai di bawah 1 berarti 1 ${esc(it.sb || 'kemasan')} tidak cukup untuk 1 cup. Maksudnya jumlah yang <b>dipakai per cup</b>?</span> <button type="button" class="link-btn" data-act="kvFix" data-i="${i}">Ubah ke "Pakai per cup"</button></div>
    <div id="kvR${i}">${kvItemRes(it)}</div></section>`;
}
const kvKecil = it => it.mode === 'cukup' && Object.values(it.v).some(v => num(v) > 0 && num(v) < 1);
ACT.kvFix = el => { const it = S.kv.items[kvIdx(el)]; if (!it) return; it.mode = 'pakai'; kvDirty(); render('bahan'); };
function kvHtml() {
  const K = kvState(); const B = (M_().bahan || []).filter(b => b.Aktif);
  const teh = B.filter(b => /teh|biang/i.test(b.Kategori + ' ' + b.Nama));
  const gelas = B.filter(b => /cup|gelas|kemasan/i.test(b.Kategori + ' ' + b.Nama));
  const sumCard = `<section class="cd kv-card kv-sum mb-16"><div class="kv-h"><span class="kv-no">${I('calculator', 'ic-18')}</span><div class="flex-1"><h2 class="cd-t">Biaya Dasar per Cup</h2><div class="cap">Biang + bahan di bawah + gelas, tanpa perasa. Perasa & bahan khusus ditambahkan per menu di <b>Menu & Resep</b>.</div></div></div><div id="kvSum">${kvSumHtml()}</div></section>`;
  const biangCard = `<section class="cd kv-card"><div class="kv-h"><span class="kv-no">1</span><div class="flex-1"><h2 class="cd-t">Biang Teh</h2><div class="cap">1x pembuatan biang memakai sejumlah kantong teh, lalu cukup untuk sejumlah cup.</div></div></div>
    ${K.jenis.map((j, i) => { const tb = bahanById(j.idBahan); const opts = teh.concat(tb && !teh.includes(tb) ? [tb] : []); return `<div class="kv-jenis"><div class="kv-line"><input class="inp kv-w-sm" value="${esc(j.nama)}" data-inp="kvJN" data-i="${i}" aria-label="Nama jenis teh"><span class="cap">pakai</span><select class="sel flex-1" style="min-width:150px" data-chg="kvJB" data-i="${i}" aria-label="Bahan teh ${esc(j.nama)}"><option value="">— pilih teh —</option>${opts.map(b => `<option value="${b.ID}" ${b.ID === j.idBahan ? 'selected' : ''}>${esc(b.Nama)}</option>`).join('')}</select>${K.jenis.length > 1 ? `<button type="button" class="bt bt-gh bt-ic bt-sm" data-act="kvJDel" data-i="${i}" aria-label="Hapus jenis teh ${esc(j.nama)}" style="color:var(--danger)">${I('trash-2')}</button>` : ''}</div>
        <div class="kv-line"><span class="cap">1x pembuatan biang =</span><input class="inp num kv-w-xs" inputmode="decimal" value="${fmtIn(j.kantong)}" data-inp="kvJK" data-i="${i}" aria-label="Kantong teh per 1x biang ${esc(j.nama)}"><span class="cap">${esc(tb ? tb.SatuanStok : 'kantong')} teh</span></div>
      <div class="cap" id="kvJC${i}">${kvJCap(j)}</div></div>`; }).join('')}
    <button type="button" class="link-btn mb-12" data-act="kvJAdd">${I('plus', 'ic-18')} Tambah jenis teh</button>
    <div class="lbl">1 biang cukup untuk</div><div class="kv-uk">${K.uk.map(u => kvUkIn(K.biang[u.ID], `data-inp="kvBg" data-u="${u.ID}" aria-label="Cup per biang ukuran ${esc(u.Nama)}"`, 'cup', esc(u.Nama))).join('')}</div>
    <div id="kvRB">${kvBiangRes()}</div></section>`;
  const ukCard = `<section class="cd kv-card"><div class="kv-h"><span class="kv-no">${K.items.length + 2}</span><div class="flex-1"><h2 class="cd-t">Ukuran Cup & Gelas</h2><div class="cap">Gelas cup dihitung 1 per cup sesuai ukuran.</div></div></div>
    ${K.uk.map((u, i) => `<div class="kv-line kv-ukrow"><input class="inp kv-w-sm" value="${esc(u.Nama)}" data-inp="kvUN" data-i="${i}" aria-label="Nama ukuran"><input class="inp kv-w-sm" value="${esc(u.Volume)}" placeholder="mis. 16 oz" data-inp="kvUV" data-i="${i}" aria-label="Volume ukuran ${esc(u.Nama)}"><select class="sel flex-1" style="min-width:150px" data-chg="kvUC" data-i="${i}" aria-label="Gelas cup ukuran ${esc(u.Nama)}"><option value="">— tanpa gelas —</option>${gelas.concat(u.IDBahanCup && bahanById(u.IDBahanCup) && !gelas.some(g => g.ID === u.IDBahanCup) ? [bahanById(u.IDBahanCup)] : []).map(b => `<option value="${b.ID}" ${b.ID === u.IDBahanCup ? 'selected' : ''}>${esc(b.Nama)}</option>`).join('')}</select><b class="kv-gl" id="kvG${i}">${rp(kvGelas(u))}</b></div>`).join('')}
    <button type="button" class="link-btn" data-act="kvUAdd">${I('plus', 'ic-18')} Ukuran baru</button></section>`;
  const pakai = new Set(K.items.map(x => x.id).concat(K.jenis.map(j => j.idBahan), K.uk.map(u => u.IDBahanCup)));
  const add = `<div class="cd kv-add mt-16"><select class="sel flex-1" style="min-width:220px" id="kvAddB" aria-label="Tambah bahan ke konversi"><option value="">+ Tambah bahan yang dipakai di setiap cup…</option>${B.filter(b => !pakai.has(b.ID)).map(b => `<option value="${b.ID}">${esc(b.Nama)}</option>`).join('')}</select><button type="button" class="bt bt-sec" data-act="kvAdd">${I('plus')} Tambah</button></div>`;
  const bar = `<div class="savebar mt-16"><span class="flex-1 fs-14 ${K.dirty ? 'kv-dirty' : 'muted'}" id="kvDirty">${K.dirty ? 'Ada perubahan yang belum disimpan' : 'Biaya per cup dipakai sebagai modal (HPP) semua menu'}</span>${K.dirty ? `<button type="button" class="bt bt-sec" data-act="kvReset">Batalkan</button>` : ''}<button type="button" class="bt bt-pri" data-act="kvSave">${I('save')} Simpan Konversi</button></div>`;
  return `<div class="banner sand mb-16">${I('info', 'ic-24 t-pri')}<span>Isi sesuai cara Anda <b>membeli</b> dan <b>menakar</b> bahan. Biaya per cup dihitung otomatis dan langsung menjadi modal (HPP) setiap menu.</span></div>
    ${sumCard}<div class="kv-grid">${biangCard}${K.items.map(kvItemCard).join('')}${ukCard}</div>${add}${bar}`;
}
const kvDirty = () => { const K = S.kv; if (K.dirty) return; K.dirty = true; const d = $('#kvDirty'); if (d) { d.className = 'flex-1 fs-14 kv-dirty'; d.textContent = 'Ada perubahan yang belum disimpan'; } };
function kvRecalc(i) {
  const K = S.kv;
  if (i !== undefined && K.items[i]) { const it = K.items[i]; const r = $('#kvR' + i); if (r) r.innerHTML = kvItemRes(it); const kk = $('#kvK' + i); if (kk) kk.classList.toggle('d-none', !kvKecil(it)); const h = $('#kvHs' + i); if (h) h.innerHTML = kvHsCap(it); const w = $('#kvW' + i); if (w) w.classList.toggle('d-none', !kvUnitChange(it)); }
  const rb = $('#kvRB'); if (rb) rb.innerHTML = kvBiangRes();
  K.jenis.forEach((j, x) => { const c = $('#kvJC' + x); if (c) c.innerHTML = kvJCap(j); });
  K.uk.forEach((u, x) => { const g = $('#kvG' + x); if (g) g.textContent = rp(kvGelas(u)); });
  const s = $('#kvSum'); if (s) s.innerHTML = kvSumHtml();
}
const kvIdx = t => num(t.dataset.i);
INP.kvJN = t => { S.kv.jenis[kvIdx(t)].nama = t.value; kvDirty(); kvRecalc(); };
INP.kvJB = t => { S.kv.jenis[kvIdx(t)].idBahan = t.value; kvDirty(); render('bahan'); };
INP.kvJK = t => { S.kv.jenis[kvIdx(t)].kantong = pnum(t.value); kvDirty(); kvRecalc(); };
INP.kvBg = t => { const v = pnum(t.value); if (v > 0) S.kv.biang[t.dataset.u] = v; else delete S.kv.biang[t.dataset.u]; kvDirty(); kvRecalc(); };
INP.kvSb = t => { const i = kvIdx(t); S.kv.items[i].sb = t.value; kvDirty(); $$('#kvSbL' + i + ', .js-sb' + i).forEach(l => { l.textContent = t.value || 'kemasan'; }); kvRecalc(i); };
INP.kvIsi = t => { const i = kvIdx(t); S.kv.items[i].isi = pnum(t.value); kvDirty(); kvRecalc(i); };
INP.kvSs = t => { const i = kvIdx(t); S.kv.items[i].ss = t.value; kvDirty(); kvRecalc(i); };
INP.kvH = t => { const i = kvIdx(t); S.kv.items[i].harga = parseRp(t.value); kvDirty(); kvRecalc(i); };
INP.kvV = t => { const i = kvIdx(t); const it = S.kv.items[i]; const v = pnum(t.value); if (v > 0) it.v[t.dataset.u] = v; else delete it.v[t.dataset.u]; kvDirty(); kvRecalc(i); };
INP.kvUN = t => { S.kv.uk[kvIdx(t)].Nama = t.value; kvDirty(); };
INP.kvUV = t => { S.kv.uk[kvIdx(t)].Volume = t.value; kvDirty(); };
INP.kvUC = t => { S.kv.uk[kvIdx(t)].IDBahanCup = t.value; kvDirty(); kvRecalc(); };
/** Ganti cara isi: "cukup N cup per kemasan" ⇄ "pakai P satuan per cup" (P = isi ÷ N). */
ACT.kvMode = el => { const it = S.kv.items[kvIdx(el)]; const m = el.dataset.v; if (!it || it.mode === m) return; Object.keys(it.v).forEach(u => { const v = num(it.v[u]); if (v > 0) it.v[u] = snapN(kvIsi(it) / v); }); it.mode = m; kvDirty(); render('bahan'); };
ACT.kvDel = el => { S.kv.items.splice(kvIdx(el), 1); kvDirty(); render('bahan'); };
ACT.kvAdd = () => { const v = $('#kvAddB').value; if (!v) return toast('Pilih bahan yang akan ditambahkan.', 'err'); const K = kvState(); K.items.push(kvItem(v, {})); kvDirty(); render('bahan'); const ins = $$(`[data-inp=kvV][data-i="${K.items.length - 1}"]`); if (ins[0]) { ins[0].scrollIntoView({ block: 'center' }); ins[0].focus(); } };
ACT.kvJAdd = () => { kvState().jenis.push({ nama: 'Jenis baru', idBahan: '', kantong: 1 }); kvDirty(); render('bahan'); };
ACT.kvJDel = el => { S.kv.jenis.splice(kvIdx(el), 1); kvDirty(); render('bahan'); };
ACT.kvUAdd = () => { kvState().uk.push({ ID: newId('U'), Nama: 'Jumbo', Volume: '', IDBahanCup: '' }); kvDirty(); render('bahan'); };
ACT.kvReset = () => { S.kv = null; render('bahan'); };
ACT.kvSave = () => {
  const K = kvState(); const U = K.uk;
  if (K.jenis.some(j => !String(j.nama).trim())) return toast('Nama jenis teh tidak boleh kosong.', 'err');
  if (K.jenis.some(j => !(num(j.kantong) > 0))) return toast('Isi jumlah kantong teh per 1x biang (lebih dari 0).', 'err');
  if (U.some(u => !String(u.Nama).trim())) return toast('Nama ukuran tidak boleh kosong.', 'err');
  const bad = K.items.find(it => !(num(it.isi) > 0) || !String(it.ss).trim() || !String(it.sb).trim());
  if (bad) return toast(`Lengkapi kemasan, isi, dan satuan untuk ${(bahanById(bad.id) || {}).Nama}.`, 'err');
  const takaran = [];
  U.forEach(u => { const y = num(K.biang[u.ID]); if (y > 0) takaran.push({ IDUkuran: u.ID, IDBahan: 'BIANG', CupPerSatuan: y }); });
  K.items.forEach(it => U.forEach(u => { const v = num(it.v[u.ID]); if (v > 0) takaran.push({ IDUkuran: u.ID, IDBahan: it.id, CupPerSatuan: it.mode === 'cukup' ? v / kvIsi(it) : 1 / v }); }));
  const changed = K.items.filter(it => it.sb !== it.o.sb || kvIsi(it) !== it.o.isi || it.ss !== it.o.ss || num(it.harga) !== it.o.harga);
  const bahan = changed.map(it => ({ ID: it.id, SatuanBeli: String(it.sb).trim(), IsiPerSatuanBeli: kvIsi(it), SatuanStok: String(it.ss).trim(), HargaPerKemasan: num(it.harga) }));
  const jenis = K.jenis.map(j => ({ nama: String(j.nama).trim(), idBahan: j.idBahan, kantong: num(j.kantong) }));
  const ukuran = U.map(u => ({ ID: u.ID, Nama: String(u.Nama).trim(), Volume: u.Volume, IDBahanCup: u.IDBahanCup }));
  optimis({
    label: 'Simpan konversi',
    apply: () => {
      const M = cloneM(); M.settings.JENIS_TEH = jenis; M.ukuran = ukuran.map((u, i) => Object.assign({ Urutan: i + 1 }, u)); M.takaran = takaran.slice();
      const fac = {};
      changed.forEach(it => {
        const b = M.bahan.find(x => x.ID === it.id); if (!b) return;
        const f = kvUnitChange(it) ? kvIsi(it) / it.o.isi : 1; if (f !== 1) fac[it.id] = f;
        Object.assign(b, { SatuanBeli: String(it.sb).trim(), IsiPerSatuanBeli: kvIsi(it), SatuanStok: String(it.ss).trim(), HargaModalRata2: num(it.harga) / kvIsi(it) });
        if (f !== 1 && b.BatasMenipis !== '') b.BatasMenipis = num(b.BatasMenipis) * f;
        const s = ((S.live && S.live.stok) || []).find(x => x.ID === it.id);
        if (s) { s.Stok = num(s.Stok) * f; s.SatuanStok = b.SatuanStok; s.HargaModalRata2 = b.HargaModalRata2; if (f !== 1 && s.BatasMenipis !== '') s.BatasMenipis = num(s.BatasMenipis) * f; }
      });
      M.resep = M.resep.map(r => fac[r.IDBahan] && num(r.CupPerSatuan) > 0 ? Object.assign({}, r, { CupPerSatuan: num(r.CupPerSatuan) / fac[r.IDBahan] }) : r);
      setMasterLocal(M); saveLocal(); S.kv = null; render('bahan');
    },
    call: () => api('konversi.simpan', { jenis, ukuran, takaran, bahan }),
    ok: r => { setMasterServer(r.master); if (r.stok) { S.live.stok = r.stok; saveLocal(); } toast('Konversi biaya per cup tersimpan. Modal semua menu ikut diperbarui.'); },
    rollback: () => { S.kv = K; }
  });
};

/* ---- Edit / tambah / hapus bahan ---- */
ACT.bhEdit = el => {
  const b = el.dataset.id ? bahanById(el.dataset.id) : null;
  S.bh = b ? Object.assign({}, b, { a: b.IsiPerSatuanBeli, mid: '', bb: 1, _o: { ss: b.SatuanStok, isi: num(b.IsiPerSatuanBeli) } }) : { ID: '', Nama: '', Kategori: (ST_().KATEGORI_BAHAN || ['Pelengkap'])[0], SatuanBeli: 'Pack', SatuanStok: 'pcs', a: 1, mid: '', bb: 1, BatasMenipis: '', NilaiKembalian: 0, BolehDibeliKaryawan: false, Aktif: true, Stok: 0, HargaModalRata2: 0 };
  openSheet({ id: 'bh', title: b ? 'Edit Bahan Baku' : 'Tambah Bahan Baku', sub: b ? esc(b.Nama) : '', panel: true, body: '<div id="bhBody"></div>', foot: `${b ? `<button class="bt bt-dan" data-act="bhDel" style="margin-right:auto">${I('trash-2')} Hapus</button>` : ''}<button class="bt bt-sec" data-act="sheetClose" data-id="bh">Batal</button><button class="bt bt-pri" data-act="bhSave">Simpan</button>`, onClose: () => { S.bh = null; if (S.route === 'bahan') render('bahan'); } });
  bhRender(); render('bahan');
};
const bhIsiVal = () => num(S.bh.a) * num(S.bh.mid ? S.bh.bb : 1);
const bhUnitChange = () => { const E = S.bh; return !!(E && E._o) && String(E.SatuanStok).trim().toLowerCase() !== String(E._o.ss).trim().toLowerCase() && bhIsiVal() !== E._o.isi && bhIsiVal() > 0; };
function bhRender() {
  const E = S.bh; const isi = num(E.a) * num(E.bb || 1);
  $('#bhBody').innerHTML = `${fld('Nama bahan', `<input class="inp" id="bhNama" value="${esc(E.Nama)}" data-inp="bhF" data-k="Nama">`, { for: 'bhNama', req: true })}
    <div class="g2" style="gap:12px">${fld('Kategori', `<select class="sel" data-chg="bhF" data-k="Kategori">${(ST_().KATEGORI_BAHAN || []).concat(ST_().KATEGORI_BAHAN && ST_().KATEGORI_BAHAN.includes(E.Kategori) ? [] : [E.Kategori]).filter(Boolean).map(k => `<option ${E.Kategori === k ? 'selected' : ''}>${esc(k)}</option>`).join('')}</select>`)}
      ${fld('Satuan stok', `<input class="inp" value="${esc(E.SatuanStok)}" data-inp="bhF" data-k="SatuanStok" placeholder="kantong, liter, kg, pcs…">`, { hint: 'Satuan yang dipotong per cup.' })}</div>
    <div class="cd cd-sand mb-16"><div class="d-flex align-items-center justify-content-between mb-12"><span class="fw-6">Konversi Satuan</span><span class="bdg sm bdg-ok">Otomatis</span></div>
      <div class="d-flex flex-wrap align-items-center gap-6"><span>1</span><input class="inp" style="width:92px;min-height:42px;background:var(--surface)" value="${esc(E.SatuanBeli)}" data-inp="bhF" data-k="SatuanBeli" aria-label="Satuan beli"><span>=</span>
        <input class="inp num" style="width:72px;min-height:42px;background:var(--surface)" inputmode="decimal" value="${E.a}" data-inp="bhNum" data-k="a" aria-label="Jumlah"><input class="inp" style="width:100px;min-height:42px;background:var(--surface)" value="${esc(E.mid)}" placeholder="kantong" data-inp="bhF" data-k="mid" aria-label="Satuan tengah (opsional)">
        ${E.mid ? `<span>×</span><input class="inp num" style="width:72px;min-height:42px;background:var(--surface)" inputmode="decimal" value="${E.bb}" data-inp="bhNum" data-k="bb" aria-label="Isi per satuan tengah">` : ''}<span>${esc(E.mid ? E.SatuanStok : '')}</span></div>
      <div class="mt-12"><span class="bdg bdg-pri" id="bhIsi" style="height:34px;font-size:15px">= ${fmtN(isi)} ${esc(E.SatuanStok)}</span></div><div class="cap mt-6">Isi satuan tengah (mis. kantong) bila 1 ${esc(E.SatuanBeli || 'satuan')} berisi beberapa kemasan.</div>
      <div class="kv-warn mt-12 ${bhUnitChange() ? '' : 'd-none'}" id="bhKW">${I('triangle-alert', 'ic-16')} Satuan stok berubah: stok, harga modal, batas menipis & takaran dikonversi otomatis.</div></div>
    ${!E.ID ? `<div class="g2" style="gap:12px">${fld('Stok awal', `<input class="inp num" inputmode="decimal" value="${E.Stok}" data-inp="bhNum" data-k="Stok">`, { hint: 'Dalam satuan stok.' })}${fld('Harga modal per satuan stok', rpInput('bhHM', E.HargaModalRata2, 'data-inp="bhRp" data-k="HargaModalRata2"'))}</div>` : `<div class="cap mb-16">Harga beli per kemasan & pemakaian per cup diatur di tab <b>Konversi Biaya per Cup</b>. Stok berubah lewat Pembelian Stok atau Stok Opname.</div>`}
    ${fld('Nilai kembalian per pcs', rpInput('bhNK', E.NilaiKembalian, 'data-inp="bhRp" data-k="NilaiKembalian"'), { hint: 'Isi bila bahan dipakai sebagai pengganti uang kembalian (contoh: permen).' })}
    ${fld('Beri tahu jika stok kurang dari', `<div class="inp-g has-suf"><input class="inp num" inputmode="decimal" value="${E.BatasMenipis}" data-inp="bhNum" data-k="BatasMenipis" placeholder="Kosongkan = tanpa pemberitahuan"><span class="suf">${esc(E.SatuanStok)}</span></div>`)}
    <label class="chk"><input type="checkbox" data-chg="bhChk" data-k="BolehDibeliKaryawan" ${E.BolehDibeliKaryawan ? 'checked' : ''}> Boleh dibeli karyawan (Belanja Harian)</label><br>
    <label class="chk"><input type="checkbox" data-chg="bhChk" data-k="Aktif" ${E.Aktif ? 'checked' : ''}> Bahan aktif</label>`;
}
INP.bhF = t => { S.bh[t.dataset.k] = t.value; if (['mid', 'SatuanStok'].includes(t.dataset.k) && t.tagName === 'INPUT' && t.dataset.k === 'mid' && (!!t.value) !== (!!S.bh._midShown)) { S.bh._midShown = !!t.value; bhRender(); const n = $(`[data-k=mid]`); if (n) { n.focus(); n.setSelectionRange(n.value.length, n.value.length); } } bhIsi(); };
INP.bhNum = t => { S.bh[t.dataset.k] = t.value === '' ? '' : pnum(t.value); bhIsi(); };
INP.bhRp = t => { S.bh[t.dataset.k] = parseRp(t.value); };
INP.bhChk = t => { S.bh[t.dataset.k] = t.checked; };
const bhIsi = () => { const e = $('#bhIsi'); if (e) e.textContent = `= ${fmtN(bhIsiVal())} ${S.bh.SatuanStok}`; const w = $('#bhKW'); if (w) w.classList.toggle('d-none', !bhUnitChange()); };
ACT.bhSave = () => {
  const E = S.bh; if (!String(E.Nama).trim()) return fieldErr('bhNama', 'Nama bahan wajib diisi.');
  const isi = bhIsiVal(); if (isi <= 0) return toast('Isi per satuan beli harus lebih dari 0.', 'err');
  const isNew = !E.ID; const id = E.ID || newId('B'); const f = bhUnitChange() ? isi / E._o.isi : 1;
  const bahan = { ID: id, Nama: String(E.Nama).trim(), Kategori: E.Kategori, SatuanBeli: E.SatuanBeli, IsiPerSatuanBeli: isi, SatuanStok: E.SatuanStok, BatasMenipis: E.BatasMenipis, NilaiKembalian: E.NilaiKembalian, BolehDibeliKaryawan: E.BolehDibeliKaryawan, Aktif: E.Aktif, Stok: E.Stok, HargaModalRata2: E.HargaModalRata2 };
  optimis({
    label: 'Simpan bahan',
    apply: () => {
      const M = cloneM(); const old = M.bahan.find(b => b.ID === id);
      const row = Object.assign({}, old || {}, bahan, { HargaModalRata2: isNew ? num(E.HargaModalRata2) : num(old.HargaModalRata2) / f, BatasMenipis: E.BatasMenipis === '' ? '' : num(E.BatasMenipis) * (f !== 1 ? f : 1) });
      delete row.Stok;
      M.bahan = old ? M.bahan.map(b => b.ID === id ? row : b) : M.bahan.concat([row]);
      if (f !== 1) ['takaran', 'resep'].forEach(k => { M[k] = M[k].map(r => r.IDBahan === id && num(r.CupPerSatuan) > 0 ? Object.assign({}, r, { CupPerSatuan: num(r.CupPerSatuan) / f }) : r); });
      setMasterLocal(M);
      const st = (S.live.stok || (S.live.stok = []));
      const s = st.find(x => x.ID === id);
      if (s) Object.assign(s, { Nama: row.Nama, Kategori: row.Kategori, SatuanStok: row.SatuanStok, Stok: num(s.Stok) * f, HargaModalRata2: row.HargaModalRata2, BatasMenipis: row.BatasMenipis, BolehDibeliKaryawan: row.BolehDibeliKaryawan });
      else if (row.Aktif) st.push({ ID: id, Nama: row.Nama, Kategori: row.Kategori, Stok: num(E.Stok), SatuanStok: row.SatuanStok, BatasMenipis: row.BatasMenipis, StatusStok: statusStokC(num(E.Stok), row.BatasMenipis), RataHarian: 0, HabisDalam: null, PakaiHariIni: 0, BolehDibeliKaryawan: row.BolehDibeliKaryawan, HargaModalRata2: row.HargaModalRata2, Nilai: Math.round(num(E.Stok) * row.HargaModalRata2) });
      saveLocal(); closeSheet('bh');
    },
    call: () => api('bahan.simpan', { bahan }),
    ok: r => { setMasterServer(r.master); S.live.stok = r.stok; saveLocal(); toast(isNew ? 'Bahan baru tersimpan.' : 'Bahan tersimpan.' + (r.konversi && r.konversi !== 1 ? ' Stok & takaran sudah dikonversi ke satuan baru.' : '')); }
  });
};
/** Tempat bahan masih dipakai (sama dengan pemeriksaan di server). */
function bahanDipakaiC(id) {
  const M = M_(); const s = ST_(); const out = [];
  if ((M.takaran || []).some(t => t.IDBahan === id)) out.push('Konversi biaya per cup');
  (M.ukuran || []).forEach(x => { if (x.IDBahanCup === id) out.push('gelas ukuran ' + x.Nama); });
  (s.JENIS_TEH || []).forEach(j => { if (j.idBahan === id) out.push('biang teh ' + j.nama); });
  if (s.BAHAN_KRESEK_ID === id) out.push('kresek di Kasir (Pengaturan)');
  const rm = {}; (M.resep || []).forEach(r => { if (r.IDBahan === id && num(r.CupPerSatuan) > 0) rm[r.IDMenu] = 1; });
  const menus = (M.menu || []).filter(m => m.Perasa1 === id || m.Perasa2 === id || rm[m.ID]).map(m => m.NamaMenu);
  if (menus.length) out.push(menus.length + ' menu (' + menus.slice(0, 3).join(', ') + (menus.length > 3 ? ', …' : '') + ')');
  return out;
}
ACT.bhDel = async () => {
  const E = S.bh; if (!E || !E.ID) return; const id = E.ID; const nama = E.Nama;
  const dipakai = bahanDipakaiC(id);
  if (dipakai.length) return confirmBox({ title: 'Bahan belum bisa dihapus', text: `<b>${esc(nama)}</b> masih dipakai di: ${dipakai.map(esc).join('; ')}.<br><br>Lepaskan dulu dari tempat tersebut, lalu hapus. Bila hanya ingin menyembunyikan, hilangkan centang <b>Bahan aktif</b>.`, ok: 'Mengerti', cancel: 'Tutup' });
  const st = ((S.live && S.live.stok) || []).find(s => s.ID === id);
  if (!await confirmBox({ title: 'Hapus bahan?', text: `<b>${esc(nama)}</b> akan hilang dari daftar bahan, stok, dan pembelian${st && st.Stok > 0 ? ` (sisa stok <b>${fmtN(st.Stok)} ${esc(E.SatuanStok)}</b> ikut dihapus dari daftar)` : ''}. Riwayat pembelian & laporan tetap tersimpan.`, ok: 'Hapus Bahan', danger: true })) return;
  optimis({
    label: 'Hapus bahan',
    apply: () => { const M = cloneM(); M.bahan = M.bahan.filter(b => b.ID !== id); setMasterLocal(M); if (S.live) S.live.stok = (S.live.stok || []).filter(s => s.ID !== id); saveLocal(); closeSheet('bh'); },
    call: () => api('bahan.hapus', { id }),
    ok: r => { setMasterServer(r.master); S.live.stok = r.stok; saveLocal(); toast(`Bahan "${nama}" dihapus.`); }
  });
};

/* ======================== PEMBELIAN STOK, OPNAME, BIAYA ======================== */
PAGES.pembelian = (p) => {
  const tab = S.ui.pbTab || 'Pembelian Stok';
  if (p && p.bahan) { const PB0 = pbState(); if (!PB0.items.some(x => x.id === p.bahan)) { if (PB0.items.length === 1 && !PB0.items[0].id) PB0.items[0].id = p.bahan; else PB0.items.push(pbNew(p.bahan)); } delete p.bahan; S.ui.pbTab = 'Pembelian Stok'; }
  const head = `<div class="tabs mb-24">${['Pembelian Stok', 'Stok Opname', 'Biaya Operasional'].map(t => `<button class="${(S.ui.pbTab || 'Pembelian Stok') === t ? 'on' : ''}" data-act="pbTab" data-v="${t}">${t}</button>`).join('')}</div>`;
  if ((S.ui.pbTab || tab) === 'Stok Opname') return ownerWrap(head + opnameHtml());
  if ((S.ui.pbTab || tab) === 'Biaya Operasional') return ownerWrap(head + biayaHtml());
  const PB = pbState(); const sumber = S.ui.pbSumber || 'Kas Gerai';
  const R = cached('riwayatBeli', () => api('stok.riwayat', {}), 120000);
  const rows = (S.pbPending || []).concat(R || []);
  const ada = new Set(PB.items.map(x => x.id));
  const tipis = stokView().filter(s => s.StatusStok !== 'Aman' && !ada.has(s.ID) && bahanById(s.ID));
  const tot = pbTotal();
  return ownerWrap(head + `<div class="g2 lr-grid" style="align-items:start"><div class="cd cd-lg"><div class="d-flex align-items-center justify-content-between gap-10 mb-16"><h2 class="cd-t" style="font-size:20px">Catat Pembelian Stok</h2><span class="bdg sm bdg-ok">${I('check', 'ic-16')} Langsung masuk stok</span></div>
      ${tipis.length ? `<div class="mb-12"><div class="cap mb-6">Tambah cepat (stok menipis/habis):</div><div class="chips wrapx">${tipis.slice(0, 8).map(s => `<button type="button" class="chip sm sand" data-act="pbQuick" data-id="${s.ID}">${I('plus', 'ic-16')} ${esc(s.Nama)}</button>`).join('')}</div></div>` : ''}
      <div id="pbItems">${PB.items.map(pbRowHtml).join('')}</div>
      <button type="button" class="bt bt-out bt-blk mb-16" data-act="pbAdd">${I('plus')} Tambah item</button>
      <div class="cd cd-sand mb-16 d-flex justify-content-between align-items-center"><span class="fw-6">Total <span id="pbN">${tot.n} item</span></span><b class="fs-20" id="pbTot">${rp(tot.h)}</b></div>
      <div class="lbl">Sumber Dana</div><div class="g2 mb-16" style="gap:12px">${[['Kas Gerai', 'store'], ['Dana Pemilik', 'wallet']].map(([s, ic]) => `<button type="button" class="radio-card ${sumber === s ? 'on' : ''}" data-act="pbSumber" data-v="${s}">${I(ic)} <span class="fw-6">${s}</span></button>`).join('')}</div>
      ${fld('Toko', `<input class="inp" id="pbToko" value="${esc(PB.toko)}" data-inp="pbToko" placeholder="Contoh: Agen Teh Jaya">`)}
      ${fld('Foto nota', uploadBox('pbFoto', 'Klik untuk unggah JPG atau PNG'), { opt: '(opsional, 1 foto untuk semua item)' })}
      <button class="bt bt-pri bt-blk bt-lg" data-act="pbSave" id="pbSaveB">${I('save')} Simpan Pembelian</button></div>
    <div class="cd" style="padding:0;overflow:hidden"><div class="d-flex justify-content-between align-items-center p-4"><h2 class="cd-t" style="font-size:20px">Riwayat Pembelian Stok</h2><span class="cap fs-14">90 hari terakhir</span></div>
      ${R || rows.length ? dataTable('pbR', [{ t: 'Tanggal', v: x => x.Tanggal, f: x => x._pending ? `<span class="bdg sm bdg-info">${I('refresh-cw', 'ic-16')} menyimpan</span>` : tglPendek(x.Tanggal) }, { t: 'Bahan', k: 'Nama', v: x => x.Nama }, { t: 'Jumlah', v: x => x.Qty, f: x => `${fmtN(x.Qty)} ${esc(x.Satuan)}` }, { t: 'Total Harga', r: 1, v: x => x.HargaTotal, f: x => `<b>${rp(x.HargaTotal)}</b>` }, { t: 'Sumber Dana', c: 1, v: x => x.SumberDana, f: x => `<span class="bdg sm ${x.SumberDana === 'Dana Pemilik' ? 'bdg-warn' : ''}">${esc(x.SumberDana)}</span>` }, { t: 'Toko', v: x => x.Toko, f: x => esc(x.Toko || x.Oleh) }], rows, { per: 12, style: 'border:0;border-radius:0;box-shadow:none;border-top:1px solid var(--line)' }) : skel(60, 4)}</div></div>`);
};
/* ---- Pembelian multi-item: state di S.ui agar tetap utuh saat halaman digambar ulang ---- */
const pbNew = id => ({ id: id || '', q: 1, sat: 'beli', h: '' });
const pbState = () => S.ui.pb || (S.ui.pb = { items: [pbNew('')], toko: '' });
function pbCalc(it) {
  const b = bahanById(it.id); const q = pnum(it.q); const h = num(it.h);
  const isi = b ? (it.sat === 'stok' ? q : q * num(b.IsiPerSatuanBeli)) : 0;
  return { b, q, h, isi };
}
const pbTotal = () => { const PB = pbState(); return { n: PB.items.filter(x => x.id).length, h: PB.items.reduce((s, x) => s + num(x.h), 0) }; };
function pbInfo(it) {
  const c = pbCalc(it); if (!c.b) return 'Pilih bahan, isi jumlah dan total harga.';
  let t = `= <b>${fmtN(c.isi)} ${esc(c.b.SatuanStok)}</b> masuk stok`;
  if (c.isi > 0 && c.h > 0) {
    const s = stokView().find(x => x.ID === c.b.ID) || { Stok: 0 }; const lama = Math.max(0, num(s.Stok));
    const avg = lama > 0 ? (lama * num(c.b.HargaModalRata2) + c.h) / (lama + c.isi) : c.h / c.isi;
    t += ` · ${rp(c.h / c.isi)}/${esc(c.b.SatuanStok)} · modal rata-rata <b class="t-pri">${rp(avg)}</b> <span class="muted">(sebelumnya ${rp(c.b.HargaModalRata2)})</span>`;
  }
  return t;
}
function pbRowHtml(it, i) {
  const B = (M_().bahan || []).filter(b => b.Aktif); const b = bahanById(it.id); const n = pbState().items.length;
  return `<div class="pb-item"><div class="d-flex gap-10 align-items-center"><span class="kv-no sm">${i + 1}</span><select class="sel flex-1" id="pbB${i}" data-chg="pbB" data-i="${i}" aria-label="Bahan item ${i + 1}"><option value="">— Pilih bahan —</option>${B.map(x => `<option value="${x.ID}" ${x.ID === it.id ? 'selected' : ''}>${esc(x.Nama)}</option>`).join('')}</select>${n > 1 ? `<button type="button" class="bt bt-gh bt-ic bt-sm" data-act="pbDel" data-i="${i}" aria-label="Hapus item ${i + 1}" style="color:var(--danger)">${I('trash-2')}</button>` : ''}</div>
    <div class="pb-grid mt-10"><div class="d-flex gap-6"><input class="inp num" style="width:84px" inputmode="decimal" id="pbQ${i}" value="${esc(it.q)}" data-inp="pbQ" data-i="${i}" aria-label="Jumlah item ${i + 1}"><select class="sel" style="width:auto;min-width:100px" data-chg="pbS" data-i="${i}" aria-label="Satuan item ${i + 1}" ${b ? '' : 'disabled'}><option value="beli" ${it.sat === 'beli' ? 'selected' : ''}>${esc(b ? b.SatuanBeli : 'satuan')}</option>${b ? `<option value="stok" ${it.sat === 'stok' ? 'selected' : ''}>${esc(b.SatuanStok)}</option>` : ''}</select></div>
      ${rpInput('pbH' + i, it.h, `data-inp="pbH" data-i="${i}" placeholder="Total harga" aria-label="Total harga item ${i + 1}"`)}</div>
    <div class="cap mt-6" id="pbInfo${i}">${pbInfo(it)}</div></div>`;
}
const pbUpd = i => { const PB = pbState(); if (i !== undefined) { const e = $('#pbInfo' + i); if (e) e.innerHTML = pbInfo(PB.items[i]); } const t = pbTotal(); const a = $('#pbTot'), n = $('#pbN'); if (a) a.textContent = rp(t.h); if (n) n.textContent = t.n + ' item'; };
ACT.pbTab = el => { S.ui.pbTab = el.dataset.v; render('pembelian'); };
INP.pbB = t => { const it = pbState().items[num(t.dataset.i)]; it.id = t.value; it.sat = 'beli'; render('pembelian'); const q = $('#pbQ' + t.dataset.i); if (q && t.value) q.focus(); };
INP.pbS = t => { pbState().items[num(t.dataset.i)].sat = t.value; pbUpd(num(t.dataset.i)); };
INP.pbQ = t => { pbState().items[num(t.dataset.i)].q = t.value; pbUpd(num(t.dataset.i)); };
INP.pbH = t => { pbState().items[num(t.dataset.i)].h = parseRp(t.value) || ''; pbUpd(num(t.dataset.i)); };
INP.pbToko = t => { pbState().toko = t.value; };
ACT.pbAdd = () => { const PB = pbState(); PB.items.push(pbNew('')); render('pembelian'); const s = $('#pbB' + (PB.items.length - 1)); if (s) { s.scrollIntoView({ block: 'center' }); s.focus(); } };
ACT.pbQuick = el => { const PB = pbState(); if (PB.items.length === 1 && !PB.items[0].id) PB.items[0].id = el.dataset.id; else PB.items.push(pbNew(el.dataset.id)); render('pembelian'); const q = $('#pbQ' + (PB.items.findIndex(x => x.id === el.dataset.id))); if (q) q.focus(); };
ACT.pbDel = el => { const PB = pbState(); PB.items.splice(num(el.dataset.i), 1); if (!PB.items.length) PB.items.push(pbNew('')); render('pembelian'); };
ACT.pbSumber = el => { S.ui.pbSumber = el.dataset.v; $$('[data-act=pbSumber]').forEach(b => b.classList.toggle('on', b === el)); };
const pbErr = (id, msg) => { fieldErr(id, msg); toast(msg, 'err'); return false; };
ACT.pbSave = () => {
  const PB = pbState(); const list = PB.items.filter(x => x.id || num(x.h) > 0);
  if (!list.length) return pbErr('pbB0', 'Pilih minimal satu bahan.');
  for (let i = 0; i < PB.items.length; i++) {
    const it = PB.items[i]; if (!it.id && !(num(it.h) > 0)) continue; const c = pbCalc(it);
    if (!c.b) return pbErr('pbB' + i, 'Pilih bahan untuk item ' + (i + 1) + '.');
    if (!(c.q > 0)) return pbErr('pbQ' + i, 'Jumlah item ' + (i + 1) + ' harus lebih dari 0.');
    if (!(c.h > 0)) return pbErr('pbH' + i, 'Isi total harga ' + c.b.Nama + '.');
  }
  const sumber = S.ui.pbSumber || 'Kas Gerai'; const total = list.reduce((s, x) => s + num(x.h), 0);
  if (sumber === 'Kas Gerai') {
    if (!kasBuka()) return toast('Sumber Kas Gerai butuh kas yang sedang Buka. Pilih Dana Pemilik.', 'err');
    const kv = kasView(); if (kv && total > num(kv.KasAkhirSistem)) return toast(`Saldo kas laci tidak cukup (${rp(kv.KasAkhirSistem)}). Pilih Dana Pemilik.`, 'err', 6000);
  }
  const items = list.map(x => ({ idBahan: x.id, qty: pnum(x.q), satuan: x.sat, harga: num(x.h) }));
  const foto = UPLOADS.pbFoto || ''; const toko = PB.toko || ''; const simpanan = JSON.parse(JSON.stringify(PB));
  const td = todayStr(); const jam = new Date().toTimeString().slice(0, 5); const g = Date.now();
  optimis({
    label: 'Pembelian stok',
    apply: () => {
      // stok & harga modal rata-rata langsung diperbarui di HP
      const M = cloneM(); const agg = {};
      list.forEach(x => { const c = pbCalc(x); const a = agg[x.id] || (agg[x.id] = { isi: 0, h: 0 }); a.isi += c.isi; a.h += c.h; });
      Object.keys(agg).forEach(id => {
        const s = ((S.live && S.live.stok) || []).find(z => z.ID === id); const b = M.bahan.find(z => z.ID === id); if (!b) return;
        const lama = s ? Math.max(0, num(s.Stok)) : 0; const avg = lama > 0 ? (lama * num(b.HargaModalRata2) + agg[id].h) / (lama + agg[id].isi) : agg[id].h / agg[id].isi;
        b.HargaModalRata2 = avg;
        if (s) { s.Stok = num(s.Stok) + agg[id].isi; s.HargaModalRata2 = avg; s.StatusStok = statusStokC(s.Stok, s.BatasMenipis); s.Nilai = Math.round(s.Stok * avg); }
      });
      setMasterLocal(M);
      if (sumber === 'Kas Gerai' && kasRow()) { const k = S.live.kas.row; k.BelanjaDariKas = num(k.BelanjaDariKas) + total; k.KasAkhirSistem = num(k.KasAkhirSistem) - total; }
      S.pbPending = list.map(x => { const c = pbCalc(x); return { _pending: true, _g: g, Tanggal: td, Jam: jam, Nama: c.b.Nama, Qty: c.q, Satuan: x.sat === 'stok' ? c.b.SatuanStok : c.b.SatuanBeli, HargaTotal: c.h, SumberDana: sumber, Toko: toko }; }).concat(S.pbPending || []);
      S.ui.pb = null; delete UPLOADS.pbFoto; saveLocal(); render('pembelian'); window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    call: () => api('stok.beli', { items, sumber, toko, foto }),
    ok: r => {
      S.pbPending = (S.pbPending || []).filter(x => x._g !== g);
      S.live.stok = r.stok; S.cache.riwayatBeli = { t: Date.now(), data: r.riwayat }; pcSave(); setMasterServer(r.master); saveLocal();
      refresh({ silent: true }); toast(`Pembelian tersimpan: ${r.jumlah} item, ${rp(r.total)}. Stok sudah bertambah.`);
    },
    rollback: () => { S.pbPending = (S.pbPending || []).filter(x => x._g !== g); S.ui.pb = simpanan; if (foto) UPLOADS.pbFoto = foto; }
  });
};
function opnameHtml() {
  const st = stokView(); const v = S.ui.opV || (S.ui.opV = {});
  return `<div class="banner sand mb-16">${I('info', 'ic-24 t-pri')}<span>Isi stok fisik hasil hitung. Bahan yang dikosongkan tidak diubah. Selisih dicatat ke Laporan Stok dan stok sistem disesuaikan.</span></div>
    <div class="tbl-wrap"><table class="tbl"><thead><tr><th>Bahan</th><th class="r">Stok sistem</th><th style="width:180px">Stok fisik</th><th class="r">Selisih</th><th class="r">Nilai selisih</th></tr></thead><tbody>${st.map(s => { const f = v[s.ID]; const sel = f === undefined || f === '' ? null : num(f) - s.Stok; return `<tr><td class="fw-6">${esc(s.Nama)}</td><td class="r">${fmtN(s.Stok)} ${esc(s.SatuanStok)}</td><td><input class="inp num" inputmode="decimal" value="${f === undefined ? '' : f}" data-inp="opIn" data-id="${s.ID}" placeholder="—" aria-label="Stok fisik ${esc(s.Nama)}"></td><td class="r ${sel < 0 ? 't-dan' : ''}" id="opS${s.ID}">${sel === null ? '—' : fmtN(sel)}</td><td class="r" id="opN${s.ID}">${sel === null ? '—' : rp(sel * num(s.HargaModalRata2))}</td></tr>`; }).join('')}</tbody></table></div>
    <div class="d-flex justify-content-end mt-16"><button class="bt bt-pri bt-lg" data-act="opSave">${I('clipboard-check')} Simpan Stok Opname</button></div>`;
}
INP.opIn = t => { const v = S.ui.opV; v[t.dataset.id] = t.value.trim() === '' ? '' : String(t.value).replace(',', '.'); const s = stokView().find(x => x.ID === t.dataset.id); const sel = v[t.dataset.id] === '' ? null : num(v[t.dataset.id]) - s.Stok; $('#opS' + s.ID).textContent = sel === null ? '—' : fmtN(sel); $('#opS' + s.ID).classList.toggle('t-dan', sel < 0); $('#opN' + s.ID).textContent = sel === null ? '—' : rp(sel * num(s.HargaModalRata2)); };
ACT.opSave = async el => {
  const items = Object.keys(S.ui.opV || {}).filter(k => S.ui.opV[k] !== '').map(k => ({ idBahan: k, fisik: num(S.ui.opV[k]) }));
  if (!items.length) return toast('Isi minimal satu stok fisik.', 'err');
  if (!await confirmBox({ title: 'Simpan stok opname?', text: `${items.length} bahan akan disesuaikan dengan stok fisik.`, ok: 'Simpan' })) return;
  withBtn(el, async () => { const r = await api('stok.opname', { items }); S.live.stok = r.stok; S.ui.opV = {}; saveLocal(); render('pembelian'); toast('Stok opname tersimpan: ' + r.hasil.map(h => `${h.Nama} ${h.Selisih > 0 ? '+' : ''}${fmtN(h.Selisih)}`).join(', '), 'ok', 6000); });
};
function biayaHtml() {
  const L = cached('biaya', () => api('biaya.list', {}), 120000); const kat = ST_().KATEGORI_BIAYA || ['Lainnya']; const sumber = S.ui.boSumber || 'Dana Pemilik';
  return `<div class="g2" style="align-items:start"><div class="cd cd-lg"><h2 class="cd-t mb-16" style="font-size:20px">Catat Biaya Operasional</h2>
    <div class="g2" style="gap:12px">${fld('Tanggal', `<input class="inp" type="date" id="boTgl" value="${todayStr()}">`)}${fld('Kategori', `<select class="sel" id="boKat">${kat.map(k => `<option>${esc(k)}</option>`).join('')}</select>`)}</div>
    ${fld('Jumlah', rpInput('boJml', ''), { for: 'boJml', req: true })}
    <div class="lbl">Sumber Dana</div><div class="g2 mb-16" style="gap:12px">${['Kas Gerai', 'Dana Pemilik'].map(s => `<button type="button" class="radio-card ${sumber === s ? 'on' : ''}" data-act="boSumber" data-v="${s}"><span class="fw-6">${s}</span></button>`).join('')}</div>
    ${fld('Keterangan', `<input class="inp" id="boKet" placeholder="Contoh: Listrik bulan Desember">`)}${fld('Foto nota', uploadBox('boFoto'), { opt: '(opsional)' })}
    <button class="bt bt-pri bt-blk bt-lg" data-act="boSave">Simpan Biaya</button></div>
    <div>${L ? dataTable('bo', [{ t: 'Tanggal', v: x => x.Tanggal, f: x => tglPendek(x.Tanggal) }, { t: 'Kategori', k: 'Kategori', v: x => x.Kategori }, { t: 'Keterangan', k: 'Keterangan', v: x => x.Keterangan }, { t: 'Sumber', k: 'SumberDana', v: x => x.SumberDana }, { t: 'Jumlah', r: 1, v: x => x.Jumlah, f: x => `<b>${rp(x.Jumlah)}</b>` }], L, { per: 15 }) : skel(60, 5)}</div></div>`;
}
ACT.boSumber = el => { S.ui.boSumber = el.dataset.v; $$('[data-act=boSumber]').forEach(b => b.classList.toggle('on', b === el)); };
ACT.boSave = el => {
  const j = getRp('boJml'); if (j <= 0) return fieldErr('boJml', 'Jumlah harus lebih dari 0.');
  withBtn(el, async () => { const L = await api('biaya.simpan', { tanggal: $('#boTgl').value, kategori: $('#boKat').value, jumlah: j, sumber: S.ui.boSumber || 'Dana Pemilik', keterangan: $('#boKet').value, foto: UPLOADS.boFoto || '' }); delete UPLOADS.boFoto; S.cache.biaya = { t: Date.now(), data: L }; refresh({ silent: true }); render('pembelian'); toast('Biaya tersimpan.'); });
};

/* ======================== PROMO ======================== */
PAGES.promo = () => {
  const P = M_().promo || []; const D = cached('promoCup', () => api('lap.diskon', { dari: addDays(todayStr(), -60), sampai: todayStr() }), 300000);
  const cup = {}; (D && D.promo || []).forEach(x => { cup[x.ID] = x.Cup; });
  const hariTxt = h => { const a = String(h || '').split(',').filter(Boolean).map(Number); if (!a.length) return 'Semua Hari'; const n = a.map(i => HARI[i]); return a.length >= 2 && a.join() === [1, 2, 3, 4, 5].join() ? 'Sen–Jum' : a.join() === [1, 2, 3, 4, 5, 6].join() ? 'Sen–Sab' : n.join(', '); };
  const berlaku = p => { const m = String(p.MenuBerlaku || '').split(',').filter(Boolean).map(id => (S.X.menu[id] || {}).NamaMenu || id); const u = String(p.UkuranBerlaku || '').split(',').filter(Boolean).map(id => (ukById(id) || {}).Nama || id); return (m.length ? m.join(', ') : 'Semua Menu') + (u.length ? ` (${u.join(', ')})` : ''); };
  const jCls = j => ({ 'Potongan Rp': 'bdg-ok', 'Potongan %': 'bdg-ok', 'Beli X Gratis Y': 'bdg-warn', 'Harga Spesial': 'bdg-warn' }[j]);
  return ownerWrap(`<div class="cd cd-lg mb-20"><div class="d-flex flex-wrap align-items-center gap-10 fs-18">${I('sliders-horizontal', 'ic-24 t-pri')} Batas diskon manual karyawan: maks
      <div class="inp-g has-suf" style="width:110px"><input class="inp num" id="bdPct" inputmode="numeric" value="${num(ST_().DISKON_MAKS_PERSEN)}"><span class="suf">%</span></div> atau <div style="width:150px">${rpInput('bdRp', num(ST_().DISKON_MAKS_RP))}</div> per nota
      <button class="bt bt-sec" data-act="bdSave">Simpan Batas</button></div><div class="cap mt-6">Diterapkan yang lebih kecil. Isi 0 pada keduanya agar karyawan tidak bisa memberi diskon manual.</div></div>
    <div class="d-flex justify-content-end mb-12 only-m"><button class="bt bt-pri" data-act="promoEdit" data-id="">${I('plus')} Buat Promo</button></div>
    ${dataTable('promo', [{ t: 'Nama Promo', v: p => p.Nama, f: p => `<span class="fw-6">${esc(p.Nama)}</span>` }, { t: 'Jenis', v: p => p.Jenis, f: p => `<span class="bdg sm ${jCls(p.Jenis)}">${esc(p.Jenis)}</span>` }, { t: 'Periode', v: p => p.TglMulai, f: p => `${p.TglMulai ? tglPendek(p.TglMulai) : '—'}–<br>${p.TglSelesai ? tglPendek(p.TglSelesai) : '—'}` }, { t: 'Hari & Jam', nosort: 1, f: p => `${hariTxt(p.Hari)},<br>${esc(p.JamMulai || '00:00')}–${esc(p.JamSelesai || '24:00')}` }, { t: 'Berlaku Untuk', nosort: 1, f: p => esc(berlaku(p)) }, { t: 'Cup Terjual', r: 1, v: p => cup[p.ID] || 0, f: p => D ? (cup[p.ID] || 0) : '…' }, { t: 'Aktif', c: 1, v: p => p.Aktif, f: p => `<label class="tgl" data-stop="1"><input type="checkbox" data-chg="prAktif" data-id="${p.ID}" ${p.Aktif ? 'checked' : ''} aria-label="Aktifkan promo"><span></span></label>` }], P,
      { rowAttr: p => `data-act="promoEdit" data-id="${p.ID}" style="cursor:pointer" class="${S.pr && S.pr.ID === p.ID ? 'sel' : ''}"` })}`);
};
ACT.bdSave = el => withBtn(el, async () => { const r = await api('promo.simpan', { batas: { persen: num($('#bdPct').value), rp: getRp('bdRp') } }); setMaster(r.master); ls.set(K_MASTER, r.master); toast('Batas diskon tersimpan.'); });
INP.prAktif = (t) => withBtn(null, async () => { const p = Object.assign({}, M_().promo.find(x => x.ID === t.dataset.id)); p.Aktif = t.checked; p.MenuBerlaku = String(p.MenuBerlaku).split(',').filter(Boolean); p.UkuranBerlaku = String(p.UkuranBerlaku).split(',').filter(Boolean); p.Hari = String(p.Hari).split(',').filter(Boolean); const r = await api('promo.simpan', { promo: p }); setMaster(r.master); ls.set(K_MASTER, r.master); toast(t.checked ? 'Promo diaktifkan.' : 'Promo dinonaktifkan.'); });
ACT.promoEdit = (el, e) => {
  if (e && e.target.closest('[data-stop]')) return;
  const p = el.dataset.id ? (M_().promo || []).find(x => x.ID === el.dataset.id) : null; const td = todayStr();
  S.pr = p ? Object.assign({}, p, { MenuBerlaku: String(p.MenuBerlaku).split(',').filter(Boolean), UkuranBerlaku: String(p.UkuranBerlaku).split(',').filter(Boolean), Hari: String(p.Hari).split(',').filter(Boolean).map(Number) })
    : { ID: '', Nama: '', Jenis: 'Potongan Rp', Nilai: 1000, BeliX: 2, GratisY: 1, MinBeli: 1, MenuBerlaku: [], UkuranBerlaku: [], TglMulai: td, TglSelesai: addDays(td, 14), Hari: [1, 2, 3, 4, 5], JamMulai: '14:00', JamSelesai: '17:00', Aktif: true };
  openSheet({ id: 'pr', title: p ? 'Edit Promo' : 'Buat Promo Baru', panel: true, body: '<div id="prBody"></div>', foot: `<button class="bt bt-sec" data-act="sheetClose" data-id="pr">Batal</button><button class="bt bt-pri" data-act="prSave">Simpan</button>`, onClose: () => { S.pr = null; if (S.route === 'promo') render('promo'); } });
  prRender(); if (S.route === 'promo') render('promo');
};
function prRender() {
  const E = S.pr; const ms = (M_().menu || []).filter(m => m.Aktif);
  const prevM = S.X.menu[E.MenuBerlaku[0]] || ms.find(m => !E.UkuranBerlaku.length || E.UkuranBerlaku.includes(m.IDUkuran)) || ms[0];
  const d = prevM ? diskonPromo(Object.assign({}, E, { Nilai: num(E.Nilai) }), prevM.HargaJual, E.Jenis === 'Beli X Gratis Y' ? num(E.BeliX) + num(E.GratisY) : 1) : { diskon: 0 };
  $('#prBody').innerHTML = `${fld('Nama Promo', `<input class="inp" id="prNama" value="${esc(E.Nama)}" data-inp="prF" data-k="Nama" placeholder="Contoh: Happy Hour Sore">`, { for: 'prNama', req: true })}
    <div class="lbl">Jenis Promo</div><div class="seg sm lite mb-16">${['Potongan Rp', 'Potongan %', 'Beli X Gratis Y', 'Harga Spesial'].map(j => `<button class="${E.Jenis === j ? 'on' : ''}" data-act="prJenis" data-v="${j}">${j}</button>`).join('')}</div>
    <div class="g2" style="gap:12px">${E.Jenis === 'Beli X Gratis Y' ? fld('Beli (X)', `<input class="inp num" inputmode="numeric" value="${E.BeliX}" data-inp="prN" data-k="BeliX">`) + fld('Gratis (Y)', `<input class="inp num" inputmode="numeric" value="${E.GratisY}" data-inp="prN" data-k="GratisY">`)
      : fld(E.Jenis === 'Potongan %' ? 'Persen Potongan' : E.Jenis === 'Harga Spesial' ? 'Harga Spesial per cup' : 'Nominal Potongan', E.Jenis === 'Potongan %' ? `<div class="inp-g has-suf"><input class="inp num" inputmode="numeric" value="${E.Nilai}" data-inp="prN" data-k="Nilai"><span class="suf">%</span></div>` : rpInput('prNilai', E.Nilai, 'data-inp="prRp" data-k="Nilai"')) +
        fld('Minimal Pembelian', `<div class="inp-g has-suf"><input class="inp num" inputmode="numeric" value="${E.MinBeli}" data-inp="prN" data-k="MinBeli"><span class="suf">Cup</span></div>`)}</div>
    <div class="lbl">Berlaku untuk</div><div class="cd cd-sand mb-16"><div class="cap mb-6">Menu (kosong = semua menu)</div><div class="chips wrapx">${E.MenuBerlaku.map(id => `<span class="chip sm on">${esc((S.X.menu[id] || {}).NamaMenu || id)} <button class="bt-gh" style="border:0;background:none;padding:0;color:inherit" data-act="prMDel" data-id="${id}" aria-label="Hapus">${I('x', 'ic-16')}</button></span>`).join('')}
        <select class="sel" style="width:auto;min-height:36px;padding:4px 36px 4px 12px;font-size:14px;border-radius:99px;background-color:var(--surface)" data-chg="prMAdd"><option value="">+ Tambah Menu</option>${ms.filter(m => !E.MenuBerlaku.includes(m.ID)).map(m => `<option value="${m.ID}">${esc(m.NamaMenu)}</option>`).join('')}</select></div>
      <div class="cap mt-12 mb-6">Ukuran (kosong = semua ukuran)</div><div class="chips wrapx">${(M_().ukuran || []).map(u => `<button class="chip sm ${E.UkuranBerlaku.includes(u.ID) ? 'on' : ''}" data-act="prUk" data-id="${u.ID}">${esc(u.Nama)}</button>`).join('')}</div></div>
    <div class="g2" style="gap:12px">${fld('Tanggal Mulai', `<input class="inp" type="date" value="${E.TglMulai || ''}" data-chg="prF" data-k="TglMulai">`)}${fld('Tanggal Selesai', `<input class="inp" type="date" value="${E.TglSelesai || ''}" data-chg="prF" data-k="TglSelesai">`)}</div>
    <div class="lbl">Hari Berlaku</div><div class="chips wrapx mb-16">${[1, 2, 3, 4, 5, 6, 0].map(h => `<button class="chip sm ${E.Hari.includes(h) ? 'on' : ''}" data-act="prHari" data-v="${h}">${HARI[h]}</button>`).join('')}</div>
    <div class="lbl">Jam Berlaku</div><div class="d-flex align-items-center gap-10 mb-16"><input class="inp" type="time" value="${E.JamMulai || ''}" data-chg="prF" data-k="JamMulai" aria-label="Jam mulai"> – <input class="inp" type="time" value="${E.JamSelesai || ''}" data-chg="prF" data-k="JamSelesai" aria-label="Jam selesai"><label class="tgl ms-2"><input type="checkbox" data-chg="prAktifE" ${E.Aktif ? 'checked' : ''} aria-label="Aktif"><span></span></label><span>Aktif</span></div>
    <div class="cap mb-6">Pratinjau Tampilan Kasir</div>${prevM ? `<div class="cd" style="background:var(--lemon-2);border-color:var(--lemon-line)"><div class="d-flex justify-content-between"><div><span class="bdg bdg-promo">PROMO</span><div class="fs-18 mt-6">${esc(prevM.NamaMenu)}</div>
      <div class="mt-6">${E.Jenis === 'Beli X Gratis Y' ? `<b class="t-pri fs-18">Beli ${E.BeliX} gratis ${E.GratisY}</b>` : `<s class="muted">${rp(prevM.HargaJual)}</s> → <b class="t-pri ff-h" style="font-size:22px">${rp(prevM.HargaJual - d.diskon)}</b>`}</div></div>${I('tag', 'ic-28 t-warn')}</div></div>` : ''}`;
}
INP.prF = t => { S.pr[t.dataset.k] = t.value; if (t.dataset.k !== 'Nama') prRender(); };
INP.prN = t => { S.pr[t.dataset.k] = num(t.value); prRenderSoft(); };
INP.prRp = t => { S.pr[t.dataset.k] = parseRp(t.value); prRenderSoft(); };
const prRenderSoft = debounce(() => { const a = document.activeElement; const k = a && a.dataset.k; prRender(); if (k) { const n = $(`#prBody [data-k="${k}"]`); if (n) { n.focus(); n.setSelectionRange(n.value.length, n.value.length); } } }, 400);
INP.prAktifE = t => { S.pr.Aktif = t.checked; };
ACT.prJenis = el => { S.pr.Jenis = el.dataset.v; if (S.pr.Jenis === 'Potongan %' && S.pr.Nilai > 100) S.pr.Nilai = 10; if (S.pr.Jenis === 'Harga Spesial' && S.pr.Nilai < 1000) S.pr.Nilai = 4000; prRender(); };
INP.prMAdd = t => { if (t.value) { S.pr.MenuBerlaku.push(t.value); prRender(); } };
ACT.prMDel = el => { S.pr.MenuBerlaku = S.pr.MenuBerlaku.filter(x => x !== el.dataset.id); prRender(); };
ACT.prUk = el => { const a = S.pr.UkuranBerlaku; const i = a.indexOf(el.dataset.id); if (i >= 0) a.splice(i, 1); else a.push(el.dataset.id); prRender(); };
ACT.prHari = el => { const a = S.pr.Hari; const v = num(el.dataset.v); const i = a.indexOf(v); if (i >= 0) a.splice(i, 1); else a.push(v); prRender(); };
ACT.prSave = el => {
  const E = S.pr; E.Nama = ($('#prNama') || {}).value || E.Nama;
  if (!String(E.Nama).trim()) return fieldErr('prNama', 'Nama promo wajib diisi.');
  if (E.TglMulai && E.TglSelesai && E.TglSelesai < E.TglMulai) return toast('Tanggal selesai sebelum tanggal mulai.', 'err');
  if (E.JamMulai && E.JamSelesai && E.JamSelesai <= E.JamMulai) return toast('Jam selesai harus setelah jam mulai.', 'err');
  withBtn(el, async () => { const r = await api('promo.simpan', { promo: E }); setMaster(r.master); ls.set(K_MASTER, r.master); closeSheet('pr'); toast('Promo tersimpan. Berlaku otomatis di Kasir.'); });
};

/* ======================== KARYAWAN & GAJI ======================== */
PAGES.karyawan = () => {
  const tab = S.ui.kyTab || 'Karyawan'; const per = S.ui.kyPer || todayStr().slice(0, 7);
  const D = cached('ky|' + per, () => api('karyawan.data', { periode: per }), 60000);
  const head = `<div class="tabs mb-24">${['Karyawan', 'Absensi', 'Proses Gaji', 'Kasbon', 'Selisih Kas'].map(t => `<button class="${tab === t ? 'on' : ''}" data-act="kyTab" data-v="${t}">${t}</button>`).join('')}</div>`;
  if (!D) return ownerWrap(head + skel(80, 4));
  const avC = i => ['', 'c2', '', 'c3'][i % 4];
  if (tab === 'Karyawan') return ownerWrap(head + `<div class="d-flex justify-content-end mb-12"><button class="bt bt-pri" data-act="kyEdit" data-id="">${I('user-plus')} Tambah Karyawan</button></div>` + dataTable('ky', [{ t: 'Nama', v: u => u.Nama, f: u => `<div class="d-flex align-items-center gap-12"><span class="avatar sm">${esc(inisial(u.Nama))}</span><span><b>${esc(u.Nama)}</b><br><span class="cap">@${esc(u.Username)}</span></span></div>` }, { t: 'Peran', k: 'Peran', v: u => u.Peran }, { t: 'Jabatan', k: 'Jabatan', v: u => u.Jabatan }, { t: 'No HP', k: 'NoHP', v: u => u.NoHP }, { t: 'Skema', k: 'SkemaGaji', v: u => u.SkemaGaji }, { t: 'Upah', r: 1, v: u => u.NominalUpah, f: u => u.Peran === 'Pemilik' ? '—' : rp(u.NominalUpah) }, { t: 'Status', c: 1, v: u => u.Status, f: u => bdgStatus(u.Status) }, { t: '', nosort: 1, r: 1, f: u => `<button class="bt bt-out bt-xs" data-act="kyEdit" data-id="${u.ID}">${I('pencil', 'ic-16')} Ubah</button> <button class="bt bt-out bt-xs" data-act="kyPin" data-id="${u.ID}">${I('key-round', 'ic-16')} Reset PIN</button>` }], D.users));
  if (tab === 'Absensi') {
    const ks = D.users.filter(u => u.Peran === 'Karyawan'); const hari = {}; D.absensi.forEach(a => { hari[a.IDKaryawan] = (hari[a.IDKaryawan] || 0) + 1; });
    return ownerWrap(head + `<div class="d-flex flex-wrap gap-12 align-items-center mb-16"><div class="tb-pill" style="background:var(--surface);height:46px">${I('calendar', 'ic-18')}<input type="month" value="${per}" data-chg="kyPer" style="border:0;background:transparent;color:var(--text)"></div><span class="flex-1"></span><button class="bt bt-pri" data-act="abKoreksi" data-id="">${I('plus')} Koreksi / Tambah Absen</button></div>
      <div class="g3 mb-20">${ks.map((u, i) => `<div class="cd d-flex align-items-center gap-12"><span class="avatar ${avC(i)}">${esc(inisial(u.Nama))}</span><div class="flex-1"><div class="fw-6">${esc(u.Nama)}</div><div class="cap">${esc(u.Jabatan || '')}</div></div><div class="text-end"><div class="ff-h fs-18">${hari[u.ID] || 0}</div><div class="cap">hari masuk</div></div></div>`).join('')}</div>
      ${dataTable('ab', [{ t: 'Tanggal', v: a => a.Tanggal, f: a => tglPanjang(a.Tanggal) }, { t: 'Karyawan', k: 'Nama', v: a => a.Nama }, { t: 'Masuk', k: 'JamMasuk', v: a => a.JamMasuk }, { t: 'Pulang', v: a => a.JamPulang, f: a => esc(a.JamPulang || '—') }, { t: '', nosort: 1, r: 1, f: a => `<button class="bt bt-out bt-xs" data-act="abKoreksi" data-id="${a.ID}">${I('pencil', 'ic-16')} Koreksi</button>` }], D.absensi, { sort: 0, dir: -1 })}`);
  }
  if (tab === 'Proses Gaji') return ownerWrap(head + gajiHtml(per));
  if (tab === 'Kasbon') return ownerWrap(head + `<div class="d-flex justify-content-end mb-12"><button class="bt bt-pri" data-act="kbBeri">${I('hand-coins')} Beri Kasbon</button></div>` + dataTable('kbl', [{ t: 'Tanggal', v: k => k.TglAjukan, f: k => tglPendek(k.TglAjukan) }, { t: 'Karyawan', k: 'NamaKaryawan', v: k => k.NamaKaryawan }, { t: 'Alasan', k: 'Alasan', v: k => k.Alasan }, { t: 'Sumber', k: 'Sumber', v: k => k.Sumber }, { t: 'Jumlah', r: 1, v: k => k.Jumlah, f: k => rp(k.Jumlah) }, { t: 'Cicilan', r: 1, v: k => k.CicilanPerGajian, f: k => k.CicilanPerGajian ? rp(k.CicilanPerGajian) : 'Lunas sekaligus' }, { t: 'Sisa', r: 1, v: k => k.Sisa, f: k => `<b class="${k.Sisa ? 't-dan' : ''}">${rp(k.Sisa)}</b>` }, { t: 'Status', c: 1, v: k => k.Status, f: k => bdgStatus(k.Status) }], D.kasbon));
  return ownerWrap(head + `<div class="banner sand mb-16">${I('info', 'ic-24 t-pri')}<span>Selisih minus dibagi ke karyawan yang absen (atau penutup kas, sesuai Pengaturan). Pilih <b>Potong Gaji</b> agar masuk potongan pada proses gaji berikutnya. Kelebihan kas tetap tercatat tetapi tidak menambah gaji.</span></div>` +
    dataTable('sel', [{ t: 'Tanggal', v: s => s.Tanggal, f: s => tglPendek(s.Tanggal) }, { t: 'Karyawan', k: 'Nama', v: s => s.Nama }, { t: 'Porsi', r: 1, v: s => s.Porsi, f: s => `<b class="${s.Porsi < 0 ? 't-dan' : 't-up'}">${s.Porsi > 0 ? '+' : ''}${rp(s.Porsi)}</b>` }, { t: 'Keputusan', c: 1, v: s => s.Keputusan, f: s => bdgStatus(s.Keputusan) + (s.PeriodeGaji ? `<br><span class="cap">dipotong ${esc(s.PeriodeGaji)}</span>` : '') }, { t: '', nosort: 1, r: 1, f: s => s.PeriodeGaji || s.Porsi >= 0 ? '' : `<button class="bt bt-out bt-xs" data-act="slPut" data-id="${s.ID}" data-v="Potong Gaji">Potong Gaji</button> <button class="bt bt-gh bt-xs" data-act="slPut" data-id="${s.ID}" data-v="Abaikan">Abaikan</button>` }], D.selisih));
};
ACT.kyTab = el => { S.ui.kyTab = el.dataset.v; render('karyawan'); };
INP.kyPer = t => { S.ui.kyPer = t.value; render('karyawan'); };
function gajiHtml(per) {
  const G = cached('gaji|' + per, () => api('gaji.hitung', { periode: per }), 60000); const s = ST_(); const pot = S.ui.gjPot || (S.ui.gjPot = {}); const sumber = S.ui.gjSumber || 'Kas Gerai';
  const rows = G ? G.rows.map(r => { const o = Object.assign({}, r); if (!o.SudahDibayar) { o.PotonganLain = num(pot[r.IDKaryawan]); o.Total = o.Upah + o.Bonus - o.PotonganKasbon - o.PotonganSelisih - o.PotonganLain; } return o; }) : [];
  const unpaid = rows.filter(r => !r.SudahDibayar);
  return `<div class="cd cd-lg mb-20"><div class="d-flex align-items-center gap-10 mb-16">${I('badge-dollar-sign', 'ic-24 t-pri')}<h2 class="cd-t" style="font-size:20px">Aturan Bonus Penjualan</h2></div>
      <div class="d-flex flex-wrap gap-20 align-items-center">
        <label class="chk"><input type="radio" name="bm" data-chg="bnMode" value="per_cup" ${s.BONUS_MODE !== 'tetap' ? 'checked' : ''}> Rp</label><div style="width:110px">${rpInput('bnRp', s.BONUS_RP_PER_CUP)}</div><span>per cup di atas target</span><div class="inp-g has-suf" style="width:150px"><input class="inp num" id="bnTarget" inputmode="numeric" value="${s.BONUS_TARGET_CUP}"><span class="suf">cup/hari</span></div>
        <span class="cap">atau</span><label class="chk"><input type="radio" name="bm" data-chg="bnMode" value="tetap" ${s.BONUS_MODE === 'tetap' ? 'checked' : ''}> Bonus tetap</label><div style="width:130px">${rpInput('bnTetap', s.BONUS_TETAP)}</div>
        <span style="width:1px;height:36px;background:var(--line)"></span>
        <label class="chk"><input type="radio" name="bb" value="rata" data-chg="bnBagi" ${s.BONUS_BAGI !== 'per_karyawan' ? 'checked' : ''}> Dibagi rata ke karyawan bertugas</label><label class="chk"><input type="radio" name="bb" value="per_karyawan" data-chg="bnBagi" ${s.BONUS_BAGI === 'per_karyawan' ? 'checked' : ''}> Per karyawan (nota yang diinput)</label>
        <button class="bt bt-sec ms-auto" data-act="bnSave">Simpan Aturan</button></div></div>
    <div class="cd mb-20 d-flex flex-wrap align-items-center gap-16"><span>Periode:</span><div class="tb-pill" style="background:var(--sand);height:46px"><input type="month" value="${per}" data-chg="kyPer" style="border:0;background:transparent;color:var(--text)" aria-label="Periode gaji"></div>
      <span style="width:1px;height:36px;background:var(--line)"></span><span>Sumber Dana:</span>${['Kas Gerai', 'Dana Pemilik'].map(x => `<label class="chk"><input type="radio" name="gjs" data-chg="gjSumber" value="${x}" ${sumber === x ? 'checked' : ''}> ${x}</label>`).join('')}
      <button class="bt bt-pri ms-auto" data-act="gjBayar" ${unpaid.length ? '' : 'disabled'}>${I('banknote')} Bayar & Terbitkan Slip</button></div>
    ${!G ? skel(80, 4) : `<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Karyawan</th><th class="r">Hari Kerja</th><th class="r">Upah</th><th class="r">Bonus</th><th class="r">Cicilan Kasbon</th><th class="r">Potongan Selisih</th><th class="c">Potongan Lain</th><th class="r">Diterima</th><th></th></tr></thead>
      <tbody>${rows.map((r, i) => `<tr><td><div class="d-flex align-items-center gap-12"><span class="avatar sm ${['', 'c2', '', 'c3'][i % 4]}">${esc(inisial(r.Nama))}</span><span><b>${esc(r.Nama)}</b><br><span class="cap">${esc(r.Jabatan)} · ${esc(r.Skema)}</span></span></div></td><td class="r">${r.HariKerja} hari</td><td class="r">${rp(r.Upah)}</td><td class="r t-up">+${rp(r.Bonus)}</td><td class="r ${r.PotonganKasbon ? 't-dan' : ''}">${r.PotonganKasbon ? '−' + rp(r.PotonganKasbon) : 'Rp0'}</td><td class="r ${r.PotonganSelisih ? 't-dan' : ''}">${r.PotonganSelisih ? '−' + rp(r.PotonganSelisih) : 'Rp0'}</td>
        <td class="c">${r.SudahDibayar ? rp(r.PotonganLain) : `<div style="width:130px;margin:auto">${rpInput('gp' + r.IDKaryawan, pot[r.IDKaryawan] || 0, `data-inp="gjPot" data-id="${r.IDKaryawan}"`)}</div>`}</td><td class="r"><b class="t-pri fs-15" id="gjT${r.IDKaryawan}">${rp(r.Total)}</b></td><td class="r">${r.SudahDibayar ? `<button class="bt bt-out bt-xs" data-act="slipLihat" data-id="${r.IDGaji}">${I('file-text', 'ic-16')} Slip</button>` : '<span class="bdg sm bdg-warn">Belum</span>'}</td></tr>`).join('') || `<tr><td colspan="9">${emptyState('users', 'Belum ada karyawan')}</td></tr>`}</tbody></table>
      <div class="tbl-foot" style="background:var(--sand)"><span></span><span class="fs-18">Total Penggajian (${rows.length} Karyawan) <b class="ff-h t-pri ms-3 num" style="font-size:24px" id="gjTot">${rp(sum(rows, r => r.Total))}</b></span></div></div>`}`;
}
INP.gjPot = t => { S.ui.gjPot[t.dataset.id] = parseRp(t.value); const per = S.ui.kyPer || todayStr().slice(0, 7); const G = S.cache['gaji|' + per].data; let tot = 0; G.rows.forEach(r => { const pl = r.SudahDibayar ? r.PotonganLain : num(S.ui.gjPot[r.IDKaryawan]); const T = r.Upah + r.Bonus - r.PotonganKasbon - r.PotonganSelisih - pl; tot += T; const e = $('#gjT' + r.IDKaryawan); if (e) e.textContent = rp(T); }); $('#gjTot').textContent = rp(tot); };
INP.gjSumber = t => { S.ui.gjSumber = t.value; };
INP.bnMode = t => { S.ui.bnMode = t.value; }; INP.bnBagi = t => { S.ui.bnBagi = t.value; };
ACT.bnSave = el => withBtn(el, async () => { const r = await api('pengaturan.simpan', { kv: { BONUS_MODE: S.ui.bnMode || ST_().BONUS_MODE, BONUS_RP_PER_CUP: getRp('bnRp'), BONUS_TARGET_CUP: num($('#bnTarget').value), BONUS_TETAP: getRp('bnTetap'), BONUS_BAGI: S.ui.bnBagi || ST_().BONUS_BAGI } }); setMaster(r.master); ls.set(K_MASTER, r.master); invalidate('gaji'); render('karyawan'); toast('Aturan bonus tersimpan. Gaji dihitung ulang.'); });
ACT.gjBayar = async el => {
  const per = S.ui.kyPer || todayStr().slice(0, 7); const G = S.cache['gaji|' + per].data; const sumber = S.ui.gjSumber || 'Kas Gerai';
  const rows = G.rows.filter(r => !r.SudahDibayar).map(r => ({ IDKaryawan: r.IDKaryawan, PotonganLain: num(S.ui.gjPot[r.IDKaryawan]) }));
  const tot = sum(G.rows.filter(r => !r.SudahDibayar), r => r.Upah + r.Bonus - r.PotonganKasbon - r.PotonganSelisih - num(S.ui.gjPot[r.IDKaryawan]));
  if (!await confirmBox({ title: `Bayar gaji ${blnPanjang(per)}?`, text: `${rows.length} karyawan, total <b>${rp(tot)}</b> dari <b>${sumber}</b>. Cicilan kasbon & potongan selisih langsung diterapkan.`, ok: 'Bayar & Terbitkan Slip' })) return;
  withBtn(el, async () => { const r = await api('gaji.bayar', { periode: per, sumber, rows }); S.cache['gaji|' + per] = { t: Date.now(), data: r.data }; invalidate('ky'); S.ui.gjPot = {}; S.doc = { slip: r.slip[0], slips: r.slip }; refresh({ silent: true }); toast(`Gaji ${r.slip.length} karyawan dibayar. Slip terbit.`); go('dokumen'); });
};
ACT.kyEdit = el => {
  const per = S.ui.kyPer || todayStr().slice(0, 7); const D = S.cache['ky|' + per].data; const u = el.dataset.id ? D.users.find(x => x.ID === el.dataset.id) : null;
  openSheet({
    id: 'ky', title: u ? 'Ubah ' + u.Nama : 'Tambah Karyawan', panel: true,
    body: `${fld('Nama lengkap', `<input class="inp" id="kyNama" value="${esc(u ? u.Nama : '')}">`, { for: 'kyNama', req: true })}<div class="g2" style="gap:12px">${fld('Username', `<input class="inp" id="kyUser" autocapitalize="off" value="${esc(u ? u.Username : '')}" placeholder="huruf kecil, mis. rina_kasir">`, { for: 'kyUser', req: true })}${fld('Jabatan', `<input class="inp" id="kyJab" value="${esc(u ? u.Jabatan : '')}" placeholder="Kasir & Peracik">`)}</div>
      ${fld('No. HP / WhatsApp', `<input class="inp" id="kyHP" inputmode="tel" value="${esc(u ? u.NoHP : '')}">`)}
      ${u && u.Peran === 'Pemilik' ? '' : `<div class="g2" style="gap:12px">${fld('Skema gaji', `<select class="sel" id="kySkema">${['Harian', 'Mingguan', 'Bulanan'].map(x => `<option ${u && u.SkemaGaji === x ? 'selected' : ''}>${x}</option>`).join('')}</select>`)}${fld('Nominal upah', rpInput('kyUpah', u ? u.NominalUpah : 100000), { hint: 'Per hari / minggu / bulan sesuai skema.' })}</div>
      ${fld('Status', `<select class="sel" id="kyStatus"><option ${!u || u.Status === 'Aktif' ? 'selected' : ''}>Aktif</option><option ${u && u.Status === 'Nonaktif' ? 'selected' : ''}>Nonaktif</option></select>`)}`}
      ${!u ? fld('PIN awal (6 digit)', `<input class="inp num" id="kyPin" inputmode="numeric" maxlength="6" placeholder="Contoh: 482915">`, { for: 'kyPin', req: true, hint: 'Berikan PIN ini ke karyawan. Simpan di tempat aman.' }) : ''}`,
    foot: `<button class="bt bt-sec" data-act="sheetClose" data-id="ky">Batal</button><button class="bt bt-pri" data-act="kySave" data-id="${u ? u.ID : ''}">Simpan</button>`
  });
};
ACT.kySave = el => {
  const nama = $('#kyNama').value.trim(), user = $('#kyUser').value.trim().toLowerCase();
  if (!nama) return fieldErr('kyNama', 'Nama wajib diisi.'); if (!/^[a-z0-9_.]{3,30}$/.test(user)) return fieldErr('kyUser', 'Username 3–30 karakter: huruf kecil, angka, titik, garis bawah.');
  if (!el.dataset.id && !/^\d{6}$/.test(($('#kyPin') || {}).value || '')) return fieldErr('kyPin', 'PIN harus 6 digit.');
  withBtn(el, async () => { const per = S.ui.kyPer || todayStr().slice(0, 7); const D = await api('user.simpan', { user: { ID: el.dataset.id, Nama: nama, Username: user, Jabatan: $('#kyJab').value, NoHP: $('#kyHP').value, SkemaGaji: ($('#kySkema') || {}).value, NominalUpah: getRp('kyUpah'), Status: ($('#kyStatus') || {}).value || 'Aktif', PIN: ($('#kyPin') || {}).value || '' } }); S.cache['ky|' + per] = { t: Date.now(), data: Object.assign(S.cache['ky|' + per].data, { users: D.users }) }; closeSheet('ky'); refresh({ silent: true }); render('karyawan'); toast('Data karyawan tersimpan.'); });
};
ACT.kyPin = async el => {
  const per = S.ui.kyPer || todayStr().slice(0, 7); const u = S.cache['ky|' + per].data.users.find(x => x.ID === el.dataset.id);
  const pin = await confirmBox({ title: 'Reset PIN ' + u.Nama, text: 'PIN lama tidak berlaku lagi. Kunci akibat salah PIN juga dibuka.', ok: 'Simpan PIN Baru', input: { label: 'PIN baru (6 digit)', required: true, placeholder: '6 digit angka' } });
  if (!pin) return; if (!/^\d{6}$/.test(pin)) return toast('PIN harus 6 digit angka.', 'err');
  withBtn(null, async () => { await api('user.simpan', { user: Object.assign({}, u, { PIN: pin }) }); toast('PIN ' + u.Nama + ' sudah direset.'); });
};
ACT.abKoreksi = el => {
  const per = S.ui.kyPer || todayStr().slice(0, 7); const D = S.cache['ky|' + per].data; const a = el.dataset.id ? D.absensi.find(x => x.ID === el.dataset.id) : null;
  openSheet({
    id: 'ab', title: a ? 'Koreksi Absensi' : 'Tambah Absensi',
    body: `${fld('Karyawan', `<select class="sel" id="abKar" ${a ? 'disabled' : ''}>${D.users.filter(u => u.Peran === 'Karyawan').map(u => `<option value="${u.ID}" ${a && a.IDKaryawan === u.ID ? 'selected' : ''}>${esc(u.Nama)}</option>`).join('')}</select>`)}${fld('Tanggal', `<input class="inp" type="date" id="abTgl" value="${a ? a.Tanggal : todayStr()}" ${a ? 'disabled' : ''}>`)}
      <div class="g2" style="gap:12px">${fld('Jam masuk', `<input class="inp" type="time" id="abIn" value="${a ? a.JamMasuk : '08:00'}">`)}${fld('Jam pulang', `<input class="inp" type="time" id="abOut" value="${a ? a.JamPulang || '' : ''}">`)}</div>`,
    foot: `${a ? `<button class="bt bt-dan" data-act="abSave" data-h="1">Hapus</button>` : ''}<button class="bt bt-pri flex-1" data-act="abSave">Simpan</button>`
  });
};
ACT.abSave = el => withBtn(el, async () => { const per = S.ui.kyPer || todayStr().slice(0, 7); const D = await api('absen.koreksi', { idKaryawan: $('#abKar').value, tanggal: $('#abTgl').value, jamMasuk: $('#abIn').value, jamPulang: $('#abOut').value, hapus: !!el.dataset.h }); S.cache['ky|' + per] = { t: Date.now(), data: D }; invalidate('gaji'); closeSheet('ab'); render('karyawan'); toast('Absensi diperbarui.'); });
ACT.kbBeri = () => {
  const per = S.ui.kyPer || todayStr().slice(0, 7); const D = S.cache['ky|' + per].data; S.ui.kbS = 'Dana Pemilik';
  openSheet({
    id: 'kbb', title: 'Beri Kasbon', body: `${fld('Karyawan', `<select class="sel" id="kbbKar">${D.users.filter(u => u.Peran === 'Karyawan' && u.Status === 'Aktif').map(u => `<option value="${u.ID}">${esc(u.Nama)}</option>`).join('')}</select>`)}${fld('Jumlah', rpInput('kbbJml', ''), { for: 'kbbJml', req: true })}${fld('Alasan', `<input class="inp" id="kbbAl">`)}
      <div class="fld"><div class="lbl">Sumber dana</div><div class="seg sm">${['Dana Pemilik', 'Kas Gerai'].map(x => `<button class="${x === 'Dana Pemilik' ? 'on' : ''}" data-act="kbbS" data-v="${x}">${x}</button>`).join('')}</div></div>${fld('Cicilan per gajian', rpInput('kbbCic', ''), { hint: 'Kosongkan = lunas sekaligus.' })}`,
    foot: `<button class="bt bt-pri bt-blk" data-act="kbbSave">Simpan Kasbon</button>`
  });
};
ACT.kbbS = el => { S.ui.kbS = el.dataset.v; $$('[data-act=kbbS]').forEach(b => b.classList.toggle('on', b === el)); };
ACT.kbbSave = el => { const j = getRp('kbbJml'); if (j <= 0) return fieldErr('kbbJml', 'Jumlah harus lebih dari 0.'); withBtn(el, async () => { const per = S.ui.kyPer || todayStr().slice(0, 7); const D = await api('kasbon.beri', { idKaryawan: $('#kbbKar').value, jumlah: j, alasan: $('#kbbAl').value, sumber: S.ui.kbS, cicilan: getRp('kbbCic') }); S.cache['ky|' + per] = { t: Date.now(), data: D }; invalidate('gaji'); closeSheet('kbb'); refresh({ silent: true }); render('karyawan'); toast('Kasbon tercatat.'); }); };
ACT.slPut = el => withBtn(el, async () => { await api('selisih.putuskan', { id: el.dataset.id, keputusan: el.dataset.v }); const per = S.ui.kyPer || todayStr().slice(0, 7); const s = S.cache['ky|' + per].data.selisih.find(x => x.ID === el.dataset.id); if (s) s.Keputusan = el.dataset.v; invalidate('gaji'); render('karyawan'); toast('Keputusan tersimpan.'); });

/* ======================== PRATINJAU DOKUMEN ======================== */
PAGES.dokumen = () => {
  const D = S.doc || {};
  if (!D.slip && !D.setoran) return ownerWrap(emptyState('file-text', 'Belum ada dokumen dipilih', 'Buka slip dari Karyawan & Gaji atau bukti setoran dari Laporan → Setoran.'));
  const s = D.slip; const st = D.setoran;
  return ownerWrap(`<div class="d-flex flex-wrap align-items-center gap-10 mb-20"><button class="link-btn" style="color:var(--text)" data-act="go" data-r="${s ? 'karyawan' : 'laporan'}">${s ? 'Karyawan & Gaji' : 'Laporan'}</button>${I('chevron-right', 'ic-18')}<span class="fw-6">${s && st ? 'Slip Gaji & Bukti Setoran' : s ? 'Slip Gaji' : 'Bukti Setoran'}</span><span class="flex-1"></span><span class="bdg" style="background:var(--surface);border:1px solid var(--line);height:34px">${I('printer', 'ic-16')} Siap Cetak (A5 & Struk)</span></div>
    ${D.slips && D.slips.length > 1 ? `<div class="chips wrapx mb-16">${D.slips.map(x => `<button class="chip sm ${x.ID === s.ID ? 'on' : ''}" data-act="docPick" data-id="${x.ID}">${esc(x.Nama)}</button>`).join('')}</div>` : ''}
    <div class="g2" style="align-items:start">${s ? `<div class="doc top"><div class="d-flex justify-content-between align-items-start"><div class="d-flex gap-12 align-items-center"><div class="ic-circle" style="background:#1B5E20;color:#fff">${I('cup-soda', 'ic-28')}</div><div><div class="ff-h" style="font-size:20px;font-weight:600">SLIP GAJI</div><div class="fs-14" style="color:#4B5563">${esc(s.NamaGerai || gerai())}</div></div></div><div class="text-end"><span class="bdg" style="background:#F5F1E8;border:1px solid #E8E2D4;color:#1F2937">Periode</span><div class="fw-6 mt-6">${blnPanjang(s.Periode)}</div></div></div>
        <div class="hr" style="background:#E8E2D4"></div><div class="d-flex justify-content-between"><div><div class="fs-13" style="color:#4B5563">Karyawan</div><div class="fw-6 fs-18">${esc(s.Nama)}${s.Jabatan ? ' · ' + esc(s.Jabatan) : ''}</div></div><div class="fs-13" style="color:#4B5563">ID: ${esc(s.IDKaryawan)}</div></div><div class="hr" style="background:#E8E2D4"></div>
        <div class="row-kv"><span>Gaji Pokok/${esc(s.Skema)} (${s.HariKerja} hari)</span><span class="v">${rp(s.Upah)}</span></div><div class="row-kv"><span>Bonus Target Cup</span><span class="v" style="color:#2E7D32">${rp(s.Bonus)}</span></div><div class="row-kv"><span>Cicilan Kasbon</span><span class="v" style="color:#DC2626">−${rp(s.PotonganKasbon)}</span></div><div class="row-kv"><span>Potongan Selisih Kas</span><span class="v" style="color:#DC2626">−${rp(s.PotonganSelisih)}</span></div><div class="row-kv"><span>Potongan Lain</span><span class="v">${rp(s.PotonganLain)}</span></div>
        <div class="d-flex justify-content-between align-items-center mt-16" style="background:#DCF5D6;border:1px solid #B9E5B2;border-radius:10px;padding:16px 20px"><span class="ff-h" style="font-size:20px;color:#1B5E20">Diterima</span><span class="ff-h" style="font-size:28px;color:#1B5E20">${rp(s.Total)}</span></div>
        <div class="cap mt-12" style="color:#6B7280">Dibayar ${tglPendek(s.TglBayar)} · Sumber: ${esc(s.SumberDana)}</div><div style="margin:48px 0 0 auto;width:60%;border-top:1px solid #9CA3AF;text-align:center;padding-top:8px;font-size:14px;color:#4B5563">Pemilik ${esc(s.NamaGerai || gerai())}</div></div>` : ''}
      ${st ? `<div class="doc"><div class="d-flex justify-content-between align-items-start"><div><div class="ff-h" style="font-size:20px;font-weight:600">BUKTI SETORAN</div><div class="fs-13" style="color:#4B5563;letter-spacing:.06em">${esc(st.ID)}</div></div><span class="bdg" style="background:#DCF5D6;color:#14532D">${I('circle-check', 'ic-16')} Terverifikasi</span></div><div class="hr" style="background:#E8E2D4"></div>
        <div class="text-center"><div class="fs-14" style="color:#4B5563">Jumlah Setoran</div><div class="ff-h" style="font-size:30px;font-weight:600">${rp(st.Jumlah)}</div></div><div class="hr-dash" style="border-color:#D6CFBE"></div>
        <div class="row-kv"><span style="color:#4B5563">Tanggal & Waktu</span><span>${tglPanjang(st.Tanggal)} · ${esc(st.Jam)}</span></div><div class="row-kv"><span style="color:#4B5563">Karyawan</span><span>${esc(st.NamaKaryawan)}</span></div><div class="row-kv"><span style="color:#4B5563">Metode</span><span>${esc(st.Metode)}</span></div><div class="row-kv"><span style="color:#4B5563">Konfirmasi</span><span>Dikonfirmasi oleh ${esc(st.DikonfirmasiOleh)} (Pemilik)</span></div><div class="hr" style="background:#E8E2D4"></div>
        <div class="qr-box" id="qrBox"></div><div class="text-center fs-14 mt-12" style="color:#4B5563">Pindai untuk verifikasi</div></div>` : ''}</div>
    <div class="d-flex justify-content-end gap-12 mt-24"><button class="bt bt-out bt-lg" data-act="docPdf">${I('download')} Unduh PDF</button><button class="bt bt-pri bt-lg" data-act="docShare">${I('share-2')} Bagikan</button></div>`);
};
PAGES.dokumen.after = () => { const st = S.doc && S.doc.setoran; if (st && $('#qrBox')) qrDataUrl(verifUrl(st), 240).then(u => { const b = $('#qrBox'); if (b) b.innerHTML = `<img src="${u}" alt="Kode QR verifikasi setoran">`; }).catch(() => { }); };
ACT.docPick = el => { S.doc.slip = S.doc.slips.find(x => x.ID === el.dataset.id); render('dokumen'); };
ACT.docPdf = el => withBtn(el, async () => { if (S.doc.slip) await docSlipPdf(S.doc.slip); if (S.doc.setoran) await docSetoranPdf(S.doc.setoran); });
ACT.docShare = el => withBtn(el, async () => {
  const files = []; if (S.doc.slip) files.push(await docSlipPdf(S.doc.slip, true)); if (S.doc.setoran) files.push(await docSetoranPdf(S.doc.setoran, true));
  try { if (navigator.canShare && navigator.canShare({ files })) { await navigator.share({ files, title: 'Dokumen ' + gerai() }); return; } } catch (e) { if (e.name === 'AbortError') return; }
  files.forEach(f => downloadBlob(f, f.name));
  const s = S.doc.slip; const u = s && (M_().users || []).find(x => x.ID === s.IDKaryawan);
  if (s && u && u.NoHP) openExternal(waLink(u.NoHP, `Slip gaji ${blnPanjang(s.Periode)} — diterima ${rp(s.Total)}. File PDF terlampir.`));
  toast('PDF diunduh. Lampirkan ke chat WhatsApp.', 'info');
});

/* ======================== PENGATURAN ======================== */
PAGES.pengaturan = () => {
  const s = ST_(); const B = (M_().bahan || []).filter(b => b.Aktif); const dark = document.documentElement.getAttribute('data-theme') === 'dark';
  const P = S.ui.set || (S.ui.set = { boleh: B.filter(b => b.BolehDibeliKaryawan).map(b => b.ID), tiles: B.filter(b => b.BolehDibeliKaryawan).map(b => b.ID), gas: !!s.BELANJA_GAS, sel: s.SELISIH_MODE, eH: !!s.EMAIL_HARIAN, eS: !!s.EMAIL_STOK, eP: !!s.EMAIL_PENGAJUAN, wa: !!s.WA_FONNTE });
  const sec = (id, ic, t, sub, body) => `<section class="cd cd-lg" id="set-${id}"><h2 class="cd-t" style="font-size:20px">${t}</h2><div class="cap fs-14 mb-16">${sub}</div>${body}</section>`;
  const nav = [['profil', 'store', 'Profil Gerai'], ['kas', 'wallet', 'Kas'], ['belanja', 'shopping-basket', 'Belanja Harian Karyawan'], ['selisih', 'scale', 'Selisih Kas'], ['notif', 'bell-ring', 'Notifikasi'], ['tampilan', 'palette', 'Tampilan & Akun'], ['data', 'cloud', 'Data']];
  return ownerWrap(`<div class="set-grid"><div class="only-d d-grid-d"><nav class="cd set-nav" style="padding:10px">${nav.map(([id, ic, t], i) => `<button data-act="setNav" data-id="${id}" class="${i === 0 ? 'on' : ''}">${I(ic)} ${t}</button>`).join('')}</nav></div>
    <div class="d-flex flex-column gap-20">
      ${sec('profil', '', 'Profil Gerai', 'Informasi identitas gerai yang tampil pada laporan dan dokumen.', `<div class="d-flex flex-wrap gap-24 align-items-start"><label class="upload" style="width:150px;height:150px;border-radius:50%;padding:10px" for="setLogo" id="setLogoWrap">${s.LOGO_URL ? `<img src="${esc(driveThumb(s.LOGO_URL, 300))}" alt="Logo" style="width:100%;height:100%;object-fit:cover;border-radius:50%">` : `${I('camera')}<span class="fs-13">Unggah Logo<br>PNG, JPG maks. 2MB</span>`}<input type="file" id="setLogo" accept="image/*" data-chg="setLogo"></label>
        <div class="flex-1" style="min-width:260px">${fld('Nama Gerai', `<input class="inp" id="sNama" value="${esc(s.NAMA_GERAI)}">`)}<div class="g2" style="gap:12px">${fld('No. WhatsApp Pemilik', `<div class="inp-g has-pre"><span class="pre" style="font-size:14px">+62</span><input class="inp num" id="sWA" inputmode="tel" value="${esc(String(s.WA_PEMILIK || '').replace(/^62/, ''))}" placeholder="81234567890"></div>`)}${fld('Email Pemilik', `<input class="inp" id="sEmail" type="email" value="${esc(s.EMAIL_PEMILIK)}">`)}</div></div></div>`)}
      ${sec('kas', '', 'Kas', 'Atur nominal modal yang disisakan saat setoran dan target selisih.', `<div class="cd cd-sand d-flex flex-wrap align-items-center gap-12 mb-12"><span class="flex-1">Modal yang disisakan untuk besok</span><div style="width:200px">${rpInput('sModal', s.MODAL_DISISAKAN, 'style="background:var(--surface)"')}</div></div><div class="cd cd-sand d-flex flex-wrap align-items-center gap-12"><span class="flex-1">Target selisih kas harian (maks.)</span><div style="width:200px">${rpInput('sTarget', s.TARGET_SELISIH, 'style="background:var(--surface)"')}</div></div>`)}
      ${sec('belanja', '', 'Belanja Harian Karyawan', 'Pilih barang yang boleh dibeli langsung menggunakan kas laci.', `<div class="g3" style="gap:12px">${B.filter(b => P.tiles.includes(b.ID) || P.boleh.includes(b.ID)).map(b => `<label class="cd cd-sand d-flex align-items-center gap-12" style="cursor:pointer"><span class="ic-circle xs" style="background:var(--surface);border-radius:8px">${I(itemIcon(b.Nama), 'ic-18')}</span><span class="flex-1">${esc(b.Nama)}</span><span class="chk" style="min-height:auto"><input type="checkbox" data-chg="setBoleh" data-id="${b.ID}" ${P.boleh.includes(b.ID) ? 'checked' : ''}></span></label>`).join('')}
        <label class="cd cd-sand d-flex align-items-center gap-12" style="cursor:pointer"><span class="ic-circle xs" style="background:var(--surface);border-radius:8px">${I('flame', 'ic-18')}</span><span class="flex-1">Gas (biaya)</span><span class="chk" style="min-height:auto"><input type="checkbox" data-chg="setGas" ${P.gas ? 'checked' : ''}></span></label></div>
        <div class="d-flex gap-10 mt-12"><select class="sel" style="max-width:300px" id="setAddB"><option value="">+ Tambah barang…</option>${B.filter(b => !P.boleh.includes(b.ID)).map(b => `<option value="${b.ID}">${esc(b.Nama)}</option>`).join('')}</select><button class="bt bt-sec" data-act="setAddB">Tambah</button></div>`)}
      ${sec('selisih', '', 'Selisih Kas', 'Kebijakan pembebanan apabila terjadi selisih saat tutup kas.', `<div class="g2" style="gap:12px">${[['rata', 'Dibagi rata ke karyawan yang absen', 'Selisih dibagi sama rata ke semua karyawan yang absen masuk hari itu.'], ['penutup', 'Dibebankan ke penutup kas', 'Seluruh selisih menjadi tanggungan karyawan yang menutup kas.']].map(([v, t, d]) => `<button type="button" class="radio-card ${P.sel === v ? 'on' : ''}" data-act="setSel" data-v="${v}"><span class="chk" style="min-height:auto"><input type="radio" ${P.sel === v ? 'checked' : ''} tabindex="-1"></span><span class="text-start"><span class="fw-6 d-block">${t}</span><span class="cap">${d}</span></span></button>`).join('')}</div>`)}
      ${sec('notif', '', 'Notifikasi', 'Atur saluran laporan otomatis dan peringatan stok menipis.', [['eH', 'Email ringkasan harian', 'Dikirim saat karyawan menutup kas.'], ['eS', 'Email stok menipis', 'Sekali per bahan; dikirim lagi setelah stok diisi ulang lalu turun.'], ['eP', 'Email pengajuan', 'Setoran dan kasbon baru yang menunggu persetujuan.'], ['wa', 'WhatsApp otomatis (Fonnte) — opsional', 'Kirim ringkasan tutup kas langsung ke WhatsApp pemilik.']].map(([k, t, d]) => `<div class="row-kv" style="border-bottom:1px solid var(--line);padding:14px 0"><span><span class="d-block">${t}</span><span class="cap">${d}</span></span><label class="tgl"><input type="checkbox" data-chg="setTg" data-k="${k}" ${P[k] ? 'checked' : ''} aria-label="${esc(t)}"><span></span></label></div>`).join('') + fld('Token API Fonnte', `<div class="inp-g has-suf"><input class="inp" id="sFonnte" type="password" placeholder="${P.wa ? 'Tempel token baru untuk mengganti' : 'Aktifkan WhatsApp untuk mengisi'}" autocomplete="off"><span class="suf">${I('eye-off', 'ic-18')}</span></div>`, { cls: 'mt-16', hint: 'Token disimpan aman di Script Properties, tidak di spreadsheet.' }))}
      ${sec('tampilan', '', 'Tampilan & Akun', 'Mode gelap dan keamanan akun pemilik.', `<div class="row-kv"><span>Mode gelap</span><label class="tgl"><input type="checkbox" data-chg="themeTgl" ${dark ? 'checked' : ''} aria-label="Mode gelap"><span></span></label></div><button class="bt bt-out mt-12" data-act="gantiPin">${I('key-round')} Ganti PIN Pemilik</button>`)}
      ${sec('data', '', 'Data', `Backup otomatis setiap Minggu 23.00 WIB (8 salinan terakhir). Backup terakhir: ${esc(s.BACKUP_TERAKHIR || 'belum ada')}${s.ARSIP_TERAKHIR ? ' · Arsip terakhir: ' + esc(s.ARSIP_TERAKHIR) : ''}`, `<div class="d-flex flex-wrap gap-12"><button class="bt bt-out" data-act="setBackup">${I('cloud-upload')} Backup Sekarang</button><button class="bt bt-gh" data-act="setArsip">${I('archive-restore')} Arsip Tahunan</button></div>
        <div class="cd cd-sand mt-16 fs-14"><div class="row-kv"><span class="muted">Frontend (GitHub Pages)</span><span class="ellip" style="max-width:60%">${esc(appBaseUrl())}</span></div><div class="row-kv"><span class="muted">Backend API (GAS /exec)</span><span class="ellip" style="max-width:60%">${esc(GAS_URL)}</span></div><div class="cap">Kode QR bukti setoran mengarah ke alamat frontend ini.</div></div>`)}
      <div class="savebar"><span class="cap flex-1 fs-14">Pastikan seluruh perubahan sudah sesuai sebelum menyimpan.</span><button class="bt bt-pri" data-act="setSave">${I('save')} Simpan Pengaturan</button></div></div></div>`);
};
ACT.setNav = el => { $$('.set-nav button').forEach(b => b.classList.toggle('on', b === el)); const t = $('#set-' + el.dataset.id); if (t) window.scrollTo({ top: t.getBoundingClientRect().top + window.scrollY - 100, behavior: 'smooth' }); };
INP.setBoleh = t => { const a = S.ui.set.boleh; const i = a.indexOf(t.dataset.id); if (t.checked && i < 0) a.push(t.dataset.id); if (!t.checked && i >= 0) a.splice(i, 1); };
INP.setGas = t => { S.ui.set.gas = t.checked; };
INP.setTg = t => { S.ui.set[t.dataset.k] = t.checked; };
ACT.setSel = el => { S.ui.set.sel = el.dataset.v; render('pengaturan'); };
ACT.setAddB = () => { const v = $('#setAddB').value; if (v) { S.ui.set.boleh.push(v); S.ui.set.tiles.push(v); render('pengaturan'); } };
INP.setLogo = async t => { const f = t.files[0]; if (!f) return; if (f.size > 2 * 1024 * 1024) return toast('Ukuran logo maks. 2 MB.', 'err'); try { S.ui.set.logo = await compressImage(f, 512, .85); $('#setLogoWrap').innerHTML = `<img src="${S.ui.set.logo}" alt="Logo baru" style="width:100%;height:100%;object-fit:cover;border-radius:50%">`; } catch (e) { toast(e.message, 'err'); } };
ACT.setSave = el => {
  const P = S.ui.set; const email = $('#sEmail').value.trim();
  if (email && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return fieldErr('sEmail', 'Format email tidak valid.');
  withBtn(el, async () => {
    const r = await api('pengaturan.simpan', { kv: { NAMA_GERAI: $('#sNama').value.trim() || 'Gerai Es Teh Poci', WA_PEMILIK: $('#sWA').value ? '62' + $('#sWA').value.replace(/\D/g, '').replace(/^(62|0)/, '') : '', EMAIL_PEMILIK: email, MODAL_DISISAKAN: getRp('sModal'), TARGET_SELISIH: getRp('sTarget'), BELANJA_GAS: P.gas, SELISIH_MODE: P.sel, EMAIL_HARIAN: P.eH, EMAIL_STOK: P.eS, EMAIL_PENGAJUAN: P.eP, WA_FONNTE: P.wa }, bolehBelanja: P.boleh, fonnteToken: $('#sFonnte').value ? $('#sFonnte').value.trim() : undefined, logo: P.logo || '' });
    setMaster(r.master); ls.set(K_MASTER, r.master); S.ui.set = null; renderShell(); render('pengaturan'); updateChrome(); toast('Pengaturan tersimpan.');
  });
};
ACT.setBackup = el => withBtn(el, async () => { const r = await api('backup.sekarang', {}); toast('Backup selesai: ' + r.waktu); refresh({ silent: true }); });
ACT.setArsip = async el => {
  const th = String(Number(todayStr().slice(0, 4)) - 1);
  if (!await confirmBox({ title: `Arsipkan transaksi tahun ${th}?`, text: `Transaksi ${th} dipindahkan ke spreadsheet <b>Arsip_${th}</b> di folder Arsip. Laporan tetap bisa membaca data arsip dengan membuka file tersebut.`, ok: 'Arsipkan' })) return;
  withBtn(el, async () => { const r = await api('arsip.tahunan', { tahun: th }); toast(`${r.baris} baris diarsipkan.`); });
};

/* ======================== DATA (hub menu pemilik di HP) ======================== */
PAGES.data = () => {
  const b = (S.live && S.live.badge) || {};
  const tiles = [['kasir', 'calculator', 'Kasir'], ['kas', 'wallet', 'Kas Hari Ini'], ['nota', 'receipt-text', 'Nota Hari Ini'], ['pesanan', 'clipboard-list', 'Pesanan' + (b.besok ? ` (${b.besok})` : '')], ['stok', 'archive', 'Stok Bahan'], ['belanja', 'shopping-cart', 'Belanja Harian'], ['menu', 'utensils-crossed', 'Menu & Resep'], ['bahan', 'boxes', 'Bahan & Takaran'], ['pembelian', 'shopping-bag', 'Pembelian & Opname'], ['promo', 'tag', 'Promo'], ['karyawan', 'contact-round', 'Karyawan & Gaji'], ['dokumen', 'file-text', 'Dokumen']];
  return `${mHead()}<div class="wrap"><h1 class="pg-title mb-16">Data & Operasional</h1><div class="hub">${tiles.map(([r, ic, t]) => `<button class="tile" data-act="go" data-r="${r}"><span class="ic-circle">${I(ic, 'ic-28')}</span>${esc(t)}</button>`).join('')}</div>
    <button class="bt bt-dan bt-blk mt-24" data-act="logout">${I('log-out')} Keluar</button></div>`;
};

/* =====================================================================
   EKSPOR: Excel (SheetJS), PDF ber-kop (jsPDF + AutoTable),
   Slip Gaji & Bukti Setoran ber-QR — semua dibuat di browser
   ===================================================================== */
async function qrDataUrl(text, px = 240) {
  await lib('qr');
  const q = qrcode(0, 'M'); q.addData(String(text)); q.make();
  const n = q.getModuleCount(), cell = Math.max(2, Math.floor(px / (n + 8))), size = (n + 8) * cell;
  const c = document.createElement('canvas'); c.width = c.height = size; const g = c.getContext('2d');
  g.fillStyle = '#fff'; g.fillRect(0, 0, size, size); g.fillStyle = '#111827';
  for (let r = 0; r < n; r++) for (let k = 0; k < n; k++) if (q.isDark(r, k)) g.fillRect((k + 4) * cell, (r + 4) * cell, cell, cell);
  return c.toDataURL('image/png');
}
function lapExport(k) {
  const r = lpRange(); const per = `${tglPendek(r.dari)} – ${tglPendek(r.sampai)}`;
  const C = key => S.cache[key] && S.cache[key].data;
  if (k === 'penjualan') {
    const V = S.ui.lpView; if (!V) return null; const K = V.K;
    return { title: 'Laporan Penjualan', sub: per, land: true, sheets: [{ name: 'Penjualan', head: ['Tanggal', 'Jam', 'No Nota', 'Karyawan', 'Menu', 'Ukuran', 'Qty', 'Diskon', 'Total', 'Metode', 'Status'], body: V.rows.map(x => [x[K.Tanggal], x[K.Jam], x[K.IDNota], userNama(x[K.IDKaryawan]), x[K.Menu], x[K.Ukuran], x[K.Qty], x[K.Diskon], x[K.Total], x[K.Metode], x[K.Status]]) }],
      ringkas: [['Omzet', rp(sum(V.rows.filter(x => x[K.Status] !== 'Batal'), x => x[K.Total]))], ['Cup', sum(V.rows.filter(x => x[K.Status] !== 'Batal'), x => x[K.Qty])]] };
  }
  if (k === 'labarugi') {
    const per2 = S.ui.lrPer || todayStr().slice(0, 7); const d = C('lr|' + per2); if (!d) return null;
    return { title: 'Laporan Laba Rugi', sub: 'Periode ' + blnPanjang(per2), drive: true, sheets: [
      { name: 'Laba Rugi', head: ['Pos', 'Nilai (Rp)'], body: [['PENDAPATAN', ''], ['Penjualan setelah diskon', d.pendapatan.penjualan], ['Penukaran permen', d.pendapatan.permen], ['Pesanan selesai', d.pendapatan.pesanan], ['DP hangus', d.pendapatan.dpHangus], ['Total pendapatan', d.pendapatan.total], ['HARGA POKOK PENJUALAN', ''], ['Modal bahan terjual', -d.hpp.modalBahan], ['Bahan terbuang', -d.hpp.terbuang], ['Laba Kotor', d.labaKotor], ['BIAYA OPERASIONAL', ''], ['Gaji & bonus', -d.biaya.gaji], ['Gas', -d.biaya.gas], ['Biaya operasional lain', -d.biaya.lain], ['Laba Bersih', d.labaBersih]] },
      { name: 'Kas Harian', head: ['Tanggal', 'Modal Awal', 'Kas Sistem', 'Kas Fisik', 'Selisih', 'Status'], body: d.kas.map(x => [x.Tanggal, x.ModalAwal, x.Sistem, x.Fisik === null ? '' : x.Fisik, x.Selisih === null ? '' : x.Selisih, x.Status]) },
      { name: 'Buku Kas', head: ['Waktu', 'Jenis', 'Keterangan', 'Petugas', 'Nominal'], body: d.buku } ] };
  }
  if (k === 'kas') { const d = C(`lk|${r.dari}|${r.sampai}`); if (!d) return null; return { title: 'Laporan Kas Harian & Buku Kas', sub: per, land: true, sheets: [{ name: 'Kas Harian', head: ['Tanggal', 'Modal', 'Tunai Masuk', 'Non-tunai', 'DP', 'Belanja', 'Kasbon', 'Lain', 'Setoran', 'Sistem', 'Fisik', 'Selisih', 'Status'], body: d.kas.map(x => [x.Tanggal, x.ModalAwal, x.PenjualanTunai, x.PenjualanNonTunai, x.DPMasuk, x.BelanjaDariKas, x.KasbonDariKas, x.PengeluaranLain, x.Setoran, x.KasAkhirSistem, x.KasFisik === null ? '' : x.KasFisik, x.Selisih === null ? '' : x.Selisih, x.Status]) }, { name: 'Buku Kas', head: ['Waktu', 'Jenis', 'Keterangan', 'Petugas', 'Nominal', 'Saldo'], body: d.buku }] }; }
  if (k === 'setoran') { const d = C(`ls|${r.dari}|${r.sampai}`); if (!d) return null; return { title: 'Laporan Setoran', sub: per, sheets: [{ name: 'Setoran', head: ['No', 'Tanggal', 'Jam', 'Karyawan', 'Metode', 'Jumlah', 'Status', 'Dikonfirmasi'], body: d.map(s => [s.ID, s.Tanggal, s.Jam, s.NamaKaryawan, s.Metode, s.Jumlah, s.Status, s.DikonfirmasiOleh ? s.DikonfirmasiOleh + ' ' + s.WaktuKonfirmasi : '']) }] }; }
  if (k === 'stok') { const d = C(`lst2|${r.dari}|${r.sampai}`); if (!d) return null; return { title: 'Laporan Stok', sub: per, land: true, sheets: [{ name: 'Posisi Stok', head: ['Bahan', 'Kategori', 'Stok', 'Satuan', 'Status', 'Rata2/hari', 'Habis (hari)', 'Harga Modal', 'Nilai'], body: d.stok.map(s => [s.Nama, s.Kategori, s.Stok, s.SatuanStok, s.StatusStok, s.RataHarian, s.HabisDalam === null ? '' : s.HabisDalam, s.HargaModalRata2, s.Nilai]) }, { name: 'Mutasi', head: ['Waktu', 'Bahan', 'Jenis', 'Masuk', 'Keluar', 'Saldo', 'Ref', 'Oleh'], body: d.mutasi }, { name: 'Opname', head: ['Tanggal', 'Bahan', 'Sistem', 'Fisik', 'Selisih', 'Nilai', 'Oleh'], body: d.opname }, { name: 'Bahan Terbuang', head: ['Tanggal', 'Bahan', 'Jumlah', 'Alasan', 'Nilai', 'Oleh'], body: d.rusak }] }; }
  if (k === 'diskon') { const d = C(`ld|${r.dari}|${r.sampai}`); if (!d) return null; return { title: 'Laporan Diskon & Promo', sub: per, sheets: [{ name: 'Promo', head: ['Promo', 'Jenis', 'Cup', 'Total Diskon'], body: d.promo.map(p => [p.Nama, p.Jenis, p.Cup, p.Nilai]) }, { name: 'Diskon Manual', head: ['Karyawan', 'Nota', 'Total Diskon', 'Alasan'], body: d.manual.map(p => [p.Nama, p.Nota, p.Nilai, p.Alasan]) }] }; }
  if (k === 'karyawan') { const per2 = S.ui.lkPer || todayStr().slice(0, 7); const d = C('lkr|' + per2); if (!d) return null; return { title: 'Laporan Karyawan', sub: 'Periode ' + blnPanjang(per2), sheets: [{ name: 'Ringkasan', head: ['Karyawan', 'Jabatan', 'Hari Kerja', 'Upah', 'Bonus', 'Pot. Kasbon', 'Pot. Selisih', 'Total', 'Status Gaji'], body: d.hitung.map(h => [h.Nama, h.Jabatan, h.HariKerja, h.Upah, h.Bonus, h.PotonganKasbon, h.PotonganSelisih, h.Total, h.SudahDibayar ? 'Dibayar' : 'Belum']) }, { name: 'Absensi', head: ['Tanggal', 'Karyawan', 'Masuk', 'Pulang'], body: d.absensi.map(a => [a.Tanggal, a.Nama, a.JamMasuk, a.JamPulang]) }, { name: 'Kasbon', head: ['Tanggal', 'Karyawan', 'Jumlah', 'Sisa', 'Status', 'Alasan'], body: d.kasbon.map(k2 => [k2.TglAjukan, k2.NamaKaryawan, k2.Jumlah, k2.Sisa, k2.Status, k2.Alasan]) }, { name: 'Selisih Kas', head: ['Tanggal', 'Karyawan', 'Porsi', 'Keputusan', 'Periode Gaji'], body: d.selisih.map(s => [s.Tanggal, s.Nama, s.Porsi, s.Keputusan, s.PeriodeGaji]) }] }; }
  if (k === 'pesanan') { const r2 = S.ui.lpR2 || { dari: todayStr().slice(0, 8) + '01', sampai: addDays(todayStr(), 30) }; const d = C(`lpes|${r2.dari}|${r2.sampai}`); if (!d) return null; return { title: 'Laporan Pesanan', sub: `${tglPendek(r2.dari)} – ${tglPendek(r2.sampai)}`, sheets: [{ name: 'Pesanan', head: ['ID', 'Pemesan', 'Acara', 'Tgl Ambil', 'Jam', 'Cup', 'Total', 'DP', 'Metode DP', 'Sisa', 'Status', 'Keputusan DP'], body: d.map(p => [p.IDPesanan, p.NamaPemesan, p.Acara, p.TglAmbil, p.JamAmbil, p.JumlahCup, p.Total, p.DP, p.MetodeDP, p.SisaBayar, p.Status, p.KeputusanDP]) }] }; }
  return null;
}
const fileStamp = t => `${t.replace(/[^\w]+/g, '-')}-${todayStr()}`;
ACT.lpXls = el => withBtn(el, async () => {
  const d = lapExport(el.dataset.k); if (!d) throw new Error('Data laporan belum termuat. Tunggu sebentar lalu coba lagi.');
  await lib('xlsx');
  const wb = XLSX.utils.book_new();
  d.sheets.forEach(s => { const ws = XLSX.utils.aoa_to_sheet([[gerai() + ' — ' + d.title], [d.sub], [], s.head].concat(s.body)); ws['!cols'] = s.head.map(h => ({ wch: Math.max(10, String(h).length + 4) })); XLSX.utils.book_append_sheet(wb, ws, s.name.slice(0, 31)); });
  const out = XLSX.write(wb, { bookType: 'xlsx', type: 'array' });
  const blob = new Blob([out], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
  downloadBlob(blob, fileStamp(d.title) + '.xlsx');
  if (d.drive) blobToDataUrl(blob).then(du => api('file.simpan', { folder: 'Laporan Bulanan', nama: fileStamp(d.title) + '.xlsx', base64: du })).catch(() => { });
  toast('Excel diunduh.');
});
async function pdfDoc(orient = 'p', fmt = 'a4') { await libs('jspdf', 'autotable'); return new window.jspdf.jsPDF({ orientation: orient, unit: 'mm', format: fmt }); }
function pdfKop(doc, title, sub) {
  const W = doc.internal.pageSize.getWidth();
  doc.setFillColor(27, 94, 32); doc.rect(0, 0, W, 24, 'F');
  doc.setTextColor(255, 255, 255); doc.setFont('helvetica', 'bold'); doc.setFontSize(15); doc.text(gerai(), 12, 11);
  doc.setFont('helvetica', 'normal'); doc.setFontSize(10); doc.text(title + '  •  ' + sub, 12, 18);
  doc.setFontSize(8); doc.text('Dicetak ' + tglPanjang(todayStr()) + ' ' + nowJam(), W - 12, 18, { align: 'right' });
  doc.setTextColor(31, 41, 55);
  return 32;
}
const pdfNum = v => typeof v === 'number' ? v.toLocaleString('id-ID') : String(v === null || v === undefined ? '' : v);
ACT.lpPdf = el => withBtn(el, async () => {
  const d = lapExport(el.dataset.k); if (!d) throw new Error('Data laporan belum termuat. Tunggu sebentar lalu coba lagi.');
  const doc = await pdfDoc(d.land ? 'l' : 'p'); let y = pdfKop(doc, d.title, d.sub);
  if (d.ringkas) { doc.setFontSize(10); doc.text(d.ringkas.map(x => x[0] + ': ' + x[1]).join('    '), 12, y); y += 6; }
  d.sheets.forEach((s, i) => {
    if (i) { y = doc.lastAutoTable.finalY + 10; if (y > doc.internal.pageSize.getHeight() - 30) { doc.addPage(); y = 16; } }
    doc.setFont('helvetica', 'bold'); doc.setFontSize(11); doc.text(s.name, 12, y); doc.setFont('helvetica', 'normal');
    doc.autoTable({ startY: y + 3, head: [s.head], body: s.body.map(r => r.map(pdfNum)), styles: { fontSize: 8, cellPadding: 2 }, headStyles: { fillColor: [46, 125, 50], textColor: 255 }, alternateRowStyles: { fillColor: [247, 243, 234] }, margin: { left: 12, right: 12 } });
  });
  const blob = doc.output('blob'); downloadBlob(blob, fileStamp(d.title) + '.pdf');
  if (d.drive) blobToDataUrl(blob).then(du => api('file.simpan', { folder: 'Laporan Bulanan', nama: fileStamp(d.title) + '.pdf', base64: du })).catch(() => { });
  toast('PDF diunduh' + (d.drive ? ' dan disalin ke Drive.' : '.'));
});
/** Slip gaji A5. asFile=true → kembalikan File untuk dibagikan. */
async function docSlipPdf(s, asFile) {
  const doc = await pdfDoc('p', 'a5'); const W = doc.internal.pageSize.getWidth();
  doc.setFillColor(46, 125, 50); doc.rect(0, 0, W, 4, 'F');
  doc.setFont('helvetica', 'bold'); doc.setFontSize(16); doc.text('SLIP GAJI', 12, 18);
  doc.setFont('helvetica', 'normal'); doc.setFontSize(10); doc.text(s.NamaGerai || gerai(), 12, 24);
  doc.text('Periode', W - 12, 16, { align: 'right' }); doc.setFont('helvetica', 'bold'); doc.text(blnPanjang(s.Periode), W - 12, 22, { align: 'right' });
  doc.setDrawColor(232, 226, 212); doc.line(12, 30, W - 12, 30);
  doc.setFont('helvetica', 'normal'); doc.setFontSize(9); doc.text('Karyawan', 12, 37); doc.text('ID: ' + s.IDKaryawan, W - 12, 37, { align: 'right' });
  doc.setFont('helvetica', 'bold'); doc.setFontSize(12); doc.text(s.Nama + (s.Jabatan ? ' · ' + s.Jabatan : ''), 12, 43); doc.line(12, 48, W - 12, 48);
  doc.setFont('helvetica', 'normal'); doc.setFontSize(10);
  const rows = [[`Gaji ${s.Skema} (${s.HariKerja} hari)`, rp(s.Upah)], ['Bonus Target Cup', rp(s.Bonus)], ['Cicilan Kasbon', '-' + rp(s.PotonganKasbon)], ['Potongan Selisih Kas', '-' + rp(s.PotonganSelisih)], ['Potongan Lain', '-' + rp(s.PotonganLain)]];
  let y = 57; rows.forEach(([a, b]) => { doc.text(a, 12, y); doc.text(b.replace('−', '-'), W - 12, y, { align: 'right' }); y += 8; });
  doc.setFillColor(220, 245, 214); doc.roundedRect(12, y, W - 24, 16, 2, 2, 'F'); doc.setFont('helvetica', 'bold'); doc.setFontSize(13); doc.setTextColor(27, 94, 32);
  doc.text('Diterima', 17, y + 10.5); doc.text(rp(s.Total), W - 17, y + 10.5, { align: 'right' }); doc.setTextColor(31, 41, 55);
  doc.setFont('helvetica', 'normal'); doc.setFontSize(8); doc.text(`Dibayar ${tglPendek(s.TglBayar)} · Sumber dana: ${s.SumberDana}`, 12, y + 24);
  doc.line(W - 70, y + 52, W - 12, y + 52); doc.setFontSize(9); doc.text('Pemilik ' + (s.NamaGerai || gerai()), W - 41, y + 58, { align: 'center' });
  const name = `Slip-Gaji-${s.Periode}-${String(s.Nama).replace(/\s+/g, '-')}.pdf`; const blob = doc.output('blob');
  if (isOwner()) blobToDataUrl(blob).then(du => api('file.simpan', { folder: 'Slip Gaji', nama: name, base64: du })).catch(() => { });
  if (asFile) return new File([blob], name, { type: 'application/pdf' });
  downloadBlob(blob, name); toast('Slip gaji diunduh.');
}
/** Bukti setoran format struk 80mm dengan QR verifikasi HMAC. */
async function docSetoranPdf(st, asFile) {
  const doc = await pdfDoc('p', [80, 150]); const W = 80; const c = W / 2;
  doc.setFont('helvetica', 'bold'); doc.setFontSize(12); doc.text('BUKTI SETORAN', c, 10, { align: 'center' });
  doc.setFont('helvetica', 'normal'); doc.setFontSize(8); doc.text(st.NamaGerai || gerai(), c, 15, { align: 'center' }); doc.text(st.ID, c, 20, { align: 'center' });
  doc.setDrawColor(200); doc.setLineDashPattern([1, 1], 0); doc.line(5, 24, W - 5, 24);
  doc.setFontSize(8); doc.text('Jumlah Setoran', c, 30, { align: 'center' }); doc.setFont('helvetica', 'bold'); doc.setFontSize(16); doc.text(rp(st.Jumlah), c, 38, { align: 'center' });
  doc.setFont('helvetica', 'normal'); doc.setFontSize(8); doc.line(5, 42, W - 5, 42);
  let y = 48; [['Tanggal', tglPendek(st.Tanggal) + ' ' + st.Jam], ['Karyawan', st.NamaKaryawan], ['Metode', st.Metode], ['Dikonfirmasi', st.DikonfirmasiOleh], ['Waktu konfirmasi', String(st.WaktuKonfirmasi || '').slice(0, 16)]].forEach(([a, b]) => { doc.text(a, 5, y); doc.text(String(b || '-'), W - 5, y, { align: 'right' }); y += 6; });
  doc.line(5, y, W - 5, y);
  const qr = await qrDataUrl(verifUrl(st), 300); doc.addImage(qr, 'PNG', c - 22, y + 4, 44, 44);
  doc.setFontSize(7.5); doc.text('Pindai untuk verifikasi keaslian', c, y + 53, { align: 'center' }); doc.text('Kode: ' + (st.KodeVerifikasi || ''), c, y + 58, { align: 'center' });
  const name = `Bukti-Setoran-${st.ID}.pdf`; const blob = doc.output('blob');
  if (isOwner()) blobToDataUrl(blob).then(du => api('file.simpan', { folder: 'Bukti Setoran', nama: name, base64: du })).catch(() => { });
  if (asFile) return new File([blob], name, { type: 'application/pdf' });
  downloadBlob(blob, name); toast('Bukti setoran diunduh.');
}
