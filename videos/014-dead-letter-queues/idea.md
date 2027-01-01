# What is a dead-letter queue?

**Question:** What is a dead-letter queue in SQS?
**Takeaway:** A dead-letter queue is a normal SQS queue that catches messages your consumer keeps failing to process,
so one bad message doesn't get retried over and over, and you can find out what went wrong.
**Why it's searched:** The name sounds like a special AWS feature, when it's an ordinary queue plus one setting on a
different queue. Students aren't sure what moves a message there, which queue holds the setting, or what to do with
the messages afterwards. AWS covers it in the SQS developer guide, a Compute Blog post and an AWS Builder Center
article, and DEV Community has its own explainer.
**Points:**
- The problem: a consumer receives a message, fails and never deletes it. After the visibility timeout it comes back,
  fails again, and repeats until retention runs out. That's a "poison pill" message.
- The fix: set a redrive policy on the source queue with a maxReceiveCount. Once a message has been received more than
  that many times without being deleted, SQS moves it to the dead-letter queue.
- Setup rules: you create the dead-letter queue yourself, and it must match the source type: FIFO for FIFO, standard
  for standard. Same account and Region.
- Afterwards: set an alarm on the dead-letter queue, inspect the messages, fix the bug, then redrive them to the source
  queue.
- The gotcha: on standard queues, moving to the dead-letter queue doesn't reset the message's age. Give the dead-letter
  queue longer retention than the source, or messages can expire before you look at them.

**Scene outline:**
- hook-title: What is a dead-letter queue? | Where failing messages go. Open on the contrast: one bad message can fail
  again and again, and a dead-letter queue takes it out of the way.
- diagram: the problem. An orders queue and one consumer. A bad message is pulled, the consumer fails, and after the
  visibility timeout the message is back in the queue. It happens again. Note: Poison pill. Keep it quick, because
  video 001 showed one message coming back. What's new is that it never stops.
- diagram: the fix, on the same layout with a dead-letter queue added. Label the source queue maxReceiveCount: 3. The
  bad message fails three times, then moves to the dead-letter queue, and the next message is processed normally. This
  is the core scene, so give it the most time.
- side-by-side: You create it (a normal SQS queue; the source queue points to it) | It must match (standard with
  standard, FIFO with FIFO; same account and Region). Keep it short.
- diagram: afterwards. A message lands in the dead-letter queue and an alarm goes off. You fix the bug, the message
  moves back to the source queue, and this time the consumer finishes it.
- diagram: the gotcha. A standard source queue and its dead-letter queue, both keeping messages for 4 days. A message
  that is already 3 days old moves across, still 3 days old, and expires a day later. Then the dead-letter queue is set
  to 14 days and the next one stays. This is new information, so don't sum up what a dead-letter queue is here.
- recap: title "What is it for?" | A message keeps failing → Dead-letter queue catches it | Time to find out why →
  Longer retention. Spoken as full sentences that ask the question again and answer it.

If the script runs long, cut the afterwards scene to one line first, then shorten the setup rules. Never cut the fix or
the gotcha.

**For the script and visuals:**
- Keep video 001's terms: "consumer", "pulls", "comes back", and orders as the example. Say "dead-letter queue" in full.
  Show "DLQ" on screen at most.
- Say "redrive policy" once, as the name of the setting on the source queue. Say "send them back" for the redrive
  afterwards, so the two uses of "redrive" don't blur.
- Say maxReceiveCount as "max receive count", and show the exact name on screen.
- Define the visibility timeout in passing: how long a pulled message stays hidden from other consumers. Define
  retention as how long a queue keeps a message before deleting it.
- Use `tone: "problem"` on the dead-letter queue, as the template intends. Show expiry with the `gone` look.
- The counts and days on screen are examples. Don't present 3 as a recommended setting.

**Accuracy risks:**
Checked on 2027-01-01. Facts marked with a source come from search summaries of those pages. No full page was opened,
so the fact-checker should open each one and quote it. "Not confirmed" means the search didn't settle it.

The two to check first:
- Retention on standard queues: expiry is based on the original enqueue time, and moving to the dead-letter queue
  doesn't change it. AWS recommends giving the dead-letter queue longer retention than the source. Source:
  https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-dead-letter-queues.html
- Retention on FIFO queues: different. AWS says the enqueue time resets on the move. Say "on standard queues" in the
  gotcha, and don't claim it for SQS in general. Sources: the page above and
  https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/setting-up-dead-letter-queue-retention.html
- The maxReceiveCount wording: AWS says SQS moves the message when its receive count "exceeds" maxReceiveCount. But its
  docs also describe a value of 1 as moving a message after a single failed receive, and the queue attribute as the
  number of deliveries before the move. These fit together if, with 3, the message is delivered three times and moved
  instead of a fourth delivery. That reading is ours, so confirm it. "After three failed tries" is safe if so. "On the
  third receive" is not. Sources: the dead-letter queue page above and
  https://docs.aws.amazon.com/AWSSimpleQueueService/latest/APIReference/API_GetQueueAttributes.html

Other claims:
- "It counts failures": wrong. SQS counts receives, and doesn't know why a message wasn't deleted. A slow consumer that
  outlasts the visibility timeout adds to the count too. This is our reasoning from the receive count, so check it.
- "It repeats forever": wrong. It stops when retention runs out. The default is 4 days, and the range is 60 seconds to
  14 days. Source: https://docs.aws.amazon.com/AWSSimpleQueueService/latest/APIReference/API_GetQueueAttributes.html
- "Longer retention than the source" isn't possible if the source is already at the 14-day maximum. Leave this out, but
  don't say "always".
- "Messages come back after 30 seconds": that's only the default visibility timeout, which can be 0 seconds to 12
  hours. Leave the number out. Source:
  https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-configure-queue-parameters.html
- The default maxReceiveCount: the API docs give 10. Leave it out, because a redrive policy has to be set first and the
  console may differ (not confirmed).
- Matching type: AWS says it directly for both FIFO and standard. Source: the dead-letter queue page above.
- "Same account and Region": the same-Region rule is stated by AWS, and the default redrive allow policy covers source
  queues in the same account and Region. That the account must always match is not confirmed by the summaries. Check it
  on the dead-letter queue page.
- "SQS creates it for you": wrong for SQS itself. Other tools may create one for you, so keep the claim to SQS.
- The alarm: AWS recommends one for messages arriving in a dead-letter queue. Don't name a metric in the narration.
  From memory, NumberOfMessagesSent doesn't count messages SQS moves there, so ApproximateNumberOfMessagesVisible is the
  one to use. Not confirmed. Source for the recommendation:
  https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/capturing-problematic-messages.html
- Redriving to the source queue: works for standard and, since a later update, FIFO queues. "FIFO can't be redriven" is
  outdated. Redriven messages get a new message ID and enqueue time, so their age does reset, unlike on the way in.
  Don't say "the age never resets". Sources:
  https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-configure-dead-letter-queue-redrive.html
  and https://aws.amazon.com/blogs/aws/announcing-throughput-increase-and-dead-letter-queue-redrive-support-for-amazon-sqs-fifo-queues
- "Always use one on FIFO queues": don't say it. AWS warns that a dead-letter queue can break the exact order of
  messages. Leave it out for time. Source: the dead-letter queue page above.

Left for later videos: SNS dead-letter queues, and Lambda dead-letter queues vs on-failure destinations. This video is
SQS only.
