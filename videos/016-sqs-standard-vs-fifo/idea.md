# SQS standard vs FIFO

**Question:** SQS standard vs FIFO: which queue should I use?
**Takeaway:** If order matters, use FIFO. If it doesn't, or your consumer can handle repeats and disorder, use standard.
With FIFO, order only holds within a message group, so choose the groups well.
**Why it's searched:** You have to pick a type when you create a queue, and "first in, first out" sounds like what every
queue does already. Students often learn "FIFO means ordered" and miss that the order is per message group. AWS covers
the choice in its queue types page, and AWS Builder Center has an article on the same comparison.
**Points:**
- Standard: messages can arrive out of order, and occasionally twice. In exchange, throughput is nearly unlimited.
- FIFO: keeps messages in order and drops duplicate sends within a five-minute window. Its throughput limits are lower.
- The catch, and the heart of the video: order holds only within a message group. Put everything in one group, and a
  single stuck message blocks everything behind it. Use one group per customer or account, and the groups run in
  parallel.
- Recap: the takeaway.

**Scene outline:**
- hook-title: SQS standard vs FIFO | Does the order of your messages matter? Name both queue types in the first
  sentence, then ask about order, so the topic is clear within two seconds.
- diagram: standard. A bank account starts empty. A deposit is sent, then a withdrawal. The withdrawal arrives first and
  is declined, though the money was on its way. Note: Out of order.
- side-by-side: Standard (order not guaranteed; occasional repeats; nearly unlimited throughput) | FIFO (keeps order;
  drops duplicate sends for 5 minutes; lower limits). Keep it quick.
- diagram: one group. A FIFO queue with every account in the same message group. One message is stuck, and messages for
  other accounts wait behind it. Note: One group, one line.
- diagram: one group per account. Three lanes, A, B and C. Lane A is stuck, while B and C keep moving, each in order.
  This is the core scene, so give it the most time. It's also the new information just before the recap, so don't say
  which queue to choose here.
- recap: title "Which queue?" | Order matters → FIFO, grouped by account or customer | Order doesn't matter, and repeats
  are fine → Standard. Ask the question again, then answer it in full sentences that run on from each other.

If the script runs long, shorten the side-by-side first. Never cut either message group scene.

**For the script and visuals:**
- Keep the terms from videos 001 and 014: "consumer", "pulls", "comes back".
- Say "FIFO" as a word, as video 014 does. Explain it once as "first in, first out".
- Say "message group" in full the first time. Show the lanes as parts of one FIFO queue, not as three queues. The label
  MessageGroupId can go on screen, but isn't needed in the narration.
- "Stuck" means the consumer pulled the message and hasn't finished with it, or keeps failing on it. Show that on screen.
- Keep the bank account example throughout, and don't suggest real banks work this way.

**Leave out:**
- Throughput numbers. They depend on batching, high-throughput mode and Region. Say only that FIFO has lower limits.
- Dead-letter queues, covered in video 014.
- Any flat "exactly once" claim.

**Accuracy risks:**
Checked on 2027-01-01. Facts marked with a source come from search summaries of those pages. No full page was opened, so
the fact-checker should open each one and quote it. "Not confirmed" means the search didn't settle it.

The three to check first:
- "A stuck message blocks everything behind it": true within one message group, and not forever. Later messages in the
  group wait until the message in progress is deleted or its visibility timeout expires. If it isn't deleted, it comes
  back, and we expect it to come back ahead of the rest (not confirmed). Don't say "blocks the whole queue" unless every
  message is in one group. Sources:
  https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/FIFO-queues-understanding-logic.html and
  https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-visibility-timeout.html
- "Exactly once": AWS uses the phrase "exactly-once processing" for FIFO, but if a consumer does the work and crashes
  before deleting the message, the message can come back. Say "drops duplicate sends", not "never delivers twice".
- "Drops duplicate sends within five minutes": a duplicate is a send with the same deduplication ID, or the same body if
  content-based deduplication is on (the second part is from memory, not confirmed). SQS accepts the repeat but doesn't
  deliver it. After five minutes it can't detect the repeat. Two real deposits of the same amount need different IDs.
  Source: https://docs.aws.amazon.com/AWSSimpleQueueService/latest/APIReference/API_SendMessage.html

Other claims:
- "Standard queues are out of order": too strong. AWS calls it best-effort ordering, so say "can arrive out of order".
  Repeats are occasional, from at-least-once delivery. Source:
  https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-queue-types.html
- "Nearly unlimited throughput": AWS's wording for standard queues, per API action. Keep the "nearly". Source: the queue
  types page above.
- "Only FIFO queues have message groups": outdated. Since July 2025, standard queues accept a message group ID for fair
  queues, which share consumers between tenants and add no ordering. Say "with FIFO, order holds within a message group".
  Source: https://aws.amazon.com/about-aws/whats-new/2025/07/amazon-sqs-introduces-fair/
- "Groups run in parallel": they can, if there are enough consumers. With a single consumer working on one message at a
  time, a slow message still holds up the others. Show more than one consumer in the lanes scene.
- "One message per group at a time": avoid it. One receive call may return several messages from the same group, in order
  (from memory, not confirmed).
- "FIFO fixes the order": it keeps the order SQS received the messages in. If separate senders send the withdrawal before
  the deposit, FIFO keeps that order. Show one sender.
- "One group per account": AWS sets no quota on the number of message groups in a queue. Source:
  https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/using-messagegroupid-property.html
- "If order doesn't matter, use standard": only safe if repeats are harmless too, because standard can deliver twice. Keep
  both conditions in the recap.

Left for later videos: making a consumer safe to run twice (idempotency), FIFO high-throughput mode, and fair queues.
