"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  CalendarDays,
  Clock,
  Sparkles,
  Video,
  Trash2,
  ArrowUpRight,
  Loader2,
} from "lucide-react";
import { cancelMeeting, getMeetings } from "@/lib/data";

const statusStyles = {
  pending: "bg-amber-100 text-amber-800 border-amber-200",
  accepted: "bg-emerald-100 text-emerald-800 border-emerald-200",
  rejected: "bg-red-100 text-red-700 border-red-200",
};

const MyConsultations = () => {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [cancellingId, setCancellingId] = useState(null);

  useEffect(() => {
    const loadAppointments = async () => {
      try {
        const data = await getMeetings();
        setAppointments(Array.isArray(data) ? data : []);
      } catch (err) {
        setError(err.message || "Failed to load your appointments.");
      } finally {
        setLoading(false);
      }
    };

    loadAppointments();
  }, []);

  const handleCancel = async (id) => {
    try {
      setCancellingId(id);
      await cancelMeeting(id);
      setAppointments((prev) => prev.filter((item) => item._id !== id));
    } catch (err) {
      setError(err.message || "Failed to cancel appointment.");
    } finally {
      setCancellingId(null);
    }
  };

  return (
    <section className="bg-white px-4 py-12 md:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#722F52]">
              <Sparkles size={15} />
              Consultation Appointments
            </p>
            <h1 className="mt-2 text-2xl font-bold text-[#29252B] sm:text-3xl">
              My Consultation Bookings
            </h1>
            <p className="mt-1.5 text-sm text-gray-500">
              Track admin approval for your scheduled team consultations.
            </p>
          </div>

          <Link
            href="/contact-us#book-consultation"
            className="inline-flex items-center gap-2 self-start rounded-full bg-[#722F52] px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-[#59233F] sm:text-sm"
          >
            Book New Consultation
            <ArrowUpRight size={16} />
          </Link>
        </div>

        {error && (
          <p className="mb-6 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-600">
            {error}
          </p>
        )}

        {loading ? (
          <div className="flex justify-center py-12">
            <Loader2 className="animate-spin text-[#722F52]" size={28} />
          </div>
        ) : appointments.length === 0 ? (
          <div className="rounded-xl border border-[#E9DDE3] bg-[#FAF8F6] p-8 text-center">
            <CalendarDays size={36} className="mx-auto text-[#722F52]" />
            <h2 className="mt-3 text-lg font-semibold text-[#29252B]">
              No Consultation Appointments Yet
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              Choose Team Wedding Plan, Team Corporate Plan, or Team Special
              Plan to reserve a slot.
            </p>
          </div>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {appointments.map((appointment) => (
              <article
                key={appointment._id}
                className="flex flex-col rounded-xl border border-[#E9DDE3] bg-[#FAF8F6] p-5 shadow-sm"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#722F52]">
                      {appointment.consultationTeamName || "Consultation Team"}
                    </p>
                    <h3 className="mt-1 text-base font-bold text-[#29252B]">
                      {appointment.eventType}
                    </h3>
                  </div>

                  <span
                    className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold capitalize ${
                      statusStyles[appointment.status] || statusStyles.pending
                    }`}
                  >
                    {appointment.status}
                  </span>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-2.5 text-xs text-gray-600">
                  <p className="flex items-center gap-1.5">
                    <CalendarDays size={14} className="text-[#722F52]" />
                    {appointment.date}
                  </p>
                  <p className="flex items-center gap-1.5">
                    <Clock size={14} className="text-[#722F52]" />
                    {appointment.time}
                  </p>
                  <p className="col-span-2 flex items-center gap-1.5">
                    <Video size={14} className="text-[#722F52]" />
                    <span className="capitalize">
                      {appointment.meetingType} meeting
                    </span>
                  </p>
                </div>

                {appointment.preferredServices?.length > 0 && (
                  <div className="mt-3 flex flex-wrap gap-1.5 border-t border-[#E9DDE3] pt-3">
                    {appointment.preferredServices.map((service) => (
                      <span
                        key={service}
                        className="rounded-full bg-white px-2.5 py-1 text-[11px] font-medium text-[#722F52]"
                      >
                        {service}
                      </span>
                    ))}
                  </div>
                )}

                {appointment.adminNote && (
                  <p className="mt-3 rounded-lg bg-white p-2.5 text-xs text-gray-600">
                    <span className="font-semibold text-[#29252B]">
                      Admin note:{" "}
                    </span>
                    {appointment.adminNote}
                  </p>
                )}

                {appointment.status === "pending" && (
                  <button
                    type="button"
                    disabled={cancellingId === appointment._id}
                    onClick={() => handleCancel(appointment._id)}
                    className="mt-auto inline-flex items-center justify-center gap-1.5 pt-4 text-xs font-semibold text-red-600 hover:underline disabled:opacity-50"
                  >
                    <Trash2 size={13} />
                    {cancellingId === appointment._id
                      ? "Cancelling..."
                      : "Cancel Pending Request"}
                  </button>
                )}
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default MyConsultations;
