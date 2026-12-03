# How GitHub Works

**Website:** This guide is also available as a one-page website. Open `index.html` in your browser to view it.

**Next.js app:** The `hello claude` folder contains a Next.js app (App Router, TypeScript, Tailwind, ESLint) created with `create-next-app`. Run `npm install` then `npm run dev` inside it and open http://localhost:3000. The homepage shows a "Hello, Mark!" greeting. Requires Node.js.

**Git** is a tool that tracks changes to your files on your computer. **GitHub** is a website that hosts Git projects online, so you can back them up and work with others.

## Key Terms

- **Repository (repo):** A project folder and its history.
- **Commit:** A saved snapshot of your changes, with a short message.
- **Branch:** A separate line of work that leaves the main branch untouched.
- **Remote:** A copy of your repo hosted elsewhere, such as on GitHub.
- **Push / Pull:** Send your commits to the remote, or bring new ones down.
- **Pull request (PR):** A request to review and merge one branch into another.
- **Clone:** Download a copy of a repo to your computer.
- **Fork:** Make your own copy of someone else's repo on GitHub.

## Typical Workflow

1. Clone a repo, or create one.
2. Create a branch for your change:
   ```bash
   git switch -c my-change
   ```
3. Edit your files, then stage and commit them:
   ```bash
   git add .
   git commit -m "Describe your change"
   ```
4. Push the branch to GitHub:
   ```bash
   git push -u origin my-change
   ```
5. Open a pull request on GitHub.
6. After review, merge it into the main branch.

Steps 4–6 require your repo to be connected to GitHub. In a brand-new repo, make a first commit on `main` and push it before creating other branches.
