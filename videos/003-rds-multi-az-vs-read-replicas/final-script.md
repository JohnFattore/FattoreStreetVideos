---
topic: RDS Multi-AZ vs read replicas
target_seconds: 75
---

## 1 hook-title
**Screen:** RDS Multi-AZ vs read replicas | Survive a failure, or serve more reads?
**Say:** R D S Multi A Z, or read replicas? One helps you survive a failure. The other helps you serve more reads.

## 2 diagram
**Screen:** Classic Multi-AZ: one standby | An order service sends writes to a primary database. A standby database appears in another Availability Zone, and each write is copied across to it. The standby has no endpoint label of its own. A read aimed at it is turned away. Then the primary goes down, and the order service's traffic moves to the standby, which is renamed New primary. Every database uses the database icon.
**Say:** Picture an order service writing to one database, the primary. With classic Multi A Z, R D S keeps one standby in another Availability Zone. Each write is copied there synchronously. But this standby doesn't serve reads. If the primary goes down, R D S fails over to it automatically. Your app reconnects to the same endpoint.

## 3 diagram
**Screen:** Read replicas: more reads | Reads from the order service pile up at the primary database. Two read replica databases appear, and the order service sends reads straight to each one on its own line, with no load balancer between them. Writes keep going to the primary. The primary copies a write to both replicas, and one copy arrives late. Every database uses the database icon.
**Say:** Say customers keep checking their orders, and reads pile up. Read replicas are copies your app can query. Each has its own endpoint, so your app must send reads there. Writes still go to the primary. Copying is asynchronous, so a replica can be slightly behind.

## 4 diagram
**Screen:** If the primary fails | The same primary and two replicas. The primary goes down, and nothing switches over by itself. Then one replica is promoted: its copy line from the primary disappears and it becomes a separate database. The other replica does not connect to it, and the order service's traffic does not move to it by itself. One recent write never reached it, so it's missing from the new database. Every database uses the database icon.
**Say:** What if the primary fails? R D S won't fail over to a read replica for you. You can promote one yourself. It becomes a separate database, and recent writes may be missing.

## 5 side-by-side
**Screen:** Multi-AZ; Survive a failure; Automatic failover | Read replicas; Serve more reads; Your app chooses where reads go
**Say:** Which one? Pick Multi A Z to survive a failure. Failover is automatic. Add read replicas to serve more reads. Your app chooses where reads go. Both problems? Use both.

## 6 recap
**Screen:** Multi-AZ: survives a database or zone failure | Read replicas: serve more reads | Need both? Use both
**Say:** [pause 0.4] Let's recap. [pause 0.5] Multi A Z survives a database or zone failure. [pause 0.35] Read replicas serve more reads. [pause 0.35] Need both? Use both. [pause 0.35] [take 6] Follow for more A W S.
