# Fact-check: What is RDS Proxy?

Checked 2027-01-01 against the official pages linked below. "Screen" marks on-screen text or what a
diagram shows; everything else is narration. The `docs.aws.amazon.com` pages quoted in the table were opened and
read. Some `aws.amazon.com` pages came back only as short excerpts, so no row depends on them alone.

| # | Claim (segment) | Verdict | Source | Evidence |
|---|---|---|---|---|
| 1 | Lambda scales out fast (1) | supported | https://docs.aws.amazon.com/lambda/latest/dg/lambda-concurrency.html | "every 10 seconds, Lambda can allocate at most 1,000 additional execution environment instances [...] to each of your functions." |
| 2 | The database's connection limit doesn't scale with it (1) | supported | https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/CHAP_Limits.html | "The maximum number of simultaneous database connections varies by the DB engine type and the memory allocation for the DB instance class." It depends on the database, not on how many functions connect. |
| 3 | A Lambda function can open its own direct connection to the database (2, Say and Screen) | supported | https://docs.aws.amazon.com/lambda/latest/dg/services-rds.html | "You can connect a Lambda Event Function to an Amazon Relational Database Service (Amazon RDS) database directly and through an Amazon RDS Proxy." |
| 4 | In a rush, Lambda runs more copies (2, Say and Screen) | supported | https://docs.aws.amazon.com/lambda/latest/dg/lambda-concurrency.html | "As your Event Function receives more concurrent requests, Lambda scales up the number of execution environment instances in response." See Judgments. |
| 5 | Each copy opens its own connection (2, Say and Screen) | supported | https://docs.aws.amazon.com/lambda/latest/dg/best-practices.html, with row 9 | "Initialize SDK clients and database connections outside of the function handler [...] Subsequent invocations processed by the same instance of your function can reuse these resources." Each new instance runs that code for itself. |
| 6 | A hundred copies can mean a hundred connections (2) | supported | https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/rds-proxy-best-practices.usage-scenarios.html, with rows 4 and 5 | For apps on Lambda: "the database might exceed its connection limit leading to client-facing errors." One connection per copy gives the hundred. Keep "can". |
| 7 | Past the limit, the database refuses new connections (2, Say and Screen) | supported | same page as row 6 | "when a database exceeds its connection limit, it immediately returns an error to the client." |
| 8 | A copy can reuse its connection for a later order (2, Say and Screen) | supported | https://docs.aws.amazon.com/lambda/latest/dg/lambda-runtime-environment.html | "if your Lambda function establishes a database connection, instead of reestablishing the connection, the original connection is used in subsequent invocations." |
| 9 | A copy can't lend its connection to another copy (2, Say and Screen) | supported | same page as row 8, and the page in row 6 | Lambda runs each copy in "a secure and isolated runtime environment." / Lambda-backed apps can have connection churn "with no possibility to implement connection pooling on the application side." |
| 10 | RDS Proxy sits between the functions and the database, and functions connect to the proxy (3, Say and Screen) | supported | https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/rds-proxy.howitworks.html | "RDS Proxy handles the network traffic between the client application and the database." / "you specify the proxy endpoint to allow Lambda functions to access your database" |
| 11 | Every copy keeps its own line to the proxy (3, Say and Screen) | supported | same page as row 10 | "You can open many simultaneous connections to the proxy" |
| 12 | The proxy keeps a small pool of open database connections (3, Say and Screen) | supported | same page as row 10 | "The connections that a proxy keeps open and available for your database applications to use make up the *connection pool*." / "the proxy keeps a smaller number of connections open to the DB instance or cluster." |
| 13 | The proxy lends a copy a connection for its order, then takes it back when the order's saved (3, Say and Screen) | supported | same page as row 10 | "RDS Proxy performs all the operations for a transaction using one underlying database connection." / "The connection becomes available for use by a different session when the transaction ends." See Judgments. |
| 14 | The proxy can lend the same connection to a different copy (3, Say and Screen) | supported | same page as row 10 | "By default, RDS Proxy can reuse a connection after each transaction in your session." With row 13, the next session can be a different copy's. |
| 15 | An unused connection stays open in the pool (3, Screen) | supported | https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/rds-proxy-connections.html | "With a high value, the proxy leaves a high percentage of idle database connections open." |
| 16 | A few connections can serve a lot of copies (3) | supported | page in row 6 | The proxy can "translate a large number of client connections to a much smaller number of back-end database connections." |
| 17 | If every connection is busy, the next order waits at the proxy (4, Say and Screen) | wrong | https://docs.aws.amazon.com/AmazonRDS/latest/APIReference/API_ConnectionPoolConfiguration.html and https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/rds-proxy-connections.html | The wait "only applies when the proxy has opened its maximum number of connections and all connections are busy with client sessions." Below the maximum, the proxy opens another: "This setting allows the proxy to establish these connections as the workload needs them." |
| 18 | When a connection frees up, the waiting order goes through (4, Say and Screen) | supported | page in row 6 | "When RDS Proxy needs to borrow a connection from the pool but the pool is already at capacity, the proxy can wait for a connection to become available." |
| 19 | The wait has a limit (4, Say and Screen) | supported | https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/rds-proxy-connections.html | "You can choose how long RDS Proxy waits for a database connection in the connection pool to become available for use before returning a timeout error." |
| 20 | You get smoother failover (5, Say and Screen) | supported | page in row 10 | "RDS Proxy connects to the standby database without dropping idle application connections. This helps speed up and simplify the failover process." See Judgments. |
| 21 | Functions can sign in with IAM (5, Say and Screen) | supported | page in row 10, and https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/lambda-rds-connect.html | "You can connect to the proxy using an IAM role even if the proxy connects to the database using the database user and password authentication method." / "You can take advantage of any AWS Identity and Access Management (IAM) authentication that you already have for Lambda functions" See Judgments. |
| 22 | The proxy is billed by the hour (5, Say and Screen) | supported | https://docs.aws.amazon.com/lambda/latest/dg/services-rds.html | "Amazon RDS charges an hourly rate for proxies based on the database instance size" |
| 23 | The proxy doesn't speed up queries (5, Say and Screen) | supported | page in row 6 | There is "one additional network hop per query", and "you typically observe added latency in the low single-digit milliseconds". See Judgments. |
| 24 | Many Lambda copies on one RDS or Aurora database: use RDS Proxy (6, Say and Screen) | supported | https://docs.aws.amazon.com/lambda/latest/dg/services-rds.html | "We recommend using Amazon RDS Proxy for Lambda Event Functions that make frequent short database connections, or open and close large numbers of database connections." See Judgments and Optional changes for the engines. |
| 25 | Only a few steady connections: connect directly (6, Say and Screen) | supported | same page as row 24 | "Direct connections are useful in simple scenarios, and proxies are recommended for production." See Judgments. |

## Required fixes
- Claim 17 is wrong as written (segment 4, Say and Screen). Busy connections alone don't make an order wait. If the
  pool is below its maximum size, the proxy opens another connection. Orders wait only when the pool is full and all
  of it is busy.
  - Suggested **Say**: "The pool has a maximum size. When it's full and every connection is busy, the next order waits
    at the proxy. When one frees up, it goes through. That wait has a limit too."
  - Suggested **Screen**: on "full", add a note by the two connection boxes reading Pool is full. Change the title to
    "When the pool is full". The rest of the scene then works, including never showing a third connection box.

## Judgments
- **"Takes it back when the order's saved" (claim 13, flagged by the script-writer):** fine. A saved order is a
  committed one, and the connection is released when the transaction ends. If a function keeps a transaction open after
  the insert, the connection isn't released until it commits. Don't change it to "after each query".
- **Pinning (claims 13 and 14):** some sessions keep their connection until they end. On MySQL, "Prepared statements
  cause the proxy to pin the session", and many drivers use them, so this is less rare than `idea.md` suggests. "Can
  lend" and "can serve" cover it. Don't strengthen them to "always" or drop the "can".
- **"Smoother failover" (claim 20, flagged):** fine unqualified, because it doesn't promise a failover with no errors.
  "Only connections that are in the middle of a transaction or SQL statement are canceled." Don't change it to
  "seamless" or "no downtime". It does need somewhere to fail over to: a Multi-AZ setup on RDS, or a reader on Aurora.
- **"Functions can sign in with IAM" (claim 21, flagged):** fine. It covers signing in to the proxy, and it has to be
  configured. From there, the proxy reaches the database with a Secrets Manager secret or, since September 2025, with
  IAM on MySQL and PostgreSQL. SQL Server has no end-to-end version. Don't add "no passwords".
  - It isn't exclusive to the proxy. A function can also use IAM directly with RDS for MariaDB, MySQL and PostgreSQL.
    AWS lists it as a proxy benefit, so "you also get" is fair, but don't add "only with the proxy".
- **"Lambda runs more copies" (claim 4):** true for default Lambda, where a copy handles one event at a time. Lambda
  Managed Instances let one copy handle several. Don't add "always" or "one copy per event".
- **"Billed by the hour" (claim 22):** fine. Partial hours are billed by the second with a 10-minute minimum, and the
  rate follows the database's size, not its traffic. Don't say "billed per connection".
- **"Doesn't speed up queries" (claim 23):** fine. AWS does say the proxy can "improve your database performance",
  because it takes connection work off the database. Keep the word "queries", and don't say "doesn't help performance".
- **"Connect directly" (claim 25):** fair for a few steady connections. AWS recommends a proxy for production in
  general, so keep both "only" and "a few", and don't suggest the proxy is a waste there.

## Consistency with earlier videos
No contradictions. Video 007 says three uploads at once means three copies, which matches segment 2. Videos 003 and 010
say RDS fails over to a Multi-AZ standby, and that's the failover the proxy smooths. Video 010 lists Oracle and Db2 as
RDS engines, and RDS Proxy supports neither. See Optional changes.

## Recent changes
- RDS Proxy for SQL Server 2022 was announced on 2026-10-14. SQL Server 2025 isn't supported yet.
- The Aurora document history adds Aurora PostgreSQL 18 (July and August 2026) and global databases (September 2026).
- Searches for November and December 2026 found nothing about RDS Proxy or Lambda database connections. None of these
  changes affects the script.

## Optional changes
Accurate for the databases most students will use, but these would be safer.
- Claim 24: "RDS Proxy isn't available for" RDS for Db2 or RDS for Oracle
  (https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Concepts.RDS_Fea_Regions_DB-eng.Feature.RDSProxy.html). Add a
  point to the "What to know" column in segment 5: "Not for Oracle or Db2". To say it as well, end the segment with "And
  it doesn't support Oracle or D B two."
- Claim 25: "you can connect directly" is a little closer to AWS's advice than "connect directly".

## Notes for the diagrams
- Segment 2: the refused copy never gets a connection, so its order is never sent. Stop the order well short of the
  database and keep the note on the connection. Don't show a saved order being lost, and don't label it "data lost".
- Segment 2: the database stays up and keeps its existing lines. Only the new connection fails.
- Segment 2: three lines working and a fourth refused is only a small drawing. Don't label three or four as the limit.
- Segment 3: keep the line from every copy to the proxy the whole time. The saving is between the proxy and the
  database, not between the functions and the proxy.
- Segment 3: no line may go from a copy straight to the database, or from a copy to a connection box.
- Segment 3: the first order must be absorbed, and Connection 1 clear, before the second order enters it. A connection
  carries one transaction at a time, so never show two orders in one connection box.
- Segment 3: Connection 1 stays open between the orders. Don't fade it out or redraw it.
- Segment 3: using Connection 1 again is what can happen, not a rule. Don't label a connection as belonging to a copy.
- Segment 4: show the pool as full before the third order arrives. Without that, the scene repeats the error in claim 17.
- Segment 4: the waiting order stops at the proxy, not at the database, and shouldn't look refused or failed.
- Segment 4: the waiting order enters Connection 1 only after the order there has been absorbed. Don't put a number of
  seconds on the wait. It's configurable, from 0 to 300 seconds.
- Segment 5: don't add a figure for failover. AWS quotes different ones for different engines.

## Pages that couldn't be read in full
- The RDS Proxy product and pricing pages, and the What's New posts, returned excerpts only. The pricing page's rate
  tables didn't load. Row 22 uses the Lambda guide instead.
- Only the first 100,000 characters of each document history page were read. That covers all the 2026 entries on the
  RDS page. The Aurora page's 2026 entries listed above came from the same first part.
- The RDS Proxy prescriptive guidance PDF named in `idea.md` wasn't opened. Row 23 uses the Aurora User Guide.
