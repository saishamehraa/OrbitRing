from typing import List
from .orbit_provider import OrbitProvider

class OrbitLocalMockProvider(OrbitProvider):
    def get_dependencies(self, target: str) -> List[str]:
        if "checkout" in target.lower() or "friction" in target.lower():
            return ["auth-service", "payment-gateway", "inventory-service"]
        return []

    def get_services(self) -> List[str]:
        return ["checkout-service", "payment-service"]

    def get_related_files(self, target: str) -> List[str]:
        if "checkout" in target.lower() or "friction" in target.lower():
            return ["CheckoutGateway.ts", "PaymentService.ts"]
        return []

    def get_incidents(self, target: str) -> List[str]:
        if "checkout" in target.lower() or "auth" in target.lower() or "friction" in target.lower():
            return ["PAY-124", "PAY-201"]
        return []
