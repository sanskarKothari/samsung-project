class CacheManager:
    def calculate_hit_rate(self, context: str, memory_pressure: int) -> float:
        base_rates = {"commuting": 86.1, "working": 94.5, "gaming": 88.3}
        rate = base_rates.get(context, 80.0)
        if memory_pressure > 70:
            rate -= (memory_pressure - 70) * 0.4
        return round(max(0.0, min(100.0, rate)), 1)
        