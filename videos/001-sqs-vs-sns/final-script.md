---
topic: SQS vs SNS
target_seconds: 95
---

## 1 hook-title
**Screen:** SQS vs SNS | Queue or broadcast?
**Say:** S Q S or S N S? Both move messages, but one holds work, and the other spreads news.

## 2 diagram
**Screen:** SQS: a queue | Messages line up. One is pulled and dims in the queue while the worker has it, then is deleted. The consumer crashes on the next one, and after a timeout it comes back.
**Say:** S Q S is a queue. Messages wait until a consumer pulls one. While it works, that message is hidden from the others. Finish, and the consumer deletes it. Crash, and it comes back.

## 3 diagram
**Screen:** When it goes wrong | A message fails several times, then drops into a dead-letter queue. Then a message is delivered twice.
**Say:** If it keeps failing, a dead-letter queue can catch it. And standard queues can occasionally deliver twice, so make your worker safe to repeat.

## 4 diagram
**Screen:** SNS: a topic | One message splits to a queue, a Lambda function and an email address. Then a filter on one subscription keeps a message from ever being sent down that path.
**Say:** S N S is a topic. Publish once, and it pushes a copy to every subscriber: a queue, a Lambda function, an email address. A filter policy lets a subscriber take only what it needs.

## 5 diagram
**Screen:** The catch | Retries bounce off a subscriber that is down, and the message is discarded. A dead-letter queue on the subscription, not the topic, catches the next one.
**Say:** Here's the catch. If a subscriber stays down until the retries run out, that message is discarded, unless you attached a dead-letter queue.

## 6 diagram
**Screen:** Use both: fan-out | One topic feeds three queues for shipping, email and analytics. Analytics goes down and its queue backs up while shipping keeps moving.
**Say:** So often the answer is both. Publish the order to one topic, and give shipping, email and analytics each their own queue. If analytics goes down, its messages wait, and shipping never notices.

## 7 recap
**Screen:** One worker per message: queue | Everyone gets a copy: topic | Both: topic into queues
**Say:** [pause 0.4] Let's recap. [pause 0.5] If each message needs one worker, use a queue. [pause 0.35] If everyone needs a copy, use a topic. [pause 0.35] And if everyone needs a copy at their own pace, put queues behind the topic. [pause 0.35] Follow for more A W S.
