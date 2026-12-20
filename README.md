# People’s Valley Roller Derby

Static website built with Astro, TypeScript, and CSS. The landing page links to
the [existing league site](https://pioneervalleyrollerderby.com/) during the move.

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
printed by Astro. Changes appear on save. Stop the server with Ctrl+C.

To preview the production build locally:

```sh
nvm exec npm run build
nvm exec npm run preview
```

## Editing the site

- `src/pages/` defines the routes, including the home page and custom 404.
- `src/layouts/` and `src/components/` hold the page shell and shared UI.
- `src/data/site.ts` holds the league name and current website address.
- `src/styles/` contains global styles and shared CSS variables.
- `src/assets/` contains imported artwork. Files in `public/` are copied as-is.

The site lives under `/website/` locally and on GitHub Pages. Use
`import.meta.env.BASE_URL` for internal links and files in `public/`.
For example, `href={import.meta.env.BASE_URL + 'join-us/'}` will point to
the join page once it exists.

## Publishing

In [Settings → Pages](https://github.com/PeoplesValleyRollerDerby/website/settings/pages),
choose **GitHub Actions** as the source. If the first push happened before Pages
was enabled, open [Deploy to GitHub Pages](https://github.com/PeoplesValleyRollerDerby/website/actions/workflows/deploy.yml)
and select **Run workflow** on `main`.

Pushes to `main` build the site with the Node version in `.nvmrc` and publish
`dist/` to <https://peoplesvalleyrollerderby.github.io/website/> when Pages is
enabled. Commit source files and `package-lock.json`. The generated site stays
out of Git.
