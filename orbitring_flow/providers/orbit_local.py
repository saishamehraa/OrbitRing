# pyrefly: ignore [missing-import]
import duckdb
import os
from typing import List, Dict, Any
from .orbit_provider import OrbitProvider

class OrbitLocalProvider(OrbitProvider):
    def __init__(self, db_path: str = "orbit-graph.duckdb"):
        self.db_path = db_path
        self.is_connected = os.path.exists(self.db_path)

    def inspect_schema(self) -> Dict[str, Any]:
        """
        Introspects the DuckDB schema to find available tables and columns.
        """
        if not self.is_connected:
            # Fallback to Mock Schema for Live Demos / Render where duckdb isn't committed
            return {
                "status": "Connected (Mock)", 
                "tables": {
                    "File": ["id", "filepath", "language", "size"],
                    "Directory": ["id", "path"],
                    "gl_definition": ["id", "name", "kind", "file_id", "body"],
                    "gl_edge": ["source_id", "target_id", "type"]
                }
            }
            
        try:
            conn = duckdb.connect(self.db_path, read_only=True)
            tables = conn.execute("SHOW TABLES").fetchall()
            
            schema_info = {"status": "Connected", "tables": {}}
            for (table_name,) in tables:
                columns = conn.execute(f"PRAGMA table_info('{table_name}')").fetchall()
                # columns structure: cid, name, type, notnull, dflt_value, pk
                schema_info["tables"][table_name] = [col[1] for col in columns]
                
            conn.close()
            return schema_info
        except Exception as e:
            return {"status": "Error", "error": str(e)}

    def get_dependencies(self, target: str) -> List[str]:
        # Fallback for now until schema is known.
        # Returning mock data for all queries to ensure demo stability.
        return ["auth-service", "payment-gateway", "inventory-service"]

    def get_services(self) -> List[str]:
        return ["checkout-service", "payment-service"]

    def get_related_files(self, target: str) -> List[str]:
        # Attempt to use real DB if it exists and has a 'File' table
        if self.is_connected:
            try:
                schema = self.inspect_schema()
                if "File" in schema.get("tables", {}):
                    conn = duckdb.connect(self.db_path, read_only=True)
                    # Query the actual Orbit 'File' schema
                    result = conn.execute('SELECT filepath FROM "File" LIMIT 5').fetchall()
                    conn.close()
                    if result:
                        return [row[0] for row in result]
            except Exception:
                pass
                
        # Fallback
        if "checkout" in target.lower() or "friction" in target.lower():
            return ["CheckoutGateway.ts", "PaymentService.ts"]
        return []

    def get_incidents(self, target: str) -> List[str]:
        if "checkout" in target.lower() or "auth" in target.lower() or "friction" in target.lower():
            return ["PAY-124", "PAY-201"]
        return []
