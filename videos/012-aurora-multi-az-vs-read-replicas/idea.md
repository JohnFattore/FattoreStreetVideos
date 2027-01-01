# Aurora Multi-AZ vs read replicas

**Question:** Aurora Multi-AZ vs read replicas: do I need both?
**Takeaway:** In Aurora they're the same thing. One replica in another Availability Zone serves reads, and takes over
if the primary fails.
**Why it's searched:** On RDS, students learn that Multi-AZ is for failover and read replicas are for reads. Then
Aurora offers a Multi-AZ option and replicas too, and it isn't clear whether that means one extra database or two.
People ask this on AWS's own forum, re:Post: "Aurora Multi-AZ versus reader instances - paid instances and available
zones?" and "Aurora Read replicas for failover instead of multi - AZ".
**Points:**
- On RDS, two jobs take two kinds of copy. A classic Multi-AZ standby takes over but serves no reads. A read replica
  serves reads, but RDS won't fail over to it for you.
- On Aurora, one replica does both jobs. Your app sends reads to one address, the reader endpoint, and Aurora shares
  the connections among the replicas. If the primary fails, Aurora promotes a replica.
- Multi-AZ on Aurora means having a replica in another zone. The storage already spans three zones, but the databases
  don't. A replica in the primary's own zone can go down with it.
- The catch: with only one replica, failover uses it up. Until the old primary comes back as a replica, one database
  handles every read and write. A second replica keeps reads off the new primary.

**Scene outline:**
- hook-title: Aurora Multi-AZ vs read replicas | Do you need both? Open on the answer's twist: on RDS they're two
  different things, and on Aurora one replica does both.
- diagram: RDS, two jobs and two copies. An order service uses a primary. A standby appears with the note Takes over,
  then a read replica with the note Serves reads. Keep it short, with no failover animation.
- diagram: Aurora, one copy and both jobs. The core scene, so give it the most time. The primary is in Zone A and one
  replica is in Zone B, both on the shared storage. Writes go to the primary. Reads go through a Reader endpoint box
  to the replica, with the note Serves reads. Then a second note joins it, Takes over, using the same words as the
  RDS scene. Don't animate the failover here.
- diagram: zone placement, on the same layout. The replica starts in Zone A beside the primary. Zone A fails and both
  go down, while the storage stays up. Reset with the replica in Zone B: Zone A fails, and the replica is still up.
  Note: This is Aurora Multi-AZ.
- diagram: the catch. The replica has just become New primary, and the order service's reads and writes all land on
  it. Then the old primary returns as a Replica and the reads move over to it. This is new information, so the
  narration doesn't say which setup to choose.
- recap: title "Do you need both?" | Failover and more reads → One replica, in another zone | Keep reads off the new primary
  after a failover → Two or more replicas | A test database that can wait → No replica. Spoken as full sentences
  that ask the question again and answer it.

If the script runs long, fold zone placement into the end of the core scene as one sentence and the Zone B label.
Never cut the core scene or the catch.

**For the script and visuals:**
- The video must work for someone who hasn't seen videos 003 or 010. Say what a primary and a replica are in
  passing, and don't say "as we saw".
- Video 010 already showed an Aurora promotion step by step, so start the catch after the promotion.
- Say "replica" throughout. AWS also says "reader", so use that word only in "reader endpoint".
- Say "classic Multi-AZ" for the RDS standby, as video 003 did. That keeps the DB cluster exception accurate without
  explaining it.
- Use the `database` icon for databases only, and plain boxes for the reader endpoint and storage. Databases sit in
  one zone each, and the storage runs across all three.

**Accuracy risks:**
Checked on 2027-01-01 from search summaries of the pages below, not the full pages. The fact-checker should open
each page and quote it. Where a risk says "not confirmed", the search didn't back it up.
- "Aurora Multi-AZ and replicas are the same thing": true for the databases, not the storage, which spans zones
  either way. AWS says you can turn a cluster into a Multi-AZ one by adding a reader in a different zone. Sources:
  https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/Concepts.AuroraHighAvailability.html and
  https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/Aurora.CreateInstance.html
- "Aurora is Multi-AZ by default": only the storage is. Data is copied across three zones even with one instance, but
  that instance sits in one zone. The exact console label for the Multi-AZ option is not confirmed, so don't quote
  it. Source: https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/Concepts.AuroraHighAvailability.html
- "With no replica, Aurora can't recover": wrong. It recovers or recreates the primary in the same zone, typically in
  under 10 minutes. That's best effort, and may fail if the whole zone has a problem. Say "can wait" in the recap, not
  "data is lost". Sources: the page above, and
  https://docs.aws.amazon.com/rds/latest/auroraextendedcontent/aurora-faq-availability-and-durability.html
- "A replica in the same zone is useless": wrong. Aurora can still promote it if only the primary fails. What it
  doesn't cover is the whole zone failing. Source: the FAQ above.
- "Only Aurora has a copy that does both jobs": wrong. An RDS Multi-AZ DB cluster has two readable standbys, in
  separate zones, that are also failover targets, and it has its own reader endpoint. Hence "classic". Sources:
  https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/multi-az-db-clusters-concepts.html and
  https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/multi-az-db-clusters-concepts-connection-management.html
- "An RDS read replica can't take over": too strong. You can promote it yourself, and it becomes a separate database.
  Say RDS won't do it for you. Source: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_ReadRepl.html
- "The reader endpoint balances reads" or "queries": wrong. It balances connections, so one busy connection stays on
  one replica. It doesn't pick reads out of your traffic either: the app must send them there. Source:
  https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/Aurora.Endpoints.Reader.html
- The reader endpoint with no replicas: it connects to the primary, and can even accept writes. After a promotion it
  may point at the new primary for a short time. That it keeps doing so after the only replica is promoted follows
  from those two statements, but no page found says so directly. RDS Proxy's reader endpoint differs: with only a
  writer, requests fail. Sources: the page above, and
  https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/rds-proxy-endpoints.html
- "Nothing is interrupted": wrong. Reads and writes to the primary fail briefly during a failover. Connections to the
  promoted replica drop too, and the app has to reconnect. Aurora MySQL restarts that replica. Sources: the reader
  endpoint page above, and https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/Aurora.Replication.html
- "Aurora adds a new replica after failover": not confirmed, so don't say it. The FAQ says read traffic goes to the
  new primary until the old primary is recovered as a replica. An AWS blog says the old writer is replaced and added
  back as a reader. Say "comes back as a replica", with no time. What happens while its zone is still down is not
  confirmed. Sources: the FAQ above, and
  https://aws.amazon.com/blogs/database/part-1-10-amazon-aurora-tips-for-application-developers/
- "One database carries everything, so it will be overloaded": too strong. It depends on the load and the instance
  sizes. A replica smaller than the primary is the real danger. Say it handles everything, not that it fails.
- "Two replicas means reads never slow down": too strong. The remaining replica takes all the reads, so it may still
  be busier than before. Say a second replica "keeps reads off the new primary". AWS says more than one replica
  improves read availability during a failover. Source:
  https://aws.amazon.com/blogs/database/improve-application-availability-on-amazon-aurora/
- Which replica is promoted: the lowest tier number goes first, from 0 to 15, and the larger instance wins a tie.
  After five failed attempts, tiers are ignored. Leave this out, and don't say Aurora picks the nearest or newest.
  Source: https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/Concepts.AuroraHighAvailability.html
- Failover time: AWS gives both "typically within 30 seconds" and "typically less than 60 seconds, often less than
  30". Use no number, and never "instant".
- "Aurora replicas have no lag": wrong. It's usually much less than 100 ms, and rises under heavy writes. If it's
  mentioned, say "slightly behind". Source:
  https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/Aurora.Replication.html
- Cost: every replica is a billed instance, including one added for Multi-AZ. Don't say the failover copy is free, or
  that Aurora is cheaper than RDS for having fewer copies. Source: https://aws.amazon.com/rds/aurora/pricing/
- Scope: this is one Region. Multi-AZ and same-Region replicas don't cover a Region failure, and cross-Region copies
  and Aurora Global Database work differently. Aurora DSQL is a separate database.
- Recent changes: no late-2026 announcement was found that changes failover or the reader endpoint. Release notes
  from December 2026 (Aurora PostgreSQL 18.7 and 17.12) mention a new "availability protection" setting, seen only in
  a third-party write-up. Check what it does:
  https://docs.aws.amazon.com/AmazonRDS/latest/AuroraPostgreSQLReleaseNotes/AuroraPostgreSQL.Updates.html

Left for later videos: Multi-AZ DB instance vs Multi-AZ DB cluster, Aurora failover priority tiers, Aurora custom
endpoints, Aurora replica auto scaling, Aurora Global Database, and how RDS and Aurora replicas differ on lag and
limits.
