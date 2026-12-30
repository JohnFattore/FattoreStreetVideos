# Post: Gateway endpoint vs interface endpoint

Gateway endpoint vs interface endpoint: which one do you need?

For S3 or DynamoDB from inside the VPC, pick a gateway endpoint: it's a route in your route table, at no extra charge. For many other services, or to reach S3 from on premises, pick an interface endpoint: a private IP in your subnet, powered by PrivateLink, that you pay for by the hour and the gigabyte. Neither one needs an internet gateway or NAT gateway.

#aws #vpc #vpcendpoint #privatelink #solutionsarchitect
