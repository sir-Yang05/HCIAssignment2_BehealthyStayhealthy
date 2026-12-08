RUNNING THE HTML IN VS CODE
===========================

Three ways, easiest first. All of them start from this folder (Assignment 2).

1) LIVE SERVER (recommended, 30 seconds)
----------------------------------------
   a. VS Code -> Extensions (Ctrl+Shift+X) -> search "Live Server" -> Install
      (VS Code may already suggest it: this folder has .vscode/extensions.json).
   b. File -> Open Folder... -> choose "Assignment 2".
   c. In the Explorer, right-click index.html -> "Open with Live Server".
      Port 5500 is already set in .vscode/settings.json.
   d. To open the prototype directly, right-click
      prototype/StayHealthy_Alpha_Prototype.html -> "Open with Live Server".

   Why a server at all: the prototype runs fine by double-clicking the file, but
   the launcher page links to files in other folders (report, PNGs, SVG), and a
   browser opened as file:// blocks those links. Through Live Server every link
   on the launcher works.

2) BUILT-IN PREVIEW (no extension)
----------------------------------
   Open the HTML file, then Ctrl+Shift+P -> "Simple Browser: Show" ->
   http://127.0.0.1:5500/prototype/StayHealthy_Alpha_Prototype.html
   (the server from step 1 must be running).

3) VS CODE TASK, NO EXTENSION AT ALL
------------------------------------
   Terminal -> Run Task... -> "Serve this folder on port 8000".
   Then open http://localhost:8000/ in a browser.
   This uses Python's built-in server; if Python is not installed, use
   "npx serve" from a terminal instead.

DEBUGGING THE JAVASCRIPT
------------------------
   Start Live Server first, then Run and Debug (Ctrl+Shift+D) and pick
   "Prototype in Chrome (start Live Server first)". Breakpoints in the script
   block of the HTML work normally.

WHAT TO OPEN FIRST
------------------
   index.html                          launcher with links to every deliverable
   prototype/StayHealthy_Alpha_Prototype.html   the prototype (32 screens)
   prototype/screens/                  32 PNG renders, 780 x 1688
   report/ITS63504_HCI_Assignment2_G24.pdf     the report
   svg/                                editable SVG assets for Figma
   java/                               optional: the same rules in Java (VS Code project)

TROUBLESHOOTING
---------------
   "Open with Live Server" missing     the extension is not installed or the
                                       window was not reloaded after installing
   Port 5500 already in use            change liveServer.settings.port in
                                       .vscode/settings.json
   Launcher links show "not found"     the page is open as file://, not through
                                       the server - repeat step 1
   Blank page in the prototype          open the browser console (F12); WebGL may
                                       be disabled in a remote desktop session
