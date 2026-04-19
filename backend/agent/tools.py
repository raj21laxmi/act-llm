import requests
from langchain.tools import tool
from config import settings

BASE = settings.api_base_url

@tool
def turn_hand_up(degrees: float) -> str:
    """Rotate the hand upward by given degrees."""
    r = requests.post(f"{BASE}/hand/turn_up", json={"degrees": degrees})
    return str(r.json())

@tool
def turn_hand_down(degrees: float) -> str:
    """Rotate the hand downward by given degrees."""
    r = requests.post(f"{BASE}/hand/turn_down", json={"degrees": degrees})
    return str(r.json())

@tool
def turn_elbow(degrees: float) -> str:
    """Rotate the elbow. Positive = forward, negative = backward."""
    r = requests.post(f"{BASE}/arm/turn_elbow", json={"degrees": degrees})
    return str(r.json())

@tool
def raise_arm(degrees: float) -> str:
    """Raise the arm by given degrees from resting position."""
    r = requests.post(f"{BASE}/arm/raise_arm", json={"degrees": degrees})
    return str(r.json())

@tool
def rotate_torso(degrees: float) -> str:
    """Rotate the torso. Positive = right, negative = left."""
    r = requests.post(f"{BASE}/torso/rotate", json={"degrees": degrees})
    return str(r.json())

def get_all_tools():
    return [turn_hand_up, turn_hand_down, turn_elbow, raise_arm, rotate_torso]
