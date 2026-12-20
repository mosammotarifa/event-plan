"use client";

import { useState } from "react";
import {
  Pencil,
  Trash2,
  X,
  Save,
  CalendarDays,
  Users,
  MapPin,
  Wallet,
  Sparkles,
  ClipboardList,
} from "lucide-react";

import { updateEventRequest, deleteEventRequest } from "@/lib/data";
import { EVENT_TYPES } from "@/lib/constants";

const MyEventRequestsClient = ({ initialRequests }) => {
  const [requests, setRequests] = useState(() =>
    Array.isArray(initialRequests)
      ? initialRequests.filter((request) => request !== null && request?._id)
      : [],
  );

  const [editingRequest, setEditingRequest] = useState(null);
  const [deletingId, setDeletingId] = useState(null);
  const [actionError, setActionError] = useState("");
  const [isMutating, setIsMutating] = useState(false);

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    eventType: "",
    services: [],
    eventDate: "",
    guestCount: "",
    budget: "",
    location: "",
    message: "",
  });

  const handleEdit = (request) => {
    setActionError("");
    setEditingRequest(request);

    setFormData({
      fullName: request.fullName || "",
      email: request.email || "",
      phone: request.phone || "",
      eventType: request.eventType || "",
      services: request.services || [],
      eventDate: request.eventDate?.slice(0, 10) || "",
      guestCount: request.guestCount || "",
      budget: request.budget || "",
      location: request.location || "",
      message: request.message || "",
    });
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleUpdate = async (e) => {
    e.preventDefault();

    if (!editingRequest?._id) {
      return;
    }

    try {
      setIsMutating(true);
      setActionError("");
      await updateEventRequest(editingRequest._id, formData);

      setRequests((prev) =>
        prev.map((request) =>
          request?._id === editingRequest._id
            ? { ...request, ...formData }
            : request,
        ),
      );

      setEditingRequest(null);
    } catch (error) {
      setActionError(error.message || "Failed to update request.");
    } finally {
      setIsMutating(false);
    }
  };

  const handleDelete = async () => {
    if (!deletingId) return;

    try {
      setIsMutating(true);
      setActionError("");
      await deleteEventRequest(deletingId);
      setRequests((prev) =>
        prev.filter((request) => request._id !== deletingId),
      );
      setDeletingId(null);
    } catch (error) {
      setActionError(error.message || "Failed to delete request.");
    } finally {
      setIsMutating(false);
    }
  };

  return (
    <section className="bg-[#FAF8F6] px-4 py-14 md:px-8 md:py-16">
      <div className="mx-auto max-w-6xl">
        {/* HEADER */}
        <div className="mb-10 text-center">
          <p className="flex items-center justify-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#722F52]">
            <Sparkles size={15} />
            Your Event Journey
          </p>

          <h2 className="mt-2 text-2xl font-semibold text-[#29252B] sm:text-3xl">
            My Event Requests
          </h2>
        </div>

        {/* EMPTY STATE */}
        {requests.length === 0 && (
          <div className="rounded-xl border border-[#E9DDE3] bg-white px-6 py-12 text-center shadow-sm">
            <ClipboardList size={38} className="mx-auto text-[#722F52]" />
            <h3 className="mt-4 text-lg font-semibold text-[#29252B]">
              No Event Requests Yet
            </h3>
          </div>
        )}

        {/* REQUEST CARDS */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {requests.map((request) => (
            <article
              key={request._id}
              className="flex flex-col overflow-hidden rounded-xl border border-[#E9DDE3] bg-white shadow-sm transition hover:shadow-md"
            >
              <div className="flex items-center justify-between gap-3 border-b border-[#E9DDE3] bg-[#722F52] px-4 py-3.5 text-white">
                <div className="min-w-0">
                  <p className="text-[10px] font-medium uppercase tracking-widest text-white/75">
                    Event Request
                  </p>
                  <h3 className="truncate text-base font-semibold">
                    {request.eventType}
                  </h3>
                </div>

                <span className="shrink-0 rounded-full bg-white/15 px-2.5 py-1 text-[11px] font-medium capitalize">
                  {request.status || "Pending"}
                </span>
              </div>

              <div className="flex flex-1 flex-col gap-3.5 p-4">
                <div className="grid grid-cols-2 gap-2.5 text-xs text-gray-600">
                  <p className="flex items-center gap-2">
                    <CalendarDays size={14} className="shrink-0 text-[#722F52]" />
                    <span className="truncate">
                      {request.eventDate || "Not decided"}
                    </span>
                  </p>

                  <p className="flex items-center gap-2">
                    <Users size={14} className="shrink-0 text-[#722F52]" />
                    <span className="truncate">
                      {request.guestCount || "TBD"} Guests
                    </span>
                  </p>

                  <p className="flex items-center gap-2">
                    <MapPin size={14} className="shrink-0 text-[#722F52]" />
                    <span className="truncate">
                      {request.location || "TBD"}
                    </span>
                  </p>

                  <p className="flex items-center gap-2">
                    <Wallet size={14} className="shrink-0 text-[#722F52]" />
                    <span className="truncate">
                      {request.budget || "Not decided"}
                    </span>
                  </p>
                </div>

                <div className="border-t border-[#E9DDE3] pt-3">
                  <p className="mb-2 text-xs font-semibold text-[#29252B]">
                    Selected Services
                  </p>

                  <div className="flex flex-wrap gap-1.5">
                    {request.services?.map((service) => (
                      <span
                        key={service}
                        className="rounded-full bg-[#FAF8F6] px-2.5 py-1 text-[11px] font-medium text-[#722F52]"
                      >
                        {service}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="border-t border-[#E9DDE3] pt-3 text-xs">
                  <p className="font-semibold text-[#29252B]">
                    {request.fullName}
                  </p>
                  <p className="truncate text-gray-500">{request.email}</p>
                  <p className="text-gray-500">{request.phone}</p>
                </div>

                {request.message && (
                  <p className="line-clamp-2 border-t border-[#E9DDE3] pt-3 text-xs leading-5 text-gray-500">
                    {request.message}
                  </p>
                )}

                {/* EDIT & DELETE */}
                <div className="mt-auto flex gap-2.5 border-t border-[#E9DDE3] pt-3">
                  <button
                    onClick={() => handleEdit(request)}
                    className="flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-[#722F52] py-2 text-xs font-semibold text-[#722F52] transition hover:bg-[#722F52] hover:text-white"
                  >
                    <Pencil size={13} />
                    Edit
                  </button>

                  <button
                    onClick={() => {
                      setActionError("");
                      setDeletingId(request._id);
                    }}
                    className="flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-red-200 py-2 text-xs font-semibold text-red-500 transition hover:bg-red-500 hover:text-white"
                  >
                    <Trash2 size={13} />
                    Delete
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* EDIT FORM MODAL */}
      {editingRequest && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-6">
            <div className="mb-5 flex items-center justify-between">
              <h3 className="text-xl font-semibold text-[#29252B]">
                Edit Event Request
              </h3>

              <button
                type="button"
                onClick={() => setEditingRequest(null)}
                aria-label="Close edit modal"
              >
                <X size={20} />
              </button>
            </div>

            {actionError && (
              <p className="mb-4 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-600">
                {actionError}
              </p>
            )}

            <form onSubmit={handleUpdate} className="space-y-4">
              {[
                { label: "Full Name", name: "fullName" },
                { label: "Email", name: "email", type: "email" },
                { label: "Phone", name: "phone" },
                { label: "Event Date", name: "eventDate", type: "date" },
                { label: "Guest Count", name: "guestCount", type: "number" },
                { label: "Budget", name: "budget" },
                { label: "Location", name: "location" },
              ].map((field) => (
                <div key={field.name}>
                  <label className="mb-1.5 block text-sm font-medium text-[#29252B]">
                    {field.label}
                  </label>

                  <input
                    required={["fullName", "email", "phone"].includes(
                      field.name,
                    )}
                    type={field.type || "text"}
                    name={field.name}
                    value={formData[field.name]}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-[#E9DDE3] px-4 py-2.5 text-sm outline-none focus:border-[#722F52]"
                  />
                </div>
              ))}

              {/* EVENT TYPE */}
              <div>
                <label className="mb-1.5 block text-sm font-medium">
                  Event Type
                </label>

                <select
                  name="eventType"
                  value={formData.eventType}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-[#E9DDE3] px-4 py-2.5 text-sm outline-none"
                >
                  {EVENT_TYPES.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </div>

              {/* SERVICES */}
              <div>
                <label className="mb-1.5 block text-sm font-medium">
                  Selected Services
                </label>

                <input
                  name="services"
                  value={formData.services.join(", ")}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      services: e.target.value
                        .split(",")
                        .map((service) => service.trim())
                        .filter(Boolean),
                    })
                  }
                  className="w-full rounded-xl border border-[#E9DDE3] px-4 py-2.5 text-sm outline-none"
                />
              </div>

              {/* MESSAGE */}
              <div>
                <label className="mb-1.5 block text-sm font-medium">
                  Your Message
                </label>

                <textarea
                  required
                  rows={3}
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-[#E9DDE3] px-4 py-2.5 text-sm outline-none focus:border-[#722F52]"
                />
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setEditingRequest(null)}
                  className="flex-1 rounded-xl border border-[#E9DDE3] py-2.5 text-sm font-medium"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={isMutating}
                  className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#722F52] py-2.5 text-sm font-semibold text-white disabled:opacity-60"
                >
                  <Save size={16} />
                  {isMutating ? "Saving..." : "Save Changes"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* DELETE CONFIRMATION */}
      {deletingId && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 text-center">
            <Trash2 size={32} className="mx-auto text-red-500" />

            <h3 className="mt-4 text-lg font-semibold text-[#29252B]">
              Delete Event Request?
            </h3>

            <p className="mt-2 text-sm text-gray-500">
              Are you sure you want to delete this request? This action cannot
              be undone.
            </p>

            {actionError && (
              <p className="mt-4 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-600">
                {actionError}
              </p>
            )}

            <div className="mt-6 flex gap-3">
              <button
                type="button"
                onClick={() => setDeletingId(null)}
                className="flex-1 rounded-xl border border-[#E9DDE3] py-2.5 text-sm font-medium"
              >
                Cancel
              </button>

              <button
                type="button"
                disabled={isMutating}
                onClick={handleDelete}
                className="flex-1 rounded-xl bg-red-500 py-2.5 text-sm font-semibold text-white disabled:opacity-60"
              >
                {isMutating ? "Deleting..." : "Confirm Delete"}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default MyEventRequestsClient;
