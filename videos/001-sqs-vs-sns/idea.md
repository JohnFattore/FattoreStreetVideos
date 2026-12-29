# SQS vs SNS

**Question:** SQS vs SNS: which one should I use?
**Takeaway:** SQS is a queue that holds work until one consumer pulls it; SNS is a topic that
pushes a copy of each message to every subscriber, and you often use them together.
**Why it's searched:** Both are "AWS messaging" and both decouple services, so the names blur
together. Students mix up pull vs push and one consumer vs many, and miss that the common answer
is "both" (fan-out). AWS publishes its own SNS vs SQS comparison page, which shows how often it's
asked.
**Points:**
- SQS: a queue. Messages wait until a consumer polls for them; each message is handled by one
  consumer, then deleted.
- SNS: a topic. Publishing pushes a copy to every subscriber right away (queues, Lambda, HTTP,
  email, SMS).
- Rule of thumb: "do this work once, reliably" → SQS; "tell everyone this happened" → SNS.
- Together: SNS fans one event out to several SQS queues, so each service gets its own copy to
  process at its own pace.
**Scene outline:**
- hook-title: SQS vs SNS: queue or broadcast?
- side-by-side: SQS pulls, one consumer | SNS pushes, every subscriber
- side-by-side: when to pick each, with an order-service example
- recap: queue = do it once, topic = tell everyone, fan-out = both
**Accuracy risks:**
- "SNS doesn't store messages": SNS retries delivery, and FIFO topics can archive and replay
  messages. Avoid saying it stores nothing.
- "One consumer per message": true for normal use, but standard queues are at-least-once, so
  duplicates can happen. Don't claim "exactly once" except for FIFO.
- SQS retention (default and maximum) is a number that's easy to get wrong. Leave it out unless
  it's checked.
- The list of SNS subscriber types: check it against the current docs before naming any.

Left for later videos: FIFO vs standard queues, SQS vs EventBridge, dead-letter queues.
