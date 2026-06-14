from dataclasses import dataclass

@dataclass
class Option:
    id: str
    name: str
    description: str
    security_score: int = 0
    compliance_score: int = 0
    performance_score: int = 0
    cost_score: int = 0
    complexity_score: int = 0
    total_score: int = 0
