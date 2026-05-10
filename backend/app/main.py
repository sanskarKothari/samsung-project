# app/main.py
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.models import ContextState, SystemResponse
from app.core.memory_manager import AdaptiveMemoryManager

app = FastAPI()
app.add_middleware(CORSMiddleware, allow_origins=["*"], allow_methods=["*"], allow_headers=["*"])
memory_manager = AdaptiveMemoryManager()

@app.post("/api/v1/allocate", response_model=SystemResponse)
async def allocate_memory(state: ContextState):
    return memory_manager.process_state(state.current_context, state.memory_pressure)

