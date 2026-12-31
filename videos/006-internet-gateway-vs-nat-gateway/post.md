# Post: Internet gateway vs NAT gateway

Internet gateway vs NAT gateway: which one do you need?

If the internet must reach a server directly, use an internet gateway and give the server a public IP; your security rules still decide what gets in. If a private server only needs to reach out, add a public NAT gateway and keep the internet gateway, because the request goes through both. Replies come back the same way, but the internet can't start a connection to that server through the NAT gateway.

#aws #vpc #natgateway #internetgateway #solutionsarchitect
