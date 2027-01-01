---
topic: RDS vs Aurora
target_seconds: 88
---

## 1 hook-title
**Screen:** RDS vs Aurora | Separate storage, or shared?
**Say:** R D S, or Aurora? Aurora is an engine inside R D S. The real difference is storage: separate, or shared.

## 2 diagram
**Screen:** Regular RDS: separate storage | An Order service box at the top. Below it on the left, a Primary database (database icon, sublabel RDS for MySQL), and directly under that a plain box labeled Its own storage. Lines join the three. A write goes from the order service to the primary, then down into its storage box, and stays there. Then a Read replica (database icon) appears on the right, with a second plain box under it, also labeled Its own storage. A line joins the primary to the replica. Only now, with the write already settled in the primary's storage, a copy of it goes from the primary to the replica, then down into the replica's storage box, and stays there. The primary never looks as if it's waiting for the replica. Both storage boxes now hold the write. The two storage boxes are never joined to each other.
**Say:** Take a regular R D S engine, like My S Q L. An order service writes to the primary database, which has its own storage. Now add a read replica. It's a second database with its own storage, so each write has to be copied across.

## 3 diagram
**Screen:** Aurora: one shared volume | The Order service box and the Primary database (database icon) sit where they did in the last scene. In place of the separate storage boxes, one wide outline labeled Shared volume runs along the bottom. Inside it are three plain boxes, Zone A, Zone B and Zone C, each reading 2 copies. No database icons in the volume, and the primary and replica stay outside the zone boxes. A write goes from the order service to the primary, then into the volume as a single message that stops at the volume's edge and is absorbed. Don't show it waiting on six separate copies. A Replica (database icon) appears on the right, and a line joins it straight down to the same volume. No line joins the primary to the replica, no label says nothing is sent or there's no lag, and no storage box appears under the replica. Last, a read goes from the volume up through the replica to the order service.
**Say:** Aurora moves storage out of the database. Writes go through the primary into one shared volume. It holds six copies of your data, across three Availability Zones. Add a replica, and it attaches to the same volume. It can serve reads without its own copy.

## 4 diagram
**Screen:** If the Aurora primary fails | The finished layout from the last scene, all on screen from the start: order service, Primary, Replica and the shared volume with its three zone boxes. The primary goes down, and its lines to the order service and the volume fade out. The volume and its zone boxes don't change. The replica is renamed New primary and keeps its line to the volume. A line from the order service to the new primary is drawn, and only then does a new write travel along it, through the new primary and into the same volume. The old primary stays down, with no label calling it deleted or lost. Last, a note set well away from the Aurora volume reads Regular RDS: fails over to a Multi-AZ standby.
**Say:** Now the primary fails. The volume is still there, so if you have a replica, Aurora promotes it automatically. New writes go to the same volume. Regular R D S can fail over automatically too, but to a Multi A Z standby, not a read replica.

## 5 side-by-side
**Screen:** Regular RDS; MySQL, PostgreSQL, MariaDB, Oracle, SQL Server, Db2; Pay for storage you set aside, for every copy | Aurora; MySQL and PostgreSQL versions; Pay for storage you use, once; Standard also bills storage reads and writes
**Say:** Aurora comes in My S Q L and Postgres versions. R D S also has Maria D B, Oracle, S Q L Server and D B two. With both, you pay to run every replica. On storage, R D S bills what you set aside, for every copy. Aurora bills what you use, once. Aurora Standard also bills storage reads and writes.

## 6 recap
**Screen:** Which one? | Oracle or SQL Server → RDS | Small MySQL or PostgreSQL, on a budget → RDS | MySQL or PostgreSQL, heavy reads and fast failover → Aurora
**Say:** [pause 0.4] So, which one? If you need an engine like Oracle or S Q L Server, use R D S. If it's a small My S Q L or Postgres database on a budget, use R D S too. And for heavy reads and fast failover on My S Q L or Postgres, use Aurora. [pause 0.35] Follow for more A W S.
