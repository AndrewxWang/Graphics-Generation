# MapleClips Graphics Generation

Browser tools for the weekly MapleClips videos: `index.html` links to both pages.

- **Lower thirds** (`lower-thirds.html`): see below.
- **Descriptions** (`description.html`): drop a finished Premiere XML (File › Export › Final Cut Pro XML). It reads the `title---channel---clipper.png` lower thirds in timeline order and writes YouTube timestamps (`0:00 <title>` per clip, at least 10 s apart, on/off switch), then the "Featuring Creators" list plus the clipper shoutout, the same as `description_from_xml.py`.
  - Each channel is checked as a Twitch login first, then as a YouTube handle.
  - Any link can be edited or swapped between Twitch and YouTube.
  - PNGs you renamed in Premiere can be credited by hand.
  - Edits are remembered in your browser.
  - Cut-off XMLs work as long as the video tracks are complete.

## Lower thirds

A static page that makes MapleClips lower-third PNGs in the browser. They're 1088×356 and transparent, the same layout the weekly Python build makes, so they drop straight onto V3 in Premiere.

**Single graphic**
- Fill in the title, channel and clipper.
- Pick Twitch (`ttv/`) or YouTube (`yt/@`).
- Optionally replace the "Clipped by" line, e.g. `Twitch: zibyxd`.
- Click **Download PNG**.
- File names follow `title---channel---clipper.png`. Windows-illegal characters become full-width lookalikes, so `description_from_xml.py` can still read them.

**Batch**
- One line per graphic: `title | channel | clipper | optional second line`.
- Start the channel with `@` for YouTube.
- Click **Download zip**.

**Pictures**
- Twitch pictures come from decapi.me and YouTube pictures from unavatar.io. Both work in the browser with no API keys.
- If a picture isn't found, the page uses the Twitch or YouTube logo. You can also upload your own picture.

Everything runs in the browser. There's no server, and nothing you type is stored.

Font: Maplestory Bold (Nexon's free MapleStory typeface).
