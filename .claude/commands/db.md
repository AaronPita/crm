# Database Explorer

Queries and explores MySQL databases via the MCP server connected to Laragon.

Query or task: **$ARGUMENTS**

Uses the MySQL MCP server (`127.0.0.1:3306`, user: `root`) to interact with the database directly.

## What you can do

### List all databases
```sql
SHOW DATABASES;
```

### Explore a project's schema
```sql
USE [project_db];
SHOW TABLES;
```

### Describe a table
```sql
DESCRIBE [table_name];
-- or
SHOW CREATE TABLE [table_name];
```

### Check foreign keys and indexes
```sql
SELECT
    TABLE_NAME, COLUMN_NAME, CONSTRAINT_NAME,
    REFERENCED_TABLE_NAME, REFERENCED_COLUMN_NAME
FROM INFORMATION_SCHEMA.KEY_COLUMN_USAGE
WHERE TABLE_SCHEMA = '[database]'
  AND REFERENCED_TABLE_NAME IS NOT NULL;
```

### Check migration status
```sql
SELECT migration, batch FROM migrations ORDER BY batch, migration;
```

### Inspect data (development only)
```sql
SELECT * FROM [table] LIMIT 10;
SELECT COUNT(*) FROM [table];
```

### Find slow or heavy tables
```sql
SELECT
    TABLE_NAME,
    TABLE_ROWS,
    ROUND(DATA_LENGTH / 1024 / 1024, 2) AS data_mb,
    ROUND(INDEX_LENGTH / 1024 / 1024, 2) AS index_mb
FROM INFORMATION_SCHEMA.TABLES
WHERE TABLE_SCHEMA = '[database]'
ORDER BY DATA_LENGTH DESC;
```

## Common tasks based on $ARGUMENTS

- **"list databases"** → `SHOW DATABASES`
- **"schema [project]"** → list all tables and their columns for that project's DB
- **"describe [table]"** → full table structure with types, nullability, defaults, indexes
- **"migrations [project]"** → show migration history from the `migrations` table
- **"data [table]"** → preview first 10 rows
- **"indexes [table]"** → show all indexes on a table

## Notes
- The MCP server connects to Laragon's MySQL (`127.0.0.1:3306`, `root`, no password).
- For production databases, never query via this MCP — use SSH tunnel only.
- This is a read-exploration tool — for schema changes use the **database** agent and migrations.
