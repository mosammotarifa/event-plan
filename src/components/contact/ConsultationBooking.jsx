"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Video,
  Building2,
  Phone,
  CalendarDays,
  Clock,
  User,
  Mail,
  Users,
  ArrowRight,
  CheckCircle2,
  Sparkles,
  Heart,
  Briefcase,
  Lock,
} from "lucide-react";
import { createMeeting, getSlotAvailability } from "@/lib/data";
import {
  CONSULTATION_TEAM_MAP,
  CONSULTATION_TEAMS,
  CONSULTATION_TIME_SLOTS,
  EVENT_TYPES,
  SERVICE_OPTIONS,
} from "@/lib/constants";
import { useSession } from "@/lib/auth.client";

const teamIcons = {
  "wedding-plan": Heart,
  "corporate-plan": Briefcase,
  "special-plan": Sparkles,
};

const meetingTypes = [
  {
    id: "online",
    title: "Online Meeting",
    description: "Meet us from anywhere",
    icon: Video,
  },
  {
    id: "in-person",
    title: "In-Person Meeting",
    description: "Visit our office",
    icon: Building2,
  },
  {
    id: "phone",
    title: "Phone Call",
    description: "Talk directly with us",
    icon: Phone,
  },
];

export default function ConsultationBooking() {
  const { data: session, isPending: sessionLoading } = useSession();
  const [consultationTeam, setConsultationTeam] = useState("wedding-plan");
  const [meetingType, setMeetingType] = useState("online");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [bookedSlots, setBookedSlots] = useState([]);
  const [checkingSlots, setCheckingSlots] = useState(false);
  const [selectedServices, setSelectedServices] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [submittedBooking, setSubmittedBooking] = useState(null);
  const [formData, setFormData] = useState({
    fullName: null,
    email: null,
    phone: null,
    eventType: "",
    guests: "",
    message: "",
  });

  const effectiveFullName = formData.fullName ?? session?.user?.name ?? "";
  const effectiveEmail = formData.email ?? session?.user?.email ?? "";
  const effectivePhone = formData.phone ?? session?.user?.phone ?? "";

  useEffect(() => {
    let cancelled = false;

    const loadAvailability = async () => {
      if (!consultationTeam || !date) {
        setBookedSlots([]);
        return;
      }

      try {
        setCheckingSlots(true);
        const result = await getSlotAvailability(consultationTeam, date);
        if (!cancelled) {
          const slots = Array.isArray(result?.bookedSlots)
            ? result.bookedSlots
            : [];
          setBookedSlots(slots);
          if (slots.includes(time)) {
            setTime("");
          }
        }
      } catch {
        if (!cancelled) {
          setBookedSlots([]);
        }
      } finally {
        if (!cancelled) {
          setCheckingSlots(false);
        }
      }
    };

    loadAvailability();

    return () => {
      cancelled = true;
    };
  }, [consultationTeam, date, time]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const toggleService = (service) => {
    setSelectedServices((prev) =>
      prev.includes(service)
        ? prev.filter((item) => item !== service)
        : [...prev, service],
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage("");
    setSubmittedBooking(null);

    if (!session?.user) {
      setErrorMessage("Please sign in first to book a consultation.");
      return;
    }

    if (!consultationTeam || !meetingType || !date || !time) {
      setErrorMessage(
        "Please select a consultation team, meeting type, date, and available time.",
      );
      return;
    }

    if (bookedSlots.includes(time)) {
      setErrorMessage(
        "That time slot is already booked. Please choose another available time.",
      );
      setTime("");
      return;
    }

    if (selectedServices.length === 0) {
      setErrorMessage("Please select at least one preferred service.");
      return;
    }

    const bookingData = {
      ...formData,
      fullName: effectiveFullName,
      email: effectiveEmail,
      phone: effectivePhone,
      consultationTeam,
      meetingType,
      date,
      time,
      preferredServices: selectedServices,
    };

    try {
      setIsSubmitting(true);
      const created = await createMeeting(bookingData);
      setSubmittedBooking(created);
      setBookedSlots((prev) => [...prev, time]);
      setDate("");
      setTime("");
      setSelectedServices([]);
      setFormData((prev) => ({
        ...prev,
        eventType: "",
        guests: "",
        message: "",
      }));
    } catch (error) {
      setErrorMessage(error.message || "Booking failed. Please try again.");
      if (date && consultationTeam) {
        try {
          const refreshed = await getSlotAvailability(consultationTeam, date);
          const slots = Array.isArray(refreshed?.bookedSlots)
            ? refreshed.bookedSlots
            : [];
          setBookedSlots(slots);
          if (slots.includes(time)) {
            setTime("");
          }
        } catch {
          // Ignore refresh error
        }
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const activeTeam = CONSULTATION_TEAM_MAP[consultationTeam];

  return (
    <section id="book-consultation" className="bg-[#FAF8F6] py-16 md:py-20">
      <div className="mx-auto max-w-6xl px-4">
        {/* Section Heading */}
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-[#722F52]/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#722F52]">
            <Sparkles size={14} />
            Consultation Booking Only · No Payment Required
          </div>

          <h2 className="text-2xl font-bold leading-tight text-[#29252B] sm:text-3xl md:text-4xl">
            Book Your Personal
            <span className="text-[#722F52]"> Consultation</span>
          </h2>

          <p className="mt-3 text-sm leading-7 text-[#777078] sm:text-base">
            Select one of our three dedicated consultation teams and reserve an
            available date and time. One appointment is reserved per team slot;
            our admin team will review and accept or reject your request.
          </p>
        </div>

        {/* Auth Prompt Banner */}
        {!sessionLoading && !session?.user && (
          <div className="mx-auto mb-8 flex max-w-6xl flex-col items-start justify-between gap-4 rounded-xl border border-[#722F52]/20 bg-white p-5 shadow-sm sm:flex-row sm:items-center">
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#722F52]/10 text-[#722F52]">
                <Lock size={18} />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-[#29252B]">
                  Sign in required to book an appointment
                </h3>
                <p className="mt-0.5 text-xs text-[#777078]">
                  Create a customer account or sign in so you can track admin
                  approval status in Your Booking.
                </p>
              </div>
            </div>

            <div className="flex shrink-0 gap-2.5">
              <Link
                href="/sign-in"
                className="rounded-lg border border-[#722F52] px-4 py-2 text-xs font-semibold text-[#722F52] transition hover:bg-[#722F52] hover:text-white"
              >
                Sign In
              </Link>
              <Link
                href="/sign-up"
                className="rounded-lg bg-[#722F52] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#5B2441]"
              >
                Sign Up
              </Link>
            </div>
          </div>
        )}

        {/* Booking Layout */}
        <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr]">
          {/* Booking Form */}
          <form
            onSubmit={handleSubmit}
            className="rounded-2xl border border-[#E9DDE3] bg-white p-6 shadow-sm md:p-8"
          >
            {submittedBooking && (
              <div className="mb-8 rounded-xl border border-emerald-200 bg-emerald-50 p-5">
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    size={22}
                    className="mt-0.5 shrink-0 text-emerald-600"
                  />
                  <div>
                    <h3 className="text-base font-semibold text-emerald-900">
                      Appointment Request Submitted!
                    </h3>
                    <p className="mt-1 text-sm text-emerald-800">
                      Booked with{" "}
                      <strong>{submittedBooking.consultationTeamName}</strong>{" "}
                      for <strong>{submittedBooking.date}</strong> at{" "}
                      <strong>{submittedBooking.time}</strong>. Status:{" "}
                      <span className="font-semibold uppercase">
                        {submittedBooking.status}
                      </span>{" "}
                      (awaiting admin approval).
                    </p>
                    <Link
                      href="/your-booking"
                      className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-800 underline"
                    >
                      Track status in Your Booking
                      <ArrowRight size={14} />
                    </Link>
                  </div>
                </div>
              </div>
            )}

            {/* Step 01: Consultation Team */}
            <div className="mb-8">
              <h3 className="text-lg font-bold text-[#29252B]">
                01. Choose Consultation Team
              </h3>

              <p className="mt-1 text-sm text-[#777078]">
                Pick the specialized planning team for your event.
              </p>

              <div className="mt-4 grid gap-3.5 sm:grid-cols-3">
                {CONSULTATION_TEAMS.map((team) => {
                  const Icon = teamIcons[team.id] || Sparkles;
                  const active = consultationTeam === team.id;

                  return (
                    <button
                      key={team.id}
                      type="button"
                      onClick={() => {
                        setConsultationTeam(team.id);
                        setTime("");
                      }}
                      className={`flex flex-col rounded-xl border p-4 text-left transition-all ${
                        active
                          ? "border-[#722F52] bg-[#722F52]/5 shadow-sm"
                          : "border-[#E9DDE3] hover:border-[#722F52]/50"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <Icon
                          size={20}
                          className={active ? "text-[#722F52]" : "text-[#9A9097]"}
                        />
                        {active && (
                          <CheckCircle2 size={16} className="text-[#722F52]" />
                        )}
                      </div>

                      <h4 className="mt-3 text-sm font-bold text-[#29252B]">
                        {team.name}
                      </h4>

                      <p className="mt-1 text-[11px] font-medium text-[#722F52]">
                        {team.tagline}
                      </p>

                      <p className="mt-1.5 text-xs leading-5 text-[#777078]">
                        {team.description}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 02: Meeting Type */}
            <div className="mb-8">
              <h3 className="text-lg font-bold text-[#29252B]">
                02. Choose Meeting Type
              </h3>

              <p className="mt-1 text-sm text-[#777078]">
                How would you like to meet our team?
              </p>

              <div className="mt-4 grid gap-3.5 sm:grid-cols-3">
                {meetingTypes.map((item) => {
                  const Icon = item.icon;
                  const active = meetingType === item.id;

                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setMeetingType(item.id)}
                      className={`rounded-xl border p-4 text-left transition-all ${
                        active
                          ? "border-[#722F52] bg-[#722F52]/5 shadow-sm"
                          : "border-[#E9DDE3] hover:border-[#722F52]/50"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <Icon
                          size={20}
                          className={active ? "text-[#722F52]" : "text-[#9A9097]"}
                        />
                        {active && (
                          <CheckCircle2 size={16} className="text-[#722F52]" />
                        )}
                      </div>

                      <h4 className="mt-3 text-sm font-bold text-[#29252B]">
                        {item.title}
                      </h4>

                      <p className="mt-1 text-xs text-[#777078]">
                        {item.description}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 03: Date Selection */}
            <div className="mb-8">
              <h3 className="text-lg font-bold text-[#29252B]">
                03. Select Your Date
              </h3>

              <p className="mt-1 text-sm text-[#777078]">
                Choose your preferred consultation date.
              </p>

              <div className="mt-4 flex items-center gap-3 rounded-xl border border-[#E9DDE3] px-4">
                <CalendarDays size={18} className="text-[#722F52]" />

                <input
                  type="date"
                  value={date}
                  min={new Date().toLocaleDateString("en-CA", {
                    timeZone: "Asia/Dhaka",
                  })}
                  onChange={(e) => {
                    setDate(e.target.value);
                    setTime("");
                  }}
                  required
                  className="w-full bg-transparent py-3.5 text-sm text-[#29252B] outline-none"
                />
              </div>
            </div>

            {/* Step 04: Time Slots */}
            <div className="mb-8">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-lg font-bold text-[#29252B]">
                  04. Choose Your Time
                </h3>
                {checkingSlots && date && (
                  <span className="text-xs text-[#722F52]">
                    Checking availability...
                  </span>
                )}
              </div>

              <p className="mt-1 text-sm text-[#777078]">
                Booked slots for{" "}
                <span className="font-medium text-[#29252B]">
                  {activeTeam?.name}
                </span>{" "}
                are automatically locked.
              </p>

              <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
                {CONSULTATION_TIME_SLOTS.map((slot) => {
                  const isBooked = bookedSlots.includes(slot);
                  const isSelected = time === slot;

                  return (
                    <button
                      key={slot}
                      type="button"
                      disabled={!date || isBooked || checkingSlots}
                      onClick={() => setTime(slot)}
                      className={`rounded-xl border px-3 py-3.5 text-sm font-semibold transition ${
                        isBooked
                          ? "cursor-not-allowed border-red-200 bg-red-50 text-red-400 line-through"
                          : isSelected
                            ? "border-[#722F52] bg-[#722F52] text-white"
                            : "border-[#E9DDE3] text-[#6B646A] hover:border-[#722F52]"
                      } disabled:cursor-not-allowed disabled:opacity-60`}
                    >
                      <Clock size={14} className="mr-1.5 inline" />
                      {slot}
                      {isBooked && (
                        <span className="mt-1 block text-[10px] font-medium no-underline">
                          Booked
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              {!date && (
                <p className="mt-2.5 text-xs text-[#9A9097]">
                  Please select a date first to view open time slots.
                </p>
              )}
            </div>

            {/* Step 05: Personal Information */}
            <div className="mb-8">
              <h3 className="text-lg font-bold text-[#29252B]">
                05. Your Information
              </h3>

              <p className="mt-1 text-sm text-[#777078]">
                Tell us how our admin and consultation team can reach you.
              </p>

              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-[#29252B]">
                    Full Name *
                  </label>

                  <div className="flex items-center rounded-xl border border-[#E9DDE3] px-3.5">
                    <User size={16} className="text-[#722F52]" />

                    <input
                      name="fullName"
                      value={effectiveFullName}
                      onChange={handleChange}
                      placeholder="Your name"
                      required
                      className="w-full bg-transparent px-3 py-3 text-sm outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-[#29252B]">
                    Email Address *
                  </label>

                  <div className="flex items-center rounded-xl border border-[#E9DDE3] px-3.5">
                    <Mail size={16} className="text-[#722F52]" />

                    <input
                      type="email"
                      name="email"
                      value={effectiveEmail}
                      onChange={handleChange}
                      placeholder="you@example.com"
                      required
                      className="w-full bg-transparent px-3 py-3 text-sm outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-[#29252B]">
                    Phone Number *
                  </label>

                  <div className="flex items-center rounded-xl border border-[#E9DDE3] px-3.5">
                    <Phone size={16} className="text-[#722F52]" />

                    <input
                      type="tel"
                      name="phone"
                      value={effectivePhone}
                      onChange={handleChange}
                      placeholder="+880 1XXXXXXXXX"
                      required
                      className="w-full bg-transparent px-3 py-3 text-sm outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-[#29252B]">
                    Event Type *
                  </label>

                  <select
                    name="eventType"
                    value={formData.eventType}
                    onChange={handleChange}
                    required
                    className="w-full rounded-xl border border-[#E9DDE3] bg-white px-3.5 py-3 text-sm outline-none"
                  >
                    <option value="">Select event type</option>
                    {EVENT_TYPES.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* Step 06: Preferred Services */}
            <div className="mb-8">
              <h3 className="mb-1 text-lg font-bold text-[#29252B]">
                06. Preferred Services
              </h3>

              <p className="mb-4 text-sm text-[#777078]">
                Select the services you want to discuss.
              </p>

              <div className="grid gap-3 sm:grid-cols-2">
                {SERVICE_OPTIONS.map((service) => (
                  <label
                    key={service}
                    className={`flex cursor-pointer items-center gap-3 rounded-xl border p-3.5 text-sm transition ${
                      selectedServices.includes(service)
                        ? "border-[#722F52] bg-[#722F52]/5 text-[#722F52]"
                        : "border-[#E9DDE3] text-[#6B646A]"
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={selectedServices.includes(service)}
                      onChange={() => toggleService(service)}
                      className="accent-[#722F52]"
                    />
                    {service}
                  </label>
                ))}
              </div>
            </div>

            {/* Guest Count and Message */}
            <div className="mb-8 grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[#29252B]">
                  Expected Guests
                </label>

                <div className="flex items-center rounded-xl border border-[#E9DDE3] px-3.5">
                  <Users size={16} className="text-[#722F52]" />

                  <input
                    type="number"
                    name="guests"
                    min="1"
                    value={formData.guests}
                    onChange={handleChange}
                    placeholder="e.g. 200"
                    className="w-full bg-transparent px-3 py-3 text-sm outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[#29252B]">
                  Additional Message
                </label>

                <input
                  type="text"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Anything else?"
                  className="w-full rounded-xl border border-[#E9DDE3] px-3.5 py-3 text-sm outline-none"
                />
              </div>
            </div>

            {errorMessage && (
              <p className="mb-4 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-600">
                {errorMessage}
              </p>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={isSubmitting || !session?.user}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#722F52] px-6 py-4 text-sm font-semibold text-white transition hover:bg-[#59233F] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isSubmitting ? "Submitting..." : "Book Consultation (Free)"}
              <ArrowRight size={17} />
            </button>

            <p className="mt-3 text-center text-xs text-[#8A8289]">
              No payment is collected here. Your booking will be reviewed and
              accepted or rejected by our admin team.
            </p>
          </form>

          {/* Right Side Information */}
          <aside className="space-y-5 lg:sticky lg:top-24 lg:self-start">
            {/* Booking Summary */}
            <div className="rounded-2xl bg-[#722F52] p-6 text-white shadow-sm">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/70">
                Your Consultation
              </p>

              <h3 className="mt-3 text-xl font-bold">
                Let&apos;s Make It Special.
              </h3>

              <p className="mt-2 text-sm leading-6 text-white/75">
                One slot per team at any given date and time—first come, first
                reserved.
              </p>

              <div className="mt-6 space-y-4 border-t border-white/20 pt-5 text-sm">
                <div className="flex items-center gap-3">
                  <Sparkles size={17} className="shrink-0" />
                  <div>
                    <p className="text-[11px] text-white/65">
                      Consultation Team
                    </p>
                    <p className="font-medium">{activeTeam?.name}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Video size={17} className="shrink-0" />
                  <div>
                    <p className="text-[11px] text-white/65">Meeting Type</p>
                    <p className="font-medium">
                      {
                        meetingTypes.find((item) => item.id === meetingType)
                          ?.title
                      }
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <CalendarDays size={17} className="shrink-0" />
                  <div>
                    <p className="text-[11px] text-white/65">Preferred Date</p>
                    <p className="font-medium">{date || "Not selected yet"}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Clock size={17} className="shrink-0" />
                  <div>
                    <p className="text-[11px] text-white/65">Preferred Time</p>
                    <p className="font-medium">{time || "Not selected yet"}</p>
                  </div>
                </div>
              </div>

              <div className="mt-6 rounded-xl bg-white/10 p-4">
                <p className="text-xs font-semibold">Approval Process</p>
                <p className="mt-1 text-xs leading-5 text-white/75">
                  Booking only (no payment). Admin will accept or reject your
                  request shortly.
                </p>
              </div>
            </div>

            {/* Extra Information */}
            <div className="rounded-2xl border border-[#E9DDE3] bg-white p-6 shadow-sm">
              <h3 className="text-base font-bold text-[#29252B]">
                Our 3 Consultation Teams
              </h3>

              <div className="mt-4 space-y-3.5">
                {CONSULTATION_TEAMS.map((team) => (
                  <div
                    key={team.id}
                    className="rounded-xl border border-[#E9DDE3] bg-[#FAF8F6] p-3.5"
                  >
                    <p className="text-sm font-semibold text-[#722F52]">
                      {team.name}
                    </p>
                    <p className="mt-1 text-xs leading-5 text-[#6B646A]">
                      {team.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
