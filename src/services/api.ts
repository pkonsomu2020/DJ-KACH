// Accepts VITE_API_URL with or without the /api suffix or a trailing slash.
const raw = import.meta.env.VITE_API_URL || "http://localhost:5000";
const API_BASE_URL = `${raw.replace(/\/+$/, "").replace(/\/api$/, "")}/api`;

export interface BookingForm {
  name: string;
  email: string;
  phone?: string;
  event_type: string;
  event_date?: string;
  event_time?: string;
  venue?: string;
  message?: string;
}

export async function submitBooking(form: BookingForm) {
  const response = await fetch(`${API_BASE_URL}/bookings`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(form),
  });
  if (!response.ok) throw new Error("the server did not accept the request");
  return response.json() as Promise<{ id: number; message: string }>;
}
