# Site-to-Site VPN vs Direct Connect

**Question:** AWS Site-to-Site VPN vs Direct Connect: what's the difference, and which one should I use?
**Takeaway:** Site-to-Site VPN is an encrypted tunnel over the internet that you can set up fast.
Direct Connect is a private physical link with steadier performance that usually takes much longer to
get, and private doesn't mean encrypted.
**Why it's searched:** Both connect an office or data center to AWS, so students have to choose on
setup time, performance and encryption. The usual mistake is assuming the private link is also the
encrypted one. AWS publishes its own comparison page for the two, and several networking vendors have
written one too.
**Points:**
- The shared job: connect your office or data center network to your VPC. (Client VPN, for individual
  people's devices, is a different thing: one clause at most.)
- Site-to-Site VPN: encrypted IPsec tunnels over the internet you already have. Quick to set up, but
  performance varies with the internet.
- Direct Connect: a private physical link that skips the public internet. Steadier performance and
  higher bandwidth options, but a new physical link can take weeks or months.
- The trap: private isn't encrypted. Direct Connect doesn't encrypt your traffic by default.
- Cost: a VPN is cheap to start. Direct Connect usually has higher fixed costs, but data out usually
  costs less per GB, so it can pay off if you send a lot out.
- Better together: a VPN as the cheaper backup for Direct Connect, or a VPN running over Direct Connect
  to add encryption.

**Scene outline:**
- hook-title: Site-to-Site VPN vs Direct Connect: one is private, one is encrypted. Which is which?
- diagram: Site-to-Site VPN. An office connects through the internet to a VPC. A message crosses the
  tunnel, with a note that it's encrypted.
- diagram: Direct Connect. The office connects through a Direct Connect location to the VPC, with no
  internet box. A message crosses, with a "private, not encrypted" note. Then the link goes down and
  the message takes a VPN path as backup.
- side-by-side: cost. Site-to-Site VPN: cheap to start | Direct Connect: usually higher fixed costs,
  usually less per GB sent out, can pay off if you send a lot out
- recap: soon or on a budget = VPN, steady or lots of data = Direct Connect, steady and encrypted = VPN
  over Direct Connect

If the script runs long, show the backup in the diagram and give VPN over Direct Connect one sentence.

**Icons:** `building` fits the office or data center, and `app` fits a server in the VPC. There is no
lock, cloud, internet or cable icon, so label the internet and the Direct Connect location with text,
and show encryption with a note. Recap icons are only for queues and topics, so use plain strings.

**Accuracy risks:**
Checked on 2026-12-30 from search extracts of the AWS pages below, not the full pages, except where a
risk is marked "not looked up". The fact-checker should open each page and quote it.
- "Direct Connect isn't encrypted": say "by default". MACsec is an option on some dedicated
  connections (10, 100 and 400 Gbps at select locations), and covers only the hop between your router
  and the AWS device. Leave MACsec out of the narration. Sources:
  https://docs.aws.amazon.com/whitepapers/latest/hybrid-connectivity/security.html and
  https://aws.amazon.com/blogs/networking-and-content-delivery/implementing-encryption-in-transit-across-connectivity-patterns-with-vpc-encryption-controls/
- "Not encrypted" heard as "anyone can read it": too strong. Applications can still encrypt their own
  traffic, such as with HTTPS. The claim is only that the link doesn't do it for you.
- Direct Connect setup time: "weeks or months" isn't always true. The Hybrid Connectivity whitepaper,
  which is a few years old, gives several weeks to a few months when a provider installs equipment,
  but hours to days for a hosted connection on a partner's existing port. AWS's own port review takes
  up to 72 business hours, which isn't the total time. Say "can take weeks or months". Sources:
  https://docs.aws.amazon.com/pdfs/whitepapers/latest/hybrid-connectivity/hybrid-connectivity.pdf and
  https://docs.aws.amazon.com/directconnect/latest/UserGuide/Colocation.html
- VPN setup time: no AWS figure was found for "minutes" or "hours". It also needs a compatible device
  configured on your side. Say "fast" or "quick" unless the fact-checker finds a figure.
- "A VPN tunnel is limited to 1.25 Gbps": outdated as a flat limit. AWS announced 5 Gbps tunnels in
  November 2025, only for VPNs attached to a transit gateway or Cloud WAN and not in every Region. The
  standard tunnel is still up to 1.25 Gbps. Leave numbers out. Sources:
  https://docs.aws.amazon.com/vpn/latest/s2svpn/vpn-limits.html and
  https://aws.amazon.com/about-aws/whats-new/2025/11/aws-site-to-site-vpn-5-gbps-bandwidth-tunnels/
- "Direct Connect is faster": not always. Hosted connections come in small sizes too, and a small one
  can be slower than a VPN. Say "steadier" or "more consistent", and "higher bandwidth options".
  Source for the sizes (not looked up): https://aws.amazon.com/directconnect/faqs/
- "Guaranteed" or "never goes down": wrong. A single Direct Connect link can fail, which is why it
  needs a backup. The FAQ recommends a second connection for redundancy.
- VPN as backup: the FAQ says VPC traffic fails over to a configured backup VPN automatically. That
  depends on both being set up, and the VPN may carry less traffic. Don't imply Direct Connect
  includes a backup, or that a VPN matches a second Direct Connect link.
- VPN over Direct Connect: AWS documents it as a way to encrypt the traffic. In that setup the VPN
  isn't crossing the public internet, so say "usually over the internet" somewhere, or make the
  exception clear. Sources:
  https://docs.aws.amazon.com/whitepapers/latest/aws-vpc-connectivity-options/aws-direct-connect-site-to-site-vpn.html and
  https://aws.amazon.com/blogs/networking-and-content-delivery/introducing-aws-site-to-site-vpn-private-ip-vpns/
- Drawing one tunnel: each VPN connection has two tunnels. One line on screen is fine, but don't say
  "a single tunnel".
- Cost: a VPN is billed per connection-hour and Direct Connect per port-hour, both usually with data
  transfer out on top. Direct Connect also has a flat-rate option with no per-GB charge, and partner or
  circuit costs come from other companies. Leave out dollar amounts. "Cheaper to start with" is safer
  than "cheaper", because the total depends on how much data you send out. Sources:
  https://aws.amazon.com/vpn/pricing/, https://aws.amazon.com/directconnect/pricing/ and
  https://aws.amazon.com/directconnect/pricing/flat-rate/
- "Direct Connect runs a cable from your office straight to AWS": misleading. The link meets AWS at a
  Direct Connect location, often through a partner. Keep that box in the diagram.
- "VPN" on its own: say "Site-to-Site VPN" the first time, so it isn't confused with Client VPN.

Left for later videos: Site-to-Site VPN vs Client VPN, Direct Connect virtual interfaces, Direct
Connect gateway vs transit gateway, dedicated vs hosted connections, BGP routing, MACsec, Accelerated
VPN.
