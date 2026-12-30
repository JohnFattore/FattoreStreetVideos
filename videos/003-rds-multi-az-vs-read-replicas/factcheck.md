# Fact-check: RDS Multi-AZ vs read replicas

Checked 2026-12-30 against the official pages linked below. "Screen" marks on-screen text or what a
diagram shows; everything else is narration.

| # | Claim (segment) | Verdict | Source | Evidence |
|---|---|---|---|---|
| 1 | Multi-AZ helps you survive a failure; read replicas help you serve more reads (1, Say and Screen) | supported | https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Concepts.MultiAZSingleStandby.html and https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_ReadRepl.html | "It can also help protect your databases against DB instance failure and Availability Zone disruption." / "In this way, you can elastically scale out beyond the capacity constraints of a single DB instance for read-heavy database workloads." |
| 2 | Classic Multi-AZ keeps one standby in another Availability Zone (2, Say and Screen) | supported | https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Concepts.MultiAZSingleStandby.html | "In a Multi-AZ DB instance deployment, Amazon RDS automatically provisions and maintains a synchronous standby replica in a different Availability Zone." "Classic" is our word; AWS calls it a Multi-AZ DB instance deployment, "with a single standby DB instance". |
| 3 | Each write is copied to the standby synchronously (2) | supported | same page as 2 | "The primary DB instance is synchronously replicated across Availability Zones to a standby replica to provide data redundancy and minimize latency spikes during system backups." |
| 4 | This standby doesn't serve reads; a read aimed at it is turned away (2, Say and Screen) | supported | same page as 2 | "You can't use a standby replica to serve read traffic. To serve read-only traffic, use a Multi-AZ DB cluster or a read replica instead." The narration is scoped by "classic", "one standby" and "this standby". |
| 5 | If the primary goes down, RDS fails over to the standby automatically (2, 5) | supported | https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Concepts.MultiAZ.Failover.html | "The primary DB instance switches over automatically to the standby replica if any of the conditions described in the following table occurs." |
| 6 | The app reconnects to the same endpoint (2) | supported | same page as 5, and https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_SQLServerMultiAZ.html | "The failover mechanism automatically changes the Domain Name System (DNS) record of the DB instance to point to the standby DB instance. As a result, you need to re-establish any existing connections to your DB instance." SQL Server: "The primary and standby instances use the same endpoint, whose physical network address transitions to the secondary replica as part of the failover process." |
| 7 | After the primary goes down, the order service's traffic moves to the standby (2, Screen) | supported | https://docs.aws.amazon.com/whitepapers/latest/aws-fault-isolation-boundaries/globally-scoped-operations-best-practices.html | "The Amazon RDS health check updates DNS to have the secondary instance take over the primary DNS record" |
| 8 | Read replicas take reads that pile up at the primary (3, Say and Screen) | supported | https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_ReadRepl.html | "You can reduce the load on your primary DB instance by routing queries from your applications to the read replica." |
| 9 | Read replicas are copies your app can query (3) | supported | same page as 8, and https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/oracle-read-replicas.overview.html and https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/db2-replication.html | "A read replica is a read-only copy of a DB instance." The exceptions are Oracle mounted and Db2 standby replicas, which "don't accept user connections". They're opt-in: both engine pages say of read-only mode, "This is the default", and both use "read replica" only for that mode. |
| 10 | Each replica has its own endpoint (3) | supported | https://docs.aws.amazon.com/whitepapers/latest/aws-fault-isolation-boundaries/globally-scoped-operations-best-practices.html and https://aws.amazon.com/rds/faqs/ | On a new read replica: "The new instance will have a new DNS name that your application must communicate with for reads or for writes after a failover." FAQ: "retrieve the endpoint(s) for your read replica(s)" |
| 11 | The app has to send reads to the replicas and chooses where they go; no built-in load balancer (3, 5, Say and Screen) | supported | https://aws.amazon.com/rds/faqs/ | "it is up to your application to determine how read traffic will be distributed amongst them." |
| 12 | Writes still go to the primary (3, Say and Screen) | supported | https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_ReadRepl.html | "Clients have read/write access to the primary DB instance and read-only access to the replica." Edge case: MySQL and MariaDB replicas can be made writable, but that isn't the default. |
| 13 | Copying to replicas is asynchronous, so a replica can be slightly behind; one copy arrives late (3, Say and Screen) | supported | same page as 12, and https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_ReadRepl.Promote.html | "When you make updates to the primary DB instance, Amazon RDS copies them asynchronously to the read replica." / "Database updates occur on the read replica after they have occurred on the primary DB instance. Replication lag can vary significantly." The first is stated for all RDS engines. |
| 14 | RDS won't fail over to a read replica for you; nothing switches over by itself (4, Say and Screen) | supported | https://docs.aws.amazon.com/whitepapers/latest/aws-fault-isolation-boundaries/globally-scoped-operations-best-practices.html | "Promoting a read replica, both in-Region and cross-Region, isn't a process that's automated by Amazon RDS. You must manually promote the read replica" Aurora differs. A Multi-AZ DB cluster's failover targets are its own reader instances, not separate read replicas. |
| 15 | You can promote a replica yourself (4, Say and Screen) | supported | https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_ReadRepl.html | "You can promote a read replica to a standalone instance as a disaster recovery solution if the primary DB instance fails." |
| 16 | A promoted replica becomes a separate database and its copy line disappears (4, Say and Screen) | supported | https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_ReadRepl.Promote.html | "After you promote the read replica, it ceases to function as a read replica and becomes a standalone DB instance." / "When you promote a read replica, RDS stops replication and reboots the read replica." |
| 17 | Recent writes may be missing after promotion (4) | supported | https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_ReadRepl.Overview.Differences.html | "The promoted read replica has the replicated data to the point when the request was made to promote it." (Oracle; the Db2 and SQL Server entries say the same.) For all engines it follows from the asynchronous copying in 13. |
| 18 | The write that never reached the replica "is lost" (4, Screen) | unverifiable | same page as 17 | The docs support the write being absent from the promoted database, not that it's gone for good. It was committed on the old primary, and may still be there if that instance recovers. |
| 19 | Pick Multi-AZ to survive a failure; Multi-AZ survives a failure (5, 6, Say and Screen) | supported | https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Concepts.MultiAZSingleStandby.html | "It can also help protect your databases against DB instance failure and Availability Zone disruption." This doesn't extend to a Region outage; see the optional change below. |
| 20 | Add read replicas to serve more reads (5, 6, Say and Screen) | supported | https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_ReadRepl.html | "You can direct this excess read traffic to one or more read replicas." |
| 21 | Need both? Use both (5, 6, Say and Screen) | supported | same page as 20 | "You can configure a read replica for a DB instance that also has a standby replica configured for high availability in a Multi-AZ deployment." |
| 22 | A Multi-AZ DB cluster has two standbys, and they can serve reads (5) | supported | https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/multi-az-db-clusters-concepts.html | "A Multi-AZ DB cluster has a writer DB instance and two reader DB instances in three separate Availability Zones in the same AWS Region." / "Reader DB instances act as automatic failover targets and also serve read traffic to increase application read throughput." |
| 23 | The DB cluster is the one exception to Multi-AZ standbys not serving reads (5, implied) | supported | https://docs.aws.amazon.com/whitepapers/latest/aws-fault-isolation-boundaries/globally-scoped-operations-best-practices.html | Names the two RDS Multi-AZ options: "an Amazon RDS Multi-AZ database instance (one standby) or a Multi-AZ database cluster (two standbys, only MySQL and PostgreSQL support this option)". Rows 4 and 22 cover reads for each. |
| 24 | After failover the standby is the new primary (2, Screen; added at render) | supported | https://aws.amazon.com/rds/faqs/ | "Amazon RDS simply flips the canonical name record (CNAME) for your DB instance to point at the standby, which is in turn promoted to become the new primary." |

Rows 22 and 23 are no longer in the video: the author cut the DB cluster line.

## Required fixes
- Claim 18 is unverifiable (segment 4, Screen only). Suggested wording for the last sentence: "One
  recent write never reached it, so it's missing from the new database." The narration already says
  "may be missing" and needs no change.

## Optional changes
Accurate as written, but these would prevent a wrong takeaway.
- Claim 19: "a failure" has no limit in the recap, so a student could hear it as covering a Region
  outage. Suggested recap: "Multi A Z survives a database or zone failure."
- Claim 23: "One exception" comes right after "Use both", so it can sound like an exception to that.
  Suggested: "One exception to know: in a Multi A Z D B cluster, there are two standbys, and they can
  serve reads."

## Notes for the diagrams
- Segment 4: promoting one replica "has no effect on the other replicas", so the second replica must
  not attach itself to the promoted one. The order service's traffic must not move to the promoted
  database by itself either: "Your application must be configured to write and optionally read from
  this newly promoted instance."
- Segment 2: the refused read is a simplification. Apps have no direct access to the standby at all,
  so don't give it its own endpoint label.
