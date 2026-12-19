const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

async function apiRequest(endpoint, options = {}, { fallback = undefined } = {}) {
  const url = `${API_BASE_URL}${endpoint}`;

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
      console.error(`API request failed for ${endpoint}:`, error.message);
      return fallback;
    }
    throw error;
  }
}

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

export const getMeetings = () =>
  apiRequest("/meetings", { cache: "no-store" });

export const createMeeting = (bookingData) =>
  apiRequest("/meetings", {
    method: "POST",
    body: JSON.stringify(bookingData),
  });
