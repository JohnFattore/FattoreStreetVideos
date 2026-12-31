# Internet gateway vs NAT gateway

**Question:** Internet gateway vs NAT gateway: what's the difference, and which one do I need?
**Takeaway:** An internet gateway connects your VPC to the internet, in both directions. A public NAT
gateway lets private servers start connections out through it, while the internet can't start one back
in. So private servers that need the internet use both.
**Why it's searched:** Both names sound like "the thing that gives a subnet internet access", so they
look like alternatives. Students then get stuck on why a gateway for private subnets usually sits in a
public one, and whether it replaces the internet gateway. The comparison is asked by name on AWS
re:Post, and is covered on AWS Builder Center and many tutorial sites.
**Points:**
- Internet gateway: attached to the VPC. A subnet is public when its route table has a route to it. A
  server there with a public IP can reach the internet and, if security rules allow, be reached from it.
- NAT gateway: for servers in private subnets. They start connections out, such as to download
  updates, and replies come back. The internet can't start a connection to them through it.
- The trap: it's not one or the other. In the standard setup, the NAT gateway sits in a public subnet.
  The private subnet routes to the NAT gateway, and the public subnet routes to the internet gateway.
- Rule of thumb: the internet must reach it → internet gateway and a public IP. It only needs to reach
  out → private subnet, NAT gateway and internet gateway.
- Cost, in one line: no charge for the internet gateway itself. A NAT gateway is billed by the hour and
  by the gigabyte.

**Scene outline:**
- hook-title: Internet gateway vs NAT gateway: two-way door, or outbound only?
- diagram: internet gateway. A web server in a public subnet sends a request out through the internet
  gateway, then a visitor's request comes in the same way and reaches it.
- diagram: NAT gateway. A private server's request goes to the NAT gateway in the public subnet, then
  through the internet gateway to the internet, and the reply returns by the same path. A new connection
  from the internet is stopped at the NAT gateway.
- side-by-side: Internet gateway: attached to the VPC, in and out, needs a public IP, no hourly charge |
  NAT gateway: for private subnets, outbound only, still needs an internet gateway, hourly plus per GB
- recap: Internet gateway = both ways, NAT gateway = private servers out, private servers going out =
  both

**Icons:** `gateway` for the internet gateway only, so the two gateways don't look alike. Give the NAT
gateway a text label and no icon. `app` fits the servers. There is no globe, cloud, lock or user icon,
so label "Internet" with text. Don't use `building` for it (that reads as on premises). `routes` means
a route table, not a gateway. Recap icons are only for queues and topics, so use plain strings.

**Accuracy risks:**
Checked on 2026-12-30 from search extracts of the pages below, not the full pages. Points marked
"not looked up" come from general knowledge. The fact-checker should open each page and quote it.
- "A NAT gateway always lives in one public subnet": outdated. Regional NAT gateways launched in
  November 2025. One gateway spans Availability Zones, has its own route table with a route to the
  internet gateway, and needs no public subnet to host it. The original kind is now called zonal, and
  the CLI still defaults to it. Say "in the standard setup" or "a zonal NAT gateway", never "always" or
  "must". Exam material may still assume the zonal kind; which one the exam uses wasn't checked.
  Sources: https://docs.aws.amazon.com/vpc/latest/userguide/nat-gateways-regional.html,
  https://aws.amazon.com/about-aws/whats-new/2025/11/aws-nat-gateway-regional-availability and
  https://docs.aws.amazon.com/cli/latest/reference/ec2/create-nat-gateway.html
- "You need one NAT gateway per Availability Zone": the usual resilience advice for zonal gateways, not
  a requirement, and a regional one changes it. Leave it out.
- "Every NAT gateway goes to the internet": wrong. A private NAT gateway connects to other VPCs or on
  premises, and can't have an Elastic IP. Public is the default type. Say "public NAT gateway" once,
  then "NAT gateway". Regional NAT gateways don't support the private type. Source:
  https://docs.aws.amazon.com/vpc/latest/userguide/vpc-nat-gateway.html
- "A NAT gateway replaces the internet gateway": wrong for internet access. A public NAT gateway, zonal
  or regional, sends its traffic through the VPC's internet gateway. Sources: the two pages above.
- "Outbound only": this is about who starts the connection. Replies do come back in. Draw the reply, and
  say "the internet can't start a connection".
- "An internet gateway makes a server public": not by itself. For IPv4 it also needs the route, a public
  or Elastic IP, and security group and network ACL rules that allow the traffic. The diagram must not
  suggest every request gets in. Source:
  https://docs.aws.amazon.com/vpc/latest/userguide/VPC_Internet_Gateway.html
- "The internet gateway sits in the public subnet": wrong. It's attached to the VPC, and subnets route to
  it. Draw it at the VPC's edge, outside both subnets.
- "Only a NAT gateway does NAT": wrong. The internet gateway also translates between an instance's private
  and public IPv4 addresses. Don't define the difference as "one does NAT". Same source.
- IPv6: this video describes IPv4. IPv6 instances use the internet gateway directly, or an egress-only
  internet gateway for outbound-only access. AWS's pages look inconsistent on NAT gateways and IPv6: one
  extract says they don't support it, another describes NAT64 (IPv6 to IPv4). Leave IPv6 out of the
  narration and don't claim either way. Sources:
  https://docs.aws.amazon.com/vpc/latest/userguide/egress-only-internet-gateway.html and
  https://docs.aws.amazon.com/vpc/latest/userguide/nat-gateway-nat64-dns64.html
- "The internet gateway is free": only the gateway. Data transfer and public IPv4 addresses are charged.
  Say "no charge for the gateway itself". Source: the internet gateway page above.
- NAT gateway cost: hourly plus per GB processed, with data transfer on top. A regional one is billed
  hourly for each Availability Zone it covers. Leave out dollar amounts. Source:
  https://aws.amazon.com/vpc/pricing/
- "A NAT gateway makes a server secure": too strong. It only blocks connections started from outside.
  Security groups still apply to the server. The NAT gateway has no security group of its own (not
  looked up), so leave that out.
- "A load balancer needs its targets in a public subnet": wrong, so qualify the rule of thumb. Private
  servers can receive web traffic through an internet-facing load balancer (not looked up). Say
  "reached directly from the internet".

Left for later videos: regional vs zonal NAT gateways, NAT gateway vs NAT instance, public vs private
NAT gateways, egress-only internet gateways and IPv6, public vs private subnets, VPC endpoint vs NAT
gateway.
