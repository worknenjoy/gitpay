---
layout: doc
lang: en
title: Run Gitpay locally
subtitle: Clone the repository, set up the database, and run the API and the web app on your machine.
description: How to run Gitpay locally with Node.js and PostgreSQL or with Docker, run migrations and seeds, and start the API and the frontend.
tags: developers, setup, local-development, docker
redirect_from:
  - /docs/en/installation/
  - /docs/en/assets/
  - /docs/en/structure/
---

The repository's `README.md` and `CONTRIBUTING.md` are the reference if anything here differs.

## Requirements

- **Node.js 24**, see `.nvmrc`, and npm
- **PostgreSQL**, with databases `gitpay_dev` and `gitpay_test`
- Or **Docker** and Docker Compose instead of a local Node.js and PostgreSQL

## Run with Node.js

```bash
git clone https://github.com/worknenjoy/gitpay.git
cd gitpay
npm install
cd frontend && npm install && cd ..

cp .env.example .env      # then fill in what you need, see Environment variables
npm run create:db:dev     # create gitpay_dev, if it doesn't exist
npm run migrate:dev       # create the tables
npm run seed:dev          # optional: sample data
```

Start the two processes in separate terminals:

```bash
npm run start:dev            # API on http://localhost:3000, reloads on change
cd frontend && npm run dev   # web app on http://localhost:8082
```

Database credentials are in `src/config/config.json`, per environment.

## Run with Docker

```bash
docker-compose up                              # app on http://localhost:8082
docker-compose -f docker-compose.test.yml up   # tests
```

On Linux, use `docker-compose-linux.yml`.

## Database commands

| Command | What it does |
|---|---|
| `npm run migrate:dev` | Run pending migrations |
| `npm run rollback:dev` | Undo the last migration |
| `npm run seed:dev` | Load seed data |
| `npm run reset:dev` | Drop and recreate everything. Destructive. |
| `npx sequelize migration:create --name <name>` | Create a migration |

Add `:test` to run them against the test database, for example `npm run migrate:test:dev`.

## What works without credentials

You can browse the app, sign up with email and import public issues with a local database alone. These need credentials in `.env`:

| Feature | Needs |
|---|---|
| Sign in with GitHub, private repositories, solution checks | `GITHUB_ID`, `GITHUB_SECRET` |
| Card payments, invoices, payouts | Whop or Stripe keys, see [Payment providers](/docs/en/payment-providers/) |
| Emails | `SENDGRID_API_KEY` |
| Scheduled jobs on Inngest | `INNGEST_ENABLED`, `INNGEST_DEV` |

Every variable is in [Environment variables](/docs/en/environment/).

## Next steps

{% include related.html pages="environment,testing,contributing" %}
