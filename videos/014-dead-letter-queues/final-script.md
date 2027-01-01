---
topic: What is a dead-letter queue?
target_seconds: 69
---

## 1 hook-title
**Screen:** What is a dead-letter queue? | Where failing messages go
**Say:** What is a dead-letter queue? It's where S Q S puts messages that keep failing.

## 2 diagram
**Screen:** One bad order | An Orders queue at the top and one Consumer below it. On "pulls", the bad order goes from the queue to the consumer, dimmed in its slot in the queue. On "can't process", the consumer fails. On "visibility timeout", a note by the queue reads Visibility timeout. On "comes back", the order is back in the queue. On "fails again", it's pulled and fails once more, and is back in the queue by the end. On "poison pill", a note beside it reads Poison pill. The order is never deleted.
**Say:** Say your consumer pulls a bad order from a queue, but can't process it. After a set time, called the visibility timeout, the order comes back. It fails again, and again. That's a poison pill.

## 3 diagram
**Screen:** The fix | The same Orders queue and Consumer, in the same places. On "redrive policy", a note by the Orders queue reads Redrive policy. On "names a dead-letter queue", a Dead-letter queue (problem tone) appears to the side, joined to the Orders queue. On "max receive count", the note by the Orders queue changes to maxReceiveCount: 3. On "pulled three times", the bad order goes to the consumer, fails and comes back, three times in all. On "moves it", it goes from the Orders queue, never from the consumer, into the dead-letter queue. On "next order", a good order is pulled, and the consumer finishes it. Nothing says 3 is the recommended number.
**Say:** The fix is a redrive policy on the orders queue. It names a dead-letter queue, and a max receive count, say three. The bad order gets pulled three times, and fails each time. So S Q S moves it to the dead-letter queue. The next order goes through.

## 4 side-by-side
**Screen:** You create it; A normal SQS queue | Both must match; Both standard, or both FIFO; Same account and Region
**Say:** You create the dead-letter queue yourself. It's a normal S Q S queue. Both queues must match. Use standard for both or FIFO for both, in the same account and Region.

## 5 diagram
**Screen:** Alarm, fix, send back | The same layout as segment 3, with the bad order in the dead-letter queue. On "alarm", an alarm note appears by the dead-letter queue. On "fix the bug", a note by the consumer reads Bug fixed. On "send the orders back", the order moves from the dead-letter queue to the Orders queue, then to the consumer, which finishes it.
**Say:** Set an alarm on the dead-letter queue, fix the bug, then send the orders back.

## 6 diagram
**Screen:** Standard queues: age doesn't reset | An Orders queue and its Dead-letter queue (problem tone). On "four days", a note by each reads Keeps 4 days. On "three-day-old", an order in the Orders queue gets a note reading 3 days old. On "moves over", it goes into the dead-letter queue, and the note still reads 3 days old. On "deleted", it expires there and is gone. On "fourteen days", the dead-letter queue's note changes to Keeps 14 days, and another order moves in and stays.
**Say:** On standard queues, moving to the dead-letter queue doesn't reset a message's age. Suppose both queues keep messages for four days. A three-day-old order moves over, and a day later, it's deleted. That's why the dead-letter queue should keep messages longer, like fourteen days.

## 7 recap
**Screen:** What is it for? | A message keeps failing → Dead-letter queue | Time to find out why → Keep messages longer
**Say:** [pause 0.4] So, what is a dead-letter queue for? When a message keeps failing, a dead-letter queue takes it out of the way. You'll need time to find out why, so keep messages there longer than in the original queue. [pause 0.35] Follow for more A W S.
