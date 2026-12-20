const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

async function requestJson(url, options = {}, { fallback = undefined } = {}) {
  try {
    const res = await fetch(url, {
      ...options,
      headers: {
        ...(options.body ? { "Content-Type": "application/json" } : {}),
        ...options.headers,
      },
    });

    const contentType = res.headers.get("content-type") || "";
    const data = contentType.includes("application/json")
      ? await res.json()
      : null;

    if (!res.ok) {
      throw new Error(data?.message || `Request failed (${res.status})`);
    }

    return data;
  } catch (error) {
    if (fallback !== undefined) {
      console.error(`Request failed for ${url}:`, error.message);
      return fallback;
    }
    throw error;
  }
}

const apiRequest = (endpoint, options = {}, config = {}) =>
  requestJson(`${API_BASE_URL}${endpoint}`, options, config);

export const getAchievements = () =>
  apiRequest("/achievements", { cache: "no-store" }, { fallback: [] });

export const getEvents = () =>
  apiRequest("/events", { cache: "no-store" }, { fallback: [] });

export const getServices = () =>
  apiRequest("/services", { cache: "no-store" }, { fallback: [] });

export const getServiceById = (serviceId) =>
  apiRequest(
    `/services/${encodeURIComponent(serviceId)}`,
    { cache: "no-store" },
    { fallback: null },
  );

export const getReasons = () =>
  apiRequest("/reasons", { cache: "no-store" }, { fallback: [] });

export const getTestimonials = () =>
  apiRequest("/testimonials", { cache: "no-store" }, { fallback: [] });

export const addTestimonial = (testimonialData) =>
  apiRequest("/testimonials", {
    method: "POST",
    body: JSON.stringify(testimonialData),
  });

export const getHowWeWork = () =>
  apiRequest("/howwework", { cache: "no-store" }, { fallback: [] });

export const getFaqs = () =>
  apiRequest("/faq", { cache: "no-store" }, { fallback: [] });

export const createEventRequest = (formData) =>
  apiRequest("/event-requests", {
    method: "POST",
    body: JSON.stringify(formData),
  });

export const getEventRequests = () =>
  apiRequest("/event-requests", { cache: "no-store" }, { fallback: [] });

export const updateEventRequest = (id, updatedData) =>
  apiRequest(`/event-requests/${encodeURIComponent(id)}`, {
    method: "PATCH",
    body: JSON.stringify(updatedData),
  });

export const deleteEventRequest = (id) =>
  apiRequest(`/event-requests/${encodeURIComponent(id)}`, {
    method: "DELETE",
  });

export const getSlotAvailability = (team, date) =>
  requestJson(
    `/api/consultations/availability?team=${encodeURIComponent(team)}&date=${encodeURIComponent(date)}`,
    { cache: "no-store" },
  );

export const getMeetings = (params = {}) => {
  const query = new URLSearchParams();
  if (params.status) query.set("status", params.status);
  if (params.team) query.set("team", params.team);
  const qs = query.toString();
  return requestJson(`/api/consultations${qs ? `?${qs}` : ""}`, {
    cache: "no-store",
  });
};

export const createMeeting = (bookingData) =>
  requestJson("/api/consultations", {
    method: "POST",
    body: JSON.stringify(bookingData),
  });

export const updateMeetingStatus = (id, payload) =>
  requestJson(`/api/consultations/${encodeURIComponent(id)}`, {
    method: "PATCH",
    body: JSON.stringify(payload),
  });

export const cancelMeeting = (id) =>
  requestJson(`/api/consultations/${encodeURIComponent(id)}`, {
    method: "DELETE",
  });

export const getAdminCustomers = () =>
  requestJson("/api/admin/customers", { cache: "no-store" });
