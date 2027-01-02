# SNS vs EventBridge

**Question:** SNS vs EventBridge: which one should I use?
**Takeaway:** If you have one announcement for many listeners, or need to text or email people, use SNS. If you're
reacting to events from AWS or SaaS apps, or sorting many event types, use EventBridge.
**Why it's searched:** On paper they're the same thing: both push, both reach several targets, both filter. Lists of
features don't help, because most features appear on both sides. AWS has a page comparing the two and a decision guide
covering SQS, SNS and EventBridge, and there are many independent articles on the same question.
**Points:**
- They look the same, and the video says so: both push, both send one event to several places, and both can filter by
  what's in it. For a plain "order placed, tell three services", either works.
- SNS starts with an announcement. Something publishes a message to a topic, and every subscriber gets a copy, including
  people, by text or email.
- EventBridge starts with things that happen. Many AWS services already send it events, such as an EC2 instance
  stopping. You write rules that pick out the events you care about and say where each goes.
- New information just before the recap: replay. Fix a bug, then run past events through again. EventBridge can do it
  for any kind of event bus, if you were keeping the events. A standard SNS topic can't. A FIFO topic can, but it can't
  text or email people.
- Recap: the takeaway.

**Scene outline:**
- hook-title: SNS vs EventBridge | They look the same. What's different? Name both in the first sentence.
- diagram: the same job twice. "Order placed" goes through an SNS topic to three services, then through EventBridge to
  the same three. The pictures match on purpose. Say that both push and both can filter, and that either works here.
- diagram: SNS. One message, "Sale starts now", goes to a topic. Copies go to an app, a phone and an email inbox.
- diagram: EventBridge. Events from AWS services arrive, and nobody in the picture publishes them. "Instance stopped"
  matches a rule and goes to a Lambda function. An event no rule matches goes nowhere. Then a SaaS app appears as
  another source, on a separate bus. This is the core scene, so give it the most time.
- diagram: replay. A bug in the Lambda function makes it mishandle three events. The bug is fixed, and the kept events
  run through again. Then one line on SNS. Don't say which service to choose here.
- recap: title "Which one?" | One announcement, or texting and emailing people → SNS | Events from AWS or SaaS apps, or
  many event types to sort → EventBridge. Ask the question again, then answer in full sentences that run on.

If the script runs long, shorten the "same job" scene first, then the SaaS source. Never cut the EventBridge rule or the
line admitting they look the same.

**For the script and visuals:**
- Keep video 001's words: "topic", "subscriber", "pushes a copy". Say "rule" for EventBridge.
- The difference to land is where the message starts. With SNS, something publishes an announcement to your topic. With
  EventBridge, events are already arriving, and your rules choose between them.
- Optional, if there's room in the EventBridge scene: the rule can also send to an SNS topic, which emails you. It
  answers the obvious follow-up, "what if I want an email when an instance stops?"
- The title "EventBridge" is too wide for the template's large opening title. Keep the searched phrase, "SNS vs
  EventBridge", and make it fit, such as with a smaller size or a second line.
- Label the bus in the EC2 example "Default event bus", because that's where AWS service events go.

**Leave out:**
- Fan-out into SQS queues, which video 001 covered, and retries and dead-letter queues, covered in 001 and 014.
- EventBridge Pipes and Scheduler, prices, quotas, and any comparison of speed.
- The names "Classic" and "Custom Event Bus" in the narration. A small on-screen note is fine: "Newer custom buses:
  subscribers, not rules".

**Accuracy risks:**
Checked on 2027-01-01. Sourced facts come from search summaries of those pages or from an earlier fact-check, and no full
page was opened for this idea. The fact-checker should open each one and quote it. "Not confirmed" means from memory.

The four to check first:
- Replay: never say "only EventBridge can replay" or "SNS can't replay". It depends on the type.
  - SNS standard topics have no built-in replay. FIFO topics do, if the owner turned on archiving. Source:
    https://docs.aws.amazon.com/sns/latest/dg/message-archiving-and-analytics.html and
    https://docs.aws.amazon.com/sns/latest/dg/fifo-message-archiving-replay.html
  - FIFO topics can't deliver to email addresses or phone numbers. Source:
    https://docs.aws.amazon.com/sns/latest/dg/fifo-message-delivery.html
  - EventBridge default and Classic buses replay from an archive, which has to exist before the events arrive. Source:
    https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-archive.html
  - Newer custom buses keep events for 1 to 365 days, one day if not set, and a new subscriber can start from a past
    time. Source: https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-custom-bus-replay.html
  - So "if you were keeping the events" is true for every bus. Don't say "turn on an archive" as if it covers them all, or
    suggest events are always kept. Replay can also repeat work that succeeded the first time.
- "EventBridge can't text or email": too strong. No email or phone-number target type turned up in AWS's target lists,
  but rules can send to an SNS topic. Newer custom buses can also call AWS APIs directly, which might reach an email or
  SMS service (not confirmed). Say what SNS does: it has email and text subscribers built in. Source:
  https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-targets.html and
  https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-custom-bus-targets.html
- Rules after the September 2026 relaunch: new custom event buses use subscribers, not rules. Rules remain on the default
  bus and on "Custom Event Bus - Classic". The EC2 example uses the default bus, so "rule" is right there. Don't say every
  bus has rules. Source: https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-what-is.html
- "AWS services already send it events": EC2 state changes reach the default bus with no setup. Keep "many", because some
  services need it switched on, such as S3 (not confirmed). Source:
  https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-event-bus.html

Other claims:
- "SNS only gets messages from your own apps": false. CloudWatch alarms and S3 can publish to a topic once you set them
  up to. Say "something publishes to your topic", not "your app". Source:
  https://docs.aws.amazon.com/sns/latest/dg/sns-access-policy-use-cases.html
- "Both filter": true. SNS filters on message attributes or the message body, set per subscription. Don't present
  filtering as EventBridge's advantage. "Sorting many event types" is advice on fit, not something SNS can't do. Source:
  https://docs.aws.amazon.com/sns/latest/dg/sns-message-filtering.html
- "Every subscriber gets a copy": true unless that subscriber set a filter.
- Text and email: both are subscriber types on standard topics. Email subscribers have to confirm first, and texting may
  need account setup (not confirmed). Don't suggest SNS is a tool for email marketing.
- SaaS apps: only supported partners, and only after setup. On a bus with rules, partner events arrive on their own bus,
  not the default one, so don't draw the SaaS app joined to the default bus. Source:
  https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-saas.html
- "Either works" for three services: fair for a plain broadcast. Don't stretch it to strict ordering or huge numbers of
  subscribers.

Left for later videos: SNS standard vs FIFO topics, and EventBridge Pipes vs Scheduler vs rules.
