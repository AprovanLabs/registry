# query

<!-- id: latest-row -->
Each call runs in its own transaction when it has no explicit transaction block. A later call sees every write that an earlier call committed, if no one else changed the row. See [PostgreSQL transaction isolation](https://www.postgresql.org/docs/current/transaction-iso.html).

<!-- id: atomic-call -->
Several statements sent in one call, without `params` or explicit transaction control, run as a single transaction. If one fails, none of them takes effect. See [PostgreSQL multiple statements](https://www.postgresql.org/docs/current/protocol-flow.html#PROTOCOL-FLOW-MULTI-STATEMENT).
