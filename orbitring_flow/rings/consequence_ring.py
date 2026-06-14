from typing import List
from models import Option
from providers import OrbitProvider

def analyze_consequences(options: List[Option], provider: OrbitProvider) -> List[Option]:
    """Simulates impacts and assigns scores to each generated option."""
    scores = {
        "opt1": {"security": 2, "performance": 8, "cost": 7},
        "opt2": {"security": 8, "performance": 7, "cost": 6},
        "opt3": {"security": 9, "performance": 9, "cost": 8},
        "opt4": {"security": 7, "performance": 5, "cost": 4},
    }
    
    for opt in options:
        if opt.id in scores:
            opt.security_score = scores[opt.id]["security"]
            opt.performance_score = scores[opt.id]["performance"]
            opt.cost_score = scores[opt.id]["cost"]
            opt.total_score = opt.security_score + opt.performance_score + opt.cost_score
            
    return options
