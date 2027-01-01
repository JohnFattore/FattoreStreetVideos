# ECS vs EKS

**Question:** ECS vs EKS: what's the difference, and which one should I use?
**Takeaway:** Both run and look after your containers. ECS is AWS's own, simpler orchestrator. EKS is managed
Kubernetes, so pick it when you want Kubernetes or already use it.
**Why it's searched:** The names differ by one letter and both services do the same basic job, so students can't see
what the choice turns on. Many then mix it up with Fargate vs EC2, which is a separate decision. AWS has its own ECS
and EKS comparison page, a blog post and a decision guide, and TechTarget, DataCamp and BMC all cover the same
comparison.
**Points:**
- The same job: you say how many containers you want. Both keep that number running and replace the ones that fail.
- The real difference is what you talk to. ECS has AWS's own API and its own terms, task and service. EKS gives you
  the standard Kubernetes API, with pods, kubectl and Helm. Kubernetes also runs outside AWS, so your setup and skills
  can go with you.
- The trap: EKS doesn't mean servers, and ECS doesn't mean Fargate. Both can use Fargate or EC2, so that's a separate
  choice.
- What it costs you: EKS charges by the hour for each cluster, and its Kubernetes version has to be kept up to date.
  ECS on Fargate or EC2 has no separate orchestration charge, and no Kubernetes version to upgrade. Either way, you
  pay for the compute.

**Scene outline:**
- hook-title: ECS vs EKS | AWS's own way, or Kubernetes? Open on the contrast: both run your containers, and only one
  of them is Kubernetes.
- diagram: the same job. ECS on the left and EKS on the right, each with three order service containers. One fails on
  each side at the same moment, and each side starts a new one. Title: Same job. Keep it short, because video 002
  already showed ECS doing this. What's new is that both sides do it.
- diagram: what you talk to. First, a task definition goes to ECS. Then one Kubernetes setup file goes to EKS and
  containers start, and a copy of the same file goes to a Kubernetes cluster in your own data center, where the same
  containers start. Notes: AWS's own API, then Standard Kubernetes API. This is the core scene, so give it the most
  time.
- diagram: the trap. ECS and EKS on top, Fargate and EC2 underneath. Lines go from ECS to both, then from EKS to both.
  Title: Fargate or EC2? A separate choice.
- side-by-side: ECS; no separate charge on Fargate or EC2; no Kubernetes version to upgrade | EKS; hourly charge per
  cluster; Kubernetes versions to keep up with. This is new information, so don't say which to choose here.
- recap: title "Which one?" | Containers on AWS, no need for Kubernetes → ECS | You use Kubernetes, or want its
  tools → EKS. Spoken as full sentences that ask the question again and answer it.

If the script runs long, shorten the same-job scene first, then the trap. Never cut the "what you talk to" scene.

**For the script and visuals:**
- Keep the terms from videos 002 and 007: "orchestrator", "runs your containers", "compute underneath", "starts a
  replacement", and the order service as the example. Call Fargate "no servers to manage".
- Say what Kubernetes is the first time it comes up: open-source software for running containers, not made by AWS.
  Define a pod in passing: what Kubernetes calls a group of one or more containers that run together.
- Say "kubectl" and "Helm" at most once each, or only show them on screen. Check how the voice says "kubectl". Leave
  out Deployment, ReplicaSet, node, control plane and kubelet.
- Spell out "E C S" and "E K S" clearly. They sound alike, so don't put many of each in one sentence.
- A failed container fades out and a new one appears. Nothing slides across to another server, as in video 002.
- Use the `container` icon for containers, `file` for the Kubernetes setup and `building` for the data center. ECS,
  EKS, Fargate and EC2 are plain labeled boxes.

**Accuracy risks:**
Checked on 2027-01-01. Every fact below comes from search summaries of the pages listed. No full page was opened, so
the fact-checker should open each one and quote it. "Not confirmed" means the search didn't settle it.

Claims about the job and the difference:
- "ECS replaces failed containers": true for tasks run by an ECS service, not for a standalone task. Source:
  https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs_services.html
- "EKS replaces failed containers": Kubernetes does this, and only for pods run by something like a Deployment. A
  container that crashes is usually restarted inside its pod, while a lost pod is replaced by a new one. "Replaces the
  ones that fail" is fine as a summary, but don't say every crash creates a new pod. Sources:
  https://kubernetes.io/docs/concepts/architecture/self-healing/ and
  https://kubernetes.io/docs/concepts/workloads/controllers/replicaset/
- "A pod is a container": wrong. A pod holds one or more containers, and so does an ECS task. The summaries didn't
  cover this, so check it at https://kubernetes.io/docs/concepts/workloads/pods/
- "The same Kubernetes setup works anywhere": too strong. AWS says EKS is certified Kubernetes-conformant and that
  standard Kubernetes apps move to it without changing their code. Its migration guide says the setup files may still
  need edits for IAM, load balancers and storage. Say "the same basic setup" or "with few changes", and never
  "unchanged" or "no lock-in". Sources: https://aws.amazon.com/eks/features/ and
  https://docs.aws.amazon.com/prescriptive-guidance/latest/migrating-self-managed-kubernetes-cluster-to-amazon-eks/migration-strategy.html
- "ECS only runs on AWS": wrong. ECS Anywhere runs containers on your own hardware, though you still use ECS in AWS to
  manage them. The contrast is that the ECS API is AWS's own. Source: https://aws.amazon.com/ecs/anywhere/pricing/
- The data center in the diagram: label it "Your own Kubernetes cluster", not EKS. EKS Anywhere and EKS Hybrid Nodes
  also exist, and the video doesn't need them. Source: https://aws.amazon.com/eks/eks-anywhere/faqs/
- "ECS is simpler": an opinion, though a common one. Tie it to fewer things to learn and run. AWS's decision guide
  compares the two, but its exact wording is not confirmed. Source:
  https://docs.aws.amazon.com/decision-guides/latest/containers-on-aws-how-to-choose/choosing-aws-container-service

Claims about Fargate and EC2:
- "Both can use Fargate": still true in the current docs, but Fargate on EKS has more limits. It needs a Fargate
  profile, and has no DaemonSets, privileged containers, EBS volumes or Fargate Spot. Don't say it works the same on
  both. No notice that it's ending turned up, but that isn't proof. Source:
  https://docs.aws.amazon.com/eks/latest/userguide/fargate.html
- "Fargate or EC2 are the only choices": wrong. ECS Managed Instances and EKS Auto Mode are other options, where AWS
  looks after EC2 instances for you. Say "can use either", or "two common choices" as video 002 did. Sources:
  https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ManagedInstances.html and
  https://docs.aws.amazon.com/eks/latest/userguide/automode.html

Claims about cost and upkeep:
- "ECS is free": wrong. You pay for the compute. There's no separate ECS charge on Fargate or EC2, but ECS Managed
  Instances adds a management fee per instance and ECS Anywhere bills per instance-hour. Keep "on Fargate or EC2" in
  the claim. Sources: https://aws.amazon.com/ecs/pricing/ and https://aws.amazon.com/ecs/anywhere/pricing/
- The EKS cluster charge: $0.10 an hour in standard support and $0.60 in extended support. Say "an hourly charge for
  each cluster" and leave the prices out. Source: https://aws.amazon.com/eks/pricing/
- "The cluster charge is the whole EKS bill": wrong. Compute is extra. Auto Mode adds a fee per instance, Capabilities
  (managed Argo CD, ACK and kro) bill by the hour plus usage, and a Provisioned Control Plane costs more. Whether
  Capabilities changes the cluster rate is not confirmed, because the summary of the pricing page was ambiguous. Leave
  all of these out. Sources: https://aws.amazon.com/eks/pricing/ and
  https://docs.aws.amazon.com/eks/latest/userguide/capabilities.html
- "EKS is more expensive": don't say it. Compute is usually the larger part of the bill, and that point is our own
  reasoning, not sourced.
- Support periods: 14 months of standard support per Kubernetes version, then 12 of extended support at the higher
  price. Leave the numbers out. Source: https://docs.aws.amazon.com/eks/latest/userguide/kubernetes-versions.html
- "You must upgrade by hand" or "AWS never upgrades it": both wrong. Depending on the cluster's upgrade policy, AWS
  upgrades the control plane automatically at the end of standard or extended support. Add-ons and self-managed or
  managed node groups can still need you to update them. Say "versions to keep up with". Sources:
  https://docs.aws.amazon.com/eks/latest/userguide/kubernetes-versions.html and
  https://docs.aws.amazon.com/eks/latest/userguide/view-upgrade-policy.html
- "EKS means looking after servers": outdated as a blanket claim. Auto Mode patches and replaces its nodes, and
  Fargate has none to manage. Whether Auto Mode also starts Kubernetes version upgrades is not confirmed, because an
  AWS blog suggests it does and the other results don't say. Check before implying that upgrades are always your job.
  Source: https://docs.aws.amazon.com/eks/latest/userguide/automode.html
- "Nothing to upgrade on ECS": too strong. Your own EC2 instances still need patching and agent updates, and Fargate
  has platform versions. Say only "no Kubernetes version to upgrade". The agent and platform version details are from
  memory, not the search.
- "EKS is fully managed": AWS runs the Kubernetes control plane. How much of the rest is yours depends on the compute
  you choose. Say "managed Kubernetes".

Recent changes: a search for late 2026 announcements found no new base price for ECS or EKS, but the December
re:Invent coverage it returned was mostly third-party blogs. Check AWS's What's New feed before recording.

Left for later videos: Fargate vs EC2 pricing, ECS Managed Instances, EKS Auto Mode vs managed node groups, EKS on
Fargate and its limits, ECS Anywhere vs EKS Anywhere, App Runner.
