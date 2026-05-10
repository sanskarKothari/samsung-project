from pydantic import BaseModel
from typing import List

class MemoryAllocation(BaseModel):
    name: str
    value: int

class SystemStats(BaseModel):
    predictionAccuracy: float
    cacheHitRate: float
    thrashingReduction: float
    utilizationEfficiency: float

class ContextState(BaseModel):
    current_context: str
    memory_pressure: int

class SystemResponse(BaseModel):
    predicted_app: str
    stats: SystemStats
    allocation: List[MemoryAllocation]