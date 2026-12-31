---
topic: Internet gateway vs NAT gateway
target_seconds: 75
---

## 1 hook-title
**Screen:** Internet gateway vs NAT gateway | Two-way door, or outbound only?
**Say:** Internet gateway, or NAT gateway? One is a two-way door. The other only lets private servers reach out.

## 2 diagram
**Screen:** Internet gateway: both ways | Three boxes. A box labelled Web server, using the app icon, sits inside an outline labelled Public subnet, inside a larger outline labelled VPC. A box labelled Internet gateway, using the gateway icon, sits on the VPC's edge, outside the subnet. A box labelled Internet, text only, is outside the VPC. A short note on the line from the subnet to the gateway reads Route when the route table is mentioned, and a Public IP note appears by the server when it's named. A request moves from the web server through the internet gateway to the internet. Then a visitor's request moves from the internet through the internet gateway to the web server. A note reading If security rules allow appears as that request arrives.
**Say:** An internet gateway attaches to your V P C. A subnet is public when its route table points to that gateway. Say a web server there has a public I P. Its request goes out through the internet gateway. A visitor's request can come in the same way, if your security rules allow it.

## 3 diagram
**Screen:** NAT gateway: private servers out | Four boxes. A box labelled Order server, using the app icon, sits inside an outline labelled Private subnet. A box labelled NAT gateway, text only with no icon, sits inside an outline labelled Public subnet. The Internet gateway box, using the gateway icon, sits on the VPC's edge, outside both subnets. The Internet box is outside the VPC. A request moves from the order server to the NAT gateway, then through the internet gateway to the internet. The reply then returns by the same path, through the internet gateway and the NAT gateway, all the way to the order server. Last, a new connection from the internet passes the internet gateway and is stopped at the NAT gateway. It never reaches the order server. It must look different from the reply, with a note reading New connection.
**Say:** Now an order server in a private subnet needs to download updates. It uses a public NAT gateway. In the standard setup, that sits in the public subnet. The request goes to the NAT gateway, then out through the internet gateway. So you need both. The reply comes back the same way. But the internet can't start a connection to that server through the NAT gateway.

## 4 side-by-side
**Screen:** Internet gateway; Reached directly from the internet; Needs a public IP; No charge for the gateway itself | NAT gateway; Private servers reach out; Keep the internet gateway; Pay per hour and per GB
**Say:** Which one? If a server must be reached directly from the internet, use an internet gateway and a public I P. There's no charge for the gateway itself. If a private server only needs to reach out, add a NAT gateway, and keep the internet gateway. You pay for the NAT gateway by the hour and the gigabyte.

## 5 recap
**Screen:** Internet gateway: both ways | NAT gateway: private servers start connections out | Private servers going out: use both
**Say:** [pause 0.4] Let's recap. [pause 0.5] Internet gateway? Traffic goes both ways. [pause 0.35] NAT gateway? Private servers start connections out. [pause 0.35] Private servers going out to the internet? Use both. [pause 0.35] Follow for more A W S.
