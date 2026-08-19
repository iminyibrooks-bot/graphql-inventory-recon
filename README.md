# GraphQL Inventory Recon

Solo Week 2 recon prototype — Power Learn Project, 1Million Devs Software Engineering Evaluation Track ("The Meridian Pivot").

An unfamiliar-tool challenge: GraphQL (Apollo Server) was assigned as the tool to learn independently, with no step-by-step tutorial and no teammate/instructor how-to help, in preparation for Day 3's team build (a live inventory sync service for Northstar Retail Co.).

## What this is

A minimal Apollo Server exposing a GraphQL schema with:
- A `products` query returning all products
- A `product(id: ID!)` query returning a single product by ID

Mock in-memory data only — no real database, in line with the recon scope of this exercise.

## Files

- `schema.graphql` — GraphQL type definitions
- `server.js` — Apollo Server setup, mock data, and resolvers
- `BLOCKER_JOURNAL.md` — full log of errors hit and how each was resolved during the solo build

## Running it

```
npm install apollo-server graphql
node server.js
```

Then open the Apollo Sandbox URL printed in the terminal and try:

```graphql
query GetSingleProduct {
  product(id: "1") {
    name
    price
  }
}
```

## Status

Prototype fully operational — both the list query and single-item query work as expected. See `BLOCKER_JOURNAL.md` for the full troubleshooting trail.
