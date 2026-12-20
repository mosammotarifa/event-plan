import { NextResponse } from "next/server";
import { headers } from "next/headers";
import { auth } from "@/lib/auth";
import { isAdminUser, resolveUserRole } from "@/lib/auth-helpers";
import { getDb } from "@/lib/mongodb";

export async function GET() {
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
        { message: "Only admins can view customer records." },
        { status: 403 },
      );
    }

    const db = await getDb();

    const [users, consultations] = await Promise.all([
      db
        .collection("user")
        .find(
          {},
          {
            projection: {
              name: 1,
              email: 1,
              phone: 1,
              address: 1,
              role: 1,
              image: 1,
              createdAt: 1,
            },
          },
        )
        .sort({ createdAt: -1 })
        .toArray(),
      db
        .collection("consultations")
        .find({})
        .sort({ createdAt: -1 })
        .toArray(),
    ]);

    const bookingsByUserId = new Map();
    const bookingsByEmail = new Map();

    for (const booking of consultations) {
      const serialized = {
        _id: booking._id.toString(),
        consultationTeam: booking.consultationTeam,
        consultationTeamName: booking.consultationTeamName,
        date: booking.date,
        time: booking.time,
        meetingType: booking.meetingType,
        status: booking.status,
        createdAt: booking.createdAt,
      };

      if (booking.userId) {
        const list = bookingsByUserId.get(booking.userId) || [];
        list.push(serialized);
        bookingsByUserId.set(booking.userId, list);
      }

      if (booking.email) {
        const emailKey = booking.email.toLowerCase();
        const list = bookingsByEmail.get(emailKey) || [];
        list.push(serialized);
        bookingsByEmail.set(emailKey, list);
      }
    }

    const customers = users
      .filter((user) => resolveUserRole(user) !== "admin")
      .map((user) => {
        const id = user._id.toString();
        const emailKey = user.email?.toLowerCase();
        const byId = bookingsByUserId.get(id) || [];
        const byEmail = emailKey ? bookingsByEmail.get(emailKey) || [] : [];

        const seenIds = new Set();
        const userBookings = [...byId, ...byEmail].filter((booking) => {
          if (seenIds.has(booking._id)) return false;
          seenIds.add(booking._id);
          return true;
        });

        const pendingCount = userBookings.filter(
          (b) => b.status === "pending",
        ).length;
        const acceptedCount = userBookings.filter(
          (b) => b.status === "accepted",
        ).length;
        const rejectedCount = userBookings.filter(
          (b) => b.status === "rejected",
        ).length;

        return {
          _id: id,
          name: user.name || "Unnamed User",
          email: user.email,
          phone: user.phone || "",
          address: user.address || "",
          image: user.image || "",
          role: "customer",
          createdAt: user.createdAt || null,
          totalBookings: userBookings.length,
          pendingCount,
          acceptedCount,
          rejectedCount,
          hasBooked: userBookings.length > 0,
          latestBooking: userBookings[0] || null,
          bookings: userBookings,
        };
      });

    const bookedCustomersCount = customers.filter((c) => c.hasBooked).length;
    const notBookedCustomersCount = customers.length - bookedCustomersCount;

    return NextResponse.json({
      summary: {
        totalCustomers: customers.length,
        bookedCustomersCount,
        notBookedCustomersCount,
      },
      customers,
    });
  } catch (error) {
    console.error("Failed to fetch customers:", error);
    return NextResponse.json(
      { message: "Failed to fetch customer details." },
      { status: 500 },
    );
  }
}
