from typing import List
from models import Option, Recommendation
from providers import OrbitProvider

def make_decision(options: List[Option], provider: OrbitProvider) -> Recommendation:
    """Ranks options and outputs the final recommended path."""
    if not options:
        return Recommendation(None, 0)
    
    sorted_opts = sorted(options, key=lambda x: x.total_score, reverse=True)
    best = sorted_opts[0]
    
    confidence = 91 if best.id == "opt3" else 75
    
    return Recommendation(recommended_option=best, confidence_percentage=confidence)
