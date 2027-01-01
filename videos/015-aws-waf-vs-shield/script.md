---
topic: AWS WAF vs Shield
target_seconds: 85
---

## 1 hook-title
**Screen:** AWS WAF vs Shield | Bad requests, or a flood?
**Say:** A W S WAF, or Shield? WAF blocks bad web requests. Shield guards against DDoS, when many machines flood you to take you offline.

## 2 diagram
**Screen:** WAF reads each request | An Online store box at the bottom, with an Application Load Balancer above it and visitors at the top. On "WAF adds rules", a WAF rules badge appears on the load balancer itself, not as a separate server in the path. On "layer seven", a note reads Layer 7: web requests. On "normal search", a request travels from a visitor to the load balancer and on to the store. On "S Q L injection", a second request, labeled SQL injection, travels to the load balancer. On "blocked", it stops there and never reaches the store.
**Say:** Say your online store sits behind an Application Load Balancer. WAF adds rules there, and checks each web request against them. That's layer seven. A normal search gets through. One carrying S Q L injection, code aimed at your database, gets blocked by a rule that looks for it.

## 3 diagram
**Screen:** Where WAF attaches | WAF on the left, as a set of rules. As each one is named, CloudFront, Application Load Balancer and API Gateway appear, and a line joins WAF to each. On "Network Load Balancer" and then "E C two", those two boxes appear apart from the others. No line ever reaches them, and each gets a note reading Can't attach. Nothing says the three connected ones are the full list.
**Say:** Here's the trap. You attach WAF to certain resources, such as CloudFront, an Application Load Balancer, or A P I Gateway. You can't attach it to a Network Load Balancer, or directly to an E C two instance.

## 4 diagram
**Screen:** Shield Standard: network floods | The Online store box at the bottom, with Shield Standard already around it from the first frame, never added or switched on. On "layers three and four", a note reads Layers 3 and 4: network. On "SYN flood", attackers appear at the top. On "piles of connections", many connection attempts head for the store. On "blocks", they stop at Shield Standard and fade. Notes then appear as they're said: Already on, then Free.
**Say:** Shield Standard works lower down, at network layers three and four. Take a SYN flood. Attackers start piles of connections and never finish them. Shield Standard blocks common attacks like that. It's already on, and it's free.

## 5 diagram
**Screen:** HTTP flood? Use WAF | The Online store behind its Application Load Balancer, with the WAF rules badge on the load balancer. On "H T T P flood", one sender at the top left starts sending many web requests. On "layer seven", a note reads Layer 7. On "rate-based rule", the badge is relabeled Rate-based rule. The first few requests get through to the store. On "too many", the rest from that sender stop at the load balancer. On "other visitors", a request from a visitor at the top right travels through to the store.
**Say:** An H T T P flood is where they overlap. It's a DDoS attack, but made of web requests, at layer seven. A WAF rate-based rule can help. It counts requests from each I P address, and can block one that sends too many. Other visitors still get through.

## 6 side-by-side
**Screen:** Shield Standard; Free; Automatic | Shield Advanced; About $3,000 a month; One-year commitment; Response team, with the right support plan; Credits for attack costs
**Say:** Shield Standard is free and automatic. Shield Advanced costs about three thousand dollars a month, with a one-year commitment. It adds a response team, if you have the right support plan. And you can request credits if an attack runs up your bill.

## 7 recap
**Screen:** Which one? | Malicious web requests → WAF | Common network floods → Shield Standard | An outage would cost more than the bill → Shield Advanced
**Say:** [pause 0.4] So, WAF or Shield? If you're blocking malicious web requests, use WAF. If you're worried about network floods, Shield Standard already handles the common ones. And if an outage would cost more than the bill, pay for Shield Advanced. [pause 0.35] Follow for more A W S.
