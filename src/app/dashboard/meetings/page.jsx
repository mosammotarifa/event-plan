"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  CalendarDays,
  Clock,
  Mail,
  Phone,
  User,
  Users,
  Loader2,
  Check,
  X,
  ShieldAlert,
  Sparkles,
  UserCheck,
  UserX,
} from "lucide-react";
import {
  getAdminCustomers,
  getMeetings,
  updateMeetingStatus,
} from "@/lib/data";
import { CONSULTATION_TEAMS } from "@/lib/constants";
import { useSession } from "@/lib/auth.client";

const statusBadgeStyles = {
  pending: "bg-amber-100 text-amber-800 border-amber-200",
  accepted: "bg-emerald-100 text-emerald-800 border-emerald-200",
  rejected: "bg-red-100 text-red-700 border-red-200",
};

export default function AdminDashboardPage() {
  const { data: session, isPending: sessionLoading } = useSession();
  const isAdmin = session?.user?.role === "admin";

  const [activeTab, setActiveTab] = useState("bookings");
  const [statusFilter, setStatusFilter] = useState("all");
  const [teamFilter, setTeamFilter] = useState("all");
  const [customerFilter, setCustomerFilter] = useState("all");

  const [meetings, setMeetings] = useState([]);
  const [customerData, setCustomerData] = useState({
    summary: {
      totalCustomers: 0,
      bookedCustomersCount: 0,
      notBookedCustomersCount: 0,
    },
    customers: [],
  });
  const [hasLoaded, setHasLoaded] = useState(false);
  const [error, setError] = useState("");
  const [updatingId, setUpdatingId] = useState(null);
  const [notesById, setNotesById] = useState({});

  useEffect(() => {
    if (sessionLoading || !isAdmin) return;

    let cancelled = false;

    const loadDashboardData = async () => {
      try {
        const [meetingsRes, customersRes] = await Promise.all([
          getMeetings(),
          getAdminCustomers(),
        ]);

        if (!cancelled) {
          setError("");
          setMeetings(Array.isArray(meetingsRes) ? meetingsRes : []);
          if (customersRes?.customers) {
            setCustomerData(customersRes);
          }
        }
      } catch (err) {
        if (!cancelled) {
          setError(err.message || "Failed to load admin dashboard data.");
        }
      } finally {
        if (!cancelled) {
          setHasLoaded(true);
        }
      }
    };

    loadDashboardData();

    return () => {
      cancelled = true;
    };
  }, [sessionLoading, isAdmin]);

  const loading = sessionLoading || (isAdmin && !hasLoaded);

  const handleDecision = async (id, nextStatus) => {
    try {
      setUpdatingId(id);
      setError("");
      const updated = await updateMeetingStatus(id, {
        status: nextStatus,
        adminNote: notesById[id] || "",
      });

      setMeetings((prev) =>
        prev.map((item) => (item._id === id ? updated : item)),
      );
      const customersRes = await getAdminCustomers();
      if (customersRes?.customers) {
        setCustomerData(customersRes);
      }
    } catch (err) {
      setError(err.message || "Failed to update booking status.");
    } finally {
      setUpdatingId(null);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <Loader2 className="animate-spin text-[#722F52]" size={35} />
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <section className="min-h-[60vh] bg-[#FAF8F6] px-4 py-16">
        <div className="mx-auto max-w-lg rounded-2xl border border-[#E9DDE3] bg-white p-8 text-center shadow-sm">
          <ShieldAlert size={40} className="mx-auto text-[#722F52]" />
          <h1 className="mt-4 text-2xl font-bold text-[#29252B]">
            Admin Access Required
          </h1>
          <p className="mt-2 text-sm text-[#777078]">
            This dashboard is restricted to admin accounts. Customers can track
            their appointments in Your Booking.
          </p>
          <Link
            href="/your-booking"
            className="mt-6 inline-block rounded-full bg-[#722F52] px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-[#59233F]"
          >
            Go to Your Booking
          </Link>
        </div>
      </section>
    );
  }

  const pendingCount = meetings.filter((m) => m.status === "pending").length;
  const acceptedCount = meetings.filter((m) => m.status === "accepted").length;

  const filteredMeetings = meetings.filter((m) => {
    const matchesStatus = statusFilter === "all" || m.status === statusFilter;
    const matchesTeam =
      teamFilter === "all" || m.consultationTeam === teamFilter;
    return matchesStatus && matchesTeam;
  });

  const filteredCustomers = customerData.customers.filter((customer) => {
    if (customerFilter === "booked") return customer.hasBooked;
    if (customerFilter === "not-booked") return !customer.hasBooked;
    return true;
  });

  return (
    <section className="min-h-screen bg-[#FAF8F6] px-4 py-12 md:px-8">
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <div className="mb-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#722F52]">
            BLISS HAUS · ADMIN PANEL
          </p>

          <h1 className="mt-2 text-2xl font-bold text-[#29252B] sm:text-3xl">
            Consultation &amp; Customer Management
          </h1>

          <p className="mt-1.5 text-sm text-[#777078]">
            Review consultation requests across all 3 planning teams and view
            both booked and non-booked registered customers.
          </p>
        </div>

        {/* Summary Metrics */}
        <div className="mb-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
          <div className="rounded-xl border border-[#E9DDE3] bg-white p-4 shadow-sm">
            <p className="text-xs text-[#777078]">Total Bookings</p>
            <p className="mt-1 text-2xl font-bold text-[#29252B]">
              {meetings.length}
            </p>
          </div>

          <div className="rounded-xl border border-[#E9DDE3] bg-white p-4 shadow-sm">
            <p className="text-xs text-[#777078]">Pending Approval</p>
            <p className="mt-1 text-2xl font-bold text-amber-600">
              {pendingCount}
            </p>
          </div>

          <div className="rounded-xl border border-[#E9DDE3] bg-white p-4 shadow-sm">
            <p className="text-xs text-[#777078]">Accepted Appointments</p>
            <p className="mt-1 text-2xl font-bold text-emerald-600">
              {acceptedCount}
            </p>
          </div>

          <div className="rounded-xl border border-[#E9DDE3] bg-white p-4 shadow-sm">
            <p className="text-xs text-[#777078]">Registered Customers</p>
            <p className="mt-1 text-2xl font-bold text-[#722F52]">
              {customerData.summary.totalCustomers}
            </p>
            <p className="mt-1 text-[11px] text-[#777078]">
              {customerData.summary.bookedCustomersCount} booked ·{" "}
              {customerData.summary.notBookedCustomersCount} sign-up only
            </p>
          </div>
        </div>

        {error && (
          <p className="mb-6 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-600">
            {error}
          </p>
        )}

        {/* Tabs */}
        <div className="mb-6 flex flex-wrap gap-2 border-b border-[#E9DDE3] pb-4">
          <button
            type="button"
            onClick={() => setActiveTab("bookings")}
            className={`rounded-full px-5 py-2 text-sm font-semibold transition ${
              activeTab === "bookings"
                ? "bg-[#722F52] text-white"
                : "border border-[#E9DDE3] bg-white text-[#29252B] hover:border-[#722F52]"
            }`}
          >
            Consultation Bookings ({meetings.length})
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("customers")}
            className={`rounded-full px-5 py-2 text-sm font-semibold transition ${
              activeTab === "customers"
                ? "bg-[#722F52] text-white"
                : "border border-[#E9DDE3] bg-white text-[#29252B] hover:border-[#722F52]"
            }`}
          >
            All Registered Customers ({customerData.summary.totalCustomers})
          </button>
        </div>

        {activeTab === "bookings" ? (
          <>
            {/* Booking Filters */}
            <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap gap-2">
                {["all", "pending", "accepted", "rejected"].map((status) => (
                  <button
                    key={status}
                    type="button"
                    onClick={() => setStatusFilter(status)}
                    className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold capitalize transition ${
                      statusFilter === status
                        ? "bg-[#29252B] text-white"
                        : "border border-[#E9DDE3] bg-white text-[#6B646A] hover:border-[#722F52]"
                    }`}
                  >
                    {status}
                  </button>
                ))}
              </div>

              <select
                value={teamFilter}
                onChange={(e) => setTeamFilter(e.target.value)}
                className="rounded-lg border border-[#E9DDE3] bg-white px-3.5 py-2 text-xs font-semibold text-[#29252B] outline-none"
              >
                <option value="all">All Consultation Teams</option>
                {CONSULTATION_TEAMS.map((team) => (
                  <option key={team.id} value={team.id}>
                    {team.name}
                  </option>
                ))}
              </select>
            </div>

            {filteredMeetings.length === 0 ? (
              <div className="rounded-xl border border-[#E9DDE3] bg-white p-10 text-center shadow-sm">
                <CalendarDays size={38} className="mx-auto text-[#722F52]" />
                <h2 className="mt-4 text-lg font-bold text-[#29252B]">
                  No Consultation Requests Found
                </h2>
                <p className="mt-1.5 text-sm text-gray-500">
                  Adjust filters or check back when customers submit new
                  requests.
                </p>
              </div>
            ) : (
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {filteredMeetings.map((meeting) => (
                  <article
                    key={meeting._id}
                    className="flex flex-col rounded-xl border border-[#E9DDE3] bg-white p-5 shadow-sm transition hover:shadow-md"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#722F52]">
                          <Sparkles size={12} />
                          {meeting.consultationTeamName || "Consultation"}
                        </p>
                        <h2 className="mt-1 truncate text-base font-bold text-[#29252B]">
                          {meeting.fullName}
                        </h2>
                        <p className="text-xs font-medium text-[#777078]">
                          {meeting.eventType}
                        </p>
                      </div>

                      <span
                        className={`shrink-0 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold capitalize ${
                          statusBadgeStyles[meeting.status] ||
                          statusBadgeStyles.pending
                        }`}
                      >
                        {meeting.status}
                      </span>
                    </div>

                    <div className="mt-4 grid grid-cols-2 gap-2.5 text-xs text-[#6B646A]">
                      <p className="col-span-2 flex items-center gap-2 truncate">
                        <Mail size={14} className="shrink-0 text-[#722F52]" />
                        <span className="truncate">{meeting.email}</span>
                      </p>

                      <p className="flex items-center gap-2">
                        <Phone size={14} className="shrink-0 text-[#722F52]" />
                        <span className="truncate">{meeting.phone}</span>
                      </p>

                      <p className="flex items-center gap-2">
                        <User size={14} className="shrink-0 text-[#722F52]" />
                        <span className="truncate capitalize">
                          {meeting.meetingType}
                        </span>
                      </p>

                      <p className="flex items-center gap-2">
                        <CalendarDays
                          size={14}
                          className="shrink-0 text-[#722F52]"
                        />
                        <span>{meeting.date}</span>
                      </p>

                      <p className="flex items-center gap-2">
                        <Clock size={14} className="shrink-0 text-[#722F52]" />
                        <span>{meeting.time}</span>
                      </p>

                      <p className="col-span-2 flex items-center gap-2">
                        <Users size={14} className="shrink-0 text-[#722F52]" />
                        <span>{meeting.guests || "Not specified"} guests</span>
                      </p>
                    </div>

                    <div className="mt-4 border-t border-gray-100 pt-3">
                      <div className="flex flex-wrap gap-1.5">
                        {meeting.preferredServices?.map((service) => (
                          <span
                            key={service}
                            className="rounded-full bg-[#722F52]/10 px-2.5 py-0.5 text-[11px] font-medium text-[#722F52]"
                          >
                            {service}
                          </span>
                        ))}
                      </div>

                      {meeting.message && (
                        <p className="mt-2.5 line-clamp-2 text-xs leading-5 text-gray-500">
                          {meeting.message}
                        </p>
                      )}
                    </div>

                    {/* Admin Decision Controls */}
                    <div className="mt-auto space-y-2.5 border-t border-gray-100 pt-4">
                      <input
                        type="text"
                        placeholder="Optional note for customer..."
                        value={
                          notesById[meeting._id] ?? meeting.adminNote ?? ""
                        }
                        onChange={(e) =>
                          setNotesById((prev) => ({
                            ...prev,
                            [meeting._id]: e.target.value,
                          }))
                        }
                        className="w-full rounded-lg border border-[#E9DDE3] px-3 py-2 text-xs outline-none focus:border-[#722F52]"
                      />

                      <div className="flex gap-2">
                        <button
                          type="button"
                          disabled={
                            updatingId === meeting._id ||
                            meeting.status === "accepted"
                          }
                          onClick={() =>
                            handleDecision(meeting._id, "accepted")
                          }
                          className="flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-emerald-600 py-2 text-xs font-semibold text-white transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                          <Check size={14} />
                          {meeting.status === "accepted"
                            ? "Accepted"
                            : "Accept"}
                        </button>

                        <button
                          type="button"
                          disabled={
                            updatingId === meeting._id ||
                            meeting.status === "rejected"
                          }
                          onClick={() =>
                            handleDecision(meeting._id, "rejected")
                          }
                          className="flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-red-600 py-2 text-xs font-semibold text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                          <X size={14} />
                          {meeting.status === "rejected"
                            ? "Rejected"
                            : "Reject"}
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </>
        ) : (
          <>
            {/* Customer Filters */}
            <div className="mb-6 flex flex-wrap gap-2">
              {[
                {
                  id: "all",
                  label: `All Customers (${customerData.summary.totalCustomers})`,
                },
                {
                  id: "booked",
                  label: `Has Booked (${customerData.summary.bookedCustomersCount})`,
                },
                {
                  id: "not-booked",
                  label: `Signed Up Only — No Booking (${customerData.summary.notBookedCustomersCount})`,
                },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setCustomerFilter(tab.id)}
                  className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition ${
                    customerFilter === tab.id
                      ? "bg-[#29252B] text-white"
                      : "border border-[#E9DDE3] bg-white text-[#6B646A] hover:border-[#722F52]"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {filteredCustomers.length === 0 ? (
              <div className="rounded-xl border border-[#E9DDE3] bg-white p-10 text-center shadow-sm">
                <Users size={38} className="mx-auto text-[#722F52]" />
                <h2 className="mt-4 text-lg font-bold text-[#29252B]">
                  No Customers Match This Filter
                </h2>
              </div>
            ) : (
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {filteredCustomers.map((customer) => (
                  <article
                    key={customer._id}
                    className="flex flex-col rounded-xl border border-[#E9DDE3] bg-white p-5 shadow-sm"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <h2 className="truncate text-base font-bold text-[#29252B]">
                          {customer.name}
                        </h2>
                        <p className="mt-0.5 truncate text-xs text-[#777078]">
                          {customer.email}
                        </p>
                      </div>

                      {customer.hasBooked ? (
                        <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-800">
                          <UserCheck size={12} />
                          Booked ({customer.totalBookings})
                        </span>
                      ) : (
                        <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-gray-100 px-2.5 py-0.5 text-[11px] font-semibold text-gray-700">
                          <UserX size={12} />
                          Sign-Up Only
                        </span>
                      )}
                    </div>

                    <div className="mt-4 space-y-1.5 text-xs text-[#6B646A]">
                      <p>
                        <span className="font-medium text-[#29252B]">
                          Phone:{" "}
                        </span>
                        {customer.phone || "Not provided"}
                      </p>
                      <p>
                        <span className="font-medium text-[#29252B]">
                          Joined:{" "}
                        </span>
                        {customer.createdAt
                          ? new Date(customer.createdAt).toLocaleDateString()
                          : "N/A"}
                      </p>
                    </div>

                    {customer.hasBooked ? (
                      <div className="mt-4 rounded-xl border border-[#E9DDE3] bg-[#FAF8F6] p-3 text-xs">
                        <p className="font-semibold text-[#722F52]">
                          Latest: {customer.latestBooking?.consultationTeamName}
                        </p>
                        <p className="mt-1 text-[#6B646A]">
                          {customer.latestBooking?.date} at{" "}
                          {customer.latestBooking?.time} ·{" "}
                          <span className="font-semibold capitalize">
                            {customer.latestBooking?.status}
                          </span>
                        </p>
                        <p className="mt-1.5 text-[11px] text-[#777078]">
                          {customer.acceptedCount} accepted ·{" "}
                          {customer.pendingCount} pending ·{" "}
                          {customer.rejectedCount} rejected
                        </p>
                      </div>
                    ) : (
                      <div className="mt-4 rounded-xl border border-dashed border-[#E9DDE3] bg-[#FAF8F6] p-3 text-xs text-[#777078]">
                        Signed up, has not booked a consultation yet.
                      </div>
                    )}
                  </article>
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}
