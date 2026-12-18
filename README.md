# ABSLT ZERO: VJ, LD and streaming guides

**Open the guides: https://mchauge.github.io/CLUB-ABSLT-ZERO/**

[Visit the world in VRChat](https://vrchat.com/home/launch?worldId=wrld_0fceefa5-694b-4535-9c8b-82feeb74d776)

![The main room of ABSLT ZERO with LED ceiling panels, beams and CO2 jets](docs/img/hero.webp)

ABSLT ZERO is a drum & bass and house club in VRChat, with LED walls, a moving LED ceiling and a full DMX rig. This repo has the guides and files for the people who run the show.

| You are | Guide | Files |
|---|---|---|
| VJ | [VJ guide](https://mchauge.github.io/CLUB-ABSLT-ZERO/vj.html) | [Template PNG](docs/downloads/VJ/Club_ABSLTZERO_VJ_PixelMap_1920x1080.png), [slice list CSV](docs/downloads/VJ/Club_ABSLTZERO_VJ_PixelMap_1920x1080.csv), [Resolume preset](docs/downloads/VJ/Club_ABSLTZERO_VJ_Resolume_AdvancedOutput.xml), [Ghost Arcade project](docs/downloads/VJ/Club_ABSLTZERO_VJ_GhostArcade_Template.gha) |
| LD | [LD guide](https://mchauge.github.io/CLUB-ABSLT-ZERO/ld.html) | [MVR](docs/downloads/LD/Club_ABSLTZERO_DMX_Patch.mvr), [patch sheet CSV](docs/downloads/LD/Club_ABSLTZERO_DMX_Patch.csv), [VRSL JSON](docs/downloads/LD/Club_ABSLTZERO_DMX_Patch.json), [fixture profiles](docs/downloads/LD/Fixture%20Profiles) |
| Streamer | [Camera and streaming](https://mchauge.github.io/CLUB-ABSLT-ZERO/camera.html) | |
| Staff | [World controls](https://mchauge.github.io/CLUB-ABSLT-ZERO/controls.html) | |

Want everything at once? Download the [VJ + LD pack (ZIP)](docs/downloads/Club_ABSLTZERO_VJ_LD_Pack.zip).

## The short version

**Stream frame:** 1920 × 1080. Keep the bottom 208 pixels (Y 872 to 1080) clear, because they carry the DMX signal.

**VJs**
- Big picture and Mirror take any 16:9 video. The VJ pixel map gives each of the 45 LED surfaces its own slice.
- Staff pick the layout on the tablet, on the Stream tab.
- Ready-made files for two example programs: a [Resolume](https://resolume.com/) Advanced Output preset and a [Ghost Arcade](https://ghostarcade.live/) project. The Ghost Arcade project also sends a 1920 × 1080 Spout output named `ABSLT-ZERO` for OBS.

![The pixel map template showing on every LED surface in the room](docs/img/layout-pixelmap.webp)

**LDs**
- VRSL Grid Node in horizontal mode, 3 universes. The club uses universes 1 and 2, with 61 fixtures.
- Use the fixture profiles from this repo. VRSL's standard wash profile has the colour channels in the wrong place.
- When video and DMX share the stream, the video goes at X 185, Y 0, at 1550 × 872 pixels. This does not apply to the pixel map.
- Staff switch Lights to DMX on the tablet, on the Stream tab.

**Streamers**
- Put your VRChat camera in the camera box backstage. It then sees the club's own multi-camera feed, full frame.
- We recommend the camera's **Spout Stream** output, received in OBS with the [Spout2 plugin](https://github.com/Off-World-Live/obs-spout2-plugin).
- Set Camera quality to Ultra and switch on KEEP FEED ON before you walk away.

## Changing the site

The site is plain HTML in [`docs/`](docs), with no build step. GitHub Pages serves it from the `main` branch, `/docs` folder.

The pixel map and the fixture table are drawn from the CSV files in `docs/downloads/`. Replace a CSV and the page follows. When the LED layout or the patch changes, replace the other files and the ZIP too, and check the numbers written in the guides.

To preview it on your own computer:

```
python -m http.server 8000 -d docs
```

Then open http://localhost:8000. Opening the files directly will not load the map or the table.

## Links

- VRChat world: [ABSLT ZERO](https://vrchat.com/home/launch?worldId=wrld_0fceefa5-694b-4535-9c8b-82feeb74d776)
- VRChat group: [ABSZRO.7803](https://vrc.group/ABSZRO.7803)
