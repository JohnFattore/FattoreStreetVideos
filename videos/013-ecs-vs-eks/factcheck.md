# Fact-check: ECS vs EKS

Checked 2027-01-01 against the official pages linked below. "Screen" marks on-screen text or what a diagram shows;
everything else is narration. Rows marked **(Kubernetes docs)** rely on kubernetes.io, for facts about Kubernetes
itself. Every quote comes from a page opened for this check. See the last section for pages read only in part.

| # | Claim (segment) | Verdict | Source | Evidence |
|---|---|---|---|---|
| 1 | Both run your containers (1) | supported | https://docs.aws.amazon.com/decision-guides/latest/containers-on-aws-how-to-choose/choosing-aws-container-service.html | "The **orchestration layer** schedules and scales your containers." The guide lists both Amazon ECS and Amazon EKS in it. |
| 2 | ECS is AWS's own way to do it (1, Say and Screen) | supported | same page as row 1 | "**Amazon ECS**, for an AWS-native orchestrator with lower operational overhead" |
| 3 | EKS is Kubernetes, managed by AWS (1 and 3, Say and Screen) | supported | same page as row 1 | "Amazon EKS is a managed Kubernetes service with which you can deploy, manage, and scale containerized applications using Kubernetes." |
| 4 | ECS keeps three running (2, Say and Screen) | supported | https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs_services.html | "You can use an Amazon ECS service to run and maintain a specified number of instances of a task definition simultaneously in an Amazon ECS cluster." See Judgments. |
| 5 | EKS keeps three running (2, Say and Screen) | supported | https://docs.aws.amazon.com/eks/latest/userguide/sample-deployment.html | "You also see three Pods. This is because `3` `replicas` were specified in the sample manifest." / "Kubernetes maintains the number of replicas that are specified in the manifest." |
| 6 | If a container fails, ECS starts a replacement (2, Say and Screen) | supported | page in row 4, and https://docs.aws.amazon.com/AmazonECS/latest/APIReference/API_ContainerDefinition.html | "If one of your tasks fails or stops, the Amazon ECS service scheduler launches another instance of your task definition to replace it." / A failed essential container stops its task's other containers, and "If this parameter is omitted, a container is assumed to be essential." See Judgments. |
| 7 | If a container fails, EKS starts a replacement (2, Say and Screen) **(Kubernetes docs)** | supported | https://kubernetes.io/docs/concepts/workloads/pods/pod-lifecycle/ and https://kubernetes.io/docs/concepts/architecture/self-healing/ | Restarts "make replacement containers inside the same Pod and running on the same node." / "If a Pod in a Deployment or StatefulSet fails, Kubernetes creates a replacement Pod to maintain the specified number of replicas." See Judgments. |
| 8 | The job's the same (2, Say and Screen) | supported | rows 1 and 4 to 7 | Both run the number you ask for and replace what fails. It's a claim about the basic job, not about features. |
| 9 | ECS has AWS's own API (3, Say and Screen) | supported | https://docs.aws.amazon.com/AmazonECS/latest/APIReference/Welcome.html, with row 2 | "Amazon ECS makes it easy to launch and stop container-based applications with simple API calls." This is the service's own AWS API reference. |
| 10 | You give ECS a task definition, and it starts your containers (3, Say and Screen) | supported | https://docs.aws.amazon.com/AmazonECS/latest/APIReference/API_RunTask.html and https://docs.aws.amazon.com/AmazonECS/latest/developerguide/task_definitions.html | RunTask "Starts a new task using the specified task definition." / "After you create a task definition, you can run the task definition as a task or a service." See Judgments and Optional changes. |
| 11 | A task definition is a file (3, Screen) | supported | second page in row 10 | "It is a text file in JSON format that describes the parameters and one or more containers that form your application." |
| 12 | Kubernetes is open-source software for running containers (3) | supported | https://aws.amazon.com/kubernetes/ | "Kubernetes is open-source software that allows you to deploy and manage containerized applications at scale." |
| 13 | Kubernetes isn't made by AWS (3) **(Kubernetes docs)** | supported | https://kubernetes.io/docs/concepts/overview/ and https://aws.amazon.com/kubernetes/ | "Google open sourced the Kubernetes project in 2014." / "Kubernetes is maintained by a large community of volunteers and is always improving." See Judgments. |
| 14 | With EKS, you use the standard Kubernetes API (3, Say and Screen) | supported | https://docs.aws.amazon.com/eks/latest/userguide/kubernetes-versions.html and https://docs.aws.amazon.com/eks/latest/userguide/what-is-eks.html | "Amazon EKS supports all generally available (GA) features of the Kubernetes API." / "Amazon EKS is certified Kubernetes-conformant" |
| 15 | You give EKS a setup file, and it starts your containers in pods (3, Say and Screen) | supported | https://docs.aws.amazon.com/eks/latest/userguide/kubernetes-concepts.html, with row 5 | "the developer can create YAML-formatted configuration files that tell the cluster how to run the application, including which containers to pull from the registry and how to wrap those containers in Pods." |
| 16 | Each pod holds one or more containers (3) **(Kubernetes docs)** | supported | https://kubernetes.io/docs/concepts/workloads/pods/ | A Pod "is a group of one or more containers, with shared storage and network resources, and a specification for how to run the containers." |
| 17 | Kubernetes runs outside AWS too, including in your own data center (3, Say and Screen) | supported | first page in row 15 | "Those applications can then be deployed to Kubernetes clusters running on-premises, in clouds, on point-of-sales terminals in restaurants, or on IoT devices" |
| 18 | You can take the same basic setup to your own data center (3, Say and Screen) | supported | https://aws.amazon.com/eks/features/ | "Applications running on Amazon EKS are fully compatible with applications running on any standard Kubernetes environment" |
| 19 | It needs a few changes (3, Say and Screen) | supported | https://docs.aws.amazon.com/eks/latest/userguide/create-storage-class.html | For storage setup files: "The `parameters` section of the `StorageClass` resource is specific to AWS." Those parts have to change elsewhere. See Judgments. |
| 20 | Your skills carry over too (3) | supported | page in row 1, and first page in row 15 | Organizations running Kubernetes "find value in the associated skill portability." / "you use your Amazon EKS cluster in much the same way as you would any other Kubernetes cluster." |
| 21 | Fargate or EC2 is a separate choice, about the compute underneath (4, Say and Screen) | supported | page in row 1 | "first choose an orchestrator, then choose a compute model within that orchestrator" / "The **compute capacity layer** is where your containers actually run." |
| 22 | ECS can use either Fargate or EC2 (4, Say and Screen) | supported | page in row 4 | "A launch type causes Amazon ECS to launch our tasks directly on either Fargate or on the EC2 instances registered to your clusters." |
| 23 | EKS can use either Fargate or EC2 (4, Say and Screen) | supported | https://docs.aws.amazon.com/eks/latest/userguide/eks-compute.html | "Your Amazon EKS cluster can schedule Pods on any combination of EKS Auto Mode managed nodes, self-managed nodes, Amazon EKS managed node groups, AWS Fargate, and Amazon EKS Hybrid Nodes." Managed node groups and self-managed nodes are EC2. See Judgments. |
| 24 | Either way, you pay for the compute (5) | supported | https://aws.amazon.com/ecs/pricing/ and second page in row 14 | ECS: "you pay only for the underlying compute resources." / "When using Amazon EKS, you pay separately for the AWS resources you use to run your applications on Kubernetes worker nodes." |
| 25 | On Fargate or EC2, ECS has no separate charge (5, Say and Screen) | supported | https://aws.amazon.com/ecs/pricing/ | For "AWS Fargate, Amazon EC2, or AWS Outposts": "With these options, there is no ECS management fee" |
| 26 | ECS has no Kubernetes version to upgrade (5, Say and Screen) | supported | page in row 1, and https://docs.aws.amazon.com/AmazonECS/latest/developerguide/Welcome.html | ECS is for "when you prefer not to manage a Kubernetes control plane". / It runs "without the complexity of managing a control plane." ECS isn't Kubernetes, so it has no Kubernetes version. |
| 27 | EKS charges by the hour for each Kubernetes cluster (5, Say and Screen) | supported | https://aws.amazon.com/eks/pricing/ | "All Amazon EKS clusters have a per cluster per hour fee based on the cluster's Kubernetes version." |
| 28 | EKS has Kubernetes versions to keep up with (5, Say and Screen) | supported | https://docs.aws.amazon.com/eks/latest/userguide/view-upgrade-policy.html | "Plan to regularly upgrade your Kubernetes cluster, even if you use extended support." See Judgments. |
| 29 | Containers on AWS without Kubernetes: use ECS (6, Say and Screen) | supported | page in row 1 | ECS is for "when you prefer not to manage a Kubernetes control plane or your team values a simpler, serverless-oriented operational model." |
| 30 | You already use Kubernetes, or want its tools: use EKS (6, Say and Screen) | supported | page in row 1 | EKS is for "the Kubernetes API and ecosystem, portability across clouds and on-premises environments through standard Kubernetes APIs, or an existing investment in Kubernetes skills and tooling." |

## Required fixes
None. All 30 claims are supported.

## Judgments
- **"Starts a replacement" (claims 6 and 7, flagged by the script-writer):** fine on both sides, as long as it stays
  about the container.
  - On ECS, a failed container normally takes its task down, and the service starts a new task. ECS can restart the
    container in place instead, but "Restart policies are not enabled for containers by default."
  - On Kubernetes, a crashed container is normally restarted in the same pod. The Kubernetes docs call the result a
    "replacement container", so the word holds. Don't change it to "a new pod" or "on another server".
- **"Keeps three running" (claims 4 and 5):** true for an ECS service and for a Kubernetes Deployment, the normal way to
  run an order service. It isn't true of a standalone ECS task or a bare pod.
- **"You give it a task definition, and it starts your containers" (claim 10, flagged):** a fair simplification.
  Registering a task definition starts nothing by itself. You run it as a task or a service, and the service holds the
  number of copies. Don't shorten it to "a task definition runs your containers".
- **"Not made by AWS" (claim 13, flagged):** fine. It started at Google and is now a Cloud Native Computing Foundation
  project. AWS packages its own tested distribution for EKS, so don't strengthen it to "nothing to do with AWS".
- **"The same basic setup, with a few changes" (claims 18 and 19, flagged):** fine. Keep both "basic" and "a few
  changes". A simple setup file may need none. The parts tied to AWS, such as storage, need changing, and a setup that
  leans on AWS heavily needs more than a few.
- **"E K S can use either one" (claim 23, flagged):** still true. AWS now steers new users elsewhere, though: EKS with
  Fargate remains an option, "but Amazon EKS Auto Mode is the recommended approach moving forward"
  (https://aws.amazon.com/eks/faqs/). Keep "can use", and don't suggest Fargate is the usual choice for EKS.
- **"No separate charge" (claim 25, flagged):** true only with "on Fargate or E C two". ECS Managed Instances adds "an
  additional management fee per instance", and ECS Anywhere bills per registered instance-hour.
- **"Charges by the hour for each cluster" (claim 27, flagged):** current. It's $0.10 an hour in standard support and
  $0.60 in extended support. EKS Auto Mode adds its own fee on top of the cluster charge.
- **"Versions to keep up with" (claim 28, flagged):** fine, and it covers every case. Each version gets 14 months of
  standard support, then 12 of extended. After that, AWS upgrades the control plane itself. It can do so at the end of
  standard support, depending on the upgrade policy.
  - This holds with Auto Mode, which settles the open question in `idea.md`. Auto Mode replaces the nodes "After you
    initiate a control plane upgrade" (https://docs.aws.amazon.com/eks/latest/userguide/auto-upgrade.html), so you still
    start the upgrade.
  - Don't change it to "you have to upgrade by hand" or "AWS never upgrades it".

## The takeaway
It holds. AWS's guide calls ECS "an AWS-native orchestrator with lower operational overhead" and links it to "a simpler,
serverless-oriented operational model", so "simpler" has AWS's backing. The script itself never says "simpler", which is
fine.

## Consistency with earlier videos
No contradictions. Video 002 says ECS "starts a replacement" and calls EC2 and Fargate "two common choices". Segment 4
fits that, because "can use either one" doesn't say they're the only two.

## Recent changes
None of these affects the script.
- The EKS document history for September to December 2026 shows no change to the cluster charge, the support periods or
  Fargate support. Kubernetes 1.37 was added on 2026-10-01.
- The December 2026 announcements that turned up were small: EKS lifecycle events in EventBridge, custom CoreDNS for
  Auto Mode, and volume settings for ECS Managed Instances.
- No notice that Fargate on EKS is ending turned up.

## Optional changes
- Claim 10: the exam tests the difference between a task definition and a service. "You give it a task definition, say
  how many to run, and it starts your containers" closes the gap, and keeps the cue words the diagram needs.

## Notes for the diagrams
- Segment 2: fade out the container only. Don't show a server failing, and don't label the new one "New pod", "New task"
  or "New server".
- Segment 2: the failed container and its replacement are different containers. Don't bring the old one back to life.
- Segment 3: the containers appear after the file reaches ECS or EKS, never out of the file itself.
- Segment 3: the pod boxes go around the containers in the EKS and data center columns only. ECS's equivalent is a task,
  so don't put a Pod label in the ECS column.
- Segment 3: one container in each pod is normal, but don't add a label saying a pod is a container.
- Segment 3: the setup file is copied, not moved. The EKS copy and its pods stay, because nothing leaves EKS.
- Segment 3: don't draw a line from EKS to the data center cluster. It's a separate cluster that EKS doesn't run.
- Segment 3: "A few changes" has to be visible by the copied file before its pods appear.
- Segment 3: don't label ECS as running only on AWS. ECS Anywhere runs containers on your own servers.
- Segment 4: draw all four lines the same way. Don't mark one pairing as the default or recommended.
- Segment 4: Fargate and EC2 stay underneath. Neither is an orchestrator, so they don't belong beside ECS and EKS.
- Segment 5: keep "on Fargate or EC2" in the ECS point. Don't shorten it to "Free" or "No charge".
- Segment 5: don't put a price on the cluster charge. It depends on the version's support period.

## Pages that couldn't be read in full
- The AWS migration guide named in `idea.md` returned an error, and its PDF couldn't be read. Search summaries say its
  setup files need edits for IAM, load balancers and storage. Row 19 uses an EKS storage page instead, so storage is
  the only one of the three confirmed from an opened page.
- The `aws.amazon.com` and kubernetes.io pages were read through a tool that returns excerpts, not the full text. The
  `docs.aws.amazon.com` pages quoted here came back in full.
- The What's New feed was read only back to 2026-12-18. Earlier December items came from a search.
