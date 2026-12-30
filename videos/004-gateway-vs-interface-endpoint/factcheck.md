# Fact-check: Gateway endpoint vs interface endpoint

Checked 2026-12-30 against the official pages linked below. "Screen" marks on-screen text or what a
diagram shows; everything else is narration.

| # | Claim (segment) | Verdict | Source | Evidence |
|---|---|---|---|---|
| 1 | A gateway endpoint is a route (1, 2, Say and Screen) | supported | https://docs.aws.amazon.com/vpc/latest/privatelink/gateway-endpoints.html | "The destination is a prefix list for the service owned by AWS and the target is the gateway endpoint." Strictly, the endpoint is the route's target. Segment 2 shows that correctly. |
| 2 | That route is free (1, Say and Screen) | supported | https://docs.aws.amazon.com/prescriptive-guidance/latest/robust-network-design-control-tower/vpc-endpoints.html and the page in row 1 | "Gateway endpoints are offered at no charge." / "There is no additional charge for using gateway endpoints." "Free" describes the route, not S3 or DynamoDB, whose normal charges still apply. See Judgments. |
| 3 | An interface endpoint is a private IP you pay for (1, Say and Screen) | supported | https://docs.aws.amazon.com/vpc/latest/privatelink/create-interface-endpoint.html | "we create an endpoint network interface in the subnet and assign it a private IP address from the subnet address range." / "You are billed for hourly usage and data processing charges." |
| 4 | These are two common VPC endpoints, not the only ones (2) | supported | https://docs.aws.amazon.com/vpc/latest/privatelink/concepts.html and https://docs.aws.amazon.com/prescriptive-guidance/latest/aws-startup-security-baseline/wkld-12.html | "There are multiple types of VPC endpoints." / "VPC endpoints come in two types: *interface* endpoints and *gateway* endpoints. You access most services by using a VPC interface endpoint." |
| 5 | A gateway endpoint needs no internet gateway or NAT gateway (2) | supported | https://docs.aws.amazon.com/vpc/latest/privatelink/gateway-endpoints.html | "Gateway VPC endpoints provide reliable connectivity to Amazon S3 and DynamoDB without requiring an internet gateway or a NAT device for your VPC." |
| 6 | An interface endpoint needs neither, and works from a private subnet (2) | supported | https://docs.aws.amazon.com/vpc/latest/privatelink/what-is-privatelink.html | "You do not need to use an internet gateway, NAT device, public IP address, Direct Connect connection, or AWS Site-to-Site VPN connection to allow communication with the service or resource from your private subnets." |
| 7 | The route table sends the app's S3 requests through the gateway endpoint: app, route table, endpoint, S3 (2, Say and Screen) | supported | https://docs.aws.amazon.com/vpc/latest/privatelink/gateway-endpoints.html | "Each subnet route table must have a route that sends traffic destined for the service to the gateway endpoint using the prefix list for the service." |
| 8 | The gateway endpoint sits outside the subnet, with no private IP (2, Screen) | supported | https://docs.aws.amazon.com/AmazonS3/latest/userguide/privatelink-interface-endpoints.html | Gateway column: "Use Amazon S3 public IP addresses". Interface column: "Use private IP addresses from your VPC to access Amazon S3". The gateway endpoint "is a gateway that you specify in your route table". |
| 9 | A gateway endpoint only works for S3 and DynamoDB (2, 4, 5, Say and Screen) | supported | https://docs.aws.amazon.com/vpc/latest/privatelink/concepts.html and https://docs.aws.amazon.com/cdk/api/v2/docs/aws-cdk-lib.aws_ec2.GatewayVpcEndpointAwsService.html | "There is another type of VPC endpoint, `Gateway`, which creates a *gateway endpoint* to send traffic to Amazon S3 or DynamoDB." No page found uses the word "only" this plainly. It rests on that definition and on the CDK's list of gateway services: `DYNAMODB`, `S3` and `S3_EXPRESS`, the last being an S3 storage class. |
| 10 | It works only from inside its own VPC (2, 4, 5, Say and Screen) | supported | https://docs.aws.amazon.com/vpc/latest/privatelink/vpc-endpoints-s3.html and https://docs.aws.amazon.com/vpc/latest/privatelink/vpc-endpoints-ddb.html | Both pages: "Endpoint connections cannot be extended out of a VPC." |
| 11 | An on-premises request is stopped at the gateway endpoint and never reaches S3 through it (2, Say and Screen) | supported | https://docs.aws.amazon.com/vpc/latest/privatelink/vpc-endpoints-s3.html | "Resources on the other side of a VPN connection, VPC peering connection, transit gateway, or Direct Connect connection in your VPC cannot use a gateway endpoint to communicate with Amazon S3." |
| 12 | Nothing in the picture is the internet (2, Screen) | supported | https://docs.aws.amazon.com/AmazonS3/latest/userguide/privatelink-interface-endpoints.html | "In both cases, your network traffic remains on the AWS network." |
| 13 | An interface endpoint puts a private IP in your subnet (3, Say and Screen) | supported | https://docs.aws.amazon.com/vpc/latest/privatelink/create-interface-endpoint.html | "For each subnet that you specify from your VPC, we create an endpoint network interface in the subnet and assign it a private IP address from the subnet address range." |
| 14 | It sits behind a security group, on the way into the endpoint (3, Say and Screen) | supported | same page as 13 | "select the security groups to associate with the endpoint network interfaces" / "the security group must allow inbound HTTPS traffic." |
| 15 | Interface endpoints are powered by PrivateLink (3, 5, Say and Screen) | supported | https://docs.aws.amazon.com/whitepapers/latest/building-scalable-secure-multi-vpc-network-infrastructure/centralized-access-to-vpc-private-endpoints.html | "interface endpoints (powered by AWS PrivateLink) and gateway endpoints." |
| 16 | PrivateLink isn't what powers gateway endpoints (5, implied) | supported | https://docs.aws.amazon.com/vpc/latest/privatelink/gateway-endpoints.html | "Gateway endpoints do not use AWS PrivateLink, unlike other types of VPC endpoints." |
| 17 | Interface endpoints work with many AWS services (3, 4, Say and Screen) | supported | https://docs.aws.amazon.com/vpc/latest/privatelink/create-interface-endpoint.html | "You can create an interface VPC endpoint to connect to services powered by AWS PrivateLink, including many AWS services." |
| 18 | The app reaches SQS through an SQS interface endpoint (3, Say and Screen) | supported | https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-internetwork-traffic-privacy.html | "To connect your VPC to Amazon SQS, you must first define an *interface VPC endpoint*" |
| 19 | On-premises traffic can use an interface endpoint over VPN or Direct Connect (3, 4, 5, Say and Screen) | supported | https://docs.aws.amazon.com/whitepapers/latest/building-scalable-secure-multi-vpc-network-infrastructure/centralized-access-to-vpc-private-endpoints.html | "Interface endpoints are also accessible from on-premises networks over VPN and Direct Connect." |
| 20 | On-premises S3 traffic goes over VPN or Direct Connect to the S3 interface endpoint, then S3 (3, Say and Screen) | supported | https://docs.aws.amazon.com/AmazonS3/latest/userguide/privatelink-interface-endpoints.html | "On-premises applications send data to the interface endpoint in the VPC through Direct Connect (or Site-to-Site VPN). AWS PrivateLink moves the data from the interface endpoint to Amazon S3 over the AWS network." |
| 21 | S3 needs its own interface endpoint, separate from the SQS one (3, Say and Screen) | supported | same page as 18, and https://docs.aws.amazon.com/vpc/latest/privatelink/create-interface-endpoint.html | "An Amazon Virtual Private Cloud (Amazon VPC) endpoint for Amazon SQS is a logical entity within a VPC that allows connectivity only to Amazon SQS." You pick one service when creating each: "For **Service name**, select the service." |
| 22 | For S3 or DynamoDB from inside the VPC, pick the gateway endpoint (4, 5, Say and Screen) | supported | https://docs.aws.amazon.com/prescriptive-guidance/latest/aws-startup-security-baseline/wkld-12.html | "We recommend gateway endpoints for workloads that are contained within a single AWS account and Region." |
| 23 | The gateway endpoint has no extra charge (4, Say and Screen) | supported | https://docs.aws.amazon.com/vpc/latest/privatelink/gateway-endpoints.html | "There is no additional charge for using gateway endpoints." |
| 24 | For other services, or from on premises, pick an interface endpoint (4, 5, Say and Screen) | supported | https://docs.aws.amazon.com/prescriptive-guidance/latest/aws-startup-security-baseline/wkld-12.html and https://docs.aws.amazon.com/vpc/latest/privatelink/vpc-endpoints-ddb.html | "You access most services by using a VPC interface endpoint." On premises, for DynamoDB (the S3 page says the same): "For those scenarios, you must use an interface endpoint, which is available for an additional cost." The recap drops "many"; see Optional changes. |
| 25 | You pay for an interface endpoint by the hour and the gigabyte (4, Say and Screen) | supported | https://docs.aws.amazon.com/vpc/latest/privatelink/privatelink-access-aws-services.html | "You are billed for each hour that your interface VPC endpoint is provisioned in each Availability Zone. You are also billed per GB of data processed." See Judgments. |

## Required fixes
None.

## Judgments
- **"Free" in the hook (claim 2):** fine. AWS itself says "at no charge", and the script calls the
  route free, not S3. Segment 4 then says "no extra charge", which is the precise version. The
  normal charges remain: "Standard charges for data transfer and resource usage apply"
  (the whitepaper in row 15).
- **Hourly charge without "per Availability Zone" (claim 25):** fine. It names both billing units and
  gives no amount or total. AWS uses the same short form: "You are billed for hourly usage and data
  processing charges" (the page in row 13). A student working out a bill would need the zone detail.
- **Leaving out DynamoDB's interface endpoint:** no line is misleading. "It only works for S three and
  Dynamo D B" limits the gateway endpoint, not DynamoDB. "From on premises, pick an interface
  endpoint" is also right for DynamoDB, which does support both types.

## Optional changes
Accurate as written, but these would prevent a wrong takeaway.
- Claim 24: the recap's "Other services" can sound like every service, while segments 3 and 4 say
  "many". Suggested Say: "Many other services, or on premises? Interface endpoint." Suggested Screen:
  "Many other services, or on premises: interface endpoint".
- Claim 25: if there's room, suggested Say: "You pay by the hour, in each Availability Zone, and by
  the gigabyte."
- DynamoDB: if there's room, suggested Say for the end of segment 3: "For S three, it uses a separate
  S three interface endpoint. Dynamo D B has one too."

## Notes for the diagrams
- Segment 2: keep the gateway endpoint outside the subnet but attached to the VPC. The on-premises
  request must not pass through the subnet's route table.
- Segment 3: the S3 interface endpoint has a security group too. If only the SQS line gets the label,
  don't add anything that suggests the on-premises path skips that check.
