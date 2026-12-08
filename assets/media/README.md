MEDIA FOR THE CALM SESSION (FR16)
=================================

Two files, both committed, both optional at run time.

CalmMusic.mp3
-------------
3 min 04 s, 5.6 MB. Plays on a loop and fades in over about a second. Referenced
by calmSession.html as <audio id="calmAudio" loop preload="none">.

calm-loop.mp4
-------------
19.2 s seamless loop, 640 x 360, 1.4 MB, no audio track. Plays muted, on a loop,
above the WebGL canvas with a screen blend, so the snow only brightens the dark
green field instead of replacing it.

  Source : Mixkit, free stock video (https://mixkit.co/free-stock-video/winter/)
  Licence: Mixkit Free License - free to use, no attribution required.
           Credited on the session screen anyway.

Why this size
-------------
GitHub Pages serves the file as-is with no transcode step. 640 x 360 keeps the
download at 1.4 MB, which matters on the phone this product is designed for. The
layer sits behind a green glow at 75% opacity, so the softness of the upscale is
not visible in normal use.

If you want a sharper version later, download the 720p or 1080p rendition of the
same clip from Mixkit and replace the file; nothing else needs to change. Do not
go above about 5 MB or the session will start slowly on 4G.

Both layers are optional
------------------------
If calm-loop.mp4 is missing or cannot be decoded, the video layer hides itself and
the session continues with light only. Music behaves the same way: if playback is
blocked, the app asks for one tap and carries on silently.

CREDITS SHOWN IN THE APP
------------------------
calmSession.html prints: "Snow footage: Mixkit (free licence) · Music: CalmMusic.mp3"
