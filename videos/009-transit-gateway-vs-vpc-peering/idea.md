# Transit Gateway vs VPC peering

**Question:** Transit Gateway vs VPC peering: what's the difference, and which one should I use?
**Takeaway:** VPC peering is a direct link between two VPCs, and it doesn't pass traffic on to a third.
Transit Gateway is a hub that many VPCs, and your on-premises network, can all connect to.
**Why it's searched:** Both let VPCs talk over private IP addresses, so they look interchangeable. Students
then assume that if A is peered with B, and B with C, A can reach C. The comparison is covered in an AWS
whitepaper, on AWS Builder Center and on several community sites.
**Points:**
- VPC peering: one direct link between two VPCs, with routes added on both sides. It isn't transitive, so
  A can't go through B to reach C.
- The mesh problem: if every VPC must reach every other, each pair needs its own link. Four VPCs need 6
  links, and ten need 45.
- Transit Gateway: each VPC attaches once to a hub, which routes between them. A VPN or Direct Connect can
  attach too, so the VPCs share it. A peered VPC can't borrow its neighbor's VPN.
- Cost: peering has no hourly charge, only data transfer. Transit Gateway charges per attachment by the
  hour, plus a charge for each gigabyte it processes.

**Scene outline:**
- hook-title: Transit Gateway vs VPC peering: direct link, or central hub?
- diagram: peering. A and B link up and a message crosses. B links to C, but a message from A to C stops at
  B. A direct A to C link fixes it.
- diagram: the mesh. A fourth VPC joins, and the lines grow to 6. Note: 10 VPCs = 45 links.
- diagram: Transit Gateway. The same four VPCs each attach once to a hub, and A reaches C through it. Then
  an office joins over a VPN and reaches a VPC the same way.
- side-by-side: what you pay for on each (new information, so don't say which to choose)
- recap: a few VPCs = VPC peering, many VPCs = Transit Gateway, many VPCs sharing one VPN or Direct
  Connect = Transit Gateway

If the script runs long, fold the mesh into the end of the peering scene. Icons: `building` for the office
and `routes` for the hub. Don't use `gateway`, which means an internet gateway in video 006.

**Accuracy risks:**
Checked on 2026-12-31 from search extracts of the pages below, not the full pages. The fact-checker should
open each page and quote it.
- Not transitive: also covers a neighbor's VPN, Direct Connect, internet gateway and NAT device. Source:
  https://docs.aws.amazon.com/vpc/latest/peering/vpc-peering-basics.html
- Link counts: n(n-1)/2, so 4 gives 6 and 10 gives 45. That's only when every VPC must reach every other.
  Source: https://docs.aws.amazon.com/whitepapers/latest/building-scalable-secure-multi-vpc-network-infrastructure/vpc-peering.html
- "A few" and "many": there's no hard cutoff. The whitepaper above suggests peering for fewer than 10 VPCs,
  so give no number as a rule. Quotas (50 peerings per VPC by default, adjustable to 125) stay out.
- "Attach once and everything connects": too strong. Subnet route tables still need a route to the hub, and
  its own route tables can keep VPCs apart. Say "can reach". Sources:
  https://docs.aws.amazon.com/vpc/latest/tgw/how-transit-gateways-work.html and
  https://docs.aws.amazon.com/vpc/latest/tgw/tgw-vpc-attachments.html
- Peering routes on both sides: https://docs.aws.amazon.com/vpc/latest/peering/vpc-peering-routing.html.
  For both options, security groups must also allow the traffic (not looked up).
- Direct Connect attaches through a Direct Connect gateway, not straight to the hub. Say "can connect". Source:
  https://docs.aws.amazon.com/vpc/latest/tgw/what-is-transit-gateway.html
- Regions and accounts: not a difference, since both can span them. But a transit gateway is Regional, so
  crossing Regions means peering two of them. Don't draw one hub across Regions. Source:
  https://docs.aws.amazon.com/prescriptive-guidance/latest/patterns/peer-vpcs-different-regions-transit-gateway.html
- Peering cost: creating it is free, and so is traffic within one Availability Zone. Crossing zones or
  Regions costs money, so don't say "peering is free". Source:
  https://docs.aws.amazon.com/vpc/latest/peering/what-is-vpc-peering.html
- Transit Gateway cost: the per-GB charge applies to data sent into it, but not from a peering attachment.
  Leave out prices. Source: https://aws.amazon.com/transit-gateway/pricing/
- Overlapping IP ranges: leave out. Peering refuses them, but "Transit Gateway can't handle them" is
  outdated as a flat claim, since AWS announced 1:1 NAT for it in October 2026. Source:
  https://aws.amazon.com/about-aws/whats-new/2026/10/aws-transit-gateway-cloud-wan-1-1-nat/
- "Only peering can reference security groups in the other VPC": outdated. Transit Gateway supports it as an
  option. Source: https://docs.aws.amazon.com/vpc/latest/tgw/modify-vpc-attachment.html
- Speed: the whitepaper says the hub adds a hop, so peering has lower latency. AWS pages disagree on
  Transit Gateway bandwidth (50 or 100 Gbps per attachment), so give no numbers. Source:
  https://docs.aws.amazon.com/whitepapers/latest/building-scalable-secure-multi-vpc-network-infrastructure/transit-gateway-vs-vpc-peering.html

Left for later videos: overlapping IP ranges, PrivateLink vs VPC peering, Transit Gateway route tables and
isolation, Direct Connect gateway vs Transit Gateway, Transit Gateway vs Cloud WAN.
