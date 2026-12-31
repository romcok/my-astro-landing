# My personal landing page

A small landing page built with [Astro](https://astro.build) and [Tailwind CSS](https://tailwindcss.com). See it live at [romcok.com](https://romcok.com).

![Landing page](./assets/screenshot.png)

## Make it yours

The repository holds only an example person. Your own texts and pictures live in the folder `my`, which Git ignores, so they never end up in your public repository.

```bash
cp -r example my
```

Then change the files in `my`. The page is built from `my` when it exists, otherwise from `example`.

Everything you need to change is in `my/config.json`:

| Key                | What it is                                                    |
| :----------------- | :------------------------------------------------------------ |
| `site`             | Address of your site                                          |
| `title`            | The big heading                                               |
| `lines`            | Sentences under the heading, they fold and unfold one by one  |
| `linkLabel`        | Text of the link                                              |
| `linkUrl`          | Where the link goes                                           |
| `city`             | Where the page was made, for the footer                       |
| `githubRepository` | Your repository, used in the corner and in the footer         |
| `cloudflareToken`  | Token for Cloudflare Web Analytics, leave it empty to skip it |

The heading is a drawing, `my/title.svg`, it is what gives the letters their soft corners. Replace it together with `title`.

`my/share.jpg` is the picture shown when somebody shares the link, 1200 x 630 px.

## Commands

| Command            | Action                                              |
| :----------------- | :-------------------------------------------------- |
| `pnpm install`     | Installs dependencies                               |
| `pnpm run dev`     | Starts a local server at `localhost:4321`           |
| `pnpm run build`   | Checks the types and builds the site into `./dist/` |
| `pnpm run preview` | Shows the built site locally                        |
| `pnpm run deploy`  | Builds the site and puts it on Cloudflare           |

You need Node 22.23.4 or newer.

## Deployment

The build is a plain static site, so any static hosting will do. `wrangler.jsonc` is ready for Cloudflare Workers: change `name` to your own and run `pnpm run deploy` on the computer where you have your `my` folder. A build started from the repository itself would publish the example.

## License

The code is released under the [MIT License](./LICENSE.md).
