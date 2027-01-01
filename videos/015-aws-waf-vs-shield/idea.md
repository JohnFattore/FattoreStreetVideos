# AWS WAF vs Shield

**Question:** AWS WAF vs Shield: which one do you need?
**Takeaway:** WAF filters web requests by what's in them. Shield protects against DDoS attacks. They do different jobs
and often work together.
**Why it's searched:** Both get described as protecting your app from attacks, so students can't tell which one a
situation calls for. HTTP floods blur it further: they're DDoS attacks, but WAF can block them. AWS has both a decision
guide and a comparison page on WAF and Shield, and TechTarget and Cloudwards cover the same comparison.
**Points:**
- WAF works at layer 7, the level of web requests. It inspects HTTP requests and can block SQL injection, cross-site
  scripting, bad IP addresses or whole countries.
- The trap: WAF attaches to specific resources, such as CloudFront, an Application Load Balancer or API Gateway. It
  doesn't attach to a Network Load Balancer or directly to an EC2 instance.
- Shield Standard is already on. It's free and automatic, and covers common layer 3 and 4 attacks such as SYN floods.
- The overlap is HTTP floods. They're DDoS attacks, but at layer 7, so a WAF rate-based rule can block IP addresses
  that send too many requests.
- Shield Advanced is the paid tier: about $3,000 a month with a one-year commitment. It adds the Shield Response Team
  and DDoS cost protection.

**Scene outline:**
- hook-title: AWS WAF vs Shield | Bad requests, or a flood? Open on the contrast: one reads web requests, the other
  protects against DDoS attacks.
- diagram: what WAF does. Requests reach WAF in front of an Application Load Balancer. A normal one passes, and one
  carrying SQL injection is blocked. Title: WAF reads each request.
- diagram: the trap. WAF connects to CloudFront, an Application Load Balancer and API Gateway. A Network Load Balancer
  and an EC2 instance stay unconnected, with the note "Can't attach". Title: Where WAF attaches.
- diagram: Shield Standard. A SYN flood heads for the app and Shield Standard stops it. Notes: Already on, then Free.
- diagram: the overlap. One sender makes far too many HTTP requests, the WAF rate-based rule blocks it, and another
  visitor's request still gets through. Title: HTTP flood? Use WAF.
- side-by-side: Shield Standard; free; automatic; common network attacks | Shield Advanced; about $3,000 a month;
  one-year commitment; response team and cost protection. Say what the money buys, not when to buy it. The recap makes
  that choice.
- recap: title "Which one?" | Malicious web requests → WAF | Common network floods → Shield Standard | An outage would
  cost more than the bill → Shield Advanced

Agreed recap, which may be tuned for the ear: "So, WAF or Shield? If you're blocking malicious web requests, use WAF.
If you're worried about network floods, Shield Standard already has you covered, and you pay for Advanced when an outage
would cost more than the bill." "Already has you covered" is too strong (see the risks). Suggested instead: "Shield
Standard already handles the common ones".

Five points is the ceiling for 95 seconds, or about 305 words. If the script runs long, trim the Shield Advanced details
first. Never cut the overlap scene.

**For the script and visuals:**
- Explain terms in passing the first time: DDoS is many machines flooding you with traffic to take you offline, and a
  SYN flood is a pile of connection attempts that never finish. Say "layer seven" with "web requests" beside it, and
  "layers three and four" with "network".
- Check how the voice says "WAF" (one word, rhymes with "laugh"), "SYN", "DDoS" and "SQL".
- Show WAF as a rule on the resource, not as a separate server that traffic passes through.
- Don't draw Shield Standard as a box the student has to add. It's already there.

**Accuracy risks:**
Checked on 2027-01-01, from search summaries of the pages listed. No full page was opened, so the fact-checker should
open each one and quote it.

Claims about Shield:
- "Shield Standard already has you covered": overstated. It covers common network and transport layer attacks, is
  not configurable, and doesn't filter HTTP floods for you. It's no guarantee against a large or targeted attack. Keep
  the word "common". Sources: https://aws.amazon.com/shield/faqs/ and
  https://docs.aws.amazon.com/waf/latest/developerguide/ddos-overview.html
- Layers: the summary of AWS's WAF or Shield decision guide listed Shield at layers 3, 4 and 7, while the FAQ limits
  Standard to 3 and 4. Shield Advanced is probably the difference. Say "Shield Standard", not "Shield", when naming
  layers. Source: https://docs.aws.amazon.com/decision-guides/latest/waf-or-shield/waf-or-shield.html
- Shield Advanced price: $3,000 a month with a one-year commitment, plus data transfer usage fees. Say "about" or
  "starts at". It's billed once per organization (payer account), not per account. Source:
  https://aws.amazon.com/shield/pricing/
- The Shield Response Team also needs a support plan, so $3,000 alone doesn't get you access. The Shield docs say
  Business or Enterprise Support, but AWS's support pages say Business Support is discontinued on January 1, 2027 and
  replaced by Business Support+. Whether Business Support+ qualifies is not confirmed. Say "with the right support
  plan", and don't name one. Sources: https://docs.aws.amazon.com/waf/latest/developerguide/ddos-srt-access.html and
  https://docs.aws.amazon.com/awssupport/latest/user/aws-support-plans.html
- "DDoS cost protection": not a refund of the whole bill. You request credits for scaling charges that an attack caused,
  only on resources protected before it began. Say "credits if an attack runs up your bill". Source:
  https://docs.aws.amazon.com/waf/latest/developerguide/ddos-request-service-credit.html
- "Pay when an outage would cost more than the bill": our own rule of thumb, not AWS's. Advanced doesn't promise to
  prevent every outage. AWS's advice on deciding is at
  https://docs.aws.amazon.com/waf/latest/developerguide/ddos-advanced-summary-deciding.html

Claims about WAF:
- The resource list keeps growing. It now includes AppSync, Cognito user pools, App Runner, Amplify, Verified Access and
  others. Say "such as", never "only". For API Gateway the docs list REST APIs, so don't imply that every API type
  works. Source: https://docs.aws.amazon.com/waf/latest/developerguide/web-acl-associating-aws-resource.html
- "Doesn't attach to a Network Load Balancer or an EC2 instance": supported by the sources found. Keep "directly",
  because putting an Application Load Balancer or CloudFront in front of the instance works. Confirm that NLB is still
  missing from the current list. Shield Advanced can protect both, so this trap is about WAF only. Sources:
  https://repost.aws/knowledge-center/waf-protect-ec2-instance and
  https://docs.aws.amazon.com/waf/latest/developerguide/ddos-protections-ec2-nlb.html
- "WAF blocks SQL injection": only with rules that look for it. WAF isn't automatic, and it isn't free. Its standard
  pricing is due to change on February 1, 2027, so leave WAF prices out. Source: https://aws.amazon.com/waf/pricing/
- Rate-based rules: they group by IP address by default, and the rate is checked about every ten seconds, so blocking
  isn't instant. A flood spread over many IP addresses can stay under the limit. Say "can block", never "stops HTTP
  floods", and leave the numbers out. Source:
  https://docs.aws.amazon.com/waf/latest/developerguide/waf-rule-statement-type-rate-based.html
- "Only WAF handles HTTP floods": wrong. Shield Advanced can also respond to them, working through WAF, and WAF has a
  managed anti-DDoS rule group. Leave both out. The Shield Advanced detail is from memory, not the search.

Left for later videos: What is AWS WAF? (web ACLs and managed rule groups), WAF vs security groups vs network ACLs.
