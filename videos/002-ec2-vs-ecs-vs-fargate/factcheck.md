# Fact-check: EC2 vs ECS vs Fargate

Checked 2026-12-29 against official AWS documentation only, for the six-segment, 95-second script.
The one time-sensitive claim, that Fargate has no GPUs (claim 18), is still current.

| # | Claim (segment) | Verdict | Source | Evidence |
|---|---|---|---|---|
| 1 | It's not a three-way choice (1, Say and Screen) | supported | https://docs.aws.amazon.com/decision-guides/latest/decision-guides/choosing-aws-container-service.html | "first choose an orchestrator, then choose a compute model within that orchestrator" |
| 2 | "They sit at different layers" (1, Say); "Different layers" (1, Screen) | wrong | https://docs.aws.amazon.com/decision-guides/latest/decision-guides/choosing-aws-container-service.html | "They" is all three, but EC2 and Fargate share a layer. The guide puts ECS in the "orchestration layer" and lists both EC2 and Fargate under the compute capacity layer: "The **compute capacity layer** is where your containers actually run." Segment 2's own diagram also draws Fargate beside EC2 on the lower layer. |
| 3 | EC2 is a virtual server (2, Say and Screen) | supported | https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/concepts.html | "An EC2 instance is a virtual server in the AWS Cloud." |
| 4 | ECS runs your containers (2, Say) | supported | https://docs.aws.amazon.com/AmazonECS/latest/developerguide/Welcome.html | "a fully managed container orchestration service that helps you easily deploy, manage, and scale containerized applications." |
| 5 | ECS places containers on compute underneath (2, Say and Screen) | supported | https://docs.aws.amazon.com/AmazonECS/latest/developerguide/standalone-tasks.html | "Amazon ECS selects the appropriate compute capacity for your task based on your launch type or capacity provider configuration." Strictly, ECS places tasks, which hold one or more containers. |
| 6 | EC2 and Fargate are two common choices for that compute (2, Say and Screen) | supported | https://docs.aws.amazon.com/whitepapers/latest/aws-overview/compute-services.html ; https://docs.aws.amazon.com/AmazonECS/latest/developerguide/Welcome.html | "Amazon ECS has two modes: Fargate launch type and EC2 launch type." "Two common" is right and must stay: the ECS guide also lists Managed Instances and on-premises servers as capacity options. |
| 7 | ECS can keep three copies of your order service running (2, Say and Screen) | supported | https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs_services.html | "You can use an Amazon ECS service to run and maintain a specified number of instances of a task definition simultaneously in an Amazon ECS cluster." |
| 8 | If one fails, ECS starts a replacement (2, Say and Screen) | supported | https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs_services.html | "If one of your tasks fails or stops, the Amazon ECS service scheduler launches another instance of your task definition to replace it." This is service behavior. The script has the right case, because "keep three copies of your order service running" describes a service, not a standalone task. |
| 9 | Needs its own server or full operating system control: plain EC2 (3, Say and Screen) | supported | https://docs.aws.amazon.com/whitepapers/latest/aws-overview/compute-services.html ; https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-security.html | EC2 "provides you with complete control of your computing resources". Your responsibility includes "Managing the guest operating system and software deployed to the guest operating system". |
| 10 | That server is yours to look after (3, Say and Screen) | supported | https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-security.html | Your responsibility includes "Managing the guest operating system and software deployed to the guest operating system, including updates and security patches." |
| 11 | App packaged in containers: "Usually, hand them to E C S" (3, Say) | unverifiable | https://docs.aws.amazon.com/decision-guides/latest/decision-guides/choosing-aws-container-service.html | No AWS page read says ECS is the usual choice. The guide presents ECS and EKS as alternatives, and says "In practice, many customers use both to varying degrees." |
| 12 | With Fargate, there are no servers for you to manage (4, Say and Screen) | supported | https://docs.aws.amazon.com/AmazonECS/latest/developerguide/AWS_Fargate.html | Fargate runs containers "without having to manage servers or clusters of Amazon EC2 instances." |
| 13 | You still set each task's CPU and memory (4, Say and Screen) | supported | https://docs.aws.amazon.com/AmazonECS/latest/developerguide/fargate-tasks-services.html | "Amazon ECS task definitions for AWS Fargate require that you specify CPU and memory at the task level." |
| 14 | Or ECS containers can run on your own EC2 instances (4, Say and Screen) | supported | https://docs.aws.amazon.com/decision-guides/latest/decision-guides/choosing-aws-container-service.html | "You can use self-managed Amazon EC2 instances with both Amazon Elastic Container Service and Amazon Elastic Kubernetes Service." |
| 15 | You pick, patch and scale those instances (4, Say and Screen) | supported | https://docs.aws.amazon.com/decision-guides/latest/decision-guides/choosing-aws-container-service.html | "You choose from a wide range of instance types and sizes, and you handle provisioning, scaling, patching, and maintenance." ECS can automate the scaling step. See optional note A. |
| 16 | More work, but more control (4, Say) | supported | https://docs.aws.amazon.com/decision-guides/latest/decision-guides/choosing-aws-container-service.html | "This option gives you the most control and the most responsibility." |
| 17 | Our rule of thumb: for containers, start with Fargate (5, Say and Screen) | supported | https://docs.aws.amazon.com/decision-guides/latest/decision-guides/choosing-aws-container-service.html | Choose Fargate "when you need serverless container compute and your tasks fit within 32 vCPU and 244 GiB (Linux)." AWS doesn't say to start there. That part is the channel's advice, and "our rule of thumb" says so. Keep "our". |
| 18 | Fargate doesn't offer GPUs (5, Say and Screen) | supported | https://docs.aws.amazon.com/decision-guides/latest/decision-guides/choosing-aws-container-service.html ; https://docs.aws.amazon.com/AmazonECS/latest/developerguide/fargate-tasks-services.html | "No GPU support." (Fargate column; guide last updated November 11, 2026). The ECS guide lists `gpu` among the parameters that "are not valid in Fargate tasks". |
| 19 | For a GPU, move to an EC2 instance that has one (5, Say and Screen) | supported | https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs-gpu.html | "Amazon ECS supports workloads that use GPUs, when you create clusters with container instances that support GPUs." See optional note B. |
| 20 | ECS stays on top, whichever compute you use (5, Say and Screen) | supported | https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs_services.html | ECS can "launch our tasks directly on either Fargate or on the EC2 instances registered to your clusters." |
| 21 | Recap: EC2 is a server (6, Say and Screen) | supported | https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/concepts.html | "An EC2 instance is a virtual server in the AWS Cloud." |
| 22 | Recap: ECS runs your containers (6, Say and Screen) | supported | https://docs.aws.amazon.com/AmazonECS/latest/developerguide/Welcome.html | "You can run and scale your container workloads across AWS Regions in the cloud, and on-premises, without the complexity of managing a control plane." |
| 23 | Recap: Fargate runs them with no servers to manage (6, Say and Screen) | supported | https://docs.aws.amazon.com/AmazonECS/latest/developerguide/Welcome.html | "With Fargate you don't need to manage servers, handle capacity planning, or isolate container workloads for security." |

## Required fixes
Both spoken fixes are the same length as the lines they replace, so the word count doesn't change.

- **Claim 2 is wrong** (segment 1, Say and Screen): EC2 and Fargate are on the same layer, with ECS
  above them.
  - Say: replace "They sit at different layers." with "They sit on two layers."
  - Screen: replace "Different layers, not three choices" with "Two layers, not three choices".
- **Claim 11 is unverifiable** (segment 3, Say): AWS doesn't call ECS the usual choice for
  containers.
  - Say: replace "Usually, hand them to E C S." with "E C S is built for that." Claim 4's source
    backs this wording.

## Optional notes
The wording is correct without any of these.

- **A. Scaling (segment 4).** "You scale them" matches AWS's own wording, but "Amazon ECS can manage
  the scaling of Amazon EC2 instances that are registered to your cluster"
  (https://docs.aws.amazon.com/AmazonECS/latest/developerguide/cluster-auto-scaling.html). It's a
  feature you turn on, and the console sets it up for clusters with EC2 capacity providers. Don't
  add "by hand" or "yourself" to the line, in the voice or on screen.
- **B. GPUs without managing instances (segment 5).** ECS Managed Instances also offers GPUs, with
  AWS doing the patching and scaling. "Move to E C two" is still true, because Managed Instances run
  on EC2. Don't let the screen say a GPU means managing your own instances.
- **C. Moving containers (segments 4 and 5, Screen).** ECS doesn't move a running container from
  Fargate to EC2. It starts a new task there. Fading the container out and a new one in is more
  accurate than sliding it across.

Nothing in the script says EC2 and Fargate are the only compute options, or that Fargate works only
with ECS. It also runs containers for EKS
(https://docs.aws.amazon.com/eks/latest/userguide/fargate.html).

"Follow for more A W S" is a call to action, not a technical claim, so it isn't checked.
