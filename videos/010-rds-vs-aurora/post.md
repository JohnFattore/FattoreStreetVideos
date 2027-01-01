# Post: RDS vs Aurora

RDS vs Aurora: what's the difference, and which one should you use?

Aurora is an engine inside RDS, and the real difference is storage: a regular RDS read replica has its own, so each write is copied across, while Aurora's primary and replicas share one volume. If the primary fails, Aurora automatically promotes a replica if you have one, while regular RDS can fail over automatically to a Multi-AZ standby, not a read replica. Use RDS for engines like Oracle or SQL Server, or for a small MySQL or PostgreSQL database on a budget, and Aurora for heavy reads and fast failover on MySQL or PostgreSQL.

#aws #rds #aurora #awsdatabase #solutionsarchitect
