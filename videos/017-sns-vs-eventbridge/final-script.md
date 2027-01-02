---
topic: SNS vs EventBridge
target_seconds: 75
---

## 1 hook-title
**Screen:** SNS vs EventBridge | They look the same. What's different?
**Say:** At first, S N S and EventBridge look like the same service. So what's the difference?

## 2 diagram
**Screen:** The same job, twice | Two matching pictures, one above the other. In the top one, an SNS topic joined to three services: Payment, Shipping and Email receipts. In the bottom one, EventBridge joined to the same three services, in the same places. The bottom picture is absent at first. On "pushes a copy", a message labeled Order placed leaves the topic as three copies, one to each service. On "Send it to EventBridge", the bottom picture appears, and on "same three" its Order placed message reaches the same three services the same way. On "Both can filter", a note reading Can filter appears beside both. On "either one works", a note reads Either works.
**Say:** Say a customer places an order, and three services need to know. Publish that event to an S N S topic, and it pushes a copy to all three. Send it to EventBridge instead, and it can reach the same three. Both can filter messages, too. For a job like this, either one works.

## 3 diagram
**Screen:** SNS: quiet until something publishes | A Your store box at the top, an SNS topic in the middle, and three subscribers below it: an App, a Phone and an Email inbox. At first nothing moves. On "stays quiet", a note by the topic reads Quiet. On "publishes an announcement", the note leaves and a line joins the store to the topic. On "sale starts now", one message labeled Sale starts now goes from the store into the topic. On "gets a copy", three copies leave the topic together. The first reaches the app on "an app", the second the phone on "text", and the third the inbox on "email".
**Say:** Here's the difference. An S N S topic stays quiet until something publishes an announcement to it. Say your store tells its team that the sale starts now. Every subscriber gets a copy. One copy goes to an app. Others go to people, by text or email.

## 4 diagram
**Screen:** EventBridge: events already arriving | AWS services at the top, with an EC2 instance as one of them, and a Default event bus in the middle. No app is shown publishing until "own apps". From "already arriving", small events keep dropping from the AWS services onto the bus. On "instance stops", the EC2 instance changes to stopped, and on "event arrives" an event labeled Instance stopped drops onto the bus. On "write a rule", a rule appears under the bus reading Rule: instance stopped. On "Lambda function", the event passes through the rule to a Lambda function. On "no rule matches", a different event on the bus fades out without leaving it. On "chose what to react to", a note by the rule reads You choose. On "own apps", a Your app box appears and sends an event to the default event bus. On "partner apps", a Partner app appears to one side, and on "separate bus" it sends an event to its own Partner event bus. The partner app never joins the default bus.
**Say:** With EventBridge, events are already arriving. Many A W S services send them on their own. Say an E C two instance stops. That event arrives on your default event bus. You write a rule that picks it out and sends it to a Lambda function. If no rule matches an event, it goes nowhere. You didn't announce any of this. You chose what to react to. Your own apps can send events too, and once connected, partner apps send theirs to a separate bus.

## 5 diagram
**Screen:** Replay | The Default event bus at the top and the same Lambda function below it. On "had a bug", a note by the function reads Bug, and on "three events", three events reach it and fail. On "fixed", the note changes to Bug fixed. On "run them through again", the same three events leave a small Kept events store beside the bus, pass through the bus to the function, and succeed. On "keeping them", a note by the store reads Only if kept. On "standard S N S topic", a note reads Standard SNS topic: no built-in replay. On "FIFO topic", a second note reads FIFO topic: replay if set up, no text or email.
**Say:** Now say that function had a bug, and mishandled three events. Once it's fixed, you can run them through again, if EventBridge was keeping them. That's called replay. A standard S N S topic has no built-in replay. A FIFO topic can replay, if you set that up, but it can't text or email people.

## 6 recap
**Screen:** Which one? | One announcement for many, or texting and emailing people → SNS | Events from AWS or partner apps, or many types to sort → EventBridge
**Say:** [pause 0.4] So, should you use S N S or EventBridge? If you have one announcement for many listeners, or need to text or email people, use S N S. If you're reacting to events from A W S or partner apps, or sorting many types of event, use EventBridge. [pause 0.35] Follow for more A W S.
