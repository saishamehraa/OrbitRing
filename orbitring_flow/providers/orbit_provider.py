from abc import ABC, abstractmethod
from typing import List

class OrbitProvider(ABC):
    @abstractmethod
    def get_dependencies(self, target: str) -> List[str]:
        pass

    @abstractmethod
    def get_services(self) -> List[str]:
        pass

    @abstractmethod
    def get_related_files(self, target: str) -> List[str]:
        pass

    @abstractmethod
    def get_incidents(self, target: str) -> List[str]:
        pass
