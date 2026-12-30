---
topic: Site-to-Site VPN vs Direct Connect
target_seconds: 75
---

## 1 hook-title
**Screen:** Site-to-Site VPN vs Direct Connect | One is encrypted. The other is private.
**Say:** Site-to-Site V P N, or Direct Connect? One is encrypted. The other is private. Those aren't the same thing.

## 2 diagram
**Screen:** Site-to-Site VPN: over the internet | A box labelled Office, using the building icon, connects through a box labelled Internet to a box labelled VPC, using the app icon. An order leaves the office, crosses the internet and arrives in the VPC, looking the same the whole way: nothing suggests it's decrypted at the internet box. When the voice says it, a note reads Encrypted tunnel, placed so it covers the whole path from office to VPC, not just one half. At "quick to set up", a note reads Quick to set up. At "varies", a note by the internet box reads Speed varies.
**Say:** Both connect your office network to your V P C. Say an office app saves orders to a database in A W S. A Site-to-Site V P N usually runs over the internet you already have. It sends each order through an encrypted tunnel. It's quick to set up. But internet performance varies, so your speed does too.

## 3 diagram
**Screen:** Direct Connect: a private link | The same Office and VPC boxes, with a box labelled Direct Connect location between them, outside the VPC. There is no internet box, and no line straight from the office to the VPC. An order moves from the office to the Direct Connect location, then on to the VPC, no faster than the order in segment 2. A note reads Steadier performance when the voice says it. At "weeks or months", a note reads Can take weeks or months.
**Say:** Direct Connect skips the public internet. Your office links to a Direct Connect location, and from there into A W S. That private link gives steadier performance. But a new one can take weeks or months.

## 4 diagram
**Screen:** Private doesn't mean encrypted | The Office, Direct Connect location and VPC boxes again, with the location outside the VPC. At "doesn't encrypt", an order crosses with a note reading Not encrypted by default. Nobody is shown reading it. At "over Direct Connect", that note leaves first, a note reading VPN over Direct Connect replaces it, and then a second order crosses the same link. At "fails", the line between the office and the Direct Connect location disappears, and the VPN over Direct Connect note leaves with it. No order crosses the broken link or passes through the Direct Connect location after that. At "over the internet", a separate path appears from the office through a box labelled Internet to the VPC, without touching the Direct Connect location. A note there reads Backup VPN, and a third order takes that path. No text says the backup was built after the failure, or that it comes with Direct Connect.
**Say:** [pause 0.4] [take 10] Here's the trap. [pause 0.6] Private doesn't mean encrypted. [pause 0.7] By default, Direct Connect doesn't encrypt those orders. One fix? Run a V P N over Direct Connect. And if the link fails? A Site-to-Site V P N over the internet can be your backup, if you've set one up.

## 5 side-by-side
**Screen:** Site-to-Site VPN; Cheap to start | Direct Connect; Usually higher fixed costs; Usually less per GB sent out; Can pay off if you send a lot out
**Say:** What about cost? A Site-to-Site V P N is cheap to start. Direct Connect usually has higher fixed costs. But sending data out of A W S usually costs less per gigabyte. So it can pay off when you send a lot out.

## 6 recap
**Screen:** Need it soon, or on a budget: Site-to-Site VPN | Need steady performance, or moving lots of data: Direct Connect | Need steady and encrypted: VPN over Direct Connect
**Say:** [pause 0.4] Let's recap. [pause 0.5] Need it soon, or on a budget? Site-to-Site V P N. [pause 0.5] Need steady performance, or moving lots of data? Direct Connect. [pause 0.5] Need steady and encrypted? Run the V P N over Direct Connect. [pause 0.5] Follow for more A W S.
