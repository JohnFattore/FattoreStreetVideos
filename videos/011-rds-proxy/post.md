# Post: What is RDS Proxy?

What is RDS Proxy, and why use it with Lambda?

Each running copy of a Lambda function opens its own database connection, so a rush can push the database past its connection limit, and it refuses new ones. RDS Proxy sits in between and keeps a small pool of open connections that it can lend to one copy after another, so a few connections can serve a lot of Lambda copies. Use it when many Lambda copies share one RDS or Aurora database (Oracle and Db2 aren't supported), but if you only have a few steady connections, you can connect directly.

#aws #rdsproxy #awslambda #rds #solutionsarchitect
