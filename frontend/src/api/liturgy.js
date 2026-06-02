const BASE = "http://localhost:8000";

export const getToday = () => fetch(`${BASE}/today`).then(r => r.json());
export const getReadings = (date) => fetch(`${BASE}/readings/${date}`).then(r => r.json());
export const getCalendar = (start, end) =>
  fetch(`${BASE}/calendar?start=${start}&end=${end}`).then(r => r.json());