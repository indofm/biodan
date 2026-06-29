# Xabi.bio

A guns.lol-style link-in-bio page for **Xabi**. Pure static site (HTML/CSS/JS), no build step.

## File structure

```
.
├── index.html
├── style.css
├── script.js
├── assets/
│   ├── roblox-studio-logo.svg
│   ├── avatar.png
│   └── song.mp3        ← YOU need to upload this yourself, see note below
└── vercel.json
```

## IMPORTANT — about the music file

I didn't include a `song.mp3` file because "Shape of My Heart" is a copyrighted song by Backstreet Boys — I'm not allowed to store or distribute the audio file.

The player on this page is already wired to read `assets/song.mp3`. To make the music actually play:

1. Get an mp3 file you have the rights to use (a song you've bought/licensed, or something you made yourself).
2. Name that file `song.mp3`.
3. Put it in the `assets/` folder, overwriting the placeholder that's there.
4. If the title/artist is different from "Shape of My Heart" / "Backstreet Boys", edit this text in `index.html`:

```html
<span class="player__title">Shape of My Heart</span>
<span class="player__artist">Backstreet Boys</span>
```

Without a real `song.mp3`, the play button will still show up but won't make any sound — that's expected, not a bug.

## Uploading to GitHub

Same as before: extract this folder, then drag its contents (not the wrapper folder itself) into your GitHub repo's upload page — `index.html`, `style.css`, `script.js`, `vercel.json`, `.gitignore`, and the `assets` folder with everything inside it (including the `song.mp3` you added).

## Deploying to Vercel

1. Go to vercel.com and log in with GitHub.
2. Add New, then Project, then select this repo.
3. Leave all settings on default (static site is auto-detected).
4. Deploy.

## Note on browser autoplay

Modern browsers (Chrome, Safari, etc.) block audio from autoplaying without user interaction. That's why this page opens with a "click to enter" screen first — that click is what gives the browser permission to let the audio play once you're on the main page.

## Editing the content

- Profile photo: overwrite `assets/avatar.png`.
- Name, bio, info list (Person I like, Favorite food, etc.): edit directly in `index.html`, inside the `<div class="info-list">` section.
- Social links: replace `href="#"` in the `<div class="links">` section with your real links.
- Colors: change them via the CSS variables in `style.css` (`:root { ... }`).

---

Not an official site of anyone. Made for personal use.
