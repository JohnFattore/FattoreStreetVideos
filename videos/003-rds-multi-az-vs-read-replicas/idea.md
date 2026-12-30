# RDS Multi-AZ vs read replicas

**Question:** RDS Multi-AZ vs read replicas: what's the difference, and which one do I need?
**Takeaway:** Multi-AZ keeps your database up when the primary fails; read replicas take read traffic
off it. Need both? Use both.
**Why it's searched:** Both give you another copy of the database, so they look interchangeable.
Students then assume the standby can share the read load, or that a replica takes over by itself. The
newer Multi-AZ DB cluster, whose standbys can serve reads, blurs the line further. Many tutorials
answer this exact comparison, as does a post on AWS's own Builder Center.
**Points:**
- Multi-AZ, the classic one-standby kind: a synchronous copy in another Availability Zone. If the
  primary fails, RDS fails over automatically. Until then the standby serves no reads.
- Read replicas: copies you can query, each with its own endpoint, so your app has to send its reads
  there. They update asynchronously, so a read can be slightly out of date.
- If the primary fails, RDS doesn't fail over to a read replica for you. You can promote one, and it
  becomes a separate, standalone database.
- Rule of thumb: survive a failure → Multi-AZ. Too many reads → read replicas. Both problems → a
  Multi-AZ primary with read replicas.
- The exception, in one sentence: a Multi-AZ DB cluster has two standbys that can serve reads.
**Scene outline:**
- hook-title: RDS Multi-AZ vs read replicas: survive a failure, or serve more reads?
- diagram: Multi-AZ. The app writes to the primary and each write is copied to the standby in another
  zone. A read aimed at the standby is refused. The primary goes down, and the app's traffic moves to
  the standby.
- diagram: read replicas. Reads pile up on the primary, then spread across two replicas while writes
  still go to the primary. One copy arrives late, to show lag.
- side-by-side: when to pick each. Multi-AZ: automatic failover, synchronous, no reads from the
  standby | Read replicas: more read capacity, asynchronous, promoted by you. The narration adds that
  you can use both, then the DB cluster exception.
- recap: Multi-AZ = stay up, read replicas = more reads, both = use them together
**Accuracy risks:**
- "The standby can't serve reads": true only for a Multi-AZ DB instance deployment (one standby). A
  Multi-AZ DB cluster has two readable standbys. Say "classic" or "one standby" whenever this claim
  is made.
- Multi-AZ DB cluster engines: AWS's feature page lists MySQL and PostgreSQL only. Recheck before
  naming them.
- "Multi-AZ is synchronous": true for the one-standby deployment. The DB cluster is semisynchronous:
  a write needs an acknowledgment from one standby. Don't apply one word to both.
- "Failover is instant" or "no downtime": wrong. The RDS docs say typically 60 to 120 seconds for one
  standby, longer with large transactions or a long recovery. For the DB cluster the user guide says
  typically under 35 seconds, but an AWS blog gives about 25 to 75. Prefer no numbers, or only the
  one-standby figure.
- "The app doesn't notice a failover": wrong. RDS points the DNS name at the standby, so the endpoint
  name stays the same, but existing connections have to be re-established. SQL Server's mechanism
  differs.
- "Replicas are never a failover option": too strong. You can promote one, for example for disaster
  recovery in another Region, and tools can automate that. Say RDS doesn't do it for you. Because
  replication is asynchronous, recent writes may be missing after promotion.
- "Read replicas are for another Region": they can be in the same zone, another zone or another
  Region, depending on the engine. Don't say Multi-AZ covers a Region failure.
- "RDS spreads reads across replicas": wrong for RDS DB instances. Each replica has its own endpoint,
  and the app or a proxy must direct the reads. The diagram must not suggest a built-in load balancer.
- "It's one or the other": wrong. The source can be Multi-AZ, and a replica can be Multi-AZ too.
  Check engine support if the second one is mentioned.
- Replica limits: the maximum (15 or fewer) varies by engine. Leave it out.
- Replication details vary by engine. Db2 has its own standby replicas, and Oracle also has mounted
  replicas that don't serve reads. Avoid "every engine".
- Aurora works differently: its replicas share storage with the primary, serve reads and are also
  failover targets. Keep the video to RDS, and don't let "RDS" imply Aurora.
- "Multi-AZ improves performance": wrong for the one-standby kind. It adds no read capacity, and
  synchronous copying can add write latency.

Left for later videos: Multi-AZ DB instance vs Multi-AZ DB cluster, Aurora replicas vs RDS read
replicas, cross-Region disaster recovery, RDS vs Aurora, RDS Proxy.
