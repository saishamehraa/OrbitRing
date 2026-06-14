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

    from providers.orbit_local import OrbitLocalProvider
    provider = OrbitLocalProvider()

    if args.command == "inspect":
        print("==============================")
        print("ORBITRING SCHEMA INSPECTOR")
        print("==============================\n")
        schema = provider.inspect_schema()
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
    
    # Run the Pipeline
    goal = process_intent(goal_input)
    validation = validate_intent(goal, provider)
    
    if not validation.is_valid:
        print(f"Validation Failed: {validation.status_message}")
        sys.exit(1)
        
    options = generate_options(goal, provider)
    options_with_consequences = analyze_consequences(options, provider)
    recommendation = make_decision(options_with_consequences, provider)
    final_recommendation = build_evidence(goal, recommendation, provider)
    
    # Output the result
    print_report(goal, validation, options_with_consequences, final_recommendation)

if __name__ == "__main__":
    main()
