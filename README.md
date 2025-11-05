name: GitHub Crawler CI

on:
  push:
    branches: [ main ]
  workflow_dispatch:

jobs:
  build:
    runs-on: ubuntu-latest
    services:
      postgres:
        image: postgres:latest
        ports:
          - 5432:5432
        env:
          POSTGRES_USER: postgres
          POSTGRES_PASSWORD: postgres
          POSTGRES_DB: github
        options: >-
          --health-cmd pg_isready
          --health-interval 10s
          --health-timeout 5s
          --health-retries 5

    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: 18
      - run: npm install
      - run: npm run build
      - name: Setup Postgres Schema
        run: node scripts/setup-db.js
      - name: Crawl Stars
        run: node scripts/crawl-stars.js
      - name: Upload DB Dump
        run: pg_dump -U postgres -h localhost github > dump.sql
      - uses: actions/upload-artifact@v3
        with:
          name: github-crawler-output
          path: dump.sql
