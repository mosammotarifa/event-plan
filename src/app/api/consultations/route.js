import { NextResponse } from "next/server";
import { headers } from "next/headers";
import { auth } from "@/lib/auth";
import { isAdminUser } from "@/lib/auth-helpers";
import { ensureConsultationIndexes, getDb } from "@/lib/mongodb";
import {
  CONSULTATION_TEAM_MAP,
  CONSULTATION_TIME_SLOTS,
} from "@/lib/constants";

function serializeConsultation(doc) {
  return {
    ...doc,
    _id: doc._id.toString(),
  };
}

export async function GET(request) {
  try {
    const session = await auth.api.getSession({
      headers: await headers(),
    });

    if (!session?.user) {
      return NextResponse.json(
        { message: "Authentication required." },
        { status: 401 },
      );
    }

    const db = await getDb();
    await ensureConsultationIndexes(db);

    const admin = isAdminUser(session.user);
    const { searchParams } = new URL(request.url);
    const statusFilter = searchParams.get("status");
    const teamFilter = searchParams.get("team");

    const query = admin ? {} : { userId: session.user.id };

    if (
      admin &&
      statusFilter &&
      ["pending", "accepted", "rejected"].includes(statusFilter)
    ) {
      query.status = statusFilter;
    }

    if (admin && teamFilter && CONSULTATION_TEAM_MAP[teamFilter]) {
      query.consultationTeam = teamFilter;
    }

    const bookings = await db
      .collection("consultations")
      .find(query)
      .sort({ createdAt: -1 })
      .toArray();

    return NextResponse.json(bookings.map(serializeConsultation));
  } catch (error) {
    console.error("Failed to fetch consultations:", error);
    return NextResponse.json(
      { message: "Failed to fetch consultations." },
      { status: 500 },
    );
  }
}

export async function POST(request) {
  try {
    const session = await auth.api.getSession({
      headers: await headers(),
    });

    if (!session?.user) {
      return NextResponse.json(
        { message: "Please sign in to book a consultation." },
        { status: 401 },
      );
    }

    const body = await request.json();
    const {
      consultationTeam,
      meetingType,
      date,
      time,
      fullName,
      email,
      phone,
      eventType,
      guests,
      preferredServices,
      message,
    } = body;

    const team = CONSULTATION_TEAM_MAP[consultationTeam];
    if (!team) {
      return NextResponse.json(
        { message: "Please select a valid consultation team." },
        { status: 400 },
      );
    }

    if (!["online", "in-person", "phone"].includes(meetingType)) {
      return NextResponse.json(
        { message: "Please select a valid meeting type." },
        { status: 400 },
      );
    }

    if (!date || !/^\d{4}-\d{2}-\d{2}$/.test(date)) {
      return NextResponse.json(
        { message: "Please select a valid consultation date." },
        { status: 400 },
      );
    }

    const todayDhaka = new Date().toLocaleDateString("en-CA", {
      timeZone: "Asia/Dhaka",
    });
    if (date < todayDhaka) {
      return NextResponse.json(
        { message: "Cannot book a consultation in the past." },
        { status: 400 },
      );
    }

    if (!time || !CONSULTATION_TIME_SLOTS.includes(time)) {
      return NextResponse.json(
        { message: "Please choose a valid consultation time slot." },
        { status: 400 },
      );
    }

    if (!fullName?.trim() || !email?.trim() || !phone?.trim() || !eventType) {
      return NextResponse.json(
        { message: "Please fill in all required personal and event details." },
        { status: 400 },
      );
    }

    if (!Array.isArray(preferredServices) || preferredServices.length === 0) {
      return NextResponse.json(
        { message: "Please select at least one preferred service." },
        { status: 400 },
      );
    }

    const db = await getDb();
    await ensureConsultationIndexes(db);

    const now = new Date().toISOString();
    const doc = {
      userId: session.user.id,
      consultationTeam: team.id,
      consultationTeamName: team.name,
      meetingType,
      date,
      time,
      fullName: fullName.trim(),
      email: email.trim().toLowerCase(),
      phone: phone.trim(),
      eventType,
      guests: guests ? String(guests).trim() : "",
      preferredServices,
      message: message ? String(message).trim() : "",
      status: "pending",
      adminNote: "",
      createdAt: now,
      updatedAt: now,
    };

    const result = await db.collection("consultations").insertOne(doc);

    return NextResponse.json(
      serializeConsultation({ ...doc, _id: result.insertedId }),
      { status: 201 },
    );
  } catch (error) {
    if (error?.code === 11000) {
      return NextResponse.json(
        {
          message:
            "This time slot is already booked for the selected consultation team. Please choose another time.",
        },
        { status: 409 },
      );
    }

    console.error("Failed to create consultation:", error);
    return NextResponse.json(
      { message: "Failed to book consultation." },
      { status: 500 },
    );
  }
}
