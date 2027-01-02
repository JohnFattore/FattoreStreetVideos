# Fact-check: SNS vs EventBridge

Checked 2027-01-01. Every page linked in the table was opened and is quoted directly.

| # | Claim (segment) | Verdict | Source | Evidence |
|---|---|---|---|---|
| 1 | SNS and EventBridge look alike: both push messages to several places (1, 2) | supported | https://docs.aws.amazon.com/decision-guides/latest/sns-or-sqs-or-eventbridge/sns-or-sqs-or-eventbridge.html | SNS: "Push-based model that delivers messages to subscriptions". EventBridge: "Event-driven model that matches events against rules, delivering messages to targets" |
| 2 | Publish an event to an SNS topic and it pushes a copy to all three services (2) | supported | https://docs.aws.amazon.com/sns/latest/dg/welcome.html | "a message published to an SNS topic is replicated and pushed to multiple endpoints" |
| 3 | You can send your own event to EventBridge, and it can reach the same three services (2) | supported | https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-event-bus.html | "An event source, which can be an AWS service, your own custom application, or a SaaS provider, sends an event to an event bus." "each rule can specify up to five targets" |
| 4 | SNS can filter messages (2) | supported | https://docs.aws.amazon.com/sns/latest/dg/sns-message-filtering.html | "Amazon SNS supports policies that act on the message attributes or on the message body" |
| 5 | EventBridge can filter messages (2) | supported | https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-rules.html | "If an event matches the criteria defined in the event pattern, EventBridge sends it to the target(s) you specify." |
| 6 | For an order placed with three services listening, either one works (2) | supported | https://docs.aws.amazon.com/sns/latest/dg/welcome.html and https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-what-is.html | SNS: "you can develop an application that publishes a message to an SNS topic whenever an order is placed for a product." EventBridge: "Use EventBridge to route events from sources such as home-grown applications, AWS services, and third-party software to consumer applications" |
| 7 | "The difference is where the message starts" (3) | wrong | https://docs.aws.amazon.com/sns/latest/dg/sns-event-sources.html and https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-event-bus.html | The sources overlap. SNS "integrates with a wide range of AWS services across various categories, allowing these services to publish events to Amazon SNS topics", and an EventBridge source can be "your own custom application". Segment 2 shows the same app event starting both ways. |
| 8 | With SNS, something publishes an announcement to your topic (3) | supported | https://docs.aws.amazon.com/sns/latest/dg/welcome.html | "publishers send messages to a topic, which acts as a communication channel" |
| 9 | Every subscriber gets a copy (3) | supported | https://docs.aws.amazon.com/sns/latest/dg/sns-message-filtering.html | "By default, an Amazon SNS topic subscriber receives every message that's published to the topic." |
| 10 | Copies can go to an app, and to people by text or email (3) | supported | https://docs.aws.amazon.com/sns/latest/dg/welcome.html | "SNS supports both Application-to-Application (A2A) and Application-to-Person (A2P) messaging, giving flexibility to send messages between different applications or directly to mobile phones, email addresses, and more." Setup steps left out: see Notes. |
| 11 | With EventBridge, events are already arriving, because many AWS services send them on their own (4) | supported | https://docs.aws.amazon.com/eventbridge/latest/ref/welcome.html and https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-event-bus.html | "Many AWS services generate and send events to the EventBridge default event bus." "the EventBridge default event bus, which automatically receives events from AWS services". Keep "many": S3 has to be switched on. |
| 12 | When an EC2 instance stops, that event arrives on your default event bus (4) | supported | https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-event-bus.html and https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/monitoring-instance-state-changes.html | "Whenever an Amazon EC2 instance changes state, Amazon EC2 (the event source) automatically sends that event to the default event bus." The listed states include `stopped`. |
| 13 | You write a rule on the default bus that picks the event out and sends it to a Lambda function (4) | supported | https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-event-bus.html | "You create a rule on the default event bus for the `EC2 Instance State-change Notification` event". "You specify the target of the rule to be a given Lambda function." |
| 14 | The rule can also send to an SNS topic that emails you (4) | supported | https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-events-eventbridge-example.html and https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-rules.html | "To receive email notifications when your instance changes state, create an Amazon SNS topic and then create an EventBridge rule for the `EC2 Instance State-change Notification` event." "A single rule can send an event to multiple targets, which then run in parallel." |
| 15 | If no rule matches an event, it goes nowhere (4) | supported | https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-event-bus.html | "An event may not match any rules, in which case EventBridge takes no action." |
| 16 | With EventBridge, "You aren't announcing anything. You're choosing what to react to." (4) | wrong | https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-event-bus.html and https://docs.aws.amazon.com/eventbridge/latest/APIReference/API_PutEventsRequestEntry.html | True of the EC2 example, but worded as true of EventBridge. A source can be "your own custom application", and if an app names no bus, "the default event bus is used". It also contradicts segment 2, where you send the order event. |
| 17 | Once connected, partner apps can send events too (4) | supported | https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-saas.html | "To receive events from SaaS partner applications and services, you need a *partner event source* from the partner." |
| 18 | Partner events arrive on a separate bus, not the default one (4) | supported | https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-saas.html and https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-custom-bus-event-sources.html | "To accept the partner event source, you create a Custom Event Bus - Classic and match it to the partner event source." With a newer custom bus, "EventBridge creates a managed partner event bus" too. |
| 19 | After a bug is fixed, you can run past events through again, and this is called replay (5) | supported | https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-archive.html | "you can create an archive of events so that you can easily *replay*, or resend them to the event bus that originally received them, at a later time. For example, you might want to replay events to recover from errors" |
| 20 | Replayed events leave the store, pass through the same bus and reach the function (5, Screen) | supported | https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-archive.html and https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-replay-archived-event.html | "Archive events can only be replayed to the source event bus." "Choose **All rules** to replay events to all rules" or "**Specify rules**" |
| 21 | Replay works only if EventBridge was keeping the events (5) | supported | https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-archive.html and https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-custom-bus-create.html | Default and Classic buses: "After you create an archive, you can then replay events from the archive." Newer custom buses: "A bus retains every event that it accepts for the number of days in `StorageConfiguration.RetentionPeriodInDays`, from 1 to 365; omit it and the bus retains events for 1 day." |
| 22 | A standard SNS topic has no built-in replay (5) | supported | https://docs.aws.amazon.com/sns/latest/dg/message-archiving-and-analytics.html | "Replay for standard topics is not a built in feature." |
| 23 | A FIFO topic can replay, if you set that up (5) | supported | https://docs.aws.amazon.com/sns/latest/dg/message-archiving-and-analytics.html | "For topics with an active `ArchivePolicy`, subscribers can then create a `ReplayPolicy` to retrieve (or *replay*) the archived messages back to a subscribed endpoint." |
| 24 | A FIFO topic can't text or email people (5) | supported | https://docs.aws.amazon.com/sns/latest/dg/fifo-message-delivery.html | "SNS FIFO topics can't deliver messages to customer managed endpoints, such as email addresses, mobile apps, phone numbers for text messaging (SMS), or HTTP(S) endpoints." |
| 25 | One announcement for many listeners: use SNS (6) | supported | https://docs.aws.amazon.com/decision-guides/latest/sns-or-sqs-or-eventbridge/sns-or-sqs-or-eventbridge.html | "Often used for fanout notifications, pub/sub messaging, and mobile push notifications, facilitating the broadcasting of messages to multiple subscribers simultaneously." |
| 26 | Need to text or email people: use SNS (6) | supported | https://docs.aws.amazon.com/decision-guides/latest/sns-or-sqs-or-eventbridge/sns-or-sqs-or-eventbridge.html | Supported subscribers for SNS: "HTTP/S endpoints, email, SMS, mobile push, Lambda, Amazon SQS". For EventBridge: "AWS services, Lambda, API destinations, event buses in other AWS accounts" |
| 27 | Reacting to events from AWS or partner apps: use EventBridge (6) | supported | https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-what-is.html | "Use EventBridge to route events from sources such as home-grown applications, AWS services, and third-party software to consumer applications across your organization." |
| 28 | Sorting many types of event: use EventBridge (6) | supported | https://docs.aws.amazon.com/decision-guides/latest/sns-or-sqs-or-eventbridge/sns-or-sqs-or-eventbridge.html | "Supports advanced event pattern matching and content-based filtering, enabling fine-grained event processing and routing based on event content." |

## Required fixes
- Claim 7 is wrong as an absolute: your apps and AWS services can both send to either service. The real
  contrast is that the default event bus already receives AWS events, while a topic gets nothing until something is
  set to publish to it. Suggested wording for the start of segment 3: "Here's the difference. An S N S topic stays quiet
  until something publishes an announcement to it." Segment 4 can then open as written. The Screen cue "publishes an
  announcement" still works.
- Claim 16 is wrong as a general statement. Limit it to the example, and say that your own apps can send events.
  Suggested wording for the end of segment 4: "You didn't announce any of this. You chose what to react to. Your own
  apps can send events too. So can partner apps, once connected, on a separate bus." On the Screen line, replace "No app
  or person is shown publishing" with: no app is shown publishing until "own apps", when a Your app box sends an event
  to the default event bus. The partner app still never joins the default bus.

## Notes
None of these block the script.
- Claim 10: an email subscriber must confirm first ("You must confirm the subscription before the email address can
  start to receive messages."), and a new account can text only verified numbers until it leaves the SMS sandbox.
  These are one-time setup, so leaving them out doesn't mislead. An optional small on-screen note: "Email subscribers
  confirm first". Keep "tells its team": AWS says email delivery is for "internal system alerts, not marketing messages".
  Sources: https://docs.aws.amazon.com/sns/latest/dg/sns-email-notifications.html and
  https://docs.aws.amazon.com/sns/latest/dg/sns-sms-sandbox.html
- Claim 11: S3 is an exception that has to be turned on per bucket. Source:
  https://docs.aws.amazon.com/AmazonS3/latest/userguide/enable-event-notifications-eventbridge.html
- Claim 20: an archive replay selects a time range, not single events, and a replayed rule sends to all its targets. In
  this example the email would go out again too. The script doesn't say otherwise.
- Claim 21: on a newer custom bus, replay means creating a new subscriber that starts in the past. "If EventBridge was
  keeping them" fits both kinds of bus. Source:
  https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-custom-bus-replay.html
- The decision guide is dated November 2025, before the newer custom buses, so its lines on EventBridge not keeping or
  ordering events are out of date. It's used here only for claims 1, 25, 26 and 28.
- Pages that returned no text, and back nothing above: the CloudWatch "US_SetupSNS" page, the SNS "management governance
  services" event sources page, and the EC2 "eventbridge-rule-ec2-instance-state-change" address.
