# Pixetil Web

A standalone Next.js and TypeScript landing page for Pixetil. The web project runs independently of the desktop app and the proofing service.

## Local preview

Use Node.js 24 or 25 and npm. The installed project can start with `npm run dev`. For a fresh checkout, run `npm ci` first. Open [the local site](http://127.0.0.1:3117). The development and production servers use the same port, so run one at a time.

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the development preview |
| `npm run typecheck` | Check TypeScript |
| `npm run build` | Generate the production build |
| `npm start` | Serve the production build on loopback |
| `npm test` | Test the running preview in installed Chrome at nine widths, including product tour, downloads and FAQ |

Set `SITE_URL` to change the test target. Set `SCREENSHOTS=previews` when running the tests to save fresh captures. See [desktop](previews/page-1440.jpg) and [mobile](previews/page-390.jpg).

## Design

The opening photo doubles as a sample workspace. Select a thumbnail, swipe horizontally, or press the arrow keys to switch frames. Press P to toggle a pick and 0–5 to change the rating. This sample stores decisions in memory for the current visit only.

The graphite canvas, silver mark, Inter type and Ice Blue controls come from the Mac app. Instrument Serif Italic adds contrast to the editorial headlines. The workflow uses screenshots from the actual app, with a separate phone view of the optional self-hosted proofing service.

- `app/page.tsx` contains the content, interactive filmstrip, walkthrough and download dialog.
- `app/globals.css` contains responsive layouts, typography, transitions and reduced motion support.
- `app/layout.tsx` provides the page metadata and local fonts.
- `public/images` contains optimized WebP assets. The sample photography is credited in [PHOTOS.md](PHOTOS.md).

## Desktop downloads

The three binaries in `public/downloads` are local copies excluded from Git. The Apple silicon ZIP contains the Graphite and Ice Blue build. Its ad hoc signature is for local testing and it has no Apple notarization. The x64 Windows installer and portable build have the earlier interface. The desktop app and its dependencies are separate from the web dependencies.

To stage the same release from a fresh checkout on macOS, run `sh scripts/stage-downloads.sh "/path/to/outputs"` with the directory containing Pixetil.app and both Windows executables. When changing releases, update the filenames, sizes and distribution notes in the Downloads component and staging script. Verify signing, distribution rights, host file limits and public URLs before publishing.
