List operations often return one page at a time. `registry.paginate` from `@utdk/remote` reads each operation's pagination metadata and walks through the pages for you.

## Stream every item

```ts
import { createRegistryClient } from "@utdk/remote";

const registry = createRegistryClient({ baseUrl: "http://localhost:4000" });

for await (const repo of registry.paginate("github", "repos.listForUser", { username: "octocat" })) {
  console.log(repo);
}
```

## Limit the number of pages

`paginate` fetches up to 20 pages by default:

```ts
const customers = [];
for await (const customer of registry.paginate("stripe", "getCustomers", { limit: 50 }, { maxPages: 5 })) {
  customers.push(customer);
}
```

## Tell it how a provider pages

If an operation declares no pagination metadata, pass `getItems` and `nextArgs`. Each API's **Concepts** page lists the pagination styles its operations declare.
