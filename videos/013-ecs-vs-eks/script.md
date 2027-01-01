---
topic: ECS vs EKS
target_seconds: 82
---

## 1 hook-title
**Screen:** ECS vs EKS | AWS's own way, or Kubernetes?
**Say:** E C S, or E K S? Both run your containers. One is A W S's own way to do it. The other is Kubernetes.

## 2 diagram
**Screen:** Same job | Two plain labeled boxes side by side at the top, ECS on the left and EKS on the right. On "three containers", three order service containers (container icon) appear under each box, joined to it. Both sides do everything at the same moment. On "fails", one container on each side fades out, leaving two. On "replacement", a new container appears in the gap on each side, so both are back to three. Nothing slides from one place to another, and nothing crosses between the sides.
**Say:** Say your order service needs three containers. Either one keeps three running. If a container fails, it starts a replacement. So the job's the same.

## 3 diagram
**Screen:** What you talk to | Three columns, filled from left to right as the voice reaches them. Left: on "E C S", a plain ECS box appears with a note reading AWS's own API. On "task definition", a file labeled Task definition moves down into ECS, and on the first "starts your containers", order service containers appear below it. Middle: on "E K S", a plain EKS box appears with a note reading Managed Kubernetes. On "standard", that note changes to Standard Kubernetes API. On "setup file", a file labeled Kubernetes setup moves down into EKS, and on "pods", order service containers appear below it, each inside a box labeled Pod. Right: on "outside", a building icon labeled Your own Kubernetes cluster appears. It's never labeled EKS. On "same basic setup", a copy of the Kubernetes setup file goes from the middle column to it, and the same pods appear below it on "data center". On "few changes", a note by that copy reads A few changes. The task definition never leaves the ECS column. Nothing on screen says unchanged, no lock-in or only on AWS.
**Say:** The difference is what you talk to. E C S has A W S's own A P I. You give it a task definition, and it starts your containers. E K S is managed Kubernetes. Kubernetes is open-source software for running containers, not made by A W S. You use the standard Kubernetes A P I. You give it a setup file, and it starts your containers in pods. Each pod holds one or more. Kubernetes runs outside A W S too. You can take the same basic setup to your own data center, with a few changes. Your skills carry over too.

## 4 diagram
**Screen:** Fargate or EC2? A separate choice | Four plain labeled boxes in a square: ECS and EKS on top, Fargate and EC2 underneath. ECS and EKS are there from the start, with no lines. Fargate and EC2 appear as each is named. On "underneath", a note below them reads The compute underneath. On "either one", two lines are drawn from ECS, one to Fargate and one to EC2. On "so can", two lines are drawn from EKS to the same two boxes. All four lines stay. Nothing says these are the only choices.
**Say:** Fargate or E C two is a separate choice. That's the compute underneath. E C S can use either one, and so can E K S.

## 5 side-by-side
**Screen:** ECS; No separate charge on Fargate or EC2; No Kubernetes version to upgrade | EKS; Hourly charge per cluster; Kubernetes versions to keep up with
**Say:** Either way, you pay for the compute. On Fargate or E C two, E C S has no separate charge, and no Kubernetes version to upgrade. E K S charges by the hour for each Kubernetes cluster, and you have versions to keep up with.

## 6 recap
**Screen:** Which one? | Containers on AWS, without Kubernetes → ECS | You use Kubernetes, or want its tools → EKS
**Say:** [pause 0.4] So, which one? If you want containers on A W S without Kubernetes, use E C S. If you already use Kubernetes, or want its tools, use E K S. [pause 0.35] Follow for more A W S.
