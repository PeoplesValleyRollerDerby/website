# People’s Valley Roller Derby

Static website built with Astro, TypeScript, Markdown, and CSS. The Home,
About Us, Join Us, Contact Us, and Support Us pages keep the paths from
the [league’s original site](https://pioneervalleyrollerderby.com/).

## Run locally

From the repository root, use [nvm](https://github.com/nvm-sh/nvm) in zsh or bash.
On a new checkout, install the version in `.nvmrc` and the locked dependencies:

```sh
(nvm install --skip-default-packages)
nvm exec npm ci
```

The parentheses keep the Node switch inside a subshell. With an existing nvm
default, it stays the default. Each `nvm exec` below selects the project version
for that command only. There is no need to run `nvm use` or edit a shell profile.

Start the development server:

```sh
nvm exec npm run dev
```

Open [localhost:4321/website/](http://localhost:4321/website/) or the address
printed by Astro. Changes appear on save. Stop a foreground server with Ctrl+C.
For a background server, run `nvm exec npm run dev -- stop`.

To preview the production build locally:

```sh
nvm exec npm run build
nvm exec npm run preview
```

## Editing the site

- `src/pages/` defines the routes, including the home page and custom 404.
- `src/layouts/` and `src/components/` hold the page shell and shared UI.
- `src/data/site.ts` holds practice times, navigation, email, registration,
  newsletter, video, donation, shop, and social links.
- `src/content/` holds the league history and name change story in Markdown.
- `src/styles/` contains global styles and shared CSS variables.
- `src/assets/` contains the original league photos and name change graphic.
  Astro produces responsive WebP files at build time.
  Files in `public/` are copied as-is.

The site lives under `/website/` locally and on GitHub Pages. Use
`import.meta.env.BASE_URL` for internal links and files in `public/`.
Use the `pages` links from `src/data/site.ts` for existing routes.

## Forms and donations

The newsletter form posts directly to Mailchimp. Set `site.newsletter` to the
public hosted signup URL containing the audience’s `u` and `id` parameters.
`NewsletterSignup.astro` uses those values for the embedded email form. The
Contact Us page also links to Mailchimp’s hosted version. No API key is needed.

Open practice registration goes to Monday, the juniors interest list goes to
Google Forms, and donations and merchandise go to Zeffy. These are live
destinations even when browsing locally.

## Publishing

In [Settings → Pages](https://github.com/PeoplesValleyRollerDerby/website/settings/pages),
choose **GitHub Actions** as the source. If the first push happened before Pages
was enabled, open [Deploy to GitHub Pages](https://github.com/PeoplesValleyRollerDerby/website/actions/workflows/deploy.yml)
and select **Run workflow** on `main`.

Pushes to `main` build the site with the Node version in `.nvmrc` and publish
`dist/` to <https://peoplesvalleyrollerderby.github.io/website/> when Pages is
enabled. Commit source files and `package-lock.json`. The generated site stays
out of Git.
