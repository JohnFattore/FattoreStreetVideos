---
topic: Fargate vs Lambda
target_seconds: 75
---

## 1 hook-title
**Screen:** Fargate vs Lambda | Keep running, or run per event?
**Say:** Fargate, or Lambda? Both run your code with no servers to manage. One keeps a container running. The other runs a function when something happens.

## 2 diagram
**Screen:** Lambda: runs per event | An S3 bucket sits above a Lambda function. A photo lands in the bucket, an event goes to the function, and a thumbnail comes out. Then three photos land and three copies of the function run side by side. The uploads stop and the copies fade out slowly, with a note reading Scales to zero. Last, that note gives way to 30 min max per run, then Was 15 min.
**Say:** Lambda runs your function when an event arrives. Say a customer uploads a photo to S three. That triggers your function, which makes a thumbnail. Three uploads at once? Lambda runs three copies. When the uploads stop, it scales down to zero. Each run can last up to thirty minutes, doubled from the old fifteen.

## 3 diagram
**Screen:** Fargate: keeps running | ECS sits above Fargate and starts one order service container on it. Requests from customers arrive at the same container, one after another and overlapping, and it stays there throughout. Notes read No 30-minute limit, then You set: CPU and memory, scaling rules.
**Say:** Fargate runs containers. Say your order service has to listen for requests all day. E C S keeps its container running on Fargate, and one container can handle many requests at once. There's no thirty minute limit, so a two hour job fits too. But you choose the C P U and memory, and you set the rules for adding more copies.

## 4 side-by-side
**Screen:** Lambda bill; Per request; Plus the time your code runs; No requests, no compute charge | Fargate bill; CPU and memory; For as long as the container runs; Idle time still costs
**Say:** Now, the bill. By default, Lambda charges per request, plus the time your code runs. No requests, no compute charge. Fargate charges for C P U and memory, for as long as the container runs. So idle time still costs you.

## 5 diagram
**Screen:** The trap: "it's a container" | A container image appears at the top. A line goes to Fargate, then a second line goes to Lambda, with a note reading If it's built for Lambda.
**Say:** And here's a trap. Your app is packaged as a container image, so it has to be Fargate, right? No. Lambda can run container images too, if they're built for it. Look at how the work runs, not how it's packaged.

## 6 recap
**Screen:** Which one? | Starts with an event, done within 30 minutes → Lambda | Stays on, or runs longer → Fargate
**Say:** [pause 0.4] So, which one? If an event starts the work, and it's done within thirty minutes, use Lambda. If it has to stay on, or run longer than that, use Fargate. [pause 0.35] Follow for more A W S.
