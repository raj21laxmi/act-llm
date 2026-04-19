from pydantic import BaseModel

class MoveCommand(BaseModel):
    degrees: float
    speed: float = 1.0          # animation speed multiplier

class JointState(BaseModel):
    joint: str
    current_angle: float

class AgentRequest(BaseModel):
    prompt: str
