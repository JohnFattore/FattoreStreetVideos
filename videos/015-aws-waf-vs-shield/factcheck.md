# Fact-check: AWS WAF vs Shield

Checked 2027-01-01 against the official pages linked below. "Screen" marks on-screen text or what a diagram shows;
everything else is narration. Every quote comes from a page opened for this check. Rows marked **(excerpt)** rely on an
`aws.amazon.com` page that the tool returned only as short excerpts. See the last section.

| # | Claim (segment) | Verdict | Source | Evidence |
|---|---|---|---|---|
| 1 | WAF blocks bad web requests (1, Say and Screen) | supported | https://docs.aws.amazon.com/decision-guides/latest/waf-or-shield/waf-or-shield.html | "Use AWS WAF to create customizable web security rules to filter malicious traffic, protect against attacks such as SQL injection and cross-site scripting (XSS)" |
| 2 | Shield guards against DDoS (1, Say and Screen) | supported | same page as row 1 | "**AWS Shield** is a managed DDoS protection service." |
| 3 | DDoS is when many machines flood you to take you offline (1) | supported | https://docs.aws.amazon.com/waf/latest/developerguide/ddos-overview.html | "A DDoS attack is an attack in which multiple compromised systems try to flood a target with traffic." It "can prevent legitimate end users from accessing the target services and can cause the target to crash". |
| 4 | WAF can protect an Application Load Balancer (2 and 3, Say and Screen) | supported | https://docs.aws.amazon.com/waf/latest/developerguide/web-acl-associating-aws-resource.html | "Associate a regional protection pack (web ACL) with any of the regional resources listed below." The list includes "Application Load Balancer". |
| 5 | WAF adds rules there, and checks each web request against them (2, Say and Screen) | supported | https://docs.aws.amazon.com/waf/latest/developerguide/how-aws-waf-works.html | "The associated resources forward incoming requests to AWS WAF for inspection by the web ACL." / "Rules define criteria for inspecting web requests and they specify the action to take on requests that match their criteria." |
| 6 | The rules sit on the load balancer, not on a separate server in the path (2 and 5, Screen) | supported | same page as row 5 | You define a web ACL, "then associating it with one or more web application resources that you want to protect." |
| 7 | WAF works at layer seven, web requests (2, Say and Screen) | supported | same page as row 1 | "Operates at the application layer (Layer 7). It protects web applications by filtering and monitoring HTTP and HTTPS traffic." |
| 8 | A normal search gets through (2, Say and Screen) | supported | same page as row 5 | "You also set a default action for the web ACL that indicates whether to block or allow through any requests that the rules haven't already blocked or allowed." See Judgments. |
| 9 | SQL injection is code aimed at your database, carried in a request (2) | supported | https://docs.aws.amazon.com/waf/latest/developerguide/waf-rule-statement-type-sqli-match.html | "Attackers insert malicious SQL code into web requests in order to do things like modify your database or extract data from it." |
| 10 | It gets blocked by a rule that looks for it (2, Say and Screen) | supported | page in row 9, and https://docs.aws.amazon.com/waf/latest/developerguide/waf-rule-action.html | "An SQL injection rule statement inspects for malicious SQL code." / "**Block** – AWS WAF blocks the request. This is a terminating action." |
| 11 | You attach WAF to certain resources (3, Say and Screen) | supported | https://docs.aws.amazon.com/waf/latest/developerguide/how-aws-waf-works-resources.html | "You do this by associating the protection pack (web ACL) with the resources that you want to protect." |
| 12 | WAF attaches to CloudFront (3, Say and Screen) | supported | page in row 4 | "Associate a global protection pack (web ACL) with a Amazon CloudFront distribution." |
| 13 | WAF attaches to API Gateway (3, Say and Screen) | supported | page in row 4, https://aws.amazon.com/waf/faqs/ **(excerpt)**, and https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-vs-rest.html | The list says "Amazon API Gateway REST API". The FAQ says WAF "can be deployed on Amazon CloudFront, the Application Load Balancer (ALB), Amazon API Gateway, and AWS AppSync." True for REST APIs, not HTTP APIs. See Judgments and Optional changes. |
| 14 | You can't attach WAF to a Network Load Balancer (3, Say and Screen) | supported | https://docs.aws.amazon.com/waf/latest/APIReference/API_AssociateWebACL.html, with row 4 | "The ARN must be in one of the following formats". The only load balancer formats are "For an Application Load Balancer" (`loadbalancer/app/...`) and "For an Elastic Load Balancing for Envoy proxy". See Judgments. |
| 15 | You can't attach WAF directly to an EC2 instance (3, Say and Screen) | supported | same page as row 14 | "The ARN must be in one of the following formats". None is an EC2 instance. See Judgments. |
| 16 | CloudFront, ALB and API Gateway are examples, not the full list (3, "such as") | supported | https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html | The current list has 11 types, including "AWS AppSync GraphQL API", "Amazon Cognito user pool" and "AWS App Runner service". |
| 17 | Shield Standard works at network layers three and four (4, Say and Screen) | supported | https://docs.aws.amazon.com/waf/latest/developerguide/ddos-standard-summary.html, with row 3 | "Shield Standard defends against the most common, frequently occurring network and transport layer DDoS attacks that target your website or applications." Row 3's page gives these as "(layer 3 and 4)". |
| 18 | In a SYN flood, attackers start piles of connections and never finish them (4, Say and Screen) | supported | https://docs.aws.amazon.com/waf/latest/developerguide/types-of-ddos-attacks.html | It works "by leaving connections in a half-open state." / "the third acknowledgment is never returned, and the server is left waiting for a response." |
| 19 | A SYN flood is a layer three or four attack (4) | supported | page in row 3 | "**Network protocol attacks (layer 4)**" ... "A common example of a network protocol attack is a TCP SYN flood" |
| 20 | Shield Standard blocks common attacks like SYN floods (4, Say and Screen) | supported | page in row 17, and https://aws.amazon.com/shield/faqs/ **(excerpt)** | "defends against the most common, frequently occurring network and transport layer DDoS attacks". The FAQ's answer on what Standard protects against includes "State exhaustion attacks like TCP SYN floods." See Judgments. |
| 21 | Shield Standard is already on, and automatic (4 and 6, Say and Screen) | supported | pages in rows 17 and 1 | "All AWS customers benefit from the automatic protection of Shield Standard" / "is always on, requiring no additional setup for basic protection." |
| 22 | Shield Standard is free (4 and 6, Say and Screen) | supported | page in row 3 | "Shield Standard is provided automatically and at no extra charge when you use AWS." |
| 23 | An HTTP flood is a DDoS attack made of web requests, at layer seven (5, Say and Screen) | supported | pages in rows 3 and 18 | "**Application layer attacks (layer 7)** – This category of attack vector attempts to deny service to legitimate users by flooding an application with queries that are valid for the target, such as web request floods." / "HTTP flood/cache-busting (layer 7) attacks" |
| 24 | HTTP floods are where the two overlap; use WAF for them (5, Say and Screen) | supported | https://aws.amazon.com/shield/faqs/ **(excerpt)** | "Customers can also use AWS WAF to protect against Application layer attacks like HTTP POST or GET floods." |
| 25 | A WAF rate-based rule can help (5, Say and Screen) | supported | https://docs.aws.amazon.com/waf/latest/developerguide/waf-rule-statement-type-rate-based.html | "A rate-based rule counts incoming requests and rate limits requests when they are coming at too fast a rate." |
| 26 | It counts requests from each IP address (5, Say and Screen) | supported | https://docs.aws.amazon.com/waf/latest/developerguide/waf-rule-statement-type-rate-based-aggregation-options.html | "By default, a rate-based rule aggregates and rate limits requests based on the request IP address." |
| 27 | It can block an address that sends too many (5, Say and Screen) | supported | https://docs.aws.amazon.com/waf/latest/developerguide/ddos-app-layer-rbr.html | "AWS WAF blocks requests from any IP address that exceeds the rule's threshold until the request rate drops down to an acceptable level." |
| 28 | The first few requests get through before blocking starts (5, Screen) | supported | https://docs.aws.amazon.com/waf/latest/developerguide/waf-rule-statement-type-rate-based-caveats.html | "it's possible for requests to be coming in at too high a rate for up to several minutes before AWS WAF detects and rate limits them." / "Usually, this delay is below 30 seconds." |
| 29 | Other visitors still get through (5, Say and Screen) | supported | https://docs.aws.amazon.com/waf/latest/developerguide/waf-rule-statement-type-rate-based-request-limiting.html | "A rate-based rule only applies labels or performs other actions on requests that it is actively rate limiting." With one count per IP address, other addresses aren't affected. |
| 30 | Shield Advanced costs about $3,000 a month (6, Say and Screen) | supported | https://aws.amazon.com/shield/pricing/ and https://aws.amazon.com/shield/faqs/ **(excerpt)** | "AWS Shield Advanced is available as a monthly subscription starting at $3,000/month with a one-year commitment" / "you pay a monthly fee of $3,000 per month per organization." See Judgments. |
| 31 | One-year commitment (6, Say and Screen) | supported | https://aws.amazon.com/shield/pricing/ **(excerpt)** | "It requires a 1-year subscription commitment and charges a monthly fee." |
| 32 | Shield Advanced adds a response team (6, Say and Screen) | supported | https://docs.aws.amazon.com/waf/latest/developerguide/ddos-advanced-summary-capabilities.html | "As an AWS Shield Advanced customer, you can contact the SRT at any time for assistance during a DDoS attack that affects the availability of your application." |
| 33 | You need the right support plan for the response team (6, Say and Screen) | supported | page in row 32, and https://docs.aws.amazon.com/whitepapers/latest/aws-best-practices-ddos-resiliency/support.html | "To use the services of the SRT, you must also be subscribed to the Business Support plan or the Enterprise Support plan." / The whitepaper names "either Business Support+, Enterprise Support, or Unified Operations". See Recent changes. |
| 34 | You can request credits if an attack runs up your bill (6, Say and Screen) | supported | https://docs.aws.amazon.com/waf/latest/developerguide/ddos-request-service-credit.html | "you can request a Shield Advanced service credit for charges related to the increased utilization, to the extent that it is not mitigated by Shield Advanced." See Judgments and Optional changes. |
| 35 | Blocking malicious web requests: use WAF (7, Say and Screen) | supported | same page as row 1 | WAF's primary purpose: "Protects against exploits on web applications (such as SQL injection or XSS)" |
| 36 | Shield Standard already handles the common network floods (7, Say and Screen) | supported | page in row 1, with row 17 | "AWS Shield Standard automatically applies a set of predefined protections against common network and transport layer DDoS attacks." |
| 37 | If an outage would cost more than the bill, pay for Shield Advanced (7, Say and Screen) | supported | https://docs.aws.amazon.com/waf/latest/developerguide/ddos-advanced-summary-deciding.html | "Consider implementing Shield Advanced protections for applications where you need any of the following:" / "Guaranteed availability for the users of the application." This is the channel's rule of thumb, not AWS's wording. See Judgments. |
| 38 | WAF can block cross-site scripting (optional, not in script) | supported | https://docs.aws.amazon.com/waf/latest/developerguide/waf-rule-statement-type-xss-match.html, with row 10 | "An XSS attack statement inspects for malicious scripts in a web request component." The rule's action can be Block. |
| 39 | WAF can block requests by IP address (optional, not in script) | supported | https://docs.aws.amazon.com/waf/latest/developerguide/waf-rule-statement-type-ipset-match.html | "Use this to allow or block web requests based on the IP addresses that the requests originate from." |
| 40 | WAF can block requests by country (optional, not in script) | supported | https://docs.aws.amazon.com/waf/latest/developerguide/waf-rule-statement-type-geo-match.html | "You can use a geo match rule by itself to manage requests based solely on their country of origin." Its example is a rule "with the action set to Block" and a "Geo match statement listing the countries that you want to block". |

## Required fixes
None. All 37 claims in the script are supported, and so are the 3 optional ones.

## Optional changes
- **Claim 13, recommended:** label the box "API Gateway REST API" in segment 3. HTTP APIs are a common, newer type, and
  they can't use WAF. The narration can stay as it is. If there's room for it: "or an A P I Gateway REST A P I".
- **Claim 23, recommended:** segment 5 shows one sender while the narration calls it a DDoS attack, and segment 1 says a
  DDoS comes from many machines. Show several senders, each going over the limit and each stopped at the load balancer.
  The narration works unchanged.
- **Claim 34:** "Credits for attack costs" on screen can sound automatic. "Can request credits after an attack" is closer
  to what AWS offers.

## Judgments
- **Network Load Balancer (claim 14):** still can't have WAF attached. It's missing from the developer guide list and the
  API's list of accepted resources. No page opened says "Network Load Balancer isn't supported" in words. The evidence is
  the API's closed list. Nothing about it appears in the part of the document history that was read.
- **EC2 (claim 15):** keep "directly". An instance behind an Application Load Balancer or CloudFront is covered by WAF
  there. This trap is about WAF only: Shield Advanced can protect both EC2 instances and Network Load Balancers.
- **API Gateway (claim 13):** fine as a simplification, because AWS's own FAQ says it the same way, and "such as" doesn't
  promise every API type. The API Gateway guide lists AWS WAF as "Yes" for REST APIs and "No" for HTTP APIs.
- **"A normal search gets through" (claim 8):** true for the usual setup, where the default action is Allow. A badly tuned
  rule can block a good request by mistake. Don't strengthen it to "always gets through".
- **Shield Standard and SYN floods (claim 20):** "blocks common attacks like that" is fine. Keep "common".
  - Full protection against all known network attacks is claimed only for CloudFront, Route 53 and Global Accelerator.
    The TCP SYN proxy is also "currently available on Amazon CloudFront, Amazon Route 53, and AWS Global Accelerator."
  - For a load balancer in a Region, Shield limits the traffic instead, including "TCP traffic that has TCP SYN or FIN
    flags". So don't say it stops every SYN flood, and don't describe SYN cookies in this scene.
- **HTTP floods (claims 24 and 25):** keep "can help". A flood spread across many addresses can keep each one under the
  limit. Don't say only WAF handles them: Shield Advanced can respond too, through WAF.
- **Price (claim 30):** keep "about". Data transfer fees come on top. The fee is charged once per organization, not once
  per account.
- **Support plan (claim 33):** keep "the right support plan" and don't name one. AWS's pages disagree on the names.
- **Credits (claim 34):** "can request" is right. Don't change it to "refund", "covers your bill" or "cost protection"
  on its own.
  - The credits only pay for Shield Advanced usage: "Shield Advanced credits are not available for use with other
    services."
  - The resource must have been protected before the attack. CloudFront and Application Load Balancers also need a
    rate-based rule in Block mode.
- **When to pay for Advanced (claim 37):** reasonable advice, and AWS's own list points the same way. It doesn't promise
  to prevent every outage, so don't reword it to say so.

## The takeaway
It holds. AWS's guide says "Use both services together for a layered defense strategy."

## Recent and coming changes
None of these makes the script wrong today.
- **Support plans, today:** AWS's notice says "Business Support will be discontinued January 1, 2027", with Business
  Support+ as the upgrade. The Shield guide and FAQ still name Business Support. The DDoS whitepaper already names Business
  Support+, which settles the open question in `idea.md`: it qualifies.
- **WAF pricing, February 1, 2027:** "AWS WAF pricing is changing on February 1, 2027", and charges for web ACLs and rules
  are removed. The script gives no WAF price. Keep it that way. The notice is on https://aws.amazon.com/waf/pricing/.
- **WAF's resource list, November 2026:** AWS added Elastic Load Balancing for Envoy proxies and Amplify Gen 3 apps. The
  Envoy proxy is a new load balancer type, so never say "the only load balancer WAF supports is the Application Load
  Balancer". "Such as" covers it.
- No announced change to Shield Advanced's price or commitment turned up.

## Notes for the diagrams
- Segment 2: the WAF badge stays on the load balancer. Don't add a WAF box between the visitors and the load balancer.
- Segment 3: keep "Can't attach" about WAF. Don't suggest the two boxes have no protection at all, because Shield Standard
  covers them.
- Segment 4: don't label the layers "Shield". Use "Shield Standard", because Shield Advanced also works at layer 7.
- Segment 5: don't show a number for the limit. You choose it yourself.
- Segment 6: keep "with the right support plan" next to "Response team".

## Pages that couldn't be read in full
- The `aws.amazon.com` pages (Shield FAQ, Shield pricing, WAF FAQ, WAF pricing) came back as short excerpts. The quotes
  are the exact words returned, but some are parts of sentences.
- The WAF document history was read for its first 100,000 characters, which cover every entry since June 2026. The oldest
  entries weren't read.
- AWS's blog post on the WAF price change didn't load, so nothing here relies on it.
