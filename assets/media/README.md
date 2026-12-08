MEDIA FOR THE CALM SESSION (FR16)
=================================

calmSession.html uses two optional layers on top of the WebGL breathing ring.
Both are optional: if a file is missing the session still runs, light only.

CalmMusic.mp3
-------------
3 min 04 s, 5.4 MB. Plays on a loop, faded in over about a second. Referenced by
calmSession.html as <audio id="calmAudio" loop preload="none">.

calm-loop.mp4   <-- NOT IN THE REPOSITORY YET
---------------------------------------------
The snow footage is not committed yet. Download it from the source page below,
then drop the file in this folder with this exact name: calm-loop.mp4

  Source : https://pixabay.com/videos/snow-winter-forest-4k-4k-video-252149/
  Licence: Pixabay Content License - free for commercial use, no attribution
           required. We credit it on the session screen anyway.

Do NOT commit the 4K download. Pick the smallest rendition and keep it small:

  resolution   1280 x 720 (or 720 x 1280 portrait, whichever the source offers)
  length       trim to 15-20 s and loop it; a 4K three-minute file is 50 MB+
  size target  under 5 MB, ideally under 3 MB
  audio        none - the music is a separate file, so strip the audio track
  codec        H.264 in an .mp4 container (widest browser support)

If you have no video editor, the quickest route on Windows is Clipchamp (built
into Windows 11) or HandBrake: open the 4K file, resize to 720p, trim 20 s,
remove the audio track, export as MP4.

Why the file is optional
------------------------
GitHub Pages serves the file as-is and there is no transcode step, so an
oversized video would make the session slow to start on a phone. The code hides
the video layer and shows a short notice if the file is missing or fails to
load, which is also what happens on a slow connection.

CREDITS SHOWN IN THE APP
------------------------
calmSession.html prints: "Snow footage: Pixabay · Music: CalmMusic.mp3"
