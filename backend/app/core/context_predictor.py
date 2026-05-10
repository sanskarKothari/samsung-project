import random

class ContextPredictor:
    def __init__(self):
        self.context_map = {
            "commuting": ["Spotify", "Google Maps", "Podcasts"],
            "working": ["Slack", "Gmail", "VS Code"],
            "gaming": ["Discord Overlay", "Screen Recorder", "Performance Monitor"]
        }

    def predict_next_app(self, current_context: str) -> dict:
        possible_apps = self.context_map.get(current_context, ["System UI"])
        base_accuracy = {"commuting": 82.5, "working": 91.0, "gaming": 79.8}.get(current_context, 75.0)
        
        return {
            "app": possible_apps[0],
            "confidence": round(base_accuracy + random.uniform(-1.5, 1.5), 1)
        }