# Post: Transit Gateway vs VPC peering

Transit Gateway vs VPC peering: which one should you use?

Use VPC peering to connect a few VPCs, and Transit Gateway to connect many, or when many need to share one VPN or Direct Connect. Peering is a direct link between two VPCs that doesn't pass traffic along to a third, while Transit Gateway is a hub each VPC attaches to once. Peering has no hourly charge, but you pay for data that crosses Availability Zones or Regions, while Transit Gateway charges by the hour for each attachment, plus each gigabyte it processes.

#aws #transitgateway #vpcpeering #vpc #solutionsarchitect
