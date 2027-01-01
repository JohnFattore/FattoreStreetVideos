---
topic: ECS vs EKS
target_seconds: 82
---

## 1 hook-title
**Screen:** ECS vs EKS | AWS's own way, or Kubernetes?
**Say:** E C S, or E K S? Both run your containers. One is A W S's own way to do it. The other is Kubernetes.

## 2 diagram
**Screen:** Same job | Two plain labeled boxes side by side at the top, ECS on the left and EKS on the right. On "three containers", three order service containers (container icon) appear under each box, joined to it. Both sides do everything at the same moment. On "fails", one container on each side fades out, leaving two. Only the container fails: no server is shown. On "replacement", a new, different container appears in the gap on each side, so both are back to three. The old one never comes back to life, and the new one isn't labeled New pod, New task or New server. Nothing slides from one place to another, and nothing crosses between the sides.
**Say:** Say your order service needs three containers. Both will keep three running. If a container fails, they start a replacement. So the job's the same.

## 3 diagram
**Screen:** What you talk to | Three columns, filled from left to right as the voice reaches them. Everything that appears in a column stays, apart from the one note that changes. Containers only appear after a file has reached the box above them, never out of the file itself. Left: on "E C S", a plain ECS box appears with a note reading AWS's own API. On "task definition", a file labeled Task definition moves down into ECS. On the first "starts your containers", order service containers appear below ECS, with no Pod label anywhere in this column. Middle: on "E K S", a plain EKS box appears with a note reading Managed Kubernetes. On "standard", that note changes to Standard Kubernetes API. On "setup file", a file labeled Kubernetes setup moves down into EKS. On "pods", order service containers appear below EKS, each inside a box labeled Pod. Right: on "outside", a building icon labeled Your own Kubernetes cluster appears. It's never labeled EKS, and no line joins it to EKS. On "few changes", a copy of the Kubernetes setup file appears above the building, and a note beside it reads A few changes. It's a copy, so EKS and its pods stay as they are. On "same basic setup", the copy moves down into the building, and the note stays. On "data center", the same pods appear below the building. The task definition never leaves the ECS column. Nothing on screen says unchanged, no lock-in or only on AWS, and nothing says a pod is a container.
**Say:** [take 2] The difference is what you talk to. E C S has A W S's own A P I. You give it a task definition, say how many to run, and it starts your containers. E K S is managed Kubernetes. [pause 0.4] Kubernetes is open-source software for running containers, not made by A W S. You use its standard A P I, give it a setup file, and it starts your containers in pods. Each pod holds one or more. Kubernetes also runs outside A W S. With a few changes, you can take the same basic setup to your own data center. Your skills carry over too.

## 4 diagram
**Screen:** Fargate or EC2? A separate choice | Four plain labeled boxes in a square: ECS and EKS on top, Fargate and EC2 underneath. ECS and EKS are there from the start, with no lines. Fargate appears on "Fargate" and EC2 on "E C two". Both stay in the bottom row, never beside ECS and EKS. On "underneath", a note below them reads The compute underneath. On "either one", two lines are drawn from ECS, one to Fargate and one to EC2. On "so can", two lines are drawn from EKS to the same two boxes. All four lines look the same and stay. No pairing is marked as the default or recommended, and nothing says these are the only choices.
**Say:** Fargate or E C two? That's a separate choice, about the compute underneath. E C S can use either one, and so can E K S.

## 5 side-by-side
**Screen:** ECS; No separate charge on Fargate or EC2; No Kubernetes version to upgrade | EKS; Hourly charge per cluster; Kubernetes versions to keep up with
**Say:** Either way, you pay for the compute. On Fargate or E C two, E C S has no separate charge, and no Kubernetes version to upgrade. E K S charges by the hour for each Kubernetes cluster, and you have versions to keep up with.

## 6 recap
**Screen:** Which one? | Containers on AWS, without Kubernetes → ECS | You use Kubernetes, or want its tools → EKS
**Say:** [pause 0.4] So, which one? If you want containers on A W S without Kubernetes, use E C S. If you already use Kubernetes, or want its tools, use E K S. [pause 0.35] Follow for more A W S.
