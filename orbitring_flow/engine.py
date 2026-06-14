import os
import sys

# Ensure imports work whether called from CLI or API
sys.path.append(os.path.dirname(os.path.abspath(__file__)))

from providers.orbit_local import OrbitLocalProvider
from rings import (
    process_intent,
    validate_intent,
    generate_options,
    analyze_consequences,
    make_decision
)
from evidence.evidence_builder import build_evidence

def get_provider():
    return OrbitLocalProvider()

def run_inspect():
    provider = get_provider()
    return provider.inspect_schema()

def run_review(goal_input: str):
    provider = get_provider()
    goal = process_intent(goal_input)
    validation = validate_intent(goal, provider)
    
    if not validation.is_valid:
        return {
            "success": False,
            "error": "Validation Failed",
            "message": validation.status_message,
            "validation": validation
        }
        
    options = generate_options(goal, provider)
    options_with_consequences = analyze_consequences(options, provider)
    recommendation = make_decision(options_with_consequences, provider)
    final_recommendation = build_evidence(goal, recommendation, provider)
    
    return {
        "success": True,
        "goal_object": goal,
        "validation": validation,
        "options": options_with_consequences,
        "recommendation": final_recommendation
    }
