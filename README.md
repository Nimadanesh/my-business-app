## PanelHub

online solution for sandwich panel industry.
panelhub is a application that tries to provide a solution for sandwich panel industry to sell their products online. with focus on the customer needs.

---

this documentation is the suggested order to get familiar with the project.

---

⚠️ docs is still in beta (almost like the project itself). we try to make it better as we go.

---

⚠️ before getting into code, it's strongly recommended to read about the product itself in: `Notion -> HQ -> Document Hub`, and watch the demo video that has been provided to you in private chat.

## Technical Overview

here is the minimal overview of the product (tech wise):
![overview](docs/overview.png)

in simple words: the whole project is a nextjs application with a mongodb database.
inside the nextjs application, we have Payload(which is a big part of the tech stack).

as you can see in the picture above:

### Payload (Backend and Admin Panel)

handles backend, genrate apis, manages admin panel, database, auth, RBAC, CRUD, and much more. so you get the point when earlier i said Payload is a big part of the tech stack. make sure you get familiar with it very well. here are some links to get you started:

- [Introduction to Payload](https://youtu.be/ftohATkHBi0)
- [Official Site](https://payloadcms.com/)
- [What is Payload?](https://payloadcms.com/docs/getting-started/what-is-payload)
- [Payload Concepts](https://payloadcms.com/docs/getting-started/concepts)

almost all the backend related stuff and admin panel related stuff i'ts been done mostly using Payload config and sometimes injecting custome functions into Payload.

### NextJS (Frontend/Client)

this is where the final product that the end user sees and interacts with.

we feed quite huge amount of TS shit into codebase and use tools like nextjs (app router), tailwindcss, shadcn, react-hook-form, axios, react-query and much more(check package.json) to create a appealing client for the final user.

---

also take a look at `main Entities/Collections overview` and talk to one of older colleagues to tell you more about the entities and relations between them and the data flow.
after reading the product docs, taking a look at this image will be helpful in the future(you may use it as a reference to get back and read it again in the future):
![entities](docs/entities.png)

---

### Getting Started

- clone the repo
- `cp .env.example .env`
- `pnpm install`
- `pnpm dev`

(database is hosted on iran servers, so if you use VPN and get db connection errors, either bypass db url from vpn settings or ask for help if you need to)
(also make sure to get the `/media` folder from Karim or images won't load (this will be moved to the cloud soon))

---

### Contribution Guide

- create a new branch from `dev`
- make your changes
- test your changes(by hand) and make sure the feature is working as expected
- `git pull origin dev`
- `git merge dev`
- send a pull request to `dev`

---

### More in depth topics with their own docs:

- [Auth](docs/auth.md)
- [RBAC](docs/rbac.md)
- [API](docs/api.md)
- [What Tool for what job?](docs/what-tool-for-what-job.md)
- [Routes](docs/routes.md)
- [Deploy](docs/deploy.md)

---

feel free to update the docs if you think something is missing or wrong.

---

something else? call karim, any time any day !

---

follow the code and `may the source be with you`.
