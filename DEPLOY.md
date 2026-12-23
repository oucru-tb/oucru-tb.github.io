# Hosting the compendium on GitHub Pages

[Tiếng Việt](DEPLOY.vi.md)

The site is static. It needs no server and no database. GitHub Pages hosts it free.

## Before you start

**The repository must be public.** On a free GitHub plan, Pages only works for public repositories. A private repository needs Pro, Team or Enterprise. You can keep it private while writing and make it public when you want the site live.

All content is still marked **Draft** until group leaders review it. Consider that before making it public.

## Steps

### 1. Create the repository

Go to https://github.com/new

- **Repository name:** `oucru-tb-course`
- Choose **Public** (or Private if your account has a paid plan)
- Do **not** tick "Add a README file"; this repository already has one

Click **Create repository**.

### 2. Push the code

Unzip `oucru-tb-course.zip`, open a terminal (macOS, Linux) or Git Bash (Windows) in the unzipped folder, and run:

```bash
cd oucru-tb-course
git remote add origin https://github.com/<YOUR-USERNAME>/oucru-tb-course.git
git branch -M main
git push -u origin main
```

Replace `<YOUR-USERNAME>` with your GitHub username. The folder is already a git repository with history, so there is no need to run `git init`.

If GitHub asks for a password, use a **personal access token**, not your account password. Create one under Settings > Developer settings > Personal access tokens > Tokens (classic), with the `repo` scope.

### 3. Turn on GitHub Pages

In the repository, go to **Settings > Pages**.

Under **Build and deployment**, set **Source** to **GitHub Actions**.

That is the only setting. The repository already contains `.github/workflows/pages.yml`, which runs `scripts/build_site.py` and publishes the `site/` folder.

### 4. Wait for the first run

Open the **Actions** tab. A run called "Deploy site to GitHub Pages" will appear. The first run takes one to two minutes.

When it finishes the site is at:

```
https://<YOUR-USERNAME>.github.io/oucru-tb-course/
```

The address also appears in Settings > Pages once the run completes.

### 5. From then on

Every `git push` to `main` rebuilds and updates the site automatically. Nothing else is needed.

If you edit lessons locally, run `python scripts/build_site.py` before committing to check it locally, but this is optional: the workflow rebuilds on GitHub anyway.

## Creating the repository in an organization

At step 1, https://github.com/new has an **Owner** field next to the repository name. Click it and choose the organization instead of your personal account. Everything else is the same; only the address changes:

```bash
git remote add origin https://github.com/<YOUR-ORG>/oucru-tb-course.git
```

The site will be at `https://<YOUR-ORG>.github.io/oucru-tb-course/`

Three things to know:

- You need permission to create repositories in that organization. If the Owner list does not show it, the organization restricts repository creation to owners, or you are not a member.
- GitHub Pages on a private repository in an organization needs Team or Enterprise. A public repository is free, including on a free organization plan.
- If the organization enforces SAML single sign-on or restricts GitHub App access, you must authorize your token or the app, or the push is refused.

You can also start in your personal account and transfer to the organization later, under Settings > General > Transfer ownership. The old address then redirects to the new one.

## Custom domain

In Settings > Pages, under **Custom domain**, enter the domain. Then, at your domain provider, point a CNAME record at `<YOUR-USERNAME>.github.io`. GitHub issues an HTTPS certificate within a few minutes.

## Troubleshooting

| Symptom | Usual cause |
| --- | --- |
| Site returns 404 | Pages not enabled, or the first Actions run has not finished |
| Page loads but is blank | Open the browser console; usually `assets/data.js` was not built |
| Images missing | `site/media/` was not committed; check with `git status` |
| Actions run fails | Open the run and read the log of the `python scripts/build_site.py` step |
| No Source option in Settings > Pages | The repository is private on a free plan |

## A note on feedback

The feedback and review buttons post straight to your Google Form. That works for anyone who opens the site, with or without a GitHub account. No data is stored on GitHub.
