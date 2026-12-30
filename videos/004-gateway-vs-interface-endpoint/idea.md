# Gateway endpoint vs interface endpoint

**Question:** Gateway endpoint vs interface endpoint: what's the difference, and which one do I need?
**Takeaway:** For S3 or DynamoDB from inside the VPC, use a gateway endpoint: it's a route, and it's
free. For most other AWS services, or to come in from on premises, use an interface endpoint: a
private IP in your subnet that you pay for.
**Why it's searched:** Both are "VPC endpoints" and both let private subnets reach AWS services without
an internet gateway or NAT gateway, so the names blur together. S3 and DynamoDB support both types,
so "which service is it?" doesn't settle the choice. Students also meet the second type under the name
PrivateLink. The question is asked on AWS re:Post, and several exam-prep sites and an AWS
Architecture Blog post on S3 cover the choice.
**Points:**
- The shared job: a private subnet reaches an AWS service with no internet gateway, NAT gateway or
  public IP.
- Gateway endpoint: a target in your route table. It supports only S3 and DynamoDB, has no additional
  charge, and works only for traffic from its own VPC.
- Interface endpoint: a network interface with a private IP in your subnet, protected by a security
  group. It's powered by AWS PrivateLink, which is the one line that connects the two names. It
  covers many AWS services and is billed by the hour and by the gigabyte.
- The trap: S3 and DynamoDB have interface endpoints too. Choose one when the traffic starts outside
  the VPC, such as on premises over VPN or Direct Connect.
- Rule of thumb: S3 or DynamoDB from inside the VPC → gateway. Another service, or access from on
  premises → interface. You can use both together for S3 and DynamoDB.

**Scene outline:**
- hook-title: Gateway vs interface endpoint: a free route, or a private IP you pay for?
- diagram: gateway endpoint. An app in a private subnet sends a request, the route table points it at
  the gateway endpoint, and it reaches S3. A request from on premises tries the same endpoint and is
  stopped.
- diagram: interface endpoint. The app sends a request to a private IP inside the subnet, past a
  security group, and on to a service such as SQS. The on-premises request now gets in and reaches S3
  through an S3 interface endpoint.
- side-by-side: Gateway: route table entry, S3 and DynamoDB only, no extra charge, this VPC only |
  Interface: private IP in a subnet, many services, hourly plus per GB, reachable from on premises
- recap: S3 or DynamoDB inside the VPC = gateway, other services or on premises = interface,
  interface = PrivateLink

**Icons:** none needed. `app` fits the app; label the other boxes with text. There is no bucket,
network interface, route table, lock or building icon. Don't use `database` for S3. Recap icons are
only for queues and topics, so use plain strings.

**Accuracy risks:**
Checked on 2026-12-30 from search extracts of the AWS pages below, not the full pages. The
fact-checker should open each page and quote it.
- "Gateway for S3 and DynamoDB, interface for everything else": wrong as a clean split. Gateway
  endpoints support only those two, but both also have interface endpoints. Nor does every AWS service
  have an interface endpoint, so say "many services". Sources:
  https://docs.aws.amazon.com/vpc/latest/privatelink/gateway-endpoints.html and
  https://aws.amazon.com/blogs/database/simplify-private-connectivity-to-amazon-dynamodb-with-aws-privatelink/
- "The two ways" or "the two types": wrong. The docs also list Gateway Load Balancer, resource and
  service network endpoints. Say "two common VPC endpoints". Source:
  https://docs.aws.amazon.com/vpc/latest/privatelink/concepts.html
- "PrivateLink" and "interface endpoint" as synonyms: too strong. PrivateLink is the technology, and
  it powers other endpoint types and private access to other companies' services. Gateway endpoints
  don't use it. Say "powered by PrivateLink". Source: the concepts page above.
- "Without an endpoint, traffic goes over the public internet": wrong as a blanket claim. The VPC FAQ
  says traffic from instances to public AWS service endpoints stays on AWS's network, with exceptions
  for the China Regions and the European Sovereign Cloud. The benefit to state is needing no
  internet gateway, NAT gateway or public IP. Never draw the no-endpoint path crossing the internet.
  Source: https://aws.amazon.com/vpc/faqs/
- "Gateway endpoint" confused with an internet gateway or NAT gateway: it's neither, and it gives no
  general internet access. Always say "gateway endpoint" in full in the narration.
- "Gateway endpoints give S3 a private IP": wrong. Traffic still goes to S3's public addresses, matched
  by a prefix list in the route table. Only the interface endpoint puts a private IP in the subnet.
- "Gateway endpoints ignore security groups": misleading. The endpoint has no security group of its
  own, but the instance's security group must still allow traffic to the service. Source:
  https://docs.aws.amazon.com/vpc/latest/privatelink/vpc-endpoints-s3.html
- Reach of a gateway endpoint: the S3 page says resources across VPN, VPC peering, a transit gateway or
  Direct Connect can't use it, and it works only in its own Region. Another VPC can create its own.
- Reach of an interface endpoint: on premises works over VPN or Direct Connect, given the routing,
  DNS and security group rules. Cross-Region access to AWS services was announced in November 2025,
  only for some services, so leave Regions out of the narration. The ECS and Private CA guides say
  theirs doesn't support it. Sources:
  https://docs.aws.amazon.com/vpc/latest/privatelink/aws-services-cross-region-privatelink-support.html
  and https://docs.aws.amazon.com/AmazonECS/latest/developerguide/vpc-endpoints.html
- Cost: gateway endpoints have "no additional charge", but normal S3 and DynamoDB charges still apply.
  Interface endpoints are billed per hour in each Availability Zone, plus per GB processed. Leave out
  dollar amounts, and don't say an interface endpoint is always cheaper or dearer than a NAT gateway.
  Source: https://aws.amazon.com/privatelink/pricing/
- Using both for S3: with private DNS on for the S3 interface endpoint, VPC traffic can also go
  through the paid endpoint, depending on the DNS setting. Say "you can use both", not that it splits
  traffic automatically.
- "An endpoint makes it secure": too strong. Permissions still apply, and endpoint policies are a
  separate control. Leave policies out.

Left for later videos: VPC endpoint vs NAT gateway, PrivateLink vs VPC peering, Gateway Load Balancer
endpoints, endpoint policies, private DNS for S3 endpoints, sharing interface endpoints across VPCs.
