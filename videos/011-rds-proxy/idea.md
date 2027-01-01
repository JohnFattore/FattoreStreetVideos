# What is RDS Proxy?

**Question:** What is RDS Proxy, and why use it with Lambda?
**Takeaway:** Every running copy of a Lambda function opens its own database connection, and a database only
allows so many. RDS Proxy sits in between and lets many copies share a small pool of connections.
**Why it's searched:** Lambda scales out on its own, but the database's connection limit doesn't scale with it, so
a function that worked in testing fails under load with "too many connections". The usual advice, opening the
connection outside the handler, helps less than people expect, because copies can't share it. AWS has a Knowledge
Center article and a Compute Blog post on using RDS Proxy with Lambda, and AWS Builder Center, DEV Community and
HackerNoon all carry guides to the same problem.
**Points:**
- The problem: video 007 showed that more events at once means more copies at once. Each copy opens its own
  connection, so a hundred copies can mean a hundred connections. Past the database's limit, new ones are refused.
- Reuse doesn't fix it: a copy can keep its connection for its next event, but it can't lend it to another copy.
- The fix: the functions connect to the proxy instead. It keeps a small pool of open database connections, lends
  one out for a transaction, then lends the same one to another copy.
- When the pool is busy: a query waits at the proxy for a free connection, instead of adding one more connection to
  the database. The wait has a limit.
- What else you get, and what it costs: it helps with failover, and functions can sign in with IAM. But it bills by
  the hour, and it doesn't make queries faster.

**Scene outline:**
- hook-title: What is RDS Proxy? | Why Lambda needs it. Open on the contrast: Lambda scales out fast, and your
  database's connection limit doesn't.
- diagram: the problem. One copy of an order function connects to the database and saves an order. Then a burst:
  more copies appear, each drawing its own line to the database. The last copy's line doesn't connect, with a
  problem note reading Too many connections.
- diagram: sharing. The same copies, now joined to an RDS Proxy box, which has just two connections to the database.
  One copy's query goes through the proxy and over connection 1, and finishes. Then a different copy's query goes
  over the same connection 1. Note: Same connection, different copy. This is the core scene, so give it the most time.
- diagram: a full pool, on the same layout. Both connections are in use when a third query arrives. It stops at the
  proxy, with a note reading Waits its turn. A connection frees up, and the query goes through.
- side-by-side: You also get (smoother failover; sign in with IAM) | What to know (billed by the hour; doesn't speed
  up queries). This is new information, so don't say when to use the proxy here.
- recap: title "Do you need it?" | Many Lambda copies, one RDS or Aurora database → RDS Proxy | A few steady
  connections → Connect directly. Spoken as full sentences that ask the question again and answer it.

If the script runs long, fold the full pool into the end of the sharing scene. Never cut the sharing scene.

**For the script and visuals:**
- Say "copies", as video 007 did, not "execution environments". Say "lends" or "shares" before "pool", and leave out
  "multiplexing" and "pinning".
- Define a connection in passing: the open line a function uses to talk to the database.
- Draw each pool connection as a small box between the proxy and the database (Connection 1, Connection 2). Two
  lines between the same two nodes would sit on top of each other.
- The copies and connections on screen are a small drawing of a big number. Don't label two or four as a real limit.
- Use the `function` icon for the copies and `database` for the database only. The proxy has no icon of its own, so
  use a plain labeled box. Don't use `gateway`, which means an internet gateway in video 006.

**Accuracy risks:**
Checked on 2027-01-01 from search summaries of the pages below, not the full pages. The fact-checker should open
each page and quote it. Where a risk says "not confirmed", the search didn't back it up.
- "Each copy handles one event at a time": true for default Lambda. Lambda Managed Instances can send several
  requests to one copy, which may hold its own pool. Avoid "always". Sources:
  https://docs.aws.amazon.com/lambda/latest/dg/lambda-concurrency.html and
  https://docs.aws.amazon.com/lambda/latest/dg/lambda-managed-instances-nodejs-runtime.html
- "Every event opens a new connection": wrong if the connection is opened outside the handler, because the same copy
  reuses it for later events. Say each copy has its own. "A hundred copies, a hundred connections" assumes one per
  copy, so say "can". Source: https://docs.aws.amazon.com/lambda/latest/dg/best-practices.html
- "The proxy has one database connection per function": wrong, and the whole point. By default it can reuse a
  connection after each transaction, which AWS calls multiplexing. Functions still open their own connections to the
  proxy, so don't say there are fewer of those. Source:
  https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/rds-proxy.howitworks.html
- "Connections are always shared": wrong. Some session changes pin a client to one connection until its session ends,
  such as creating a temporary table or sending a statement over 16 KB. Say "can share". A connection is also held
  for a whole transaction, so each query in the diagrams must be a complete transaction. Source:
  https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/rds-proxy-pinning.html
- "You never get connection errors again": wrong. The proxy queues or throttles what it can't serve at once, and
  rejects connections beyond the limits you set. A wait for a free connection times out after 120 seconds by default
  (0 to 300 allowed), though the function's own timeout may come first. Leave the numbers out. Sources:
  https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/rds-proxy.html and
  https://docs.aws.amazon.com/AmazonRDS/latest/APIReference/API_ConnectionPoolConfiguration.html
- Pool size: it's a percentage of the database's own connection limit, not a fixed number. The proxy doesn't raise
  that limit. Source: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/rds-proxy-connections.html
- "It makes queries faster": wrong. It's an extra hop, and AWS's own guidance puts the added latency in single-digit
  milliseconds. It does save the database the work of opening and holding many connections. Say "doesn't speed up
  queries", with no number. Source:
  https://docs.aws.amazon.com/pdfs/prescriptive-guidance/latest/amazon-rds-proxy/amazon-rds-proxy.pdf
- "Failover with no errors": wrong. Idle client connections are kept, but any in the middle of a transaction are
  dropped and must retry. The proxy still needs a standby or replica to send traffic to. AWS quotes "up to 66%"
  faster, and a secondary source gives 83% for SQL Server. Leave both out. Sources:
  https://aws.amazon.com/rds/proxy/ and
  https://aws.amazon.com/blogs/database/improving-application-availability-with-amazon-rds-proxy
- Signing in (recently changed): a function can use its IAM role to sign in to the proxy. "The proxy needs Secrets
  Manager" is outdated: since September 2025 it can use IAM all the way to MySQL and PostgreSQL databases. SQL Server
  doesn't have the end-to-end version. Say only "sign in with IAM", not "no passwords anywhere". Source:
  https://aws.amazon.com/about-aws/whats-new/2025/09/amazon-rds-proxy-end-to-end-iam-authentication
- Supported engines: MySQL, PostgreSQL, MariaDB and SQL Server on RDS, plus Aurora MySQL and Aurora PostgreSQL. Oracle
  and Db2 aren't on the list, so don't say "any RDS database". SQL Server 2022 was added in October 2026. Sources:
  https://aws.amazon.com/rds/proxy/pricing and
  https://aws.amazon.com/about-aws/whats-new/2026/10/rds-proxy-supports-sqlserver-2022/
- Network: the proxy sits in the database's VPC, and the function needs VPC access to reach it. That a proxy can't be
  reached from the public internet is not confirmed, so check it before saying "private only". Source:
  https://aws.amazon.com/premiumsupport/knowledge-center/lambda-rds-database-proxy/
- Pricing: charged per vCPU of the database per hour, or per capacity unit for Aurora serverless, and not per
  connection or query. Unlike Lambda, it doesn't drop to zero between events. A minimum charge (2 vCPUs or 8 capacity
  units) was only seen on a third-party page and AWS's China page. Leave prices out. Source:
  https://aws.amazon.com/rds/proxy/pricing
- Free Tier: not confirmed by an AWS page. Third-party sources say it has no free allowance, though credits on newer
  accounts may cover it. Leave it out.
- "Lambda needs RDS Proxy": too strong. A function with few copies can connect directly, and capping the function's
  concurrency also limits connections. AWS calls Lambda functions that make frequent short connections "good
  candidates". The hook subtitle is a tease, so the recap must carry the qualifier. Source:
  https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/rds-proxy-planning.html
- "RDS Proxy is the only fix": wrong. On Aurora, the Data API runs SQL without a lasting connection or VPC setup. It's
  Aurora only. Leave it out or for later. Source:
  https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/data-api.html
- Recent changes: a search for December 2026 announcements about RDS Proxy or Lambda database connections found
  none. That isn't proof, so check AWS's What's New feed.

Left for later videos: RDS Proxy vs the Data API, connection pinning and how to avoid it, RDS Proxy and failover in
depth, reserved vs provisioned concurrency, connecting a Lambda function to a VPC, IAM database authentication vs
Secrets Manager.
