# Post: What is a dead-letter queue?

What is a dead-letter queue in SQS?

A dead-letter queue is a normal SQS queue where SQS puts messages that keep failing, so they're out of the way while you find out why. You create it yourself, then name it in a redrive policy on the original queue, with a maxReceiveCount that limits how many times a message can be pulled. On standard queues, moving there doesn't reset a message's age, so keep messages longer in the dead-letter queue than in the original queue.

#aws #sqs #deadletterqueue #awscertification #solutionsarchitect
