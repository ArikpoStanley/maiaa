## Gitflow workflow

- our git flow is based on: https://www.atlassian.com/git/tutorials/comparing-workflows/gitflow-workflow
- we will use `rebase strategy`

### Branch types

CI/CD TESTING

- we have two types of branches:
  - protected branches
  - feature branches

#### Protected branch

- `main`
- `dev`

##### `dev branch`

- `dev branch` is main branch for development
- we should make PR to `dev branch`

#### Feature branch

- `branch name convention` would be: `SCRUM_{ticket_number}` and it will be controlled by `commitlint tool` as part of CI pipeline

## Design system

- All our UI components are placed under `src/components/ui` directory, and are imported with `@ui` alias path.
- Always check for existing components before creating a new one.

## Getting Started

First, run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/basic-features/font-optimization) to automatically optimize and load Inter, a custom Google Font.
