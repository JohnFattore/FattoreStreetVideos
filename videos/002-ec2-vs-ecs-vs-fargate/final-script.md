---
topic: EC2 vs ECS vs Fargate
target_seconds: 95
---

## 1 hook-title
**Screen:** EC2 vs ECS vs Fargate | Two layers, not three choices
**Say:** E C two, E C S, or Fargate? It's not a three-way choice, because they sit on two layers.

## 2 diagram
**Screen:** The layers | An EC2 server appears on the lower layer. ECS appears on the layer above it and places containers downward. Fargate then appears beside EC2 on the lower layer, and the pair is labelled "two common choices". Three order service containers are running; one fails and fades out, and ECS starts a new one in its place.
**Say:** E C two is a virtual server, while E C S runs your containers. It places them on compute underneath, and two common choices are E C two and Fargate. Tell E C S to keep three copies of your order service running, and if one fails, E C S starts a replacement.

## 3 diagram
**Screen:** Question 1: server or containers? | An app that needs its own server or full operating system control goes straight onto a plain EC2 server, labelled as yours to look after. Then a second app, packaged in containers, goes to ECS instead.
**Say:** First question: does your software need its own server, or full control of the operating system? Then use plain E C two, and that server is yours to look after. But if your app is packaged in containers, E C S is built for that.

## 4 diagram
**Screen:** Question 2: who looks after the servers? | ECS stays on top. It starts containers on Fargate, with no servers shown and a CPU and memory setting on each task. Those containers fade out, and ECS starts new ones on your own EC2 instances. No container slides across. "Pick", "patch" and "scale" appear beside the instances as your jobs, without "by hand" or "yourself".
**Say:** Chose E C S? Then the second question is who looks after the servers. With Fargate, there are none for you to manage, though you still set each task's C P U and memory. Or run your own E C two instances, where you pick, patch and scale them. It's more work, but more control.

## 5 diagram
**Screen:** Our rule of thumb | ECS stays on top throughout. It starts containers on Fargate first. Then one needs a GPU: it fades out on Fargate, and ECS starts a new one on EC2, labelled "EC2 with a GPU". It doesn't slide across. Nothing here says who manages that instance: no "your own" label and no pick, patch and scale jobs.
**Say:** Here's our rule of thumb: for containers, start with Fargate. If you need something it doesn't offer, like a G P U, move to E C two. Either way, E C S stays on top.

## 6 recap
**Screen:** EC2: a server | ECS: runs your containers | Fargate: no servers to manage
**Say:** [pause 0.2] Let's recap. [pause 0.3] E C two is a server. [pause 0.35] E C S runs your containers. [pause 0.35] And Fargate runs them with no servers to manage. [pause 0.4] Follow for more A W S.
