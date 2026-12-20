import { NextResponse } from "next/server";
import { ensureConsultationIndexes, getDb } from "@/lib/mongodb";
import { CONSULTATION_TEAM_MAP } from "@/lib/constants";

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const team = searchParams.get("team");
    const date = searchParams.get("date");

    if (!team || !CONSULTATION_TEAM_MAP[team]) {
      return NextResponse.json(
        { message: "Valid consultation team is required." },
        { status: 400 },
      );
    }

    if (!date || !/^\d{4}-\d{2}-\d{2}$/.test(date)) {
      return NextResponse.json(
        { message: "Valid date (YYYY-MM-DD) is required." },
        { status: 400 },
      );
    }

    const db = await getDb();
    await ensureConsultationIndexes(db);

    const activeBookings = await db
      .collection("consultations")
      .find(
        {
          consultationTeam: team,
          date,
          status: { $in: ["pending", "accepted"] },
        },
        { projection: { time: 1, _id: 0 } },
      )
      .toArray();

    return NextResponse.json({
      bookedSlots: activeBookings.map((booking) => booking.time),
    });
  } catch (error) {
    console.error("Availability check failed:", error);
    return NextResponse.json(
      { message: "Failed to check slot availability." },
      { status: 500 },
    );
  }
}
