# EC2 vs ECS vs Fargate

**Question:** EC2 vs ECS vs Fargate: what's the difference, and which one should I use?
**Takeaway:** They aren't three rival options: EC2 is a server, ECS runs your containers, and
Fargate is a way to give ECS compute without managing servers.
**Why it's searched:** The names get listed side by side as if you pick one of three, but they sit at
different layers. Students then get stuck on "ECS or Fargate?", when Fargate tasks can be ECS tasks.
AWS publishes separate comparison pages for EC2 and ECS, ECS and Fargate, and EC2 and Fargate, and
several community articles cover the same comparisons.
**Points:**
- The layers: EC2 is a virtual server you manage. ECS is the orchestrator: it starts containers,
  keeps the number you asked for running, and replaces failed ones. Fargate is serverless compute
  those containers can run on.
- Decision one: do you want a server, or containers managed for you? Software that needs its own
  server or full operating system control → plain EC2. A containerized app → ECS.
- Decision two, only if you chose ECS: who looks after the servers? Fargate means no instances to
  pick, patch or scale. EC2 capacity means you manage the instances and get more control.
- Rule of thumb: start with Fargate for containers, and move to EC2 capacity when you need something
  Fargate doesn't offer, such as a GPU.
**Scene outline:**
- hook-title: EC2 vs ECS vs Fargate: they're not three choices
- diagram: the layers. ECS on top, placing containers onto the compute underneath, with EC2 and
  Fargate as two common choices side by side. A container fails and ECS starts a replacement.
- diagram: decision one, plain EC2 with your app on a server you run, or hand the containers to ECS
- diagram: decision two, the same ECS tasks landing on EC2 instances you manage, or on Fargate with
  no servers to manage
- recap: EC2 = a server, ECS = runs containers, Fargate = no servers to manage
**Accuracy risks:**
- "ECS runs on EC2 or Fargate" as a complete list: wrong. ECS Managed Instances is another option
  (AWS manages EC2 instances in your account), and ECS Anywhere uses your own hardware. Say "two
  common choices", never "the only two".
- "You manage the instances": true for self-managed EC2 capacity, not for Managed Instances. Keep the
  two apart.
- Launch types vs capacity providers: the ECS docs recommend capacity providers for launching tasks
  and services, and launch types only for declaring compatibility in the task definition. Avoid both
  terms in the narration if possible, and check the current wording if one is used.
- "Fargate is part of ECS": wrong, it also runs containers for EKS. Say "compute for ECS" without
  implying it's only for ECS.
- Fargate and GPUs: the ECS docs currently say GPUs aren't available on Fargate. Limits like this
  change, so recheck it. Also check any other limit named (privileged containers, daemon
  scheduling).
- "You need self-managed EC2 for GPUs": wrong, Managed Instances supports them too.
- Cost: make no "Fargate is cheaper" or "EC2 is cheaper" claim, because it depends on how full the
  instances are, and on discounts. ECS having no extra charge applies to orchestration on EC2 or
  Fargate; Managed Instances adds a management fee. Leave out all prices.
- "Fargate means nothing to manage": too strong. You still own the container image, the task's CPU
  and memory settings, networking and permissions. Say "no servers to manage".
- "ECS replaces failed containers": true for tasks run by an ECS service, not for a standalone task.
- "Plain EC2 or containers": you can run containers on EC2 without ECS. Present it as the usual
  choice, not a technical limit.

Left for later videos: ECS vs EKS, Fargate vs Lambda, App Runner, ECS Managed Instances in depth,
Fargate vs EC2 pricing.
