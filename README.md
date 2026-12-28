# Reaper | Roblox World Builder

A responsive portfolio for Roblox builds, powered by plain HTML, CSS, and JavaScript. Project images and video clips are discovered automatically from `Images/` and `Videos/`. Game UI media is discovered separately from `GUI Images/` and `GUI Videos/`; the Game UI section is hidden while those folders are empty.

## Add a project

1. Add image files to `Images/` and video files to `Videos/`. Add interface screenshots or clips to `GUI Images/` and `GUI Videos/`. Subfolders are supported.
2. Optionally add a title and description for a file under `projectDetails` in `site-config.json`, using its path relative to the repository root:

```json
"projectDetails": {
  "Images/Example.png": {
    "title": "The Overlook",
    "description": "A quiet mountain outpost built above the clouds."
  }
}
```

3. Commit and push to `main`. The GitHub Actions workflow indexes the media and publishes the updated site automatically.

Supported images: AVIF, GIF, JPEG, JPG, PNG, and WebP. Supported video: M4V, MOV, MP4, OGV, and WebM. Browser video playback depends on the codec used.

## Customize your details

Edit `site-config.json` to change the name, bio, description, contact email, or social links. Social links use this format:

```json
"socials": [
  { "label": "Roblox", "url": "https://www.roblox.com/users/your-user-id/profile" }
]
```

To preview locally, run `npm run preview`. This regenerates the media index and serves the site on port `8000`. In a VS Code dev container or Codespace, that port is forwarded and opens in a browser automatically; elsewhere, visit `http://localhost:8000`.

## Change your public status

Open the published site with `?manage` at the end of its URL to open owner settings. Create a fine-grained personal access token for this repository with **Actions: Read and write** permission. Enter the token in the owner settings; it is checked against the GitHub account `itshimreaper`, kept only in memory, and cleared when the dialog closes. After verification, choose **Available**, **In Job**, or **Limited** and save. GitHub Actions updates the status and republishes the site; refresh after the deployment completes to see the updated badge. The status controls remain hidden unless the owner is verified; visitors only see the public status.

## Run tests

Run `npm test` to test recursive media discovery, supported file filtering, metadata overrides, generated titles, and project ordering.

## Publish with GitHub Pages

The workflow in `.github/workflows/pages.yml` builds and deploys the site on every push to `main`. In the repository's **Settings → Pages**, select **GitHub Actions** as the deployment source. The published URL is assigned by GitHub based on the repository owner and name. You can also run the workflow manually from the repository's **Actions** tab.
