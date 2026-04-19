from fastapi import APIRouter
from models.schemas import MoveCommand

router = APIRouter()

@router.post("/turn_up")
def turn_hand_up(cmd: MoveCommand):
    return {"joint": "hand", "action": "turn_up", "degrees": cmd.degrees}

@router.post("/turn_down")
def turn_hand_down(cmd: MoveCommand):
    return {"joint": "hand", "action": "turn_down", "degrees": cmd.degrees}

@router.post("/rotate_wrist")
def rotate_wrist(cmd: MoveCommand):
    return {"joint": "wrist", "action": "rotate", "degrees": cmd.degrees}
