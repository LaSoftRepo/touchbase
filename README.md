# TouchBase Frontend

React + TypeScript single-page app (Create React App) for surveying and managing employees.

> **Project status: not actively maintained.** This repository is published as-is and is not under active development. Issues and pull requests may not be reviewed.
>
> **Security warning:** the project depends on outdated packages (for example `react-scripts` 5, `node-sass` 8) that may contain known vulnerabilities. Update and audit the dependencies (`npm audit` / `yarn audit`) before using it anywhere beyond local experiments, and do not deploy it to production as is.

This repository contains only the frontend. The backend API it talks to is not included, so without a compatible backend you cannot sign in or see any data. The API base URL is set with `REACT_APP_API_URL`; all requests go to `${REACT_APP_API_URL}/api/v1` and use a Bearer JWT access/refresh token pair.

## Expected API endpoints

Relative to `/api/v1`:

| Area | Endpoints |
| :- | :- |
| Auth | `POST /auth/sign_in`, `POST /auth/password_recovery`, `POST /auth/reset_password`, `POST /token/refresh`, `POST /logout/access`, `POST /logout/refresh` |
| Profile | `GET /my_profile` |
| Users | `GET /users`, `GET /users/filters`, `GET /users/unverified`, `POST /users/invite`, `POST /users/:id/set_role`, `POST /users/:id/set_password`, `GET /user_names` |
| Surveys | `GET`/`POST /surveys`, `GET /surveys/prepared_questions`, `GET`/`PUT /surveys/:id/first_step`, `GET`/`POST /surveys/:id/second_step` |

The `qa` and `employees` branches call a few additional endpoints, see `src/services`. Request and response shapes are in `src/interfaces`.

## Tech stack

- React 18, TypeScript 4
- Create React App (`react-scripts` 5)
- Material UI (MUI 5) and SCSS
- Redux Toolkit with RTK Query for data fetching
- React Router 6
- react-hook-form with yup validation
- axios, react-toastify, react-beautiful-dnd

## Branches

| Branch | Description |
| :- | :- |
| `production` | Base branch |
| `qa` | Work in progress on top of `production`: everything from `employees` plus responses of employees who need help, tab navigation and an extended survey table |
| `employees` | Work in progress on top of `production`: extended employee filters and import of employees from an external HR system |

`qa` and `employees` are unmerged snapshots of feature work, so they may be incomplete or unstable. They are kept for reference.

## Requirements

- Node.js 18 (`node-sass` 8 does not compile on newer versions)

## Setup

```bash
npm install
cp .env.example .env   # set REACT_APP_API_URL to your backend
npm start
```

The app runs at http://localhost:3000.

## License

Licensed under the Apache License, Version 2.0. See [LICENSE](LICENSE) and [NOTICE](NOTICE).

Copyright 2026 LaSoft.
