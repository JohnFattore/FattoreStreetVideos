---
topic: What is RDS Proxy?
target_seconds: 80
---

## 1 hook-title
**Screen:** What is RDS Proxy? | Why use it with Lambda?
**Say:** What is R D S Proxy, and why use it with Lambda? Lambda scales out fast. Your database's connection limit doesn't.

## 2 diagram
**Screen:** Lambda without a proxy | One Order function box (function icon) at the top and a Database (database icon) at the bottom. On "opens a connection", a line is drawn between them, and an order travels down it into the database. On "more copies", three more function boxes appear beside the first, all in one row. On "opens its own", each of the next two draws its own line to the database. On "refuses", the last copy tries to connect and fails: no line is drawn for it, its order stops well short of the database, and a problem note on the failed connection reads Too many connections. The order was never sent, so don't show a saved order being lost and don't use the words data lost. The database stays up and keeps its three existing lines. On "reuse", a second order goes from the first copy down its existing line. No line ever joins one copy to another. Nothing labels three or four as the real limit.
**Say:** Say a Lambda function saves orders. It opens a connection, its own line to the database. In a rush, Lambda runs more copies, and each opens its own. A hundred copies can mean a hundred connections. Past the limit, the database refuses new ones. A copy can reuse its connection, but it can't lend it to another.

## 3 diagram
**Screen:** RDS Proxy: shared connections | The same four function copies in a row at the top and the same Database at the bottom. On "sits in between", a plain box labeled RDS Proxy (no icon) appears in the middle. On "connect to the proxy", a line is drawn from every copy to the proxy, and all four lines stay for the whole scene. No line goes from a copy straight to the database or to a connection box. On "small pool", two small boxes, Connection 1 and Connection 2, appear side by side between the proxy and the database, each joined to both. Both stay open for the whole scene: never fade or redraw them, and never label one as belonging to a copy. On "one copy", an order goes from the first copy to the proxy. On "lends", it goes into Connection 1. On "takes it back", it has been absorbed by the database and Connection 1 is clear again. Only after that, on "different copy", a second order goes from the third copy to the proxy, and on "same connection" it goes through Connection 1 into the database. A note beside Connection 1 then reads Same connection, different copy. Connection 2 stays unused. Never show two orders in one connection box.
**Say:** R D S Proxy sits in between. Functions connect to the proxy, and it keeps a small pool of open database connections. When one copy saves an order, the proxy lends it a connection, then takes it back once the order's saved. Now a different copy saves an order, and the proxy can lend it the same connection. So a few connections can serve a lot of Lambda copies.

## 4 diagram
**Screen:** When the pool is full | The finished layout from the last scene, all on screen from the start, without its note or orders. On "full", a note by the two connection boxes reads Pool is full. On "busy", two orders from two different copies are sitting in Connection 1 and Connection 2, one in each. Both of these must be showing before the third order moves. On "next order", a third order leaves another copy and stops at the proxy, not at the database, with a neutral note reading Waits its turn. It must not look refused or failed. On "frees up", the order in Connection 1 is absorbed by the database first, and only then does the waiting order go through Connection 1 into the database. The waiting note leaves. On "has a limit", a note by the proxy reads The wait has a limit. No third connection box ever appears, and no number of seconds is shown.
**Say:** The pool has a maximum size. When it's full and every connection is busy, the next order waits at the proxy. When one frees up, the order goes through. That wait has a limit too.

## 5 side-by-side
**Screen:** You also get; Smoother failover; Sign in with IAM | What to know; Billed by the hour; Doesn't speed up queries; Not for Oracle or Db2
**Say:** You also get smoother failover, and functions can sign in with I A M. But the proxy is billed by the hour, it doesn't speed up queries, and it doesn't support Oracle or D B two.

## 6 recap
**Screen:** Do you need it? | Many Lambda copies, one RDS or Aurora database → RDS Proxy | A few steady connections → Connect directly
**Say:** [pause 0.4] So, do you need it? If many Lambda copies use one R D S or Aurora database, put R D S Proxy in between. If you only have a few steady connections, you can connect directly. [pause 0.35] Follow for more A W S.
