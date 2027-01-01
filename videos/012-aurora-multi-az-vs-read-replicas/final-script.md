---
topic: Aurora Multi-AZ vs read replicas
target_seconds: 93
---

## 1 hook-title
**Screen:** Aurora Multi-AZ vs read replicas | Do you need both?
**Say:** Aurora Multi A Z and read replicas. Do you need both? On R D S, they're usually two copies. On Aurora, one replica can do both jobs.

## 2 diagram
**Screen:** RDS: two jobs, two copies | An Order service box at the top, joined to a Primary database (database icon) below it. A Standby (database icon, sublabel Classic Multi-AZ) appears on the left, and a note beside it reads Takes over. Then a Read replica (database icon) appears on the right, and a note beside it reads Serves reads. A read travels from the order service to the read replica. No read goes to the standby. No zone labels. Nothing fails in this scene, and there's no failover animation.
**Say:** Say an order service uses an R D S database, the primary. With classic Multi A Z, a standby copy takes over if the primary fails. It doesn't serve reads. A read replica is a copy that does, but R D S won't fail over to it for you.

## 3 diagram
**Screen:** Aurora: one replica, both jobs | The Order service box at the top. Below it, a Primary on the left and one Replica on the right (both database icons), each joined straight down to one wide plain box along the bottom labeled Shared storage. No line joins the primary to the replica, and no data is ever copied from one to the other. Writes travel from the order service to the primary and into the storage. Then a plain box labeled Reader endpoint (no database or server icon) appears between the order service and the replica, and reads travel from the order service, through it, to the replica. A note beside the replica reads Serves reads. Last, a second note joins it under the first and reads Takes over, so the one replica now carries both notes from the RDS scene. The primary stays up, and no failover is animated. No zone labels yet.
**Say:** On Aurora, the primary and its replica share the same storage. Your order service sends writes to the primary. It sends reads to one address, the reader endpoint. That leads to your replica. Add more, and it shares the connections among them. So the replica serves reads. And if the primary fails, Aurora promotes that same replica, so it takes over too.

## 4 diagram
**Screen:** Where the replica sits | Three outlined columns labeled Zone A, Zone B and Zone C, with the Shared storage box running across the bottom of all three. The Primary (database icon) is in Zone A. The Replica (database icon) first appears in Zone A beside it. Zone A fails: the primary and the replica both go down, while the storage stays up. The picture resets to healthy, with the replica now in Zone B. Zone A fails again: only the primary goes down, and the replica and the storage stay up. The replica isn't renamed here, and no label calls it unaffected or says there's no interruption. Last, a note by the replica reads This is Aurora Multi-AZ.
**Say:** [take 3] Multi A Z is about where that replica sits. Aurora's storage spans three Availability Zones, but each database sits in only one. Put the replica in the same zone as the primary, and if that zone fails, both can go down. Put it in another zone, and the replica is still up. That's Aurora Multi A Z.

## 5 diagram
**Screen:** The catch: one replica gets used up | Starts just after a failover. The Order service is at the top, the old Primary (database icon) is down on the left, and the Replica (database icon) is on the right, both above the Shared storage box. The replica is renamed New primary. Reads and writes from the order service all land on it, and it stays up and working, with no overload or failure shown. Then the old primary comes back up, renamed Replica. From then on, each new read leaves the order service and goes to the returned replica, while writes keep going to the new primary. Don't show an open connection or a read already under way sliding across. No timer, and no extra database appears.
**Say:** There's a catch. With only one replica, a failover uses it up. That replica is now the new primary, so one database handles every read and write. That lasts until the old primary comes back as a replica. Then reads can go there instead.

## 6 recap
**Screen:** Do you need both? | Failover and more reads → One replica, in another zone | Keep reads off the new primary → Two or more replicas | A test database that can wait → No replica
**Say:** [pause 0.4] So, do you need both? No, on Aurora you don't. If you want failover and more reads, put one replica in another zone. To keep reads off the new primary after a failover, use two or more replicas. And if it's a test database that can wait out a failure, you don't need a replica. [pause 0.35] Follow for more A W S.
