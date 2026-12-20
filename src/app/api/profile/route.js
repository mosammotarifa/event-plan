import { NextResponse } from "next/server";
import { headers } from "next/headers";
import { ObjectId } from "mongodb";
import { auth } from "@/lib/auth";
import { getDb } from "@/lib/mongodb";

export async function PATCH(request) {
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

    const body = await request.json();
    const { name, phone, address } = body;

    if (!name?.trim()) {
      return NextResponse.json(
        { message: "Name is required." },
        { status: 400 },
      );
    }

    const db = await getDb();
    const filter = ObjectId.isValid(session.user.id)
      ? { _id: new ObjectId(session.user.id) }
      : { email: session.user.email };

    const updated = await db.collection("user").findOneAndUpdate(
      filter,
      {
        $set: {
          name: name.trim(),
          phone: typeof phone === "string" ? phone.trim() : "",
          address: typeof address === "string" ? address.trim() : "",
          updatedAt: new Date(),
        },
      },
      { returnDocument: "after" },
    );

    if (!updated) {
      return NextResponse.json({ message: "User not found." }, { status: 404 });
    }

    return NextResponse.json({
      name: updated.name,
      phone: updated.phone,
      address: updated.address,
    });
  } catch (error) {
    console.error("Failed to update profile:", error);
    return NextResponse.json(
      { message: "Failed to update profile." },
      { status: 500 },
    );
  }
}
