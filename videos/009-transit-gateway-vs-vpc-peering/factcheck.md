# Fact-check: Transit Gateway vs VPC peering

Checked 2026-12-31 against the official pages linked below. "Screen" marks on-screen text or what a
diagram shows; everything else is narration. Quotes from the pricing pages and the Transit Gateway
product page are short excerpts, because the fetch tool limits their length.

| # | Claim (segment) | Verdict | Source | Evidence |
|---|---|---|---|---|
| 1 | VPC peering lets your VPCs talk privately (1) | supported | https://docs.aws.amazon.com/vpc/latest/peering/what-is-vpc-peering.html | "A VPC peering connection is a networking connection between two VPCs that enables you to route traffic between them using private IPv4 addresses or IPv6 addresses." |
| 2 | Transit Gateway lets your VPCs talk privately (1) | supported | https://docs.aws.amazon.com/whitepapers/latest/aws-vpc-connectivity-options/aws-transit-gateway.html | "AWS Transit Gateway traffic always stays on the global AWS backbone and never traverses the public internet" |
| 3 | Transit Gateway is a central hub (1, 4, Say and Screen) | supported | https://docs.aws.amazon.com/vpc/latest/userguide/extend-tgw.html | "a transit gateway, which acts as a central hub, routing traffic between VPCs, VPN connections, and Direct Connect connections." |
| 4 | VPC peering is a direct link between two VPCs (1, 2, Say and Screen) | supported | https://docs.aws.amazon.com/vpc/latest/peering/vpc-peering-basics.html and https://docs.aws.amazon.com/prescriptive-guidance/latest/integrate-third-party-services/architecture-2.html | "A VPC peering connection is a one to one relationship between two VPCs." / "There is no gateway or other device; the VPCs communicate directly." |
| 5 | With routes on both sides, Orders can reach Payments (2, Say and Screen) | supported | https://docs.aws.amazon.com/vpc/latest/peering/vpc-peering-basics.html | "the owner of each VPC in the VPC peering connection must manually add a route to one or more of their VPC route tables that points to the IP address range of the other VPC". Security groups must allow it too. See Judgments. |
| 6 | One VPC can be peered with two others (2, Say and Screen) | supported | https://docs.aws.amazon.com/vpc/latest/peering/vpc-peering-basics.html | "You can create multiple VPC peering connections for each VPC that you own, but transitive peering relationships are not supported." |
| 7 | Orders can't reach Reports through Payments, because peering doesn't pass traffic along (2, Say and Screen) | supported | https://docs.aws.amazon.com/vpc/latest/peering/vpc-peering-basics.html | "if there are VPC peering connections between VPC A and VPC B, and between VPC A and VPC C, you can't route traffic from VPC B to VPC C through VPC A." |
| 8 | With peering, Orders needs its own link to Reports (2, Say and Screen) | supported | https://docs.aws.amazon.com/vpc/latest/peering/vpc-peering-basics.html | "To route traffic between VPC B and VPC C, you must create a VPC peering connection between them." |
| 9 | If every VPC must reach every other, each pair needs its own link (3, Say and Screen) | supported | https://docs.aws.amazon.com/whitepapers/latest/building-scalable-secure-multi-vpc-network-infrastructure/vpc-peering.html | "if you have 100 VPCs and you want to setup a full mesh peering between them, it will take 4,950 peering connections [n(n-1)/2] where n is the total number of VPCs." |
| 10 | Three VPCs need 3 links, four need 6, ten need 45 (3, Say and Screen) | supported | same page as row 9 | Same quote. With its formula: 3 x 2 / 2 = 3, 4 x 3 / 2 = 6, 10 x 9 / 2 = 45. The fourth VPC adds three lines, as drawn. |
| 11 | Each VPC attaches to the hub once (4, Say and Screen) | supported | https://docs.aws.amazon.com/prescriptive-guidance/latest/integrate-third-party-services/architecture-3.html | "Each new connection is only made once between a VPC and the transit gateway." |
| 12 | With routes set up, Orders can reach Reports through the hub, with no link between them (4, Say and Screen) | supported | https://docs.aws.amazon.com/vpc/latest/tgw/how-transit-gateways-work.html and row 11's page | "When you attach a VPC to a transit gateway, you must add a route to your subnet route table in order for traffic to route through the transit gateway." / "the gateway supports transitive routing between all of the attached VPCs." |
| 13 | An office can connect to the hub over a VPN or Direct Connect (4, Say and Screen) | supported | https://docs.aws.amazon.com/vpc/latest/tgw/how-transit-gateways-work.html and https://docs.aws.amazon.com/directconnect/latest/UserGuide/direct-connect-transit-gateways.html | "You can configure your transit gateway as a centralized router that connects all of your VPCs, AWS Direct Connect, and Site-to-Site VPN connections." / "You can use Direct Connect gateway to connect your Direct Connect connection over a transit virtual interface to the VPCs or VPNs that are attached to your Transit Gateway." See Judgments. |
| 14 | The VPCs can share that connection; the office reaches two VPCs through the hub (4, Say and Screen) | supported | https://docs.aws.amazon.com/vpc/latest/userguide/extend-tgw.html | "Rather than configuring multiple VPN connections or Direct Connect links, you can use the transit gateway as a single point of integration" |
| 15 | Peered VPCs can't use each other's VPN (4, Say and Screen) | supported | https://docs.aws.amazon.com/vpc/latest/peering/vpc-peering-basics.html | "If VPC A has a VPN connection to a corporate network, resources in VPC B can't use the VPN connection to communicate with the corporate network." |
| 16 | Peering has no hourly charge (5, Say and Screen) | supported | https://docs.aws.amazon.com/prescriptive-guidance/latest/saas-network-access-options/evaluating.html, with https://aws.amazon.com/vpc/pricing/ | "There is no direct infrastructure cost associated with a VPC peering connection." Its cost table lists "Fixed infrastructure costs" for VPC peering as "None", and the pricing page lists only per-GB charges. |
| 17 | With peering, you pay for data that crosses Availability Zones or Regions (5, Say and Screen) | supported | https://docs.aws.amazon.com/vpc/latest/peering/what-is-vpc-peering.html | "Charges apply for data transfer over VPC peering connections that cross Availability Zones and Regions." |
| 18 | Transit Gateway charges by the hour for each attachment (5, Say and Screen) | supported | https://docs.aws.amazon.com/vpc/latest/tgw/what-is-transit-gateway.html | "You are charged hourly for each attachment on a transit gateway, and you are charged for the amount of traffic processed on the transit gateway." |
| 19 | So every VPC you add costs more (5) | supported | https://aws.amazon.com/transit-gateway/pricing/ | "The VPC account owner is billed hourly for each hour that their Amazon VPCs are attached to an AWS Transit Gateway." |
| 20 | Transit Gateway also charges for each GB it processes (5, Say and Screen) | supported | https://aws.amazon.com/transit-gateway/pricing/ | "Data processing charges apply for each gigabyte sent from a VPC, Direct Connect or VPN". See Judgments. |
| 21 | Connecting a few VPCs: use VPC peering (6, Say and Screen) | supported | https://docs.aws.amazon.com/whitepapers/latest/building-scalable-secure-multi-vpc-network-infrastructure/vpc-peering.html | "VPC peering is best used when [...] the number of VPCs to be connected is less than 10 (to allow for the individual management of each connection)." |
| 22 | Connecting many VPCs: use Transit Gateway (6, Say and Screen) | supported | https://docs.aws.amazon.com/whitepapers/latest/aws-vpc-connectivity-options/aws-transit-gateway.html | "With a large number of VPCs, Transit Gateway provides simpler VPC-to-VPC communication management over VPC Peering" |
| 23 | Many VPCs sharing one VPN or Direct Connect: use Transit Gateway (6, Say and Screen) | supported | https://docs.aws.amazon.com/whitepapers/latest/building-scalable-secure-multi-vpc-network-infrastructure/transit-gateway.html and https://docs.aws.amazon.com/whitepapers/latest/building-scalable-secure-multi-vpc-network-infrastructure/direct-connect.html | "You can attach all your hybrid connectivity (VPN and Direct Connect connections) to a single gateway" / a transit VIF to Transit Gateway "is the simplest setup among the options for connecting multiple VPCs at scale". See Judgments for "many". |

## Required fixes
None.

## Judgments
- **No mention of security groups (claims 5 and 12):** fine. The script says orders "can reach"
  payments, and the peering guide treats security groups as a separate step: "If required, update the
  security group rules". The same goes for the hub. Don't let an edit say routes are all you need.
- **No mention of the Direct Connect gateway (claim 13):** fine. "Can connect too, over a VPN or Direct
  Connect" is true, and AWS uses the same shorthand. The gateway is a setup step. Don't change it to
  "attaches directly".
- **"The VPCs can share it" (claim 14):** fine. It needs routes, like everything else on the hub, and
  "can" leaves room for that.
- **"Each gigabyte it processes" (claim 20):** fine. AWS uses the same words. The exception is data that
  arrives from another transit gateway's peering attachment, which this video never shows. The charge
  applies once, to the sender: "There is no charge for receiving data from the transit gateway."
  The VPC User Guide (extend-tgw) words this differently, as a rate for data "in and out" and an hourly
  rate for the gateway itself. The pricing page and the Transit Gateway guide agree with the script.
- **"Every VPC you add costs more" (claim 19):** fine. Each one adds an hourly attachment charge. If
  accounts share the hub, the account that owns the VPC pays it.
- **Leaving out free traffic within one zone (claim 17):** fine. The line says what you pay for, and AWS
  words it the same way. Don't shorten it to "you pay for data", which would be wrong within a zone.
- **Cross-Region data on Transit Gateway (segment 5):** AWS's standard data transfer charges apply on top
  of Transit Gateway's own. The script doesn't say that only peering has them, so don't add "only".
- **"Many" for Direct Connect (claim 23):** keep it. A Direct Connect gateway can link up to 20 VPCs
  without a transit gateway, and the whitepaper calls that "a great option" for ten or fewer. The script
  doesn't say Transit Gateway is the only way to share one, and shouldn't.
- **"A few" and "many" (claims 21 and 22):** fine with no number. AWS's "less than 10" is guidance, not a
  limit.
- **Page that couldn't be read:** the whitepaper's "Transit Gateway vs VPC peering" page came back with
  only its title. No row relies on it.

## Optional changes
None needed for accuracy.

## Notes for the diagrams
- Segment 2: stop the lost message at the edge of the Payments box, not inside it. Peering never
  delivers it to Payments, so it shouldn't look as if Payments received it and chose to drop it. It must
  not start along the line to Reports.
- Segment 2: "Routes on both sides" belongs to the Orders and Payments link. Take it down before the lost
  message moves, or it looks as if missing routes were the cause. More routes wouldn't fix it.
- Segment 3: the note can only read "6 links" once all six lines are drawn. Four boxes stay on screen
  for "10 VPCs = 45 links", so make sure it reads as a separate example.
- Segment 4: "Routes set up" must appear before the first message moves. Every message has to pass
  through the hub, with no VPC-to-VPC lines left over from segment 3.
- Segment 4: the office line is fine going straight to the hub. Don't label the hub "Global" or show
  Regions around it: a transit gateway is Regional.
- Segment 4: "Peering can't share a VPN" is about peering, not the hub on screen. Keep the whole phrase,
  and keep it off the office line, so nobody reads it as a limit of Transit Gateway.
