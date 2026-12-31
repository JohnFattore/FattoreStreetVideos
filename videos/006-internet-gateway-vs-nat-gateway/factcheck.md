# Fact-check: Internet gateway vs NAT gateway

Checked 2026-12-30 against the official pages linked below, each opened and read. "Screen" marks
on-screen text or what a diagram shows; everything else is narration. The video describes IPv4, and
verdicts are for IPv4.

| # | Claim (segment) | Verdict | Source | Evidence |
|---|---|---|---|---|
| 1 | An internet gateway is a two-way door: traffic and connections go both ways (1, 2, 5, Say and Screen) | supported | https://docs.aws.amazon.com/vpc/latest/userguide/VPC_Internet_Gateway.html | "allows communication between your VPC and the internet." / "Similarly, resources on the internet can initiate a connection to resources in your subnet using the public IPv4 address or IPv6 address." See Judgments. |
| 2 | A NAT gateway only lets private servers reach out; "outbound only" (1, Say and Screen) | supported | https://docs.aws.amazon.com/vpc/latest/userguide/nat-gateway-troubleshooting.html | "A NAT gateway only passes traffic from an instance in a private subnet to the internet." Replies still come back (row 16). |
| 3 | An internet gateway attaches to your VPC (2) | supported | https://docs.aws.amazon.com/vpc/latest/userguide/VPC_Internet_Gateway.html | "To use an internet gateway, you must attach it to a VPC and configure routing." |
| 4 | The internet gateway sits on the VPC's edge, outside every subnet (2, 3, Screen) | supported | same page as 3 | Attached to the VPC (row 3), and a subnet only has "a route to an internet gateway". The edge position is a drawing convention that matches this. |
| 5 | A subnet is public when its route table points to that gateway (2, Say and Screen) | supported | same page as 3 | "If a subnet is associated with a route table that has a route to an internet gateway, it's known as a *public subnet*." |
| 6 | A server there with a public IP can send requests out through the internet gateway (2, Say and Screen) | supported | same page as 3 | "An internet gateway enables resources in your public subnets (such as EC2 instances) to connect to the internet if the resource has a public IPv4 address or an IPv6 address." |
| 7 | A visitor's request can come in the same way, through the internet gateway to the web server (2, Say and Screen) | supported | same page as 3 | "traffic that's destined for the public IPv4 address or Elastic IP address of your instance has its destination address translated into the instance's private IPv4 address before the traffic is delivered to the VPC." |
| 8 | It gets in only if security rules allow it (2, Say and Screen) | supported | https://docs.aws.amazon.com/vpc/latest/userguide/vpc-security-groups.html and https://docs.aws.amazon.com/vpc/latest/userguide/configure-subnets.html | "The only traffic that reaches the instance is the traffic allowed by the security group rules." / "*Network ACLs* allow or deny inbound and outbound traffic at the subnet level." "Security rules" covers both. |
| 9 | A private server can download updates from the internet through a public NAT gateway (3) | supported | https://docs.aws.amazon.com/vpc/latest/userguide/vpc-nat-gateway.html | "**Public** – (Default) Instances in private subnets can connect to the internet through a public NAT gateway, but the instances can't receive unsolicited inbound connections from the internet." |
| 10 | "Public NAT gateway" implies another kind that isn't for the internet (3) | supported | same page as 9 | "if you route traffic from the private NAT gateway to the internet gateway, the internet gateway drops the traffic." |
| 11 | In the standard setup, the NAT gateway sits in the public subnet (3, Say and Screen) | supported | same page as 9, and https://docs.aws.amazon.com/vpc/latest/userguide/nat-gateways-regional.html | "You create a public NAT gateway in a public subnet and must associate an Elastic IP address with the NAT gateway at creation." / "Unlike standard NAT gateways (referred to as zonal NAT gateways)". Keep "In the standard setup": a regional NAT gateway needs no public subnet. |
| 12 | The request goes to the NAT gateway, then out through the internet gateway (3, Say and Screen) | supported | https://docs.aws.amazon.com/vpc/latest/userguide/nat-gateway-scenarios.html | "the instances in the private subnet can reach the internet through a route to the NAT gateway in the public subnet." / "The second entry sends all other subnet traffic to the internet gateway, which enables the NAT gateway in the subnet to access the internet." |
| 13 | So you need both gateways (3) | supported | https://docs.aws.amazon.com/vpc/latest/userguide/nat-gateway-troubleshooting.html | "The NAT gateway must be in a public subnet with a route table that routes internet traffic to an internet gateway." See Judgments. |
| 14 | The order server's subnet is private (3, Screen) | supported | https://docs.aws.amazon.com/vpc/latest/userguide/VPC_Internet_Gateway.html | "If a subnet is associated with a route table that does not have a route to an internet gateway, it's known as a *private subnet*." |
| 15 | The reply comes back through the internet gateway, then the NAT gateway, to the server (3, Say and Screen) | supported | https://docs.aws.amazon.com/vpc/latest/userguide/vpc-nat-gateway.html | "the internet gateway then maps the private IPv4 address of the public NAT gateway to the Elastic IP address associated with the NAT gateway." / "the NAT gateway translates the address back to the original source IP address." |
| 16 | Replies are allowed, though new connections aren't (3, Say and Screen) | supported | https://docs.aws.amazon.com/vpc/latest/userguide/nat-gateway-troubleshooting.html | "The NAT gateway itself allows all outbound traffic and traffic received in response to an outbound request (it is therefore stateful)." |
| 17 | The internet can't start a connection to that server through the NAT gateway (3) | supported | https://docs.aws.amazon.com/vpc/latest/userguide/vpc-nat-gateway.html | "external services can't initiate a connection with those instances." / "Connections must always be initiated from within the VPC containing the NAT gateway." |
| 18 | A new connection passes the internet gateway, is stopped at the NAT gateway and never reaches the server (3, Screen) | supported | https://docs.aws.amazon.com/vpc/latest/userguide/nat-gateway-troubleshooting.html and https://docs.aws.amazon.com/vpc/latest/userguide/nat-gateway-scenarios.html | On a ping to a NAT gateway's Elastic IP from the internet: "you do not get a response", because "A NAT gateway only passes traffic from an instance in a private subnet to the internet." The use-case page says it works "while preventing the internet from establishing connections to the instances." No page names the exact point of the drop; the NAT gateway follows from these and rows 15 and 16. |
| 19 | A server that must be reached directly from the internet needs an internet gateway and a public IP (4, Say and Screen) | supported | https://docs.aws.amazon.com/vpc/latest/userguide/VPC_Internet_Gateway.html | "To enable communication over the internet for IPv4, your instance must have a public IPv4 address." The Screen line is loosely worded; see Optional changes. |
| 20 | "Directly" implies there are indirect ways in (4, Say and Screen) | supported | https://docs.aws.amazon.com/elasticloadbalancing/latest/userguide/how-elastic-load-balancing-works.html | "your targets do not need public IP addresses to receive requests from an internal or an internet-facing load balancer." Keep "directly". |
| 21 | There's no charge for the internet gateway itself (4, Say and Screen) | supported | https://docs.aws.amazon.com/vpc/latest/userguide/VPC_Internet_Gateway.html | "There is no charge for an internet gateway, but there are data transfer charges for EC2 instances that use internet gateways." Keep "itself": public IPv4 addresses are charged too (https://aws.amazon.com/vpc/pricing/). |
| 22 | If a private server only needs to reach out, add a NAT gateway and keep the internet gateway (4, 5, Say and Screen) | supported | https://docs.aws.amazon.com/vpc/latest/userguide/configure-subnets.html and https://docs.aws.amazon.com/vpc/latest/userguide/vpc-nat-gateway.html | "Resources in a private subnet require a NAT device to access the public internet." / "You route traffic from the NAT gateway to the internet gateway for the VPC." |
| 23 | You pay for the NAT gateway by the hour and the gigabyte (4, Say and Screen) | supported | https://docs.aws.amazon.com/vpc/latest/userguide/nat-gateway-pricing.html | "you are charged for each hour that your NAT gateway is available and each gigabyte of data that it processes." |
| 24 | NAT gateway: private servers start connections out (5, Say and Screen) | supported | https://docs.aws.amazon.com/vpc/latest/userguide/nat-gateway-scenarios.html | "enable instances in a private subnet to send outbound traffic to the internet, while preventing the internet from establishing connections to the instances." |

## Required fixes
None.

## Judgments
- **Hook without segment 2's qualifiers (claims 1, 2):** holds up. "Two-way door" says traffic can go
  both ways, not that everyone gets in. "Only lets private servers reach out" matches AWS's own
  "only". The public IP and security rules follow in the next segment.
- **Recap without the qualifiers (claims 1, 24):** true, but "Traffic goes both ways" is the weakest
  line. Replies come back through a NAT gateway too, so traffic isn't the difference. Who can start
  the connection is. See Optional changes.
- **"So you need both" (claim 13):** fine for the setup described. A regional NAT gateway also uses the
  internet gateway: its route table "comes with a pre-configured route to the internet gateway".
  AWS's new automated internet firewall can do the NAT at the internet gateway, "so you do not need to
  configure NAT gateways separately", but it's opt-in and in public preview, so it isn't the normal
  case. Recheck this if the video is remade. Source:
  https://docs.aws.amazon.com/network-firewall/latest/developerguide/internet-gateway-firewall.html
- **"In the standard setup" (claim 11):** needed. Don't trim it.

## Optional changes
Accurate as written, but these would prevent a wrong takeaway. None adds spoken words.
- Claim 19, most worth doing: under the heading "Internet gateway", "Needs a public IP" can read as the
  gateway needing one. It's the server that does. Suggested Screen: "Server needs a public IP". The Say
  line is already clear.
- Claim 1, recap: suggested Say: "Internet gateway? Connections start either way." Suggested Screen:
  "Internet gateway: connections start either way".

## Notes for the diagrams
- **Both:** the internet gateway is attached to the VPC. Keep it on the VPC's edge, outside every
  subnet. Segment 3's Screen line doesn't list the VPC outline, but it needs one around both subnets.
- **Segment 2:** put the Public IP note by the server, not the gateway. The "If security rules allow"
  check happens at the subnet and the server, so don't show the internet gateway doing the filtering.
- **Segment 3, paths:** the order server has no line straight to the internet gateway or the internet.
  The request and the reply both pass through both gateways, in opposite order.
- **Segment 3, new connection:** it passes the internet gateway and stops at the NAT gateway. Don't
  stop it at the internet gateway or the private subnet's edge, and don't draw it as the server's
  security group blocking it. Start it only after the reply has arrived, so it isn't mistaken for one.
- **Segment 3, NAT gateway:** don't add a security group to it. "You can't associate a security group
  with a NAT gateway" (https://docs.aws.amazon.com/vpc/latest/userguide/nat-gateway-basics.html).
- **Labels:** don't label the NAT gateway as the only thing doing NAT. "For communication using IPv4,
  the internet gateway also performs network address translation (NAT)" (the page in row 1).
