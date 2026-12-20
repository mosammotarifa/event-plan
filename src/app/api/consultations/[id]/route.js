import { NextResponse } from "next/server";
import { headers } from "next/headers";
import { ObjectId } from "mongodb";
import { auth } from "@/lib/auth";
import { isAdminUser } from "@/lib/auth-helpers";
import { ensureConsultationIndexes, getDb } from "@/lib/mongodb";

export async function PATCH(request, { params }) {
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

    if (!isAdminUser(session.user)) {
      return NextResponse.json(
        { message: "Only admins can accept or reject appointments." },
        { status: 403 },
      );
    }

    const { id } = await params;
    if (!ObjectId.isValid(id)) {
      return NextResponse.json(
        { message: "Invalid consultation ID." },
        { status: 400 },
      );
    }

    const body = await request.json();
    const { status, adminNote } = body;

    if (!["pending", "accepted", "rejected"].includes(status)) {
      return NextResponse.json(
        { message: "Status must be pending, accepted, or rejected." },
        { status: 400 },
      );
    }

    const db = await getDb();
    await ensureConsultationIndexes(db);

    const updateFields = {
      status,
      reviewedBy: session.user.email,
      reviewedAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    if (typeof adminNote === "string") {
      updateFields.adminNote = adminNote.trim();
    }

    const updated = await db
      .collection("consultations")
      .findOneAndUpdate(
        { _id: new ObjectId(id) },
        { $set: updateFields },
        { returnDocument: "after" },
      );

    if (!updated) {
      return NextResponse.json(
        { message: "Consultation booking not found." },
        { status: 404 },
      );
    }

    return NextResponse.json({
      ...updated,
      _id: updated._id.toString(),
    });
  } catch (error) {
    if (error?.code === 11000) {
      return NextResponse.json(
        {
          message:
            "Cannot accept this slot because another active booking already holds this team, date, and time.",
        },
        { status: 409 },
      );
    }

    console.error("Failed to update consultation:", error);
    return NextResponse.json(
      { message: "Failed to update consultation status." },
      { status: 500 },
    );
  }
}

export async function DELETE(_request, { params }) {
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

    const { id } = await params;
    if (!ObjectId.isValid(id)) {
      return NextResponse.json(
        { message: "Invalid consultation ID." },
        { status: 400 },
      );
    }

    const db = await getDb();
    const existing = await db
      .collection("consultations")
      .findOne({ _id: new ObjectId(id) });

    if (!existing) {
      return NextResponse.json(
        { message: "Consultation booking not found." },
        { status: 404 },
      );
    }

    const admin = isAdminUser(session.user);
    if (!admin) {
      if (existing.userId !== session.user.id) {
        return NextResponse.json(
          { message: "You can only cancel your own appointments." },
          { status: 403 },
        );
      }

      if (existing.status !== "pending") {
        return NextResponse.json(
          { message: "Only pending appointments can be cancelled." },
          { status: 400 },
        );
      }
    }

    await db.collection("consultations").deleteOne({ _id: new ObjectId(id) });

    return NextResponse.json({ message: "Consultation cancelled." });
  } catch (error) {
    console.error("Failed to delete consultation:", error);
    return NextResponse.json(
      { message: "Failed to cancel consultation." },
      { status: 500 },
    );
  }
}
