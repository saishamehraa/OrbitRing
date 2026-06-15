import sqlite3
import json
from datetime import datetime
import os

DB_PATH = os.path.join(os.path.dirname(os.path.dirname(__file__)), "orbitring.db")

def init_db():
    conn = sqlite3.connect(DB_PATH)
    cursor = conn.cursor()
    # For hackathon MVP, if we're adding columns, let's just create it if not exists.
    # We will try to add the columns if they don't exist.
    cursor.execute("""
        CREATE TABLE IF NOT EXISTS reviews (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            goal TEXT,
            recommendation TEXT,
            confidence REAL,
            validation_status TEXT,
            created_at TIMESTAMP
        )
    """)
    
    # Try adding columns if upgrading from old schema
    try:
        cursor.execute("ALTER TABLE reviews ADD COLUMN confidence REAL")
    except sqlite3.OperationalError:
        pass
    try:
        cursor.execute("ALTER TABLE reviews ADD COLUMN validation_status TEXT")
    except sqlite3.OperationalError:
        pass

    conn.commit()
    conn.close()

def save_review(goal: str, recommendation: dict, confidence: float = None, validation_status: str = None):
    conn = sqlite3.connect(DB_PATH)
    cursor = conn.cursor()
    cursor.execute(
        "INSERT INTO reviews (goal, recommendation, confidence, validation_status, created_at) VALUES (?, ?, ?, ?, ?)",
        (goal, json.dumps(recommendation), confidence, validation_status, datetime.now())
    )
    last_id = cursor.lastrowid
    conn.commit()
    conn.close()
    return last_id

def get_reviews(limit: int = 50):
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    cursor = conn.cursor()
    cursor.execute("SELECT * FROM reviews ORDER BY created_at DESC LIMIT ?", (limit,))
    rows = cursor.fetchall()
    conn.close()
    
    return [dict(row) for row in rows]
