from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from routers import hand, arm, torso
from agent.agent import run_agent
from models.schemas import AgentRequest

app = FastAPI(title="3D Model Controller API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(hand.router,  prefix="/hand",  tags=["Hand"])
app.include_router(arm.router,   prefix="/arm",   tags=["Arm"])
app.include_router(torso.router, prefix="/torso", tags=["Torso"])

@app.get("/health")
def health():
    return {"status": "ok"}

@app.post("/agent/run")
def agent_run(req: AgentRequest):
    result = run_agent(req.prompt)
    return {"result": result}
