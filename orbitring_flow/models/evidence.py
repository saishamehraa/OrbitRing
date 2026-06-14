from dataclasses import dataclass, field
from typing import List

@dataclass
class Evidence:
    files: List[str] = field(default_factory=list)
    services: List[str] = field(default_factory=list)
    incidents: List[str] = field(default_factory=list)
