const API_BASE = 'http://localhost:8000';

export async function callAgent(prompt) {
  const res = await fetch(`${API_BASE}/agent/run`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ prompt }),
  });
  if (!res.ok) throw new Error(`Agent error: ${res.status}`);
  return res.json();
}

export async function moveJoint(route, degrees) {
  const res = await fetch(`${API_BASE}${route}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ degrees }),
  });
  if (!res.ok) throw new Error(`API error: ${res.status}`);
  return res.json();
}
