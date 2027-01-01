# RDS vs Aurora

**Question:** RDS vs Aurora: what's the difference, and which one should I use?
**Takeaway:** With a regular RDS engine, each database has its own storage. With Aurora, the primary and its
replicas share one storage volume, copied across three Availability Zones, so a replica can take over
automatically.
**Why it's searched:** Aurora is itself an engine you pick inside Amazon RDS, so the question sounds like it
compares a thing with itself. Both run MySQL and PostgreSQL, both have replicas, and "Aurora is just faster RDS"
hides the real difference, which is storage. AWS has its own comparison page, and DataCamp, Percona and many
others cover the same question.
**Points:**
- Aurora is one of the engines in Amazon RDS. "RDS" in this question means the regular engines, such as RDS for
  MySQL. One sentence, then move on.
- Regular RDS: a database has its own storage. A read replica is a second database with a second copy of the
  data, and changes are sent to it.
- Aurora: storage is separate from the databases. One shared volume keeps six copies of the data across three
  Availability Zones. A new replica attaches to that volume and doesn't need its own copy.
- Failover: because replicas already share the data, Aurora promotes one automatically if the primary fails.
  Video 003 showed that RDS doesn't do that with a read replica.
- Engines and billing: Aurora is only MySQL- and PostgreSQL-compatible. RDS bills the storage you provision, for
  each copy. Aurora bills the storage you use, once, and its Standard option also bills for I/O.

**Scene outline:**
- hook-title: RDS vs Aurora: separate storage, or shared? The narration says Aurora is an engine inside RDS.
- diagram: regular RDS (MySQL). A write goes from the app to the primary and into the primary's own storage. A
  read replica appears with its own storage, and the write is copied across to it.
- diagram: Aurora. A write goes from the app to the primary, then into one shared volume, drawn as three boxes
  (Zone A, B, C) with two copies each. A replica appears and attaches to the same volume. A read through the
  replica finds the data, with nothing copied into storage of its own.
- diagram: Aurora failover, on the same layout. The primary goes down and the volume stays up. The replica is
  renamed New primary, and the app's next write goes through it to the same volume.
- side-by-side: engines and what you pay for (new information, so don't say which to choose)
- recap: Oracle, SQL Server, Db2 or MariaDB = RDS. A small MySQL or PostgreSQL database on a budget = RDS.
  MySQL or PostgreSQL with many reads and fast failover = Aurora.

If the script runs long, fold the failover into the end of the Aurora scene. Use the `database` icon for
databases only. Storage has no icon of its own, so use plain labeled boxes.

**Accuracy risks:**
Checked on 2026-12-31 from search summaries of the pages below, not the full pages. The fact-checker should open
each page and quote it. Where a risk says "not confirmed", the search didn't back it up.
- "RDS vs Aurora are two services": wrong. You choose Aurora as the engine when setting up a database through
  RDS. Say "regular RDS engines" or name one. Source:
  https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/CHAP_AuroraOverview.html
- RDS storage is EBS in one zone: not confirmed, so check it here before saying "EBS":
  https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/CHAP_Storage.html. "Its own storage" is enough.
- "RDS keeps your data in only one zone": wrong once Multi-AZ is on. Don't suggest RDS can't fail over. It does,
  to a Multi-AZ standby, as video 003 says. The contrast is only about read replicas.
- Replica storage on RDS: replicas have their own allocated storage, which scales separately. Source:
  https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_ReadRepl.html
- Six copies, three zones: the copies are in storage. They aren't six databases, and you get them even with one
  instance. Source:
  https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/Aurora.Overview.StorageReliability.html
- "A write waits for all six copies": wrong. Four of six must acknowledge it. Leave the quorum out, and don't
  animate all six as required. Source:
  https://aws.amazon.com/blogs/database/amazon-aurora-under-the-hood-quorum-and-correlated-failure/
- "Aurora replicas have no lag": wrong. It's usually much less than 100 ms, not zero. Say nothing is copied into
  separate storage, not that reads are always current. Source:
  https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/Aurora.Replication.html
- "Aurora always fails over to a replica": only if you've added one. With none, the primary is recovered, which
  typically takes less than 10 minutes. With one, it's typically less than 60 seconds and often less than 30. The
  FAQ says 30. Prefer no number, and never "instant". Source:
  https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/Concepts.AuroraHighAvailability.html
- Reads: Aurora's reader endpoint balances connections, not queries. Video 003 says RDS replicas each have
  their own endpoint. Leave both out. Source:
  https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/Aurora.Endpoints.Reader.html
- Replica counts aren't a clean difference: Aurora allows 15, and so does RDS for MySQL, MariaDB and PostgreSQL.
  "RDS allows only 5" is outdated for those. AWS pages disagree on Oracle and SQL Server. Leave counts out. Source:
  https://aws.amazon.com/rds/faqs/
- Storage limits (recently changed): Aurora goes to 256 TiB on newer engine versions, and older pages say 128. RDS
  goes to 64 TiB for MySQL, MariaDB, PostgreSQL and Db2. Oracle and SQL Server have reached 256 with extra volumes
  since December 2025. Leave the numbers out. Source:
  https://aws.amazon.com/about-aws/whats-new/2025/12/rds-oracle-sql-server-256-tib-storage-support/
- "Only Aurora grows its storage automatically": wrong. RDS has optional storage autoscaling, but it can't
  shrink the storage. Source:
  https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_PIOPS.Autoscaling.html
- Engine list: RDS has MySQL, PostgreSQL, MariaDB, Oracle, SQL Server and Db2. AWS now also lists Aurora DSQL,
  a separate database, so this video means Aurora MySQL and Aurora PostgreSQL. Source:
  https://docs.aws.amazon.com/decision-guides/latest/databases-on-aws-how-to-choose/databases-on-aws-how-to-choose.html
- Aurora I/O charges: Aurora Standard only. I/O-Optimized has none, but its instances and storage cost more. Don't
  say "Aurora charges for I/O" without "Standard". Source:
  https://docs.aws.amazon.com/rds/latest/auroraextendedcontent/aurora-faq-billing.html
- "Billed once": covers storage only. Every Aurora replica is still a billed instance. That RDS bills provisioned
  storage came from a page on Oracle, so confirm it here: https://aws.amazon.com/rds/pricing/
- "RDS is cheaper": not always. AWS's comparison page says Aurora's higher baseline cost isn't justified for
  smaller workloads, which is as far as the recap goes. Leave out prices. Source:
  https://aws.amazon.com/compare/aurora-and-rds/
- "Aurora isn't in the Free Tier": outdated. Aurora PostgreSQL serverless joined it in March 2026. Source:
  https://aws.amazon.com/about-aws/whats-new/2026/03/amazon-aurora-postgresql-aws-free-tier/
- Aurora serverless: leave out. It can scale to zero, and its maximum rose to 384 capacity units in October 2026,
  so older limits are wrong. "Aurora" alone doesn't mean serverless. Source:
  https://aws.amazon.com/about-aws/whats-new/2026/10/aurora-serverless-supports-384-acu/
- RDS Multi-AZ DB clusters: MySQL and PostgreSQL only. They have two readable standbys that are also failover
  targets, so don't say only Aurora has a copy that does both. Source:
  https://aws.amazon.com/rds/features/multi-az/
- Speed claims such as "six times faster": AWS's own marketing, and it depends on the workload. Leave them out.

Left for later videos: Aurora replicas vs RDS read replicas (endpoints, lag, counts), Multi-AZ DB instance vs
Multi-AZ DB cluster, RDS Proxy, Aurora serverless vs provisioned, Aurora Standard vs I/O-Optimized, Aurora Global
Database, Aurora vs Aurora DSQL.
