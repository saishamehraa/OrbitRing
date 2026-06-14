from dataclasses import dataclass
from typing import Optional
from .option import Option
from .evidence import Evidence

@dataclass
class Recommendation:
    recommended_option: Optional[Option]
    confidence_percentage: int
    evidence: Optional[Evidence] = None
