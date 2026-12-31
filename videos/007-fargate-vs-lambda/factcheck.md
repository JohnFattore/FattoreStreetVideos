# Fact-check: Fargate vs Lambda

Checked 2026-12-30 against official AWS documentation only.

**Lambda's limit is no longer fifteen minutes.** On November 19, 2026, AWS raised it to thirty minutes
per run for ordinary functions. Every fifteen-minute line in the script is outdated (claims 9, 14 and
26). Some AWS pages still say fifteen. Note A explains why thirty is the right number.

| # | Claim (segment) | Verdict | Source | Evidence |
|---|---|---|---|---|
| 1 | Both run your code with no servers to manage (1, Say) | supported | https://docs.aws.amazon.com/decision-guides/latest/fargate-or-lambda/fargate-or-lambda.html | "Both Lambda and Fargate abstract away server management." |
| 2 | Fargate keeps a container running; Lambda runs a function when something happens (1, Say and Screen) | supported | https://docs.aws.amazon.com/decision-guides/latest/fargate-or-lambda/fargate-or-lambda.html | Fargate: "Continuous compute (long-running processes, persistent connections)". Lambda "runs your code as functions in response to events." |
| 3 | Lambda runs your function when an event arrives (2, Say and Screen) | supported | https://docs.aws.amazon.com/lambda/latest/dg/welcome.html | "Run code in response to events or API calls without managing servers." |
| 4 | A photo uploaded to S3 triggers the function (2, Say and Screen) | supported | https://docs.aws.amazon.com/lambda/latest/dg/with-s3-tutorial.html | "When you add an image file to your bucket, Amazon S3 invokes your Lambda Event Function." The trigger has to be set up first. |
| 5 | The function makes a thumbnail (2, Say and Screen) | supported | https://docs.aws.amazon.com/lambda/latest/dg/with-s3-tutorial.html | "The function then creates a thumbnail version of the image and outputs it to a different Amazon S3 bucket." See note B for the diagram. |
| 6 | Three uploads at once: Lambda runs three copies (2, Say and Screen) | supported | https://docs.aws.amazon.com/lambda/latest/dg/lambda-concurrency.html | "For each concurrent request, Lambda provisions a separate instance of your execution environment." True for the default type, up to the account's concurrency limit. Lambda Managed Instances can handle several at once in one environment. |
| 7 | When the uploads stop, it scales down to zero (2, Say) | supported | https://docs.aws.amazon.com/lambda/latest/dg/lambda-managed-instances.html | Lambda (default): "Scales to zero without traffic". Not instant. See note C. |
| 8 | Scales to zero (2, Screen note) | supported | https://docs.aws.amazon.com/lambda/latest/dg/lambda-managed-instances.html | Same row of the comparison table: "Scales to zero without traffic". |
| 9 | Each run gets fifteen minutes at most (2, Say); "15 minutes max per run" (2, Screen) | outdated | https://docs.aws.amazon.com/lambda/latest/dg/configuration-timeout.html ; https://docs.aws.amazon.com/lambda/latest/dg/gettingstarted-limits.html ; https://aws.amazon.com/about-aws/whats-new/2026/11/aws-lambda-30-minute-ondemand-event-functions/ | "you can adjust this in increments of 1 second up to a maximum value of 1,800 seconds (30 minutes)." Quotas page: "Code can run for up to 30 minutes in a single invocation". Announcement: "AWS Lambda now supports a 30-minute function timeout for Event Functions that run on demand". |
| 10 | Fargate runs containers (3, Say) | supported | https://docs.aws.amazon.com/decision-guides/latest/fargate-or-lambda/fargate-or-lambda.html | "AWS Fargate is a serverless compute engine for containers." |
| 11 | ECS sits above Fargate and keeps the order service's container running all day (3, Say and Screen) | supported | https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs_services.html | "If one of your tasks fails or stops, the Amazon ECS service scheduler launches another instance of your task definition to replace it." AWS recommends this "for long running stateless services and applications." The script doesn't say the same container runs forever, which is right, because AWS replaces tasks during maintenance. |
| 12 | One container can handle many requests at once (3, Say and Screen) | supported | https://docs.aws.amazon.com/decision-guides/latest/fargate-or-lambda/fargate-or-lambda.html | "Each Fargate task can handle concurrent requests as long as there are available compute and network resources." |
| 13 | Fargate has no time limit like Lambda's (3, implied by Say and Screen) | supported | https://docs.aws.amazon.com/decision-guides/latest/fargate-or-lambda/fargate-or-lambda.html | "The containers in Fargate can run indefinitely because there is no hard limit on execution time." |
| 14 | "There's no fifteen minute limit" (3, Say); "No 15-minute limit" (3, Screen) | outdated | https://docs.aws.amazon.com/lambda/latest/dg/configuration-timeout.html | True of Fargate word for word, but it's a comparison with Lambda, whose limit is now "1,800 seconds (30 minutes)". |
| 15 | A two hour job fits on Fargate too (3, Say) | supported | https://docs.aws.amazon.com/decision-guides/latest/fargate-or-lambda/fargate-or-lambda.html | Execution time limit for Fargate: "No hard limit". Two hours is still past Lambda's limit for one run, including the 90-minute maximum on Managed Instances. |
| 16 | You choose the CPU and memory (3, Say and Screen) | supported | https://docs.aws.amazon.com/AmazonECS/latest/developerguide/fargate-tasks-services.html | "Amazon ECS task definitions for AWS Fargate require that you specify CPU and memory at the task level." |
| 17 | You set the rules for adding more copies (3, Say and Screen) | supported | https://docs.aws.amazon.com/AmazonECS/latest/developerguide/service-auto-scaling.html | "With it, all you need to do is set a target value for a metric, such as CPU average utilization. Then, the auto scaler automatically manages the number of tasks". |
| 18 | By default, Lambda charges per request, plus the time your code runs (4, Say and Screen) | supported | https://docs.aws.amazon.com/decision-guides/latest/fargate-or-lambda/fargate-or-lambda.html ; https://docs.aws.amazon.com/lambda/latest/dg/welcome.html | "You are charged based on the number of requests and execution duration." Event Functions: "Per-request + GB-seconds of execution time". Memory size also sets the price of that time. Keep "By default". |
| 19 | No requests, no compute charge on Lambda (4, Say and Screen) | supported | https://docs.aws.amazon.com/decision-guides/latest/fargate-or-lambda/fargate-or-lambda.html | "You only pay for actual function invocations and execution time. You do not need to provision or pay for idle capacity." Not true with provisioned concurrency or Managed Instances, and "By default" covers that. |
| 20 | Fargate charges for CPU and memory (4, Say and Screen) | supported | https://docs.aws.amazon.com/decision-guides/latest/fargate-or-lambda/fargate-or-lambda.html | "Per second billing for vCPU and memory used". Extra storage and some operating systems also cost more. The script doesn't say "only", so this is fine. |
| 21 | For as long as the container runs (4, Say and Screen) | supported | https://aws.amazon.com/fargate/pricing/ | "from the time you start to download your container image until the Amazon ECS Task or Amazon EKS2 Pod terminates". There's a one-minute minimum on Linux, which doesn't matter for an all-day service. |
| 22 | Idle time still costs you on Fargate (4, Say and Screen) | supported | https://docs.aws.amazon.com/decision-guides/latest/fargate-or-lambda/fargate-or-lambda.html | "You pay for what you provision, regardless of whether the application is actively processing requests." |
| 23 | A container image doesn't have to mean Fargate; Lambda can run container images too (5, Say and Screen) | supported | https://docs.aws.amazon.com/lambda/latest/dg/images-create.html | "Lambda supports two types of deployment packages: container images and .zip file archives." |
| 24 | ...if they're built for it (5, Say); "If it's built for Lambda" (5, Screen) | supported | https://docs.aws.amazon.com/lambda/latest/dg/images-create.html | "The container image must implement the Using the Lambda runtime API." and "You can add a runtime interface client to your preferred base image to make it compatible with Lambda." |
| 25 | Look at how the work runs, not how it's packaged (5, Say) | supported | https://docs.aws.amazon.com/decision-guides/latest/fargate-or-lambda/fargate-or-lambda.html | The guide chooses by the kind of work: "If your project involves event-driven tasks, unpredictable workloads, or wait-heavy orchestration workflows, consider Lambda functions." and, for Fargate, "specific resource needs or persistent processes". |
| 26 | Recap: Fargate for "longer than fifteen minutes" (6, Say); "over 15 minutes" (6, Screen) | outdated | https://docs.aws.amazon.com/lambda/latest/dg/configuration-timeout.html | Lambda's maximum is now "1,800 seconds (30 minutes)", so a twenty-minute job no longer needs Fargate. |
| 27 | Recap: Fargate for always on (6, Say and Screen) | supported | https://docs.aws.amazon.com/decision-guides/latest/fargate-or-lambda/fargate-or-lambda.html | "This makes it ideal for applications that need to run continuously." |
| 28 | Recap: Lambda for short work, started by events (6, Say and Screen) | supported | https://docs.aws.amazon.com/decision-guides/latest/fargate-or-lambda/fargate-or-lambda.html | "Lambda functions are optimized for short-lived, event-driven tasks." |
| 29 | Recap: both, no servers to manage (6, Say and Screen) | supported | https://docs.aws.amazon.com/AmazonECS/latest/developerguide/AWS_Fargate.html ; https://docs.aws.amazon.com/lambda/latest/dg/welcome.html | Fargate runs containers "without having to manage servers or clusters of Amazon EC2 instances." "With Lambda, you can run code without provisioning or managing servers." |

### Added after the first check

The final script words the limit in one line of its own at the end of segment 2, instead of "up from
fifteen". Checked against the live page on 2026-12-30.

| # | Claim (final-script segment) | Verdict | Source | Evidence |
|---|---|---|---|---|
| 30 | Each run can last up to thirty minutes, doubled from the old fifteen (2, Say and Screen) | supported | https://aws.amazon.com/about-aws/whats-new/2026/11/aws-lambda-30-minute-ondemand-event-functions/ | "AWS Lambda now supports a 30-minute function timeout for Event Functions that run on demand, doubling the 15-minute limit" |

## Required fixes
All three are the same change, fifteen to thirty. They add one spoken word in total.

- **Claim 9 is outdated** (segment 2, Say and Screen): the limit is thirty minutes per run.
  - Say: replace "But there's a limit: each run gets fifteen minutes at most." with "But there's a
    limit: thirty minutes per run, up from fifteen." The last three words tell viewers who learned
    fifteen that the change is deliberate. The announcement backs them: it doubled the old
    fifteen-minute limit.
  - Screen: replace "15 minutes max per run" with "30 minutes max per run".
- **Claim 14 is outdated** (segment 3, Say and Screen).
  - Say: replace "There's no fifteen minute limit" with "There's no thirty minute limit". The two hour
    job still works as the example.
  - Screen: replace "No 15-minute limit" with "No 30-minute limit".
- **Claim 26 is outdated** (segment 6, Say and Screen).
  - Say: replace "Always on, or longer than fifteen minutes." with "Always on, or longer than thirty
    minutes."
  - Screen: replace "over 15 minutes" with "over 30 minutes".

`idea.md` also says fifteen minutes, in its takeaway and points. Don't carry that number into
`post.md`.

## Optional notes
The wording is correct without any of these.

- **A. AWS's own pages disagree.** The Lambda timeout page, quotas page, API reference and "What is AWS
  Lambda?" page all say thirty minutes, and so does the November 19, 2026 announcement. The Fargate or
  Lambda decision guide (last updated August 21, 2026) and the Lambda FAQ still say fifteen. The guide
  is older than the change, and the FAQ hasn't caught up. Viewers may still meet fifteen in study
  material, which is the reason for "up from fifteen". No AWS page read says which number the exam
  uses, so the script shouldn't claim either way.
- **Limits that are still different.** Lambda Managed Instances allows ninety minutes for asynchronous
  and most event source mapping runs. Durable functions can last up to a year across several runs. Web
  Functions, a newer Lambda type for web servers, allow fifteen minutes per request. None of these is
  the ordinary function this video describes, so "per run" is accurate. Don't add "always" or "never".
- **B. Where the thumbnail goes (segment 2, Screen).** Don't draw it going back into the same bucket.
  AWS warns that a function writing to the bucket that triggers it can be "invoked continuously in a
  loop". Show it coming out of the function, or going to a second bucket.
- **C. Fading the copies (segment 2, Screen).** Lambda "maintains the execution environment for some
  time in anticipation of another function invocation"
  (https://docs.aws.amazon.com/lambda/latest/dg/lambda-runtime-environment.html). A slow fade is more
  accurate than an instant disappearance.
- **D. Fargate and EKS (segment 3).** Fargate also works with EKS. Nothing in the script says it's only
  for ECS, so keep it that way.

"Follow for more A W S" is a call to action, not a technical claim, so it isn't checked.
