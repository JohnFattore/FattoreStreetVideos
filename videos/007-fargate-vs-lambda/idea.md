# Fargate vs Lambda

**Question:** Fargate vs Lambda: what's the difference, and which one should I use?
**Takeaway:** Both run your code with no servers to manage. Lambda runs a function for each event, for up
to thirty minutes. Fargate keeps a container running for as long as you need it.
**Why it's searched:** Both are called "serverless", so they look interchangeable. Students then get stuck
on which one a scenario wants, when the clues are how long the work runs, what starts it, and what
happens when nothing is going on.
**Points:**
- Lambda: an event triggers a function. More events at once means more copies at once, and none when it's
  quiet. One run lasts thirty minutes at most (it was fifteen until November 2026).
- Fargate: ECS keeps a container running on it. One container can serve many requests, and there is no
  thirty-minute limit, but you choose the size and set up the scaling.
- Cost: Lambda by default bills for requests and run time. Fargate bills for CPU and memory while the
  task runs, busy or not.
- The trap: having a container image doesn't mean Fargate. Lambda can run container images too.

**Scene outline:**
- hook-title: Fargate vs Lambda: keep running, or run per event?
- diagram: Lambda. A photo upload triggers a function, several uploads run several copies, then none.
- diagram: Fargate. ECS keeps an order service container running while requests come and go.
- side-by-side: what you pay for on each
- diagram: the trap. One container image, two places it could run.
- recap: short and event-driven = Lambda, always on or long = Fargate

**Accuracy risks:**
- Lambda's time limit: AWS raised it from fifteen to thirty minutes on 2026-11-19, and some AWS pages still
  say fifteen. It's per invocation. Durable functions can span much longer across several
  invocations, and other newer Lambda features may change the picture. Recheck, and word it per run.
- "No requests, no charge" on Lambda: false with provisioned concurrency or Lambda Managed Instances.
  Say "by default".
- One request per copy: the default Lambda model, but not Managed Instances. Avoid "always".
- "Lambda scales to zero": check the wording, and any minimum. Concurrency also has account limits.
- "Fargate runs forever": tasks can be stopped for platform maintenance, and an ECS service replaces them.
- "Fargate doesn't scale by itself": ECS service auto scaling does it once it's configured.
- Lambda container images: the image has to work with Lambda's runtime interface, so not any image as is.
- Cost comparisons: no prices, and no "X is cheaper" without conditions.
- Fargate also works with EKS. Don't imply it's only for ECS.

Left for later videos: Fargate vs EC2 pricing, Lambda cold starts, Lambda concurrency, ECS vs EKS.
