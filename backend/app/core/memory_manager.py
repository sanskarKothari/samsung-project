from app.core.context_predictor import ContextPredictor
from app.core.cache_policy import CacheManager

class AdaptiveMemoryManager:
    def __init__(self):
        self.predictor = ContextPredictor()
        self.cache = CacheManager()
        self.TOTAL_MEMORY_MB = 1000

    def process_state(self, current_context: str, memory_pressure: int):
        prediction = self.predictor.predict_next_app(current_context)
        cache_rate = self.cache.calculate_hit_rate(current_context, memory_pressure)
        usable_ram = self.TOTAL_MEMORY_MB * (1 - (memory_pressure / 100))
        
        if current_context == "gaming":
            active, preload = usable_ram * 0.75, usable_ram * 0.10
        elif current_context == "working":
            active, preload = usable_ram * 0.50, usable_ram * 0.35
        else:
            active, preload = usable_ram * 0.40, usable_ram * 0.30

        background = usable_ram * 0.10
        free = usable_ram - (active + preload + background)

        return {
            "predicted_app": prediction["app"],
            "stats": {
                "predictionAccuracy": prediction["confidence"],
                "cacheHitRate": cache_rate,
                "thrashingReduction": round(65.0 - (memory_pressure * 0.15), 1),
                "utilizationEfficiency": round(32.0 + (prediction["confidence"] * 0.08), 1)
            },
            "allocation": [
                {"name": f"Active App", "value": int(active)},
                {"name": "Pre-loaded Cache", "value": int(preload)},
                {"name": "Background Tasks", "value": int(background)},
                {"name": "Free Memory", "value": max(0, int(free))}
            ]
        }