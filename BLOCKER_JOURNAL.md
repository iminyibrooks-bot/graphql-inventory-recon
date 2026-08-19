# Developer Blocker & Troubleshooting Journal

**Challenge:** Week 2 Solo Recon — GraphQL (unfamiliar tool)
**Goal:** Build a working GraphQL product query prototype independently

## Resources Consulted

Referenced GraphQL's official documentation and the Apollo Sandbox directly while building and debugging. Also watched a Net Ninja YouTube explainer on GraphQL fundamentals for conceptual orientation (schema/resolver relationship) before attempting the prototype independently.

---

### Log Entry 1: Terminal Environment & Node Binary Missing

* **Timestamp:** Day 1 — Solo Recon Phase
* **Target Feature:** Terminal execution of JavaScript scripts and NPM package initialization.
* **Error / Symptom:** `bash: npm: command not found` and `bash: node.js: command not found`.
* **Root Cause Analysis:** Node/NPM package binaries were either not installed in the active Linux container path or not loaded into the active shell session environment. Additionally, incorrect execution syntax (`node.js` instead of `node`) was attempted.
* **Resolution Steps:** Verified Node installation using `which node`, updated Debian/Ubuntu system repositories via `apt update`, installed Node.js/NPM, and corrected execution syntax to `node server.js`.
* **Status:** Resolved.

---

### Log Entry 2: Package Manager Module Resolution Failure

* **Timestamp:** Day 1 — Solo Recon Phase
* **Target Feature:** Executing package manager utility commands (`npm -v`).
* **Error / Symptom:** `Error: Cannot find module 'semver'` thrown by `node:internal/modules/cjs/loader`.
* **Root Cause Analysis:** System package manager (`apt`) installed conflicting or mismatched global Node/NPM dependencies, breaking internal module resolution paths (`/usr/share/nodejs/npm/...`).
* **Resolution Steps:** Installed Node Version Manager (NVM) to isolate local dependencies, refreshed `.bashrc` settings, and installed Node LTS (`nvm install --lts`) to establish a clean environment.
* **Status:** Resolved.

---

### Log Entry 3: Schema Type Syntax Error

* **Timestamp:** Day 1 — Solo Recon Phase
* **Target Feature:** Executing `node server.js` and initial Apollo Server schema compilation.
* **Error / Symptom:** `Error: Unknown type "Srstring". Did you mean "String"?` thrown by `assertValidSDL`.
* **Root Cause Analysis:** Typo inside `schema.graphql` declaring an invalid primitive type keyword (`Srstring` instead of GraphQL standard scalar `String`).
* **Resolution Steps:** Corrected the typo in `schema.graphql` to `String` and re-executed the server startup process.
* **Status:** Resolved.

---

### Log Entry 4: Client Query Schema Mismatch (Missing Field)

* **Timestamp:** Day 1 — Solo Recon Phase
* **Target Feature:** Fetching field properties inside the Apollo Sandbox query editor.
* **Error / Symptom:** `Cannot query field "price" on type "Product"` thrown inside GraphQL Sandbox.
* **Root Cause Analysis:** Client requested `price` on the `Product` selection set before declaring `price: Float!` inside `schema.graphql`.
* **Resolution Steps:** Added `price: Float!` to the `Product` definition in `schema.graphql`, updated mock object entries in `server.js`, and restarted the Node process.
* **Status:** Resolved.

---

### Log Entry 5: Missing Single Item Query & Resolver

* **Timestamp:** Day 1 — Solo Recon Phase
* **Target Feature:** Querying individual items via argument input (`product(id: "1")`).
* **Error / Symptom:** `Cannot query field "product" on type "Query". Did you mean "products"?`
* **Root Cause Analysis:** Executed a singular `product` query in the client without declaring the argument signature in `schema.graphql` or defining the corresponding resolver logic in `server.js`.
* **Resolution Steps:** Added `product(id: ID!): Product` to the `Query` definition in `schema.graphql`, attached `.find()` array lookup logic inside the `resolvers` object in `server.js`, and restarted the server.
* **Status:** Resolved / Prototype Fully Operational.
