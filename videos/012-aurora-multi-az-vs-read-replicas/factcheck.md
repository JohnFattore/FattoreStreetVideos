# Fact-check: Aurora Multi-AZ vs read replicas

Checked 2027-01-01 against the official pages linked below. "Screen" marks on-screen text or what a diagram
shows; everything else is narration. Every quote comes from the page itself, not from a search summary.

Short names used in the table:
- **Aurora HA**: https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/Concepts.AuroraHighAvailability.html
- **Aurora FAQ**: https://docs.aws.amazon.com/rds/latest/auroraextendedcontent/aurora-faq-availability-and-durability.html
- **Reader endpoint**: https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/Aurora.Endpoints.Reader.html

| # | Claim (segment) | Verdict | Source | Evidence |
|---|---|---|---|---|
| 1 | On RDS, Multi-AZ and read replicas are usually two copies (1; 2 Screen) | supported | https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_ReadRepl.html | "The primary instance copies updates asynchronously to a read replica in a second AZ and also copies them synchronously to a standby replica in a third AZ." "Usually" is needed: see Judgments. |
| 2 | On Aurora, one replica can do both jobs (1; 3 Screen) | supported | https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/Aurora.Replication.html | "Aurora Replicas have two main purposes. You can issue queries to them to scale the read operations for your application." / "Aurora Replicas also help to increase availability." |
| 3 | With classic RDS Multi-AZ, a standby takes over if the primary fails (2, Say and Screen) | supported | https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Concepts.MultiAZ.Failover.html | "The primary DB instance switches over automatically to the standby replica if any of the conditions described in the following table occurs." The table includes "The primary host of the RDS Multi-AZ instance is unhealthy." |
| 4 | The classic standby doesn't serve reads (2, Say and Screen) | supported | https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Concepts.MultiAZSingleStandby.html | "You can't use a standby replica to serve read traffic. To serve read-only traffic, use a Multi-AZ DB cluster or a read replica instead." |
| 5 | An RDS read replica is a copy that serves reads (2, Say and Screen) | supported | https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_ReadRepl.html | "A read replica is a read-only copy of a DB instance. You can reduce the load on your primary DB instance by routing queries from your applications to the read replica." |
| 6 | RDS won't fail over to a read replica for you (2) | supported | https://docs.aws.amazon.com/whitepapers/latest/aws-fault-isolation-boundaries/globally-scoped-operations-best-practices.html | "Promoting a read replica, both in-Region and cross-Region, isn't a process that's automated by Amazon RDS. You must manually promote the read replica" |
| 7 | The Aurora primary and its replica share the same storage (3, Say and Screen) | supported | https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/Aurora.Overview.html | The Aurora Replica "Connects to the same storage volume as the primary DB instance but supports only read operations." |
| 8 | Writes go to the primary, and into the storage (3, Say and Screen) | supported | same page as row 7 | The primary "Supports read and write operations, and performs all of the data modifications to the cluster volume." |
| 9 | The app sends reads to one address, the reader endpoint (3, Say and Screen) | supported | Reader endpoint | "Each Aurora DB cluster has one reader endpoint." / "The reader endpoint is the endpoint that you supply to applications that do reporting or other read-only operations on the cluster." |
| 10 | The reader endpoint leads to the replica, not the primary (3, Say and Screen) | supported | Reader endpoint | "If the cluster contains one or more Aurora Replicas, the reader endpoint balances each connection request among the Aurora Replicas." |
| 11 | With more replicas, it shares the connections among them (3) | supported | Reader endpoint | "The reader endpoint balances connections to available Aurora Replicas in an Aurora DB cluster. It doesn't balance individual queries." |
| 12 | If the primary fails, Aurora promotes that same replica (3, Say and Screen) | supported | Aurora HA | "If the DB cluster has one or more Aurora Replicas, then an Aurora Replica is promoted to the primary instance during a failure event." With one replica, that's the one. |
| 13 | Aurora's storage spans three Availability Zones, wherever the databases are (4, Say and Screen) | supported | https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/Concepts.RegionsAndAvailabilityZones.html and Aurora HA | "Each Aurora DB cluster hosts copies of its storage in three separate AZs" / "Aurora stores these copies regardless of whether the instances in the DB cluster span multiple Availability Zones." |
| 14 | Each database sits in only one zone (4, Say and Screen) | supported | https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/Concepts.RegionsAndAvailabilityZones.html | "Every DB instance in the cluster must be in one of these three AZs." |
| 15 | A replica can be in the primary's own zone (4, Say and Screen) | supported | Aurora HA | It covers the case where "the primary instance and all reader instances are in the same AZ". |
| 16 | If the primary and replica share a zone and it fails, both can go down (4, Say and Screen) | supported | https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/Concepts.RegionsAndAvailabilityZones.html and Aurora HA | "If you host all your DB instances in one location that is affected by such a failure, none of your DB instances will be available." / In that case "make sure to manually create one or more new DB instances in another AZ." |
| 17 | The storage stays up when one zone fails (4, Screen) | supported | Aurora HA | "your DB cluster can tolerate a failure of an Availability Zone without any loss of data" / "The data remains safe even if some or all of the DB instances in the cluster become unavailable." |
| 18 | A replica in another zone is still up when the primary's zone fails (4, Say and Screen) | supported | Aurora HA | "If your provisioned or Aurora serverless cluster contains any reader instances in other AZs, Aurora uses the failover mechanism to promote one of those reader instances to be the new primary instance." |
| 19 | Aurora Multi-AZ means having a replica in another zone (4, Say and Screen) | supported | https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/Aurora.CreateInstance.html, Aurora HA and https://docs.aws.amazon.com/AmazonRDS/latest/APIReference/API_DBCluster.html | Console setting **Multi-AZ deployment**: "If you choose **Create Replica in Different Zone**, then Amazon RDS creates an Aurora Replica for you in your DB cluster in a different Availability Zone than the primary instance". / "You can also convert an existing Aurora DB cluster into a Multi-AZ DB cluster by adding a new reader DB instance and specifying a different AZ." / The `MultiAZ` field "Indicates whether the DB cluster has instances in multiple Availability Zones." |
| 20 | With only one replica, a failover uses it up: it's now the primary (5, Say and Screen) | supported | Aurora FAQ | "If you are using the Cluster Endpoint, your replica will be promoted to the primary." |
| 21 | After that, one database handles every read and write (5, Say and Screen) | supported | Aurora FAQ and Reader endpoint | "Read traffic that your replicas were serving will be briefly interrupted and directed to the newly promoted Aurora Replica until the old primary node is recovered as a replica." / "If the cluster only contains a primary instance and no Aurora Replicas, the reader endpoint connects to the primary instance." |
| 22 | That lasts until the old primary comes back as a replica (5, Say and Screen) | supported | Aurora FAQ | "until the old primary node is recovered as a replica." |
| 23 | Then reads can go to the old primary instead (5, Say and Screen) | supported | Aurora FAQ and Reader endpoint | Same sentence as row 22, and "the reader endpoint balances each connection request among the Aurora Replicas." |
| 24 | On Aurora you don't need both; one replica in another zone gives failover and more reads (6, Say and Screen) | supported | Aurora HA, https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/Aurora.Overview.html and row 2 | "Maintain high availability by locating Aurora Replicas in separate Availability Zones. Aurora automatically fails over to an Aurora Replica if the primary DB instance becomes unavailable." / "Aurora Replicas can also offload read workloads from the primary DB instance." |
| 25 | Two or more replicas keep reads off the new primary after a failover (6, Say and Screen) | supported | https://docs.aws.amazon.com/AmazonRDS/latest/APIReference/API_DBCluster.html and Reader endpoint | "If a failover occurs, and the Aurora Replica that you are connected to is promoted to be the primary instance, your connection is dropped. To continue sending your read workload to other Aurora Replicas in the cluster, you can then reconnect to the reader endpoint." See Judgments. |
| 26 | A test database that can wait out a failure doesn't need a replica (6, Say and Screen) | supported | Aurora HA | "If the DB cluster doesn't contain any Aurora Replicas, then the primary database host is automatically recovered in the same AZ during a failure event." / "Service is restored when the primary database host is recovered, which typically takes less than 10 minutes." See Judgments. |

## Required fixes
None. All 26 claims are supported.

## Judgments
- **"Usually two copies" (claim 1):** keep "usually" in segment 1 and "classic" in segment 2. An RDS Multi-AZ DB
  cluster does both jobs: "Reader DB instances act as automatic failover targets and also serve read traffic"
  (https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/multi-az-db-clusters-concepts.html). Without those two
  words, both lines would be wrong. "Classic" is this channel's word; AWS says "Multi-AZ DB instance deployment".
- **"Aurora promotes that same replica" (claim 12):** fine. Aurora may restart the primary instead for a smaller
  fault: "the fastest path to recovery is often to restart or to fail over to the same DB instance." Don't add
  "always" or "instantly".
- **"Both can go down" (claim 16):** keep "can". AWS's pages differ on what happens next. The user guide says to
  create a new instance in another zone yourself. The FAQ says Aurora "will automatically attempt to recover your
  database in a healthy AZ". The script says nothing about recovery there, and it should stay that way.
- **"That's Aurora Multi-AZ" (claim 19):** accurate, because the script has just said that storage spans three zones
  regardless. Don't cut that sentence. AWS attaches the Multi-AZ label to where the instances are.
- **The old primary comes back (claims 21 to 23):** the FAQ says this directly, so the "not confirmed" note in
  `idea.md` is resolved. AWS gives no time for it, and no page says what happens if its zone stays down. Keep the
  line without a time.
- **Two or more replicas (claim 25):** fine for the normal case. For a short time the reader endpoint may still reach
  the new primary: "During a failover, the reader endpoint might direct connections to the new primary DB instance of
  a DB cluster for a short time"
  (https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/Aurora.Overview.Endpoints.html). Don't change the line
  to "never touch the new primary". It also relies on a second replica surviving, so they shouldn't all share a zone.
- **"Can wait out a failure" (claim 26):** fine, because it sets no time. If a whole zone fails, recovery is best effort:
  "it may not succeed if there is an issue that is broadly affecting the AZ" (Aurora FAQ). Don't add "ten minutes".

## Recent change: availability protection
The setting is real, and it doesn't change any claim. AWS's release notes for Aurora PostgreSQL 18.7 and 17.12, both
dated December 23, 2026, say: "Introduced a new parameter `rds.enable_availability_protection`. When it is set to true
(default: true), Aurora PostgreSQL reduces load on a DB instance that cannot complete writes to storage, so that it can
recover without a failover."
(https://docs.aws.amazon.com/AmazonRDS/latest/AuroraPostgreSQLReleaseNotes/AuroraPostgreSQL.Updates.html)

It can prevent some failovers on an overloaded instance. It doesn't change what happens once the primary fails, which
replica takes over, or where reads go. The December 30 and 31 patch releases for 18 and 17 don't mention it.

## Notes for the diagrams
- Segment 2: put the standby in the diagram as another database, with no read reaching it. If zones are ever drawn
  here, the standby must be in a different zone from the primary.
- Segment 3: don't draw data being copied from the primary to the replica. They share one volume.
- Segment 3: the reader endpoint is an address, not a database or a server. Keep it a plain box.
- Segment 4: in the second zone failure, don't label the replica "unaffected" or "no interruption". It's about to be
  promoted, and AWS says reads are "briefly interrupted".
- Segment 5: move new reads to the returned replica, as the script has it. Don't show an open connection sliding
  across: the endpoint places connections when they open, so an existing one stays put until the app reconnects.
  That last part follows from claim 11; no page says it about a returning primary.

## Couldn't open or confirm
- The release notes page is very long, and only its first 100,000 characters were read. That covers versions 19, 18 and
  most of 17, so whether versions 16 and older have the setting wasn't checked.
- No user guide page describing availability protection was found. The release notes are the only AWS description used.
- `Aurora.Endpoints.HighAvailability.html` came back with no content. `Aurora.Overview.Endpoints.html` covers the topic.
- The two AWS blog posts cited in `idea.md` weren't used, because blogs don't count as a source. No row needs them.
