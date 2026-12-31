---
topic: What is a VPC?
target_seconds: 85
---

## 1 hook-title
**Screen:** What is a VPC? | And what does /16 mean?
**Say:** What is a V P C? And what does slash sixteen mean?

## 2 diagram
**Screen:** VPC: your private network | A VPC box appears, with a note reading Your private network, then a note reading One Region. A web server (app icon) and a database (database icon) appear below it, each joined to the VPC by a line. When the IP address is mentioned, a note reading Needs an IP address appears by the two of them.
**Say:** Your V P C is your own private network in A W S, separate from other customers. It sits in one Region. Say your shop has a web server and a database. Both go inside, and each needs an I P address.

## 3 diagram
**Screen:** CIDR block: a range of addresses | Four boxes in a row, one per number, read 10, 0, 0, 0, with /16 beside them. A note reads IPv4: 4 numbers, 8 bits each. The first two boxes are marked Fixed, then the last two are marked Free, then a note reads 65,536 addresses. Those give way to a second row reading 10, 0, 1, 0 with /24. The first three boxes are marked Fixed and the last one Free, then a note reads 256 addresses. Last note: Bigger number, smaller range.
**Say:** Those addresses come from a range, called a cider block. Take ten dot zero dot zero dot zero, slash sixteen. An I P version four address is four numbers, eight bits each. Slash sixteen means the first sixteen bits are fixed. That's the first two numbers. The last two are free, which gives you 65,536 addresses. Now take ten dot zero dot one dot zero, slash twenty four. Twenty four bits is three numbers, so only the last one is free. That's just 256 addresses. The more you fix, the fewer are left. So a bigger slash number means a smaller range.

## 4 diagram
**Screen:** Subnets: slices of the range | Two subnet boxes appear, one labelled 10.0.1.0/24, Zone A, holding the web server, and one labelled 10.0.2.0/24, Zone B, holding the database. A route table (routes icon) appears between them, joined to both, with a note reading Local route: whole VPC. A message goes from the web server's subnet, by way of the route table, to the database's subnet. A note reading If security rules allow appears as it arrives.
**Say:** A subnet takes a slice of that range, in one Availability Zone. Put the web server in ten dot zero dot one, Zone A, and the database in ten dot zero dot two, Zone B. Route tables decide where traffic leaving a subnet goes. Their local route covers the whole V P C, so the web server can reach the database, if your security rules allow it.

## 5 recap
**Screen:** What is a VPC? | Your own private network in AWS → VPC | Its range of IP addresses → CIDR block | A slice of that range, in one zone → Subnet
**Say:** [pause 0.4] So, what is a V P C? When you need your own private network in A W S, that's a V P C. When you choose its range of I P addresses, that's the cider block. And when you want a slice of that range in one zone, that's a subnet. [pause 0.35] Follow for more A W S.
