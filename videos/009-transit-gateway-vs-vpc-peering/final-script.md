---
topic: Transit Gateway vs VPC peering
target_seconds: 80
---

## 1 hook-title
**Screen:** Transit Gateway vs VPC peering | Central hub, or direct link?
**Say:** Transit Gateway, or V P C peering? Both let your V P Cs talk privately. One is a central hub, and the other is a direct link.

## 2 diagram
**Screen:** VPC peering: a direct link | Two boxes, Orders VPC and Payments VPC. A line joins them, with a note reading Routes on both sides, and a message crosses from Orders to Payments. The routes note leaves. A third box, Reports VPC, appears and a line joins it to Payments. With the routes note already gone, a second message leaves Orders for Reports, stops at the edge of the Payments box and is lost there. It never enters Payments or starts along the line to Reports. A note reads Not passed along. Then a direct line joins Orders to Reports, and a new message crosses it.
**Say:** Peering links two V P Cs, like orders and payments. With routes on both sides, orders can reach payments. Now peer payments with a third V P C, reports. Can orders reach reports through payments? No, because peering doesn't pass traffic along. Orders needs its own link to reports.

## 3 diagram
**Screen:** Every pair needs a link | The same three VPC boxes start with their three lines. A fourth box, Shipping VPC, joins. Three new lines draw one by one from it to the others. The note reads 3 links, and changes to 6 links only once all six lines are drawn. Last, a separate note, set apart from the drawing as its own example, reads 10 VPCs = 45 links.
**Say:** Now add a fourth V P C, for shipping. If they all have to reach each other, each pair needs its own link. Three links become six. With ten V P Cs, it's forty-five.

## 4 diagram
**Screen:** Transit Gateway: a hub | The same four VPC boxes sit around a Transit Gateway box in the middle (routes icon), with no lines between the VPCs. One line draws from each VPC to the hub. A note reads Routes set up before any message moves. Then a message goes from Orders to the hub, and on to Reports. An Office box (building icon) appears and a line joins it to the hub, with a note reading VPN or Direct Connect. Messages go from the office through the hub to two different VPCs. Last, a note reads Peering can't share a VPN, placed well away from the office line. No Regions, and no Global label on the hub.
**Say:** Transit Gateway is a hub instead, and each V P C attaches to it once. With routes set up, orders can reach reports through the hub. Your office can connect too, over a V P N or Direct Connect, and the V P Cs can share that connection. With peering, V P Cs can't borrow each other's V P N.

## 5 side-by-side
**Screen:** VPC peering bill; No hourly charge; Pay for data that crosses Availability Zones or Regions | Transit Gateway bill; Hourly charge per attachment; Plus each GB it processes
**Say:** Now, the bill. Peering has no hourly charge, but you pay for data that crosses Availability Zones or Regions. Transit Gateway charges by the hour for each attachment, so every V P C you add costs more. It also charges for each gigabyte it processes.

## 6 recap
**Screen:** Which one? | A few VPCs → VPC peering | Many VPCs → Transit Gateway | Many VPCs sharing one VPN or Direct Connect → Transit Gateway
**Say:** [pause 0.4] So, which one? If you're connecting a few V P Cs, use V P C peering. If you're connecting many, use Transit Gateway. And if many V P Cs need to share one V P N or Direct Connect, that's Transit Gateway too. [pause 0.35] Follow for more A W S.
