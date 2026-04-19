from fastapi import APIRouter
from models.schemas import MoveCommand

router = APIRouter()

@router.post("/turn_elbow")
def turn_elbow(cmd: MoveCommand):
    return {"joint": "elbow", "action": "turn", "degrees": cmd.degrees}

@router.post("/raise_arm")
def raise_arm(cmd: MoveCommand):
    return {"joint": "arm", "action": "raise", "degrees": cmd.degrees}

@router.post("/lower_arm")
def lower_arm(cmd: MoveCommand):
    return {"joint": "arm", "action": "lower", "degrees": cmd.degrees}
