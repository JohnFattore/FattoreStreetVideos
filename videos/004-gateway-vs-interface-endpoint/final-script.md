---
topic: Gateway endpoint vs interface endpoint
target_seconds: 75
---

## 1 hook-title
**Screen:** Gateway vs interface endpoint | A free route, or a private IP you pay for?
**Say:** Gateway endpoint, or interface endpoint? One is a free route. The other is a private I P you pay for.

## 2 diagram
**Screen:** Gateway endpoint: a route | An order app sits in a private subnet, using the app icon. Its request goes to a box labelled Route table, then to a box labelled Gateway endpoint, then to a box labelled S3. The gateway endpoint is drawn outside the subnet but attached to the VPC, as the route table's target, with no private IP label. A small DynamoDB box joins S3 when it's named. Then a request from a box labelled On premises heads straight for the same gateway endpoint and is stopped there. That request must not pass through the subnet's route table, and it never reaches S3. Nothing in the picture is labelled internet.
**Say:** Both are common V P C endpoints. They let a private subnet reach A W S services, with no internet gateway or NAT gateway. An order app saves receipts to S three. Your route table sends them to a gateway endpoint, and on to S three. The gateway endpoint only works for S three and Dynamo D B. And only from inside its own V P C. A request from on premises is stopped.

## 3 diagram
**Screen:** Interface endpoint: a private IP | The same order app, with a box labelled SQS interface endpoint beside it in the subnet, marked Private IP. A Security group label sits on the line into the endpoint. A short note reads Powered by PrivateLink. The app's request goes to the endpoint and on to a box labelled SQS. Then a second box appears in the subnet, labelled S3 interface endpoint, also marked Private IP. It has a security group too: label the line into it the same way, or at least show nothing that suggests the on-premises path skips that check. A request from On premises travels a line labelled VPN or Direct Connect to the S3 interface endpoint, and on to S3. The two paths stay separate: the on-premises request never touches the SQS endpoint.
**Say:** An interface endpoint puts a private I P in your subnet, behind a security group. It's powered by Private Link. It works with many A W S services. The app sends orders to S Q S. On-premises traffic can get in too, over V P N or Direct Connect. It reaches S three through a separate interface endpoint.

## 4 side-by-side
**Screen:** Gateway endpoint; S3 or DynamoDB; From inside the VPC; No extra charge | Interface endpoint; Many other services; From on premises; Pay per hour and per GB
**Say:** Which one? For S three or Dynamo D B from inside the V P C, pick the gateway endpoint. There's no extra charge. For many other services, or from on premises, pick an interface endpoint. You pay by the hour and the gigabyte.

## 5 recap
**Screen:** S3 or DynamoDB, inside the VPC: gateway endpoint | Many other services, or on premises: interface endpoint | PrivateLink powers interface endpoints
**Say:** [pause 0.4] Let's recap. [pause 0.5] S three or Dynamo D B, inside the V P C? Gateway endpoint. [pause 0.35] Many other services, or on premises? Interface endpoint. [pause 0.35] Private Link powers interface endpoints. [pause 0.35] [take 6] Follow for more A W S.
