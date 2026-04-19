from fastapi import APIRouter
from models.schemas import MoveCommand

router = APIRouter()

@router.post("/rotate")
def rotate_torso(cmd: MoveCommand):
    return {"joint": "torso", "action": "rotate", "degrees": cmd.degrees}

@router.post("/tilt_spine")
def tilt_spine(cmd: MoveCommand):
    return {"joint": "spine", "action": "tilt", "degrees": cmd.degrees}
