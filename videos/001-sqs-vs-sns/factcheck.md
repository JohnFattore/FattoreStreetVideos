# Fact-check: SQS vs SNS

Checked 2026-12-28 against official AWS documentation only. The script states no limits, prices,
defaults or retention numbers, so nothing in it is time-sensitive.

| # | Claim (segment) | Verdict | Source | Evidence |
|---|---|---|---|---|
| 1 | S Q S and S N S both move messages between services (1) | supported | https://docs.aws.amazon.com/decision-guides/latest/sns-or-sqs-or-eventbridge/sns-or-sqs-or-eventbridge.html | "All three of these services facilitate communication between decoupled components, but differ in underlying architecture, use cases, and capabilities." |
| 2 | They solve different problems (1) | supported | https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/welcome.html#sqs-difference-from-amazon-mq-sns | "Amazon SQS, Amazon SNS, and Amazon MQ offer highly scalable and easy-to-use managed messaging services, each designed for specific roles within distributed systems." |
| 3 | S Q S is a queue (2, Say and Screen "A queue") | supported | https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/welcome.html | "Amazon Simple Queue Service (Amazon SQS) offers a secure, durable, and available hosted queue that lets you integrate and decouple distributed software systems and components." |
| 4 | Messages wait until a consumer pulls them (2, Say and Screen "Consumers pull") | supported | https://docs.aws.amazon.com/decision-guides/latest/sns-or-sqs-or-eventbridge/sns-or-sqs-or-eventbridge.html | "Pull-based (consumers poll messages from the queue)" and "Messages persist until consumed or expired". Expiry is the edge case, and leaving it out is fine. |
| 5 | Each message goes to one consumer (2, Say) | unverifiable | https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/welcome.html#sqs-difference-from-amazon-mq-sns ; https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-visibility-timeout.html | No official source states this as a rule, and AWS hedges it: "It processes messages through a single subscriber typically". The docs also disclaim it as a guarantee: "because of the at-least-once delivery model, Amazon SQS doesn't guarantee that a message won't be delivered more than once within the visibility timeout period." When the visibility timeout expires, the message "can be retrieved by another consumer." It's true in normal use, but as an unhedged "each" it reads like exactly-once delivery. The exam tests exactly that difference. |
| 6 | One consumer per message (2, Screen) | unverifiable | https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/standard-queues-at-least-once-delivery.html | Same problem as claim 5, and the slide is the line viewers will screenshot. "On rare occasions, one of the servers that stores a copy of a message might be unavailable when you receive or delete a message. ... you might get that message copy again when you receive messages." |
| 7 | S N S is a topic (2, Say and Screen "A topic") | supported | https://docs.aws.amazon.com/sns/latest/dg/welcome.html | "Publishers communicate asynchronously with subscribers by sending messages to a *topic*, which is a logical access point and communication channel." |
| 8 | When you publish, S N S pushes to subscribers (2, Say and Screen "Pushes to subscribers") | supported | https://docs.aws.amazon.com/decision-guides/latest/sns-or-sqs-or-eventbridge/sns-or-sqs-or-eventbridge.html | "Push-based (subscribers receive messages when published)" |
| 9 | Every subscriber gets a copy (2, Say "a copy to every subscriber" and Screen "Everyone gets a copy") | supported | https://docs.aws.amazon.com/sns/latest/dg/sns-message-filtering.html | "By default, an Amazon SNS topic subscriber receives every message that's published to the topic." Filter policies are the edge case. Without a filter policy this is the normal behaviour. |
| 10 | S N S delivers right away (2) | supported | https://docs.aws.amazon.com/decision-guides/latest/sns-or-sqs-or-eventbridge/sns-or-sqs-or-eventbridge.html | "Messages are not persisted and are delivered to subscribers in real-time." |
| 11 | Implied: S N S subscribers don't have to poll for messages, unlike S Q S consumers (2) | supported | https://docs.aws.amazon.com/sns/latest/dg/sns-sqs-as-subscriber.html | "Amazon SNS lets applications send time-critical messages to multiple subscribers through a "push" mechanism. This removes the need to check or "poll" for updates." |
| 12 | A job for one worker, such as resizing each uploaded photo, fits a queue (3, Say and Screen) | supported | https://docs.aws.amazon.com/decision-guides/latest/sns-or-sqs-or-eventbridge/sns-or-sqs-or-eventbridge.html | SQS is "Commonly used for decoupling microservices, buffering requests, and processing tasks asynchronously". The photo resize is an illustration of an asynchronous task, not a claim about AWS. |
| 13 | "Everyone needs to hear it", such as telling shipping, email and analytics an order was placed, fits a topic (3, Say and Screen) | supported | https://docs.aws.amazon.com/decision-guides/latest/sns-or-sqs-or-eventbridge/sns-or-sqs-or-eventbridge.html | SNS is "Often used for fanout notifications, pub/sub messaging, and mobile push notifications, facilitating the broadcasting of messages to multiple subscribers simultaneously." |
| 14 | Often the answer is both (4) | supported | https://aws.amazon.com/sns/faqs/ | "A common pattern is to use SNS to publish messages to Amazon SQS queues". Also: "For wider distribution, integrating Amazon SQS with Amazon SNS enables a fanout messaging pattern" (SQS Developer Guide, welcome.html). |
| 15 | Publish the order to one S N S topic and subscribe a separate S Q S queue for each service (4) | supported | https://docs.aws.amazon.com/sns/latest/dg/welcome.html | "For example, you can develop an application that publishes a message to an SNS topic whenever an order is placed for a product. Then, SQS queues that are subscribed to the SNS topic receive identical notifications for the new order." |
| 16 | Every service gets its own copy (4) | supported | https://docs.aws.amazon.com/sns/latest/dg/welcome.html | "The *Fanout* scenario is when a message published to an SNS topic is replicated and pushed to multiple endpoints, such as ... Amazon SQS queues". The order example adds that the queues "receive identical notifications". |
| 17 | Each service works at its own pace (4) | supported | https://docs.aws.amazon.com/sns/latest/dg/sns-sqs-as-subscriber.html | "When you use Amazon SNS and Amazon SQS together, messages reach applications that need instant notification of an event. The messages also persist in an Amazon SQS queue for other applications to process later." |
| 18 | This pattern is called fan-out (4, Screen "Fan-out") | supported | https://docs.aws.amazon.com/sns/latest/dg/welcome.html | "The *Fanout* scenario is when a message published to an SNS topic is replicated and pushed to multiple endpoints ... This allows for parallel asynchronous processing." |
| 19 | Recap "Queue: one worker" (5, Say and Screen) | supported | https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/welcome.html#sqs-difference-from-amazon-mq-sns | This is a rule of thumb for when to choose SQS, echoing segment 3. It isn't a delivery guarantee. "It processes messages through a single subscriber typically" |
| 20 | Recap "Topic: tell everyone" (5, Say and Screen) | supported | https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/welcome.html#sqs-difference-from-amazon-mq-sns | "Amazon SNS allows publishers to send messages to multiple subscribers through topics, which serve as communication channels." |
| 21 | Recap "Fan-out: a topic feeding queues" (5, Say and Screen) | supported | https://docs.aws.amazon.com/sns/latest/dg/sns-sqs-as-subscriber.html | Page title: "Fanout Amazon SNS notifications to Amazon SQS queues for asynchronous processing". Text: "When you subscribe an Amazon SQS queue to an Amazon SNS topic, you can publish a message to the topic and Amazon SNS sends an Amazon SQS message to the subscribed queue." |

## Required fixes
- **Claim 5 is unverifiable as written.** "Each message goes to one consumer" is stated as a
  rule. AWS only says "typically", and its docs say standard queues can deliver a message more than
  once. Hedge it the way AWS does.
  Suggested wording: "S Q S is a queue. Messages wait until a consumer pulls them, and normally
  just one consumer handles each message."
  Optional, if the word budget allows (it adds about twelve words): "Standard queues can
  occasionally deliver a message twice, so make your workers safe to repeat." This is a likely exam
  point, but it's the editor's call. Without it, the hedged line above is still correct.
- **Claim 6 is unverifiable as written.** The slide "One consumer per message" has the same
  problem. Suggested Screen text: "Usually one consumer per message".

## Notes for the editor (no change required)
- Accuracy risks from `idea.md`: the script doesn't say "SNS doesn't store messages", and it names
  no retention numbers and no list of subscriber types. Keep it that way. The official sources
  disagree on whether SNS stores messages: the decision guide says "Messages are not persisted", and
  the SNS FAQ describes durable storage across Availability Zones. Any wording about SNS storage
  would need its own check.
- "Pushes a copy to every subscriber, right away" is fine for the normal case. The exceptions are
  subscription filter policies and delivery retries, which belong in a later video.
- "Follow for more A W S in sixty seconds" is a call to action, not a technical claim, so it isn't
  checked.
