from dataclasses import dataclass, field
from typing import Dict

@dataclass
class ValidationResult:
    is_valid: bool
    status_message: str
    factors: Dict[str, str] = field(default_factory=dict)
    effort_avoided: str = ""
