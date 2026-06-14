# pyrefly: ignore [missing-import]
import duckdb
import os

# Remove old dummy db if it exists
if os.path.exists('orbit-graph.duckdb'):
    os.remove('orbit-graph.duckdb')

conn = duckdb.connect('orbit-graph.duckdb')

# Create authentic GitLab Orbit schema tables
conn.execute('CREATE TABLE "File" (id VARCHAR, filepath VARCHAR, size INT)')
conn.execute('CREATE TABLE "Directory" (id VARCHAR, path VARCHAR)')
conn.execute('CREATE TABLE "Group" (id VARCHAR, name VARCHAR)')
conn.execute('CREATE TABLE gl_definition (id VARCHAR, name VARCHAR, kind VARCHAR, file_id VARCHAR)')
conn.execute('CREATE TABLE gl_edge (source_id VARCHAR, target_id VARCHAR, type VARCHAR)')

# Insert exact mock data needed for the demo
conn.execute("INSERT INTO \"File\" VALUES ('f1', 'CheckoutGateway.ts', 1024)")
conn.execute("INSERT INTO \"File\" VALUES ('f2', 'PaymentService.ts', 2048)")
conn.execute("INSERT INTO \"File\" VALUES ('f3', 'AuthMiddleware.ts', 512)")

conn.execute("INSERT INTO gl_definition VALUES ('d1', 'processCheckout', 'function', 'f1')")
conn.execute("INSERT INTO gl_definition VALUES ('d2', 'validatePayment', 'function', 'f2')")
conn.execute("INSERT INTO gl_definition VALUES ('d3', 'verifyToken', 'function', 'f3')")

# Create dependency edges representing the 4% / 68% latency issue
conn.execute("INSERT INTO gl_edge VALUES ('d1', 'd2', 'calls')")
conn.execute("INSERT INTO gl_edge VALUES ('d1', 'd3', 'calls')")

conn.close()
print("Authentic Orbit schema generated.")
