---
topic: Site-to-Site VPN vs Direct Connect
target_seconds: 75
---

## 1 hook-title
**Screen:** Site-to-Site VPN vs Direct Connect | One is encrypted. The other is private.
**Say:** Site-to-Site V P N, or Direct Connect? One is encrypted. The other is private. Those aren't the same thing.

## 2 diagram
**Screen:** Site-to-Site VPN: over the internet | A box labelled Office, using the building icon, connects through a box labelled Internet to a box labelled VPC, using the app icon. An order leaves the office, crosses the internet and arrives in the VPC. A note reading Encrypted tunnel appears on the line when the voice says it. At "quick to set up", a note reads Quick to set up. At "varies", a note by the internet box reads Speed varies.
**Say:** Both connect your office network to your V P C. Say an office app saves orders to a database in A W S. A Site-to-Site V P N usually runs over the internet you already have. It sends each order through an encrypted tunnel. It's quick to set up. But internet performance varies, so your speed does too.

## 3 diagram
**Screen:** Direct Connect: a private link | The same Office and VPC boxes, with a box labelled Direct Connect location between them and no internet box. An order moves from the office to the Direct Connect location, then on to the VPC. A note reads Steadier performance when the voice says it. At "weeks or months", a note reads Can take weeks or months.
**Say:** Direct Connect skips the public internet. Your office links to a Direct Connect location, and from there into A W S. That private link gives you steadier performance. But a new one can take weeks or months.

## 4 diagram
**Screen:** Private doesn't mean encrypted | The Office, Direct Connect location and VPC boxes again. At "doesn't encrypt", an order crosses with a note reading Not encrypted by default. At "over Direct Connect", that note is replaced by one reading VPN over Direct Connect, and a second order crosses the same link. At "fails", the line between the office and the Direct Connect location disappears. At "over the internet", a separate path appears from the office through a box labelled Internet to the VPC, with a note reading Backup VPN, and a third order takes it.
**Say:** [pause 0.4] Here's the trap. [pause 0.4] Private doesn't mean encrypted. [pause 0.5] By default, Direct Connect doesn't encrypt those orders. To fix that, run a V P N over Direct Connect. And if the link fails? A Site-to-Site V P N over the internet can be your backup.

## 5 side-by-side
**Screen:** Site-to-Site VPN; Cheap to start | Direct Connect; Costs more up front; Usually less per GB sent out; Can pay off if you move a lot
**Say:** What about cost? A Site-to-Site V P N is cheap to start. Direct Connect costs more up front. But sending data out of A W S usually costs less per gigabyte. So it can pay off when you move a lot.

## 6 recap
**Screen:** Need it soon, or on a budget: Site-to-Site VPN | Need steady performance, or moving lots of data: Direct Connect | Need steady and encrypted: VPN over Direct Connect
**Say:** [pause 0.4] Let's recap. [pause 0.5] Need it soon, or on a budget? Site-to-Site V P N. [pause 0.5] Need steady performance, or moving lots of data? Direct Connect. [pause 0.5] Need steady and encrypted? Run the V P N over Direct Connect. [pause 0.5] Follow for more A W S.
