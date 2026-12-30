# Post: EC2 vs ECS vs Fargate

## Title
EC2 vs ECS vs Fargate: what's the difference?

## Description
EC2 is a virtual server. ECS runs your containers on compute underneath, and two common choices for that are EC2 and Fargate, which has no servers for you to manage. Our rule of thumb: plain EC2 if your software needs its own server or full operating system control, ECS with Fargate for containers, and ECS on EC2 if you need something Fargate doesn't offer, like a GPU.

For anyone studying for the AWS Solutions Architect exam.

#aws #ec2 #ecs #fargate #solutionsarchitect
