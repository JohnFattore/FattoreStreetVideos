---
topic: SQS standard vs FIFO
target_seconds: 67
---

## 1 hook-title
**Screen:** SQS standard vs FIFO | Does the order of your messages matter?
**Say:** [take 2] S Q S has two kinds of queue, standard and FIFO. Does the order of your messages matter?

## 2 diagram
**Screen:** Standard: order can slip | One App at the top, a Standard queue in the middle, and a Bank account at the bottom. On "account is empty", a note by the account reads Balance: $0. On "sends a deposit", a message labeled Deposit goes from the app into the queue. On "then a withdrawal", one labeled Withdrawal follows it in. On "out of order", a note by the queue reads Out of order. On "withdrawal arrives first", the withdrawal leaves the queue ahead of the deposit and reaches the account. On "declined", a note by the account reads Declined. On "on its way", the deposit travels to the account, too late.
**Say:** [take 2] Say a bank account is empty. An app sends a deposit, then a withdrawal. A standard queue can deliver them out of order. If the withdrawal arrives first, it's declined, even though the money was on its way.

## 3 side-by-side
**Screen:** Standard; Order not guaranteed; Occasional repeats; Nearly unlimited throughput | FIFO: first in, first out; Keeps order; Drops duplicate sends within 5 minutes; Lower throughput limits
**Say:** [take 2] Standard doesn't guarantee order, and occasionally repeats a message. But throughput is nearly unlimited. FIFO means first in, first out. It keeps messages in order, and drops duplicate sends within five minutes. Its throughput limits are lower.

## 4 diagram
**Screen:** One group, one line | One FIFO queue at the top and a Consumer below it. On "shares one group", a single line of messages in the queue is marked as one message group: account A's deposit at the front, then messages for B, C and A behind it, each labeled with its account. On "pulls account A's deposit", that message goes to the consumer, dimmed in its slot in the queue. On "gets stuck", the consumer stops and a note beside it reads Stuck. On "wait behind it", the messages for B and C stay where they are, and a note by the queue reads Waiting. None of them leaves the queue. Nothing says the wait lasts forever.
**Say:** [take 2] Here's the catch. FIFO only keeps order within a message group. Suppose every account shares one group. A consumer pulls account A's deposit, and gets stuck on it. While it's stuck, accounts B and C have to wait behind it.

## 5 diagram
**Screen:** One group per account | One FIFO queue drawn as a single frame, with three consumers below it. On "its own group", the single line splits into three lanes inside that frame, labeled Group A, Group B and Group C. Each lane holds a deposit at the front and a withdrawal behind it. The lanes are parts of one queue, never three queues. On "still stuck", A's deposit is at the first consumer with a note reading Stuck. On "withdrawal waits", A's withdrawal stays in its lane. On "other consumers", the second and third consumers start pulling from lanes B and C at the same time. On "each in order", the deposit in each of those lanes finishes before its withdrawal is pulled. On "its own account", B and C are done, and only lane A is still waiting.
**Say:** [take 2] Now give each account its own group. It's still one queue, but each group is a separate line. Account A's deposit is still stuck, so its withdrawal waits. Meanwhile, other consumers keep working through B and C, each in order. One stuck message only holds up its own account.

## 6 recap
**Screen:** Which queue? | Order matters → FIFO, one group per account | Order doesn't matter, repeats are fine → Standard
**Say:** [pause 0.4] [take 2] So, which queue should you use? If order matters, use FIFO, with a group for each account or customer. If order doesn't matter, and repeats are fine, use standard. [pause 0.35] [take 2] Follow for more A W S.
