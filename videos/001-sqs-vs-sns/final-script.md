---
topic: SQS vs SNS
target_seconds: 60
---

## 1 hook-title
**Screen:** SQS vs SNS | Queue or broadcast?
**Say:** S Q S or S N S? Both move messages between services, but they solve different problems.

## 2 side-by-side
**Screen:** SQS: A queue; Consumers pull; Usually one consumer per message | SNS: A topic; Pushes to subscribers; Everyone gets a copy
**Say:** S Q S is a queue. Messages wait until a consumer pulls them, and normally just one consumer handles each message. S N S is a topic. Publish once, and it pushes a copy to every subscriber, right away.

## 3 side-by-side
**Screen:** One worker: SQS; Resize each photo; Safe to repeat | Tell everyone: SNS; Shipping, email, analytics
**Say:** Is this a job for one worker? Use a queue, like resizing each uploaded photo. Standard queues can occasionally deliver a message twice, so make that worker safe to repeat. Does everyone need to hear that something happened? Use a topic, like telling shipping, email and analytics about a new order.

## 4 hook-title
**Screen:** Use both | Fan-out
**Say:** Often the answer is both. Publish the order to one S N S topic, and subscribe a separate S Q S queue for each service. Each one gets its own copy and works at its own pace.

## 5 recap
**Screen:** Queue: one worker | Topic: tell everyone | Fan-out: a topic feeding queues
**Say:** Queue: one worker. Topic: tell everyone. Fan-out: a topic feeding queues. Follow for more A W S in sixty seconds.
