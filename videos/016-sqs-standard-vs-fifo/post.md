# Post: SQS standard vs FIFO

SQS standard vs FIFO: which queue should you use?

If order matters, use FIFO. It only keeps order within a message group, so give each account or customer its own group, and one stuck message only holds up that account. If order doesn't matter and occasional repeats are fine, use standard, which has nearly unlimited throughput.

#aws #sqs #fifo #awscertification #solutionsarchitect
