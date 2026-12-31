# What is a VPC?

**Question:** What is a VPC in AWS, and what is a CIDR block?
**Takeaway:** A VPC is your own private network in AWS. A CIDR block is the range of IP addresses it can
use, and the bigger the number after the slash, the smaller the range.
**Why it's searched:** Creating a VPC normally means choosing something like `10.0.0.0/16`, and beginners
don't know what that means. The slash number then seems to run backwards. AWS Builder Center and DEV
Community both carry several beginner guides on VPCs, some of them on VPC and CIDR together.
**Points:**
- VPC: your own private network, in one AWS Region. Resources such as servers and databases go inside it.
- CIDR block: a range of IP addresses, written as a start address and a slash number. The number says how
  many of the 32 bits are fixed. `10.0.0.0/16` fixes the first two numbers, leaving 65,536 addresses.
  `10.0.1.0/24` fixes the first three, leaving 256. Bigger number, smaller range.
- Subnets: each takes a slice of the VPC's range and sits in one Availability Zone. Route tables decide
  where traffic leaving a subnet goes.

**Scene outline:**
- hook-title: What is a VPC? | And what does /16 mean?
- diagram: the VPC. A VPC appears in a Region, then a web server and a database join it. A note reads
  Your private network. Keep this one short.
- diagram: the CIDR block. `10.0.0.0/16` appears. The first two numbers are marked fixed and the last two
  free, with a note reading 65,536 addresses. Then `10.0.1.0/24`: three fixed, one free, 256 addresses.
  Last note: Bigger number, smaller range. This is the core scene, so give it the most time.
- diagram: subnets and routes. The `10.0.0.0/16` VPC splits into `10.0.1.0/24` in Zone A and `10.0.2.0/24`
  in Zone B. A route table joins them, and a message goes from one subnet to the other.
- recap: title "What is a VPC?" | Your private network in AWS → VPC | Its range of IP addresses → CIDR
  block | A slice of that range, in one zone → Subnet. Spoken as full sentences that ask the question
  again and answer it.

If the script runs past 95 seconds, cut the route table message first, then the first diagram, by folding it into the hook. Never cut the CIDR scene.

**For the script and visuals:**
- Say "cider" for CIDR, spelled so the voice gets it right, and "slash sixteen". Say what it's for before
  what it stands for (Classless Inter-Domain Routing), or leave the full name out.
- Say "the first two numbers are fixed" rather than doing binary aloud. One line covers the link: each of
  the four numbers is 8 bits, so 16 bits is two numbers.
- The template has no outline that can enclose other nodes. Show "inside the VPC" with lines from a VPC
  box to its parts, not by asking for a nested frame.
- For the addresses, use one box per number, with notes for fixed and free.
- Icons: `routes` for the route table, `app` for the web server, `database` for the database. Don't use
  `gateway`, which means an internet gateway in video 006.

**Arithmetic, worked by hand:** an IPv4 address has 32 bits.
- /16 leaves 32 - 16 = 16 free bits: 2^16 = 65,536 addresses, `10.0.0.0` to `10.0.255.255`.
- /24 leaves 32 - 24 = 8 free bits: 2^8 = 256 addresses, `10.0.1.0` to `10.0.1.255`.
- `10.0.1.0/24` and `10.0.2.0/24` both fall inside `10.0.0.0/16` and don't overlap.

**Accuracy risks:**
Checked on 2026-12-31 from search extracts of the AWS pages linked below, not the full pages. Points
marked "not looked up" come from general knowledge. The fact-checker should open each page and quote it.
- Allowed sizes: an IPv4 block for a VPC is /16 (65,536 addresses) to /28 (16). Don't suggest any slash
  number works. AWS's newer "secondary networks" allow other sizes and are a different feature. Source:
  https://docs.aws.amazon.com/vpc/latest/userguide/vpc-cidr-blocks.html
- "256 addresses" isn't 256 usable ones. AWS reserves the first four and the last address in every subnet,
  so a /24 leaves 251. Say "256 addresses", never "256 servers". Source:
  https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateSubnet.html
- "The number after the slash fixes whole numbers": only true for /8, /16 and /24. A /20 splits the third
  number. Keep it to the two examples and don't state it as a rule.
- Availability Zones: a subnet sits in one zone, but a zone can hold many subnets, and the VPC spans the
  Region's zones. Don't say "one subnet per zone". Source:
  https://docs.aws.amazon.com/vpc/latest/userguide/how-it-works.html
- Route tables: every subnet uses one, falling back to the VPC's main route table, and several subnets can
  share one. The built-in local route covers traffic inside the VPC. Routing isn't permission: security
  groups and network ACLs still apply. Source:
  https://docs.aws.amazon.com/vpc/latest/userguide/RouteTables.html
- "Private network": means isolated from other customers' networks, not automatically cut off from the
  internet. A default VPC's main route table has a route to an internet gateway. Don't say "nothing can
  get in". Source: https://docs.aws.amazon.com/vpc/latest/userguide/default-vpc-components.html
- "Everything in AWS runs in your VPC": wrong. S3, for example, sits outside it (not looked up). Say
  "resources such as servers and databases".
- IPv4 only: a VPC can also have IPv6 blocks, which have different sizes. The 32-bit explanation is IPv4,
  so say "I P version four" once, or put it on screen.

Left for later videos: public vs private subnets, security groups vs network ACLs, how to size subnets and
the five reserved addresses, overlapping ranges and VPC peering, resizing and
secondary CIDR blocks, default vs custom VPC, IPv6 in a VPC. Transit gateway
vs VPC peering is already on the ideas list, and internet gateway vs NAT gateway is video 006.
