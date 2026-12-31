# Post: Fargate vs Lambda

Fargate vs Lambda: which one should you use?

Use Lambda for short work started by events, and Fargate for containers that are always on or jobs longer than 30 minutes. A Lambda run can last up to 30 minutes, doubled from the old 15. By default, Lambda has no compute charge when there are no requests, while Fargate charges for as long as the container runs, even when it's idle.

#aws #fargate #lambda #serverless #solutionsarchitect
