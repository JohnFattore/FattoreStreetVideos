---
topic: EC2 vs ECS vs Fargate
target_seconds: 95
---

## 1 hook-title
**Screen:** EC2 vs ECS vs Fargate | Different layers, not three choices
**Say:** E C two, E C S, or Fargate? It's not a three-way choice. They sit at different layers.

## 2 diagram
**Screen:** The layers | An EC2 server appears on the lower layer. ECS appears on the layer above it and places containers downward. Fargate then appears beside EC2 on the lower layer, labelled as two common choices for compute. Three order service containers are running; one fails and drops out, and ECS sends down a replacement.
**Say:** E C two is a virtual server. E C S runs your containers. It places them on compute underneath. Two common choices for that compute are E C two and Fargate. Tell E C S to keep three copies of your order service running. If one fails, it starts a replacement.

## 3 diagram
**Screen:** Question 1: server or containers? | An app that needs its own server or full operating system control moves straight onto a plain EC2 server, with you looking after it. Then a containerized app moves to ECS instead.
**Say:** So, first question. Does your software need its own server, or full control of the operating system? Run it on plain E C two, and that server is yours to look after. Is your app packaged in containers? Usually, hand them to E C S.

## 4 diagram
**Screen:** Question 2: who looks after the servers? | ECS stays on top. Its containers first land on Fargate, with no servers shown and a CPU and memory setting on each task. Then the same containers land on your own EC2 instances instead, and pick, patch and scale appear beside them as your jobs.
**Say:** Chose E C S? Second question: who looks after the servers? With Fargate, there are no servers for you to manage. You still set each task's C P U and memory. Or run your own E C two instances. You pick them, patch them and scale them. More work, but more control.

## 5 diagram
**Screen:** Our rule of thumb | ECS on top sends containers down to Fargate first. Then one container needs a GPU, so it moves across to an EC2 instance that has one. ECS stays in place above both.
**Say:** Here's our rule of thumb. For containers, start with Fargate. Move to E C two when you need something Fargate doesn't offer, like a G P U. E C S stays on top.

## 6 recap
**Screen:** EC2: a server | ECS: runs your containers | Fargate: no servers to manage
**Say:** [pause 0.4] Let's recap. [pause 0.5] E C two is a server. [pause 0.35] E C S runs your containers. [pause 0.35] Fargate runs them with no servers to manage. [pause 0.35] Follow for more A W S.
