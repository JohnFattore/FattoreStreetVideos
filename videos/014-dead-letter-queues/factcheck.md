# Fact-check: What is a dead-letter queue?

Checked 2027-01-01 against the pages linked below.

| # | Claim (segment) | Verdict | Source | Evidence |
|---|---|---|---|---|
| 1 | A dead-letter queue is where SQS puts messages that keep failing (1) | supported | https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-configure-dead-letter-queue.html | "A dead-letter queue (DLQ) is a queue that receives messages that were not successfully processed from another queue, known as the source queue." |
| 2 | While the consumer has the order, it stays in the queue but is hidden (2, Screen: dimmed in its slot) | supported | https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-visibility-timeout.html | "When you receive a message from an Amazon SQS queue, it remains in the queue but becomes temporarily invisible to other consumers." |
| 3 | After a set time, the visibility timeout, an unprocessed order comes back (2) | supported | https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-visibility-timeout.html | "If you don't process and delete a message before the visibility timeout expires—due to application errors, crashes, or connectivity problems—the message becomes visible again in the queue." |
| 4 | It can be pulled and fail again and again (2) | supported | https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-visibility-timeout.html | "It can then be retrieved by the same or a different consumer for another processing attempt." The script doesn't say "forever", which would be wrong because retention ends it. |
| 5 | A message like that is a poison pill (2) | supported | https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/capturing-problematic-messages.html | "*poison pill* messages (messages that are received but can't be processed)" |
| 6 | The redrive policy is set on the source queue, here the orders queue (3) | supported | https://docs.aws.amazon.com/AWSSimpleQueueService/latest/APIReference/API_SetQueueAttributes.html | "`RedrivePolicy` – The string that includes the parameters for the dead-letter queue functionality of the source queue as a JSON object." |
| 7 | The redrive policy names a dead-letter queue and a maxReceiveCount (3) | supported | https://docs.aws.amazon.com/AWSSimpleQueueService/latest/APIReference/API_SetQueueAttributes.html | "`deadLetterTargetArn` – The Amazon Resource Name (ARN) of the dead-letter queue to which Amazon SQS moves messages after the value of `maxReceiveCount` is exceeded." The next parameter listed is `maxReceiveCount`. |
| 8 | 3 is a valid example value (3) | supported | https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-configure-dead-letter-queue.html | "Set the **Maximum receives** value, which defines how many times a message can be received before being sent to the dead-letter queue (valid range: **1 to 1,000**)." |
| 9 | With maxReceiveCount 3, the order is pulled three times, then moved (3) | supported | https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-dead-letter-queues.html | "The `maxReceiveCount` is the number of times a consumer can receive a message from a source queue before it is moved to a dead-letter queue." See note A. |
| 10 | SQS makes the move, not the consumer (3, Say and Screen) | supported | https://docs.aws.amazon.com/AWSSimpleQueueService/latest/APIReference/API_SetQueueAttributes.html | "When the `ReceiveCount` for a message exceeds the `maxReceiveCount` for a queue, Amazon SQS moves the message to the dead-letter-queue." |
| 11 | With the bad order out of the way, the next order goes through (3) | supported | https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-visibility-timeout.html | "This ensures that messages that can't be processed after several retries are captured separately for further analysis or handling, preventing them from repeatedly circulating in the main queue." See note B. |
| 12 | You create the dead-letter queue yourself (4) | supported | https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-configure-dead-letter-queue.html | "Amazon SQS does *not* create the dead-letter queue automatically. You must first create the queue before using it as a dead-letter queue." |
| 13 | It's a normal SQS queue (4) | supported | https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-dead-letter-queues.html | "You must first create a new queue before configuring it as a dead-letter queue." |
| 14 | Both must be standard, or both FIFO (4) | supported | https://docs.aws.amazon.com/AWSSimpleQueueService/latest/APIReference/API_SetQueueAttributes.html | "The dead-letter queue of a FIFO queue must also be a FIFO queue. Similarly, the dead-letter queue of a standard queue must also be a standard queue." |
| 15 | Both must be in the same account and Region (4) | supported | https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-dead-letter-queues.html | "The dead-letter queue must be in the same AWS account and Region as the source queue." |
| 16 | You can set an alarm on the dead-letter queue (5) | supported | https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/dead-letter-queues-alarms-cloudwatch.html | "Set up a CloudWatch alarm to monitor messages in a dead-letter queue using the `ApproximateNumberOfMessagesVisible` metric." |
| 17 | After fixing the bug, you can send the orders back to the source queue (5) | supported | https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-configure-dead-letter-queue-redrive.html | "By default, dead-letter queue redrive moves messages from a dead-letter queue to a source queue." |
| 18 | On standard queues, moving to the dead-letter queue doesn't reset a message's age (6, Say and Screen) | supported | https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-dead-letter-queues.html | "For standard queues, the expiration of a message is always based on its original enqueue timestamp. When a message is moved to a dead-letter queue, the enqueue timestamp is unchanged." See note C. |
| 19 | Both queues can keep messages for four days (6) | supported | https://docs.aws.amazon.com/AWSSimpleQueueService/latest/APIReference/API_SetQueueAttributes.html | "Valid values: An integer representing seconds, from 60 (1 minute) to 1,209,600 (14 days). Default: 345,600 (4 days)." |
| 20 | With four-day retention, a three-day-old order that moves over is deleted a day later (6) | supported | https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-dead-letter-queues.html | "assume that a message spends 1 day in the original queue before it's moved to a dead-letter queue. If the dead-letter queue's retention period is 4 days, the message is deleted from the dead-letter queue after 3 days". Same sum: 4 - 3 = 1 day. |
| 21 | Give the dead-letter queue longer retention than the source (6, 7) | supported | https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-dead-letter-queues.html | "Thus, it is a best practice to always set the retention period of a dead-letter queue to be longer than the retention period of the original queue." |
| 22 | The dead-letter queue can keep messages for fourteen days (6) | supported | https://docs.aws.amazon.com/AWSSimpleQueueService/latest/APIReference/API_SetQueueAttributes.html | "from 60 (1 minute) to 1,209,600 (14 days)" |
| 23 | A dead-letter queue takes a failing message out of the way (7) | supported | https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-dead-letter-queues.html | "DLQs are useful for debugging your application because you can isolate unconsumed messages to determine why processing did not succeed." |

## Required fixes
None.

## Notes for the editor
These don't require a change. They mark what must stay true if the lines are reworded.

- **A (claim 9).** Keep "pulled three times, and fails each time. So S Q S moves it." The same page says that with a
  value of 1, "one failure to receive a message would cause the message to move to the dead-letter queue." The API
  reference and the SQS FAQ word the trigger as the count "exceeds" maxReceiveCount, and the FAQ's example for a value
  of five talks about a sixth receive. Three deliveries, then a move instead of a fourth, is our reading of how these
  fit together. AWS doesn't state the exact moment of the move, so don't add "on the third pull", "immediately" or
  "on the fourth pull".
- **B (claim 11).** Don't strengthen this to say the bad order was blocking the queue. A pulled message is only hidden,
  so on a standard queue other orders can be pulled meanwhile. Blocking applies to FIFO messages in the same group.
- **C (claim 18).** "On standard queues" must stay in both the Say and Screen lines. The same page says: "For FIFO
  queues, the enqueue timestamp resets when the message is moved to a dead-letter queue." Don't shorten it to "the age
  never resets" either: the redrive page says "The redrive task resets the retention period."
