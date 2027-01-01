# Post: Aurora Multi-AZ vs read replicas

Aurora Multi-AZ vs read replicas: do you need both?

On Aurora, you don't: one replica in a different Availability Zone from the primary serves reads, and Aurora promotes it if the primary fails. On RDS they're usually two copies, because a classic Multi-AZ standby takes over but doesn't serve reads, while a read replica serves reads but RDS won't fail over to it for you. The catch on Aurora is that a failover uses up your only replica, so use two or more if you want to keep reads off the new primary.

#aws #aurora #rds #multiaz #solutionsarchitect
