# Post: RDS Multi-AZ vs read replicas

RDS Multi-AZ vs read replicas: which one do you need?

Pick Multi-AZ to survive a database or zone failure: if the primary goes down, RDS fails over to a standby automatically. Add read replicas to serve more reads: your app chooses where reads go, a replica can be slightly behind, and RDS won't fail over to one for you. Need both? Use both.

#aws #rds #multiaz #readreplicas #solutionsarchitect
