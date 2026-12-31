# Fact-check: What is a VPC?

Checked 2026-12-31 against the official pages linked below. The docs.aws.amazon.com pages were opened
in full. For https://aws.amazon.com/what-is/cidr/ the fetch tool returned only exact sentences, not
the whole page. "Screen" marks on-screen text or what a diagram shows; everything else is narration.
The address arithmetic is for IPv4, as the script says.

| # | Claim (segment) | Verdict | Source | Evidence |
|---|---|---|---|---|
| 1 | A VPC is your own private network in AWS (2, 5, Say and Screen) | supported | https://docs.aws.amazon.com/vpc/latest/userguide/how-it-works.html | "A *virtual private cloud* (VPC) is a virtual network dedicated to your AWS account." See Judgments on "private". |
| 2 | It's separate from other customers (2) | supported | same page as 1 | "It is logically isolated from other virtual networks in the AWS Cloud." See Judgments. |
| 3 | A VPC sits in one Region (2, Say and Screen) | supported | https://docs.aws.amazon.com/vpc/latest/userguide/vpc-subnet-basics.html | "A VPC spans all of the Availability Zones in a Region." |
| 4 | A web server and a database both go inside the VPC (2, Say and Screen) | supported | https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_VPC.WorkingWithRDSInstanceinaVPC.html | "Amazon VPC makes it possible for you to launch AWS resources, such as an Amazon RDS DB instance or Amazon EC2 instance, into a VPC." |
| 5 | Each needs an IP address (2, Say and Screen) | supported | https://docs.aws.amazon.com/vpc/latest/userguide/vpc-ip-addressing.html and the page in row 4 | "IP addresses enable resources in your VPC to communicate with each other" / "When you launch an instance into a VPC, a primary private IP address from the IPv4 address range of the subnet is assigned" / "Each DB instance has a private IP address for communication in the VPC." |
| 6 | Those addresses come from a range called a CIDR block (3, 5, Say and Screen) | supported | the page in row 4 | "When you create a VPC, you must specify a range of IPv4 addresses for the VPC in the form of a CIDR block, such as `10.0.0.0/16`." |
| 7 | 10.0.0.0/16 is a block you can use for a VPC (1, 3, Say and Screen) | supported | https://docs.aws.amazon.com/vpc/latest/userguide/vpc-cidr-blocks.html | "The allowed block size is between a `/16` netmask (65,536 IP addresses) and `/28` netmask (16 IP addresses)." The page lists 10.0.0.0/16 as an example block. |
| 8 | An IPv4 address is four numbers, eight bits each (3, Say and Screen) | supported | https://aws.amazon.com/what-is/cidr/ | "An IPv4 address consists of 32 bits." / "Each string of numbers separated by the period consists of 8 bits, represented as 0 to 255." |
| 9 | /16 means the first sixteen bits are fixed (3) | supported | same page as 8 | "A CIDR IP address appends a suffix value stating the number of network address prefix bits to a normal IP address." / "A CIDR block is a collection of IP addresses that share the same network prefix and number of bits." Shared by every address in the block is what "fixed" means here. |
| 10 | In 10.0.0.0/16 the first two numbers are fixed and the last two are free (3, Say and Screen) | supported | https://docs.aws.amazon.com/vpc/latest/userguide/vpc-ip-addressing.html | "10.0.0.0/16 represents 65,536 IPv4 addresses from 10.0.0.0 to 10.0.255.255." Only the last two numbers change. |
| 11 | A /16 gives you 65,536 addresses (3, Say and Screen) | supported | same page as 10 | Quoted in row 10. Arithmetic below. |
| 12 | In 10.0.1.0/24 the first three numbers are fixed and only the last is free (3, Say and Screen) | supported | https://aws.amazon.com/what-is/cidr/ | "For example, 192.0.2.0/24 is an IPv4 CIDR address where the first 24 bits, or 192.0.2.0, are the network address." Same split, different address. |
| 13 | A /24 is 256 addresses (3, Say and Screen) | supported | https://docs.aws.amazon.com/vpc/latest/userguide/subnet-sizing.html | "if you create a VPC with CIDR block `10.0.0.0/24`, it supports 256 IP addresses." Not all are usable; see Judgments. |
| 14 | The more you fix, the fewer are left; a bigger slash number means a smaller range (3, Say and Screen) | supported | https://aws.amazon.com/what-is/cidr/ and the page in row 7 | "A large block consists of more IP addresses and a small suffix." Row 7's quote shows the same: /16 is 65,536 addresses, /28 is 16. |
| 15 | A subnet takes a slice of the VPC's range (4, 5, Say and Screen) | supported | https://docs.aws.amazon.com/vpc/latest/userguide/subnet-sizing.html | "The CIDR block of a subnet can be the same as the CIDR block for the VPC (to create a single subnet in the VPC), or a subset of the CIDR block for the VPC (to create multiple subnets in the VPC)." |
| 16 | A subnet is in one Availability Zone (4, 5, Say and Screen) | supported | https://docs.aws.amazon.com/vpc/latest/userguide/configure-subnets.html | "Each subnet must reside entirely within one Availability Zone and cannot span zones." |
| 17 | 10.0.1.0/24 and 10.0.2.0/24 can both be subnets of 10.0.0.0/16 (4, Say and Screen) | supported | https://docs.aws.amazon.com/vpc/latest/userguide/subnet-sizing.html | "If you create more than one subnet in a VPC, the CIDR blocks of the subnets cannot overlap." Both fit and don't overlap; arithmetic below. |
| 18 | The web server can be in Zone A and the database in Zone B (4, Say and Screen) | supported | https://docs.aws.amazon.com/vpc/latest/userguide/vpc-subnet-basics.html and the page in row 4 | "you can add one or more subnets in each Availability Zone." / "The DB instance uses the Availability Zone that contains the subnet." |
| 19 | Route tables decide where traffic leaving a subnet goes (4) | supported | https://docs.aws.amazon.com/vpc/latest/userguide/configure-subnets.html | "Each subnet must be associated with a route table, which specifies the allowed routes for outbound traffic leaving the subnet." |
| 20 | One route table can serve both subnets (4, Screen) | supported | https://docs.aws.amazon.com/vpc/latest/userguide/subnet-route-tables.html | "you can associate multiple subnets with the same subnet route table." |
| 21 | Route tables have a local route (4, Say and Screen) | supported | same page as 20 | "Every route table contains a local route for communication within the VPC. This route is added by default to all route tables." |
| 22 | The local route covers the whole VPC (4, Say and Screen) | supported | same page as 20 | "IPv4 traffic to be routed within the VPC (10.0.0.0/16) is covered by the Local route." |
| 23 | So the web server can reach the database in the other subnet; the message goes by way of the route table (4, Say and Screen) | supported | same page as 20 | "Your VPC has an implicit router, and you use route tables to control where network traffic is directed." With row 22, traffic from 10.0.1.0/24 to 10.0.2.0/24 matches the local route. The Screen version is a simplification; see Notes. |
| 24 | Only if your security rules allow it (4, Say and Screen) | supported | https://docs.aws.amazon.com/vpc/latest/userguide/vpc-security-groups.html and https://docs.aws.amazon.com/vpc/latest/userguide/configure-subnets.html | "The only traffic that reaches the instance is the traffic allowed by the security group rules." / "*Network ACLs* allow or deny inbound and outbound traffic at the subnet level." |

## Required fixes
None.

## Arithmetic, redone independently
- Each number has 8 bits, so 2^8 = 256 values (0 to 255). Four numbers make 32 bits.
- `/16`: two numbers are free, so 256 x 256 = 65,536. Range `10.0.0.0` to `10.0.255.255`.
- `/24`: one number is free, so 256. Range `10.0.1.0` to `10.0.1.255`.
- `10.0.2.0/24` is `10.0.2.0` to `10.0.2.255`. The third numbers, 1 and 2, are both within 0 to 255, so
  both subnets are inside the `/16`. They differ, so the subnets don't overlap.

## Judgments
- **"Separate from other customers" (claim 2):** holds up. AWS's "logically isolated" is about virtual
  networks, not physical hardware, so don't strengthen it to "physically separate" or "your own
  hardware". Subnets can be shared with other AWS accounts, but only ones that "belong to the same
  organization from AWS Organizations", and only if the owner chooses to
  (https://docs.aws.amazon.com/vpc/latest/userguide/vpc-sharing.html).
- **"Private network" (claim 1):** fine as worded, because the next words say what it's private from.
  It doesn't mean closed to the internet: a default VPC has "an attached internet gateway, a route in
  the main route table that sends all traffic to the internet gateway" (the page in row 1). Don't trim
  "separate from other customers", and don't add "nobody can get in".
- **Whole numbers and the slash (claims 9, 10, 12):** nothing implies that it always works out to whole
  numbers. "Fixed bits" is the general rule, and "the first two numbers" and "three numbers" each
  describe one example. Keep the bits step. Cutting it to "slash sixteen fixes two numbers" would
  leave a `/20`, which splits the third number, looking impossible.
- **"256 addresses" (claim 13):** correct as the size of the range. AWS reserves five in every subnet:
  "The first four IP addresses and the last IP address in each subnet CIDR block are not available for
  your use" (the page in row 13). That leaves 251, so never change it to "256 servers" or "256 usable".
- **"Covers the whole VPC" (claims 22, 23):** true by default. A local route's target can be replaced,
  and a more specific route can send traffic for one subnet elsewhere, but both are deliberate changes
  a student wouldn't normally meet. If a VPC has several CIDR blocks, each gets its own local route.
- **"If your security rules allow it" (claim 24):** needed, don't trim it. A route isn't permission.
  "Security rules" covers both security groups and network ACLs.
- **Slash sizes (claim 7):** `/16` is the largest IPv4 block a VPC can have. The script never says any
  number works, so that's fine. Secondary networks allow `/12` to `/28`, but they're a separate feature
  for specialized instances, not VPCs
  (https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/secondary-networks.html).

## Notes for the diagrams
- **Segment 2:** don't put a lock or an internet "blocked" sign by the VPC: "private" doesn't mean cut
  off from the internet. Keep One Region with the VPC, not with the server or database.
- **Segment 2, lines:** the lines mean "inside the VPC", not traffic. Don't send messages along them.
- **Segment 3, boxes:** Fixed goes on whole boxes only because these are `/16` and `/24`. Don't add
  text such as "each box = one slash step", or a `/20` or any other size.
- **Segment 3, notes:** clear the 65,536 note, `/16` and its Fixed and Free marks with the first row, so
  they never appear beside `10.0.1.0`. Free means the number can vary, not that it costs nothing.
- **Segment 3, counts:** write "addresses", never "servers" or "usable".
- **Segment 4, subnets:** each subnet belongs wholly to one zone. Don't label a zone as if it could hold
  only one subnet, and don't draw the VPC as belonging to a single zone.
- **Segment 4, route table:** it's a set of rules, not a device; the VPC's built-in router uses it to
  move traffic. Passing the message through it is an acceptable simplification. Don't label it
  "router", "gateway" or "firewall", and don't put it inside either subnet.
- **Segment 4, security note:** place it by the database's subnet, not the route table, which doesn't
  allow or block by security rules. Don't show the route table approving the message.
- **Segment 4, database:** keep the plain "Database" label. An RDS database needs a subnet group with
  subnets in at least two zones, so an "RDS" label on this one-subnet picture would look like a full setup.
