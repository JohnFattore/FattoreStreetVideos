---
topic: What is RDS Proxy?
target_seconds: 72
---

## 1 hook-title
**Screen:** What is RDS Proxy? | Why use it with Lambda?
**Say:** What is R D S Proxy, and why use it with Lambda? Lambda scales out fast. Your database's connection limit doesn't.

## 2 diagram
**Screen:** Lambda without a proxy | One Order function box (function icon) at the top and a Database (database icon) at the bottom. On "opens a connection", a line is drawn between them, and an order travels down it into the database. On "more copies", three more function boxes appear beside the first, all in one row. Each of the next two draws its own line to the database. On "refuses", the last copy's order heads for the database but stops short and is lost, no line is drawn for it, and a problem note beside it reads Too many connections. On "reuse", a second order goes from the first copy down its existing line. No line ever joins one copy to another. Nothing labels three or four as the real limit.
**Say:** Say a Lambda function saves orders. It opens a connection, its own line to the database. In a rush, Lambda runs more copies, and each opens its own. A hundred copies can mean a hundred connections. Past the limit, the database refuses new ones. A copy can reuse its connection, but can't lend it to another.

## 3 diagram
**Screen:** RDS Proxy: shared connections | The same four function copies in a row at the top and the same Database at the bottom. On "sits in between", a plain box labeled RDS Proxy (no icon) appears in the middle. On "connect to the proxy", a line is drawn from every copy to the proxy. On "small pool", two small boxes, Connection 1 and Connection 2, appear side by side between the proxy and the database, each joined to both. On "One copy", an order goes from the first copy to the proxy. On "lends", it goes through Connection 1 into the database and is absorbed, and Connection 1 is then clear again. On "different copy", a second order goes from the third copy to the proxy, and on "same connection" it goes through Connection 1 into the database. A note beside Connection 1 reads Same connection, different copy. Connection 2 stays open and unused throughout. The first order is fully finished before the second starts.
**Say:** R D S Proxy sits in between. Functions connect to the proxy, and it keeps a small pool of open database connections. One copy saves an order. The proxy lends it a connection, then takes it back when the order's saved. Now a different copy saves an order, and the proxy can lend it the same connection. A few connections can serve a lot of copies.

## 4 diagram
**Screen:** When every connection is busy | The finished layout from the last scene, all on screen from the start. On "busy", two orders from two different copies are sitting in Connection 1 and Connection 2. On "next order", a third order leaves another copy and stops at the proxy, with a note reading Waits its turn. On "frees up", the order in Connection 1 moves into the database and is absorbed, and only then does the waiting order go through Connection 1 into the database. The waiting note leaves. On "has a limit", a note by the proxy reads The wait has a limit. No third connection box ever appears, and no number of seconds is shown.
**Say:** If every connection is busy, the next order waits at the proxy. When one frees up, it goes through. That wait has a limit.

## 5 side-by-side
**Screen:** You also get; Smoother failover; Sign in with IAM | What to know; Billed by the hour; Doesn't speed up queries
**Say:** You also get smoother failover, and functions can sign in with I A M. But the proxy is billed by the hour, and it doesn't speed up queries.

## 6 recap
**Screen:** Do you need it? | Many Lambda copies, one RDS or Aurora database → RDS Proxy | A few steady connections → Connect directly
**Say:** [pause 0.4] So, do you need it? If many Lambda copies use one R D S or Aurora database, put R D S Proxy in between. If you only have a few steady connections, connect directly. [pause 0.35] Follow for more A W S.
