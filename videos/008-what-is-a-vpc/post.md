# Post: What is a VPC?

What is a VPC in AWS, and what is a CIDR block?

A VPC is your own private network in AWS, separate from other customers, and a CIDR block is the range of IP addresses it uses. The number after the slash is how many bits are fixed, so a bigger number means a smaller range: 10.0.0.0/16 has 65,536 addresses, and 10.0.1.0/24 has just 256. A subnet is a slice of that range in one Availability Zone.

#aws #vpc #cidr #subnet #solutionsarchitect
