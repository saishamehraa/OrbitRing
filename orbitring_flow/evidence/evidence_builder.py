from models import Recommendation, Evidence
from providers import OrbitProvider

def build_evidence(goal: str, recommendation: Recommendation, provider: OrbitProvider) -> Recommendation:
    """Fetches real graph data from Orbit to prove the recommendation."""
    files = provider.get_related_files(goal)
    services = provider.get_services()
    incidents = provider.get_incidents(goal)
    
    recommendation.evidence = Evidence(
        files=files,
        services=services,
        incidents=incidents
    )
    return recommendation
