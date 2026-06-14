import argparse
import sys

from providers import OrbitLocalMockProvider
from rings import (
    process_intent,
    validate_intent,
    generate_options,
    analyze_consequences,
    make_decision
)
from evidence.evidence_builder import build_evidence
from output.formatter import print_report

def main():
    parser = argparse.ArgumentParser(description="OrbitRing Decision Flow CLI")
    parser.add_argument("command", choices=["review", "inspect"], help="The OrbitRing command to execute")
    parser.add_argument("--goal", type=str, required=False, help="The developer goal to evaluate")
    parser.add_argument("--issue", type=str, required=False, help="An issue ID to evaluate")
    parser.add_argument("--mr", type=str, required=False, help="A Merge Request ID to evaluate")
    args = parser.parse_args()

    from engine import run_inspect, run_review

    if args.command == "inspect":
        print("==============================")
        print("ORBITRING SCHEMA INSPECTOR")
        print("==============================\n")
        schema = run_inspect()
        print(f"Status: {schema['status']}\n")
        
        if schema['status'] == "Connected":
            tables = schema.get("tables", {})
            print(f"Tables Found: {len(tables)}\n")
            
            for table, cols in tables.items():
                print(f"Table: {table}")
                print(f"Columns: {', '.join(cols)}\n")
        elif "error" in schema:
            print(f"Error: {schema['error']}")
        sys.exit(0)

    # Determine goal from inputs for review command
    goal_input = args.goal or args.issue or args.mr
    if not goal_input:
        print("Error: You must provide a --goal, --issue, or --mr argument.")
        sys.exit(1)
    
    # Run the Pipeline via the engine
    result = run_review(goal_input)
    
    if not result["success"]:
        print(f"Validation Failed: {result['message']}")
        sys.exit(1)
        
    # Output the result
    print_report(result["goal_object"], result["validation"], result["options"], result["recommendation"])

if __name__ == "__main__":
    main()
