# Fact-check: RDS vs Aurora

Checked 2026-12-31 against the official pages linked below. "Screen" marks on-screen text or what a
diagram shows; everything else is narration. Quotes from `aws.amazon.com` pages are short excerpts,
because the fetch tool limits their length. The `docs.aws.amazon.com` pages were read in full.

| # | Claim (segment) | Verdict | Source | Evidence |
|---|---|---|---|---|
| 1 | Aurora is an engine inside RDS (1) | supported | https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/CHAP_AuroraOverview.html | "Aurora is part of the managed database service Amazon Relational Database Service (Amazon RDS)." / "You choose Aurora MySQL or Aurora PostgreSQL as the DB engine option when setting up new database servers through Amazon RDS." |
| 2 | The real difference is storage: separate, or shared (1, Say and Screen) | supported | https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/Aurora.Overview.StorageReliability.html, with rows 4 and 6 for the RDS side | "Aurora uses a distributed and shared storage architecture that is an important factor in performance, scalability, and reliability for Aurora clusters." See Judgments. |
| 3 | MySQL is a regular RDS engine (2, Say and Screen) | supported | https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Welcome.html | "This guide covers Amazon RDS database engines other than Amazon Aurora." MySQL is in its list of engines. |
| 4 | An RDS primary has its own storage, and writes to it are stored there (2, Say and Screen) | supported | https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/CHAP_Storage.html | "DB instances for Amazon RDS for Db2, MariaDB, MySQL, PostgreSQL, Oracle, and Microsoft SQL Server use Amazon Elastic Block Store (Amazon EBS) volumes for database and log storage." |
| 5 | An RDS read replica is a second database (2, Say and Screen) | supported | https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_ReadRepl.html | "A read replica is a read-only copy of a DB instance." / "The read replica operates as a DB instance that allows only read-only connections." |
| 6 | The RDS read replica has its own storage, not joined to the primary's (2, Say and Screen) | supported | https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/CHAP_Storage.html | "When you restore a DB instance to a point in time, create a read replica, or convert a Single-AZ deployment to a Multi-AZ DB instance deployment, Amazon RDS creates the storage volumes for the new DB instance from a snapshot." |
| 7 | Each write has to be copied across to the RDS replica (2, Say and Screen) | supported | https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_ReadRepl.html | "When you make updates to the primary DB instance, Amazon RDS copies them asynchronously to the read replica." |
| 8 | Aurora moves storage out of the database (3) | supported | https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/Concepts.AuroraHighAvailability.html | "The Amazon Aurora architecture involves separation of storage and compute." |
| 9 | Aurora writes go through the primary into one shared volume (3, Say and Screen) | supported | https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/Aurora.Overview.html and https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/Aurora.Overview.StorageReliability.html | The primary "performs all of the data modifications to the cluster volume." / "Aurora data is stored in the *cluster volume*, which is a single, virtual volume" |
| 10 | The volume holds six copies of your data across three Availability Zones (3) | supported | https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/aurora-serverless-v2.how-it-works.html | "The storage for each Aurora DB cluster consists of six copies of all your data, spread across three AZs. This built-in data replication applies regardless of whether your DB cluster includes any readers in addition to the writer." It covers provisioned clusters too: "the storage for Aurora DB clusters works the same whether the compute capacity uses Aurora serverless or provisioned." |
| 11 | Each zone holds two copies (3, 4, Screen) | supported | https://docs.aws.amazon.com/dms/latest/oracle-to-aurora-postgresql-migration-playbook/chap-oracle-aurora-pg.hadr.rac.html | "the primary instance ("master") sends a redo stream to six storage nodes — two in each availability zone for the storage volume" |
| 12 | A new Aurora replica attaches to the same volume, with no storage of its own for the data (3, Say and Screen) | supported | https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/Aurora.Overview.StorageReliability.html | "you can add a DB instance quickly because Aurora doesn't make a new copy of the table data. Instead, the DB instance connects to the shared volume that already contains all your data." |
| 13 | The Aurora replica can serve reads without its own copy of the data (3, Say and Screen) | supported | https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/Aurora.Overview.html, with row 12 | "Connects to the same storage volume as the primary DB instance but supports only read operations." |
| 14 | When the Aurora primary fails, the volume is still there (4, Say and Screen) | supported | https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/Concepts.AuroraHighAvailability.html | "The data remains safe even if some or all of the DB instances in the cluster become unavailable." |
| 15 | If you have a replica, Aurora promotes it automatically; it becomes the new primary (4, Say and Screen) | supported | same page as row 14 | "If the primary instance in a DB cluster fails, Aurora automatically fails over to a new primary instance" / "If the DB cluster has one or more Aurora Replicas, then an Aurora Replica is promoted to the primary instance during a failure event." See Judgments. |
| 16 | New writes go through the new primary to the same volume (4, Say and Screen) | supported | same page as row 14, with rows 9 and 12 | "The *cluster endpoint* always represents the current primary instance in the cluster." The replica was already connected to the volume (row 12), and the primary makes all changes to it (row 9). |
| 17 | Regular RDS can fail over automatically too, to a Multi-AZ standby (4, Say and Screen) | supported | https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Concepts.MultiAZ.Failover.html | "If a planned or unplanned outage of your Multi-AZ DB instance results from an infrastructure defect, Amazon RDS automatically switches to a standby replica in another Availability Zone." |
| 18 | Regular RDS doesn't fail over automatically to a read replica (4) | supported | https://docs.aws.amazon.com/whitepapers/latest/aws-fault-isolation-boundaries/globally-scoped-operations-best-practices.html | "Promoting a read replica, both in-Region and cross-Region, isn't a process that's automated by Amazon RDS. You must manually promote the read replica" |
| 19 | Aurora comes in MySQL and Postgres versions (5, Say and Screen) | supported | https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/CHAP_AuroraOverview.html | "a fully managed relational database engine that's compatible with MySQL and PostgreSQL." / "You choose Aurora MySQL or Aurora PostgreSQL as the DB engine option". See Judgments. |
| 20 | RDS also has MariaDB, Oracle, SQL Server and Db2 (5, Say and Screen) | supported | https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Welcome.html | "You can use database engines that you are already familiar with: IBM Db2, MariaDB, Microsoft SQL Server, MySQL, Oracle Database, and PostgreSQL." |
| 21 | RDS bills the storage you set aside, on every regular engine (5, Say and Screen) | supported | https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/User_DBInstanceBilling.html | "Storage (per GiB per month) – Storage capacity that you have provisioned to your DB instance." This is stated for RDS as a whole, with no engine exceptions. |
| 22 | "For every copy": a Multi-AZ standby's storage is billed too (5, Say and Screen) | supported | https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_OnDemandDBInstances.html | "**Storage costs**: Charged per GB-month for the storage provisioned for both the primary and standby instances." |
| 23 | "For every copy": a read replica's storage is billed too (5, Say and Screen) | supported | https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_ReadRepl.html, with rows 6 and 21 | "Read replicas are billed as standard DB instances at the same rates as the DB instance class used for the replica." A standard DB instance is billed for its provisioned storage (row 21), and a replica gets its own volumes (row 6). See Judgments. |
| 24 | Aurora bills the storage you use (5, Say and Screen) | supported | https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/Aurora.Overview.StorageReliability.html | "you are only charged for the space that you use in an Aurora cluster volume." See Judgments. |
| 25 | Aurora bills that storage once, not per copy or per replica (5, Say and Screen) | supported | https://aws.amazon.com/rds/aurora/pricing/ and https://docs.aws.amazon.com/rds/latest/auroraextendedcontent/aurora-faq-billing.html | "You only pay for one copy of the data." / "You are charged based on the storage your database consumes at the database layer, not the storage consumed in the virtualized storage layer." Replicas add no copy (row 12). |
| 26 | Each Aurora replica still costs extra (5, Say and Screen) | supported | https://aws.amazon.com/rds/aurora/pricing/ | "Instance charges apply to both Aurora primary instances and replicas." |
| 27 | Implied: paying extra for each replica is an Aurora cost that regular RDS doesn't have (5, Say and Screen) | wrong | https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_ReadRepl.html | "Read replicas are billed as standard DB instances at the same rates as the DB instance class used for the replica." The point is listed only in the Aurora column, and is said only about Aurora. |
| 28 | Aurora Standard also bills storage reads and writes (5, Say and Screen) | supported | https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/Aurora.Overview.StorageReliability.html | "In addition to the usage and storage of your DB clusters, you also pay a standard rate per 1 million requests for I/O operations." |
| 29 | Implied: other Aurora storage options don't bill reads and writes, and regular RDS doesn't either (5, Say and Screen) | supported | same page as row 28, and https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/User_DBInstanceBilling.html | Aurora I/O-Optimized: "with no additional charges for read and write I/O operations." RDS bills I/O requests "for Amazon RDS magnetic storage only", which is "no longer offered for new DB instances". |
| 30 | Need Oracle or SQL Server: use RDS (6, Say and Screen) | supported | https://aws.amazon.com/compare/aurora-and-rds/, with rows 19 and 20 | RDS "Supports MySQL, PostgreSQL, MariaDB, Oracle, SQL Server, and Db2." Aurora is offered only as Aurora MySQL or Aurora PostgreSQL (row 19). |
| 31 | Small MySQL or PostgreSQL database on a budget: use RDS (6, Say and Screen) | supported | https://aws.amazon.com/compare/aurora-and-rds/ | Its reasons to choose RDS include "you're running a smaller workload where Aurora's higher baseline cost isn't justified". See Judgments. |
| 32 | Heavy reads on MySQL or PostgreSQL: use Aurora (6, Say and Screen) | supported | https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/Aurora.Replication.html | "Aurora Replicas work well for read scaling because they are fully dedicated to read operations on your cluster volume." |
| 33 | Fast failover on MySQL or PostgreSQL: use Aurora (6, Say and Screen) | supported | https://aws.amazon.com/compare/aurora-and-rds/ and https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/Concepts.AuroraHighAvailability.html | Its reasons to choose Aurora include "faster failover". / "service is typically restored in less than 60 seconds, and often less than 30 seconds." See Judgments. |

## Required fixes
- Claim 27 is wrong (segment 5, Say and Screen). An RDS read replica is billed as its own instance too, so
  the replica cost isn't a difference between the two.
  - Suggested **Say**, from "On storage" to the end: "With both, you pay to run every replica. On storage,
    R D S bills what you set aside, for every copy. Aurora bills what you use, once, but Aurora Standard also
    bills storage reads and writes."
  - Suggested **Screen**: delete "Each replica costs extra" from the Aurora column. To keep it on screen, put
    "Pay to run each replica" in both columns.

## Judgments
- **"The real difference is storage" (claim 2):** fine as the video's framing. Compatibility, scaling and
  price differ too, and segment 5 covers some of that. Don't change it to "the only difference".
- **"Its own storage", without "EBS" (claims 4 and 6):** fine. The storage page does confirm EBS for all six
  engines, but the video doesn't need the term.
- **"Aurora promotes it automatically" (claim 15):** fine. AWS says the fastest recovery is "often to restart
  or to fail over to the same DB instance", so not every fault ends in a promotion. For a failed primary,
  promoting a replica is the documented behavior. Keep "if you have a replica", and don't add "instantly".
- **"A Multi-AZ standby" (claim 17):** fine for both Multi-AZ types. In a Multi-AZ DB cluster the two standbys
  also serve reads, but AWS still calls them standbys. Don't say an RDS standby can never be read.
- **"MySQL and Postgres versions" (claim 19):** fair. AWS calls them Aurora MySQL and Aurora PostgreSQL, and
  "compatible with" is the exact term. Don't shorten it to "Aurora runs MySQL". Aurora DSQL is a separate
  product that this video doesn't cover.
- **"For every copy" (claims 22 and 23):** fine. The standby is stated outright. For the read replica, no page
  says "storage" and "replica" in one sentence, so the row joins two statements from the RDS User Guide.
- **"What you use" (claim 24):** keep it. Aurora's instance billing page
  (AuroraUserGuide/User_DBInstanceBilling) says "Storage capacity that you have provisioned", in the same words
  as the RDS page. The Aurora storage page, the pricing page and the billing FAQ all say you pay for what you
  use, and Aurora has no storage size to set.
- **"Storage reads and writes" (claim 28):** keep the word "storage". Reads served from memory aren't billed:
  "If your query traffic can be served entirely from memory or cache, you will not be charged for data page
  retrieval."
- **"Small and on a budget" (claim 31):** fine, because it needs both conditions. AWS doesn't say RDS is always
  cheaper, and Aurora serverless can scale to zero. Don't change it to "RDS is cheaper".
- **"Heavy reads and fast failover" (claims 32 and 33):** fine as a recommendation. RDS can do both as well: an
  RDS Multi-AZ DB cluster has two readable standbys, and AWS gives its failover as "typically under 35
  seconds". Don't add "only", and don't say Aurora always fails over faster.

## Consistency with video 003
No contradictions. Video 003 says "R D S won't fail over to a read replica for you", and segment 4 says the same
about regular RDS. Aurora is part of RDS and does promote a replica, so keep the word "regular" in segment 4.
Both videos say Multi-AZ failover is automatic, and both show writes copied from an RDS primary to its replica.

## Optional changes
Accurate as written, but this would be clearer.
- Claim 20: "Also MariaDB, Oracle, SQL Server, Db2" is the first point in the left column, so on screen there's
  nothing for "also" to refer to. Suggested: "MySQL, PostgreSQL, MariaDB, Oracle, SQL Server, Db2".

## Notes for the diagrams
- Segment 2: copying to an RDS read replica is asynchronous. Let the write settle in the primary's storage
  before the copy leaves, as the script has it, so the primary doesn't look as if it waits for the replica.
- Segment 3: the six copies are storage, not databases. Keep the zone boxes plain, and don't show the write
  waiting for all six. The primary waits "until four of the six nodes have responded".
- Segment 3: leaving out a line from the primary to the replica is fine, because no data is copied into separate
  storage. The primary does still send updates to the replica's memory, and there's a small lag ("usually much
  less than 100 milliseconds"). Don't add a label such as "nothing sent" or "no lag".
- Segment 3: don't place the primary or the replica inside a zone box. The zones shown belong to the volume.
- Segment 4: the replica must already be on screen when the primary fails. Without one, Aurora recovers the
  primary instead, which takes longer.
- Segment 4: "the old primary stays down" is fine for a scene this short. Don't label it deleted or lost: Aurora
  can restart it, and no data went with it.
- Segment 4: keep the "Regular RDS" note well away from the Aurora volume. An RDS standby has its own storage.

## Pages that couldn't be read
- The "Migrating Your Databases to Amazon Aurora" whitepaper came back as an unreadable PDF. No row relies on it.
- The per-engine RDS pricing pages opened, but their rate tables didn't load. Rows 21 to 23 use the RDS User Guide.
- Only the first 100,000 characters of the Aurora FAQ page were read. No row relies on it.
