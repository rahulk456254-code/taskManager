const API_BASE =  'http://localhost:5000/api';

async function apiRequest(path, method='GET', body=null, token=null) {
  const headers = { 'Content-Type': 'application/json' };
  if (token) headers['Authorization'] = `Bearer ${token}`;
  const res = await fetch(`${API_BASE}${path}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : null
  });
  const data = await res.json().catch(()=>null);
  if (!res.ok) throw data || { error: 'Request failed' };
  return data;
}

export default apiRequest