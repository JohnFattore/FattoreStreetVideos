# Fact-check: Site-to-Site VPN vs Direct Connect

Checked 2026-12-30 against the official pages linked below. "Screen" marks on-screen text or what a
diagram shows; everything else is narration. Quotes from the FAQ and pricing pages are short excerpts,
because the fetch tool limits their length.

| # | Claim (segment) | Verdict | Source | Evidence |
|---|---|---|---|---|
| 1 | Site-to-Site VPN is encrypted (1, 2, 6, Say and Screen) | supported | https://docs.aws.amazon.com/vpn/latest/s2svpn/VPC_VPN.html | "**VPN tunnel**: An encrypted link where data can pass from the customer network to or from AWS." |
| 2 | Direct Connect is private (1, 3, Say and Screen) | supported | https://aws.amazon.com/directconnect/faqs/ | "AWS Direct Connect bypasses the internet; instead, it uses dedicated, private network connections" |
| 3 | Private and encrypted aren't the same thing (1, 4, Say and Screen) | supported | https://docs.aws.amazon.com/directconnect/latest/UserGuide/encryption-in-transit.html | "AWS Direct Connect does not encrypt your traffic that is in transit by default." With row 2, that makes a private link that isn't encrypted. |
| 4 | Both connect your office network to your VPC (2, Say; 2, 3, Screen) | supported | https://docs.aws.amazon.com/vpn/latest/s2svpn/VPC_VPN.html and https://docs.aws.amazon.com/whitepapers/latest/aws-vpc-connectivity-options/aws-direct-connect.html | "a VPN connection refers to the connection between your VPC and your own on-premises network." / "Establish private connectivity between Amazon VPC resources and your data center, office, or colocation environment." |
| 5 | A Site-to-Site VPN usually runs over the internet (2, Say and Screen) | supported | https://docs.aws.amazon.com/whitepapers/latest/aws-vpc-connectivity-options/aws-site-to-site-vpn.html and https://docs.aws.amazon.com/prescriptive-guidance/latest/saas-network-access-options/services.html | "creating an IPsec VPN connection between your remote networks and Amazon VPC over the internet" / "The connection can be through the Internet or through a physical AWS Direct Connect connection." The second quote is why "usually" has to stay. |
| 6 | It uses the internet connection you already have (2) | supported | https://docs.aws.amazon.com/pdfs/whitepapers/latest/hybrid-connectivity/hybrid-connectivity.pdf (page 9) | "you will most likely need to use an existing network connection. This often means establishing a VPN connection to AWS over the public internet." |
| 7 | Each order goes through an encrypted tunnel, from the office across the internet to the VPC (2, Say and Screen) | supported | same PDF as row 6 (page 11) | "AWS Site-to-Site VPN can be used to create encrypted tunnels between your network and your Amazon VPCs or AWS Transit Gateways over the internet." |
| 8 | It's quick to set up (2, 6, Say and Screen) | supported | https://aws.amazon.com/directconnect/faqs/ and https://docs.aws.amazon.com/wellarchitected/latest/framework/rel02-bp02.html | "VPN connections can be configured in minutes and are a good solution if you have an immediate need" / the VPN "costs less, and provisions faster". See Judgments. |
| 9 | Internet performance varies, so the VPN's speed does too (2, Say and Screen) | supported | https://docs.aws.amazon.com/wellarchitected/latest/framework/rel02-bp02.html | "its throughput and latency depend on internet conditions." |
| 10 | Direct Connect skips the public internet; no internet box (3, Say and Screen) | supported | https://aws.amazon.com/compare/direct-connect-and-vpn/ | "Direct Connect provides dedicated bandwidth that does not traverse the public internet" |
| 11 | The office links to a Direct Connect location, and from there into AWS and the VPC (3, 4, Say and Screen) | supported | https://docs.aws.amazon.com/directconnect/latest/UserGuide/Welcome.html | "Direct Connect links your internal network to a Direct Connect location over a standard Ethernet fiber-optic cable." / "A Direct Connect location provides access to AWS in the Region with which it is associated." |
| 12 | The private link gives steadier performance (3, 6, Say and Screen) | supported | https://docs.aws.amazon.com/whitepapers/latest/aws-vpc-connectivity-options/aws-direct-connect.html | Direct Connect can "provide a more consistent network experience than internet-based connections." The script says steadier, not faster, which is right. |
| 13 | A new Direct Connect link can take weeks or months (3, Say and Screen) | supported | same PDF as row 6 (page 9), and https://docs.aws.amazon.com/prescriptive-guidance/latest/saas-network-access-options/options-onprem.html | "the installation of a Direct Connect Dedicated Connection can take from several weeks to a few months." The PDF is now marked "for historical reference only". The current page agrees that it's slow but gives no weeks or months: "this process can take up to several days if all requirements are met. If not, it might take longer." See Judgments. |
| 14 | By default, Direct Connect doesn't encrypt the orders (4, Say and Screen) | supported | https://docs.aws.amazon.com/directconnect/latest/UserGuide/encryption-in-transit.html | "AWS Direct Connect does not encrypt your traffic that is in transit by default." |
| 15 | Running a VPN over Direct Connect adds the encryption (4, 6, Say and Screen) | supported | https://docs.aws.amazon.com/vpn/latest/s2svpn/private-ip-dx.html | "you can deploy IPsec VPN over Direct Connect, encrypting traffic between your on-premises network and AWS" |
| 16 | A Direct Connect link can fail (4, Say and Screen) | supported | https://docs.aws.amazon.com/wellarchitected/latest/framework/rel02-bp02.html | "High resilience, at 99.9 percent, uses two connections to two Direct Connect locations, which still protects against a fiber cut or device failure. A single connection protects against neither failure." |
| 17 | A Site-to-Site VPN over the internet can be the backup (4, Say and Screen) | supported | https://docs.aws.amazon.com/prescriptive-guidance/latest/saas-network-access-options/options-onprem.html | "An AWS Site-to-Site VPN connection over the internet might also serve as a lower-cost backup path for an Direct Connect connection." |
| 18 | When the link fails, orders take the backup VPN path (4, Screen) | supported | https://docs.aws.amazon.com/reference-architecture-diagrams/latest/hybrid-connectivity-transit-gateway/hybrid-dx-primary-vpn-backup.html | "In the event of an AWS Direct Connect failure: Traffic from the office branch destined to the **spoke VPC B** is forwarded to the Transit Gateway through the AWS Site-to-Site VPN connection." This needs the VPN to be set up already. |
| 19 | A Site-to-Site VPN is cheap to start (5, Say and Screen) | supported | https://docs.aws.amazon.com/wellarchitected/latest/framework/rel02-bp02.html and https://aws.amazon.com/vpn/pricing/ | The VPN "runs over the public internet, costs less, and provisions faster" / "For the US East (Ohio) Region, the fee is $0.05 per hour." |
| 20 | Direct Connect costs more up front (5, Say and Screen) | unverifiable | https://aws.amazon.com/directconnect/pricing/ and same PDF as row 6 (page 16) | AWS itself charges nothing up front: "There are no setup charges, and you may cancel at any time." There are outside costs ("there will be a service provider or APN Direct Connect partner costs involved"), but no page found says they're paid up front. |
| 21 | Sending data out of AWS usually costs less per gigabyte over Direct Connect than over a VPN on the internet (5, Say and Screen) | supported | same PDF as row 6 (page 17), https://aws.amazon.com/directconnect/pricing/ and https://aws.amazon.com/vpn/pricing/ | "all data transferred over your dedicated connection is charged at the reduced AWS Direct Connect data transfer rate, rather than internet data transfer rates". Current prices agree: $0.02 per GB from US Regions to US locations, against "$0.09 per GB" in the VPN page's Ohio example. See Judgments for "usually". |
| 22 | So Direct Connect can pay off when you move a lot (5, Say and Screen) | supported | same PDF as row 6 (pages 17 and 18) | "calculate a breakeven point where AWS Direct Connect becomes less expensive than using the internet." / "If the volume of data means that AWS Direct Connect is less expensive, and you require permanent connectivity, AWS Direct Connect is the optimal connectivity choice." True, but "move a lot" hides which direction counts. See Optional changes. |
| 23 | Need it soon, or on a budget: pick Site-to-Site VPN (6, Say and Screen) | supported | https://docs.aws.amazon.com/wellarchitected/latest/hybrid-networking-lens/cost-effective-resources.html, and row 8 for "soon" | "For non-critical or development workloads, internet-based VPN connections offer flexibility and lower costs" |
| 24 | Need steady performance, or moving lots of data: pick Direct Connect (6, Say and Screen) | supported | same PDF as row 6 (pages 15 and 17) and https://aws.amazon.com/directconnect/faqs/ | "When predictable latency and throughput are required, AWS Direct Connect is the recommended choice" / "If you have bandwidth-heavy workloads that you wish to run on AWS, AWS Direct Connect can reduce your network costs into and out of AWS in two ways." The FAQ recommends a VPN for "low to modest bandwidth requirements". |
| 25 | Need steady and encrypted: run the VPN over Direct Connect (6, Say and Screen) | supported | https://docs.aws.amazon.com/directconnect/latest/UserGuide/encryption-in-transit.html | "This combination provides an IPsec-encrypted private connection that also reduces network costs, increases bandwidth throughput, and provides a more consistent network experience than internet-based VPN connections." |

## Required fixes
- Claim 20 can't be verified: AWS has no setup charge for Direct Connect, so "costs more up front" could
  teach that there is one. What the pages do support is higher fixed costs: port hours are billed "Even
  when no data is passing through the port" ($0.30 an hour for a 1 Gbps dedicated port, against $0.05
  for the VPN), plus the provider or partner's charges.
  - Suggested Say: "Direct Connect usually has higher fixed costs."
  - Suggested Screen: "Usually higher fixed costs".
  - Keep "usually": the smallest hosted port is $0.03 an hour before the partner's charges.

## Judgments
- **"Weeks or months" (claim 13):** fine because the script says "can". The only official page found
  with those words is the 2023 Hybrid Connectivity whitepaper, which AWS has archived. Its web pages
  now redirect to the Direct Connect guide, so use the PDF link. It also says a link can take hours to
  days when the equipment or partner port is already in place. Don't let an edit turn "can take" into
  "takes".
- **"Quick to set up" (claim 8):** fine. AWS says "minutes" for configuring the connection, but the
  archived whitepaper gives "Hours to days" overall, and you need a compatible device at the office.
  Keep "quick" and don't add a number.
- **"To fix that, run a VPN over Direct Connect" (claim 15):** fine as a fix, but it isn't the only one.
  MACsec on supported connections and encryption in the app also work. The script doesn't say "only".
- **"One is encrypted. The other is private." (claims 1 to 3):** fine. Here "private" means the path
  skips the public internet. AWS does sometimes call the VPN tunnel "private" too, but the script never
  says it isn't.
- **AWS Interconnect - last mile:** a newer partner service that attaches to a Direct Connect gateway.
  It turns on MACsec by default between AWS and the partner. It's a separate product, so "by default,
  Direct Connect doesn't encrypt" still matches the current Direct Connect guide.
- **"Usually costs less per gigabyte" (claim 21):** keep "usually". The rate depends on the Region and
  the Direct Connect location, and some long routes cost more than $0.09 (US to the Middle East is
  $0.11). The newer flat-rate plan has no per-GB charge for the Regions it covers, which still fits.
- **"Moving lots of data" in the recap (claim 24):** fine without "out of AWS". It's about picking a
  link for heavy traffic, which AWS recommends in both directions, not only about the per-GB price.
- **Whitepaper as a cost source (claims 21, 22, 24):** it's archived, so its reduced rate was checked
  against the current pricing pages. The breakeven advice doesn't depend on a price.

## Optional changes
Accurate as written, but this would prevent a wrong takeaway.
- Claim 22: data into AWS is free either way ("Data ingress to AWS is free"), so the per-GB saving
  comes only from data sent out. The video's own example sends orders in, so "move a lot" could be
  heard as either direction. Suggested Say: "So it can pay off when you send a lot out." Suggested
  Screen: "Can pay off if you send a lot out".

## Notes for the diagrams
- Segment 2: the encrypted tunnel runs the whole way from the office, through the internet, to the VPC.
  Don't put the note where it seems to cover only one half, and don't show the order being decrypted at
  the internet box. One line is fine, but don't label it "one tunnel": each connection has two.
- Segments 3 and 4: keep the Direct Connect location between the office and the VPC, and outside the
  VPC. Never draw a line from the office straight to the VPC, and show no internet box in segment 3.
- Segment 3: don't make the order move faster than in segment 2. The claim is steadier, not faster.
- Segment 4: "Not encrypted by default" must be gone before the second order moves. Don't show anyone
  reading the first order: the claim is only that the link doesn't encrypt it.
- Segment 4: the "VPN over Direct Connect" note must leave when the link fails, because that VPN uses
  the failed link. The backup is a separate VPN over the internet.
- Segment 4: no order may cross the broken link, or reach the VPC through the Direct Connect location,
  after "fails". The backup path must not touch the Direct Connect location. Its orders are encrypted,
  so no "Not encrypted" note may be on screen then.
- Segment 4: the backup path is drawn only when the voice mentions it, which can look as if it was
  built after the failure. Don't add text saying so, or saying that Direct Connect includes it.
