# Assanali Toktasynov — Portfolio

Personal portfolio site: projects, skills, education and contacts.

**Stack:** React + TypeScript + Tailwind CSS v4, built with Vite, deployed on Vercel.

## Run locally

You need [Node.js](https://nodejs.org) 20 or newer.

```bash
npm install      # download the libraries (once)
npm run dev      # start the site at http://localhost:5173
npm run build    # check types and build the final site into dist/
```

## Project structure

```
public/
  Assanali_Toktasynov_CV.pdf   # CV for the "Download CV" button (no phone number)
  favicon.svg                  # browser tab icon
src/
  data.ts                      # ALL text: projects, skills, links — edit this file to update the site
  App.tsx                      # page sections: Nav, Hero, Projects, Skills, Education, Contact
  index.css                    # Tailwind + site colors and fonts (@theme)
  main.tsx                     # entry point, mounts App into index.html
  components/
    StarField.tsx              # twinkling stars on a canvas behind the page
    SigmoidConstellation.tsx   # hero picture: stars along a sigmoid curve
    ProjectCard.tsx            # one project card
    LinkButton.tsx             # round link button
```

## Add or change a project

Open `src/data.ts` and edit the `projects` list. Each project looks like this:

```ts
{
  title: "Project name",
  result: { value: "73.5%", label: "what this number means" },
  summary: "One or two sentences about the task and data.",
  points: ["Finding 1", "Finding 2"],
  tags: ["Python", "pandas"],
  url: "https://github.com/Asanchk/repo-name",
}
```

TypeScript checks that every project has the right fields, so a typo shows up as an error before deploy.

## Deploy on Vercel

1. Push this folder to a GitHub repository.
2. Go to [vercel.com](https://vercel.com), sign in with GitHub, click **Add New → Project** and import the repository.
3. Vercel detects **Vite** automatically (build command `npm run build`, output folder `dist`). Click **Deploy**.
4. Every new `git push` to `main` updates the site automatically.
