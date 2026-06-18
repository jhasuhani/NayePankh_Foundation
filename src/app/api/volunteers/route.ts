import { NextRequest, NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";
import {
  createVolunteer,
  getAllVolunteers,
  getVolunteerStats,
} from "@/lib/db";

async function isAuthenticated(request: NextRequest) {
  const authHeader = request.headers.get("authorization");
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return false;
  }
  const token = authHeader.split(" ")[1];
  const { data: { user }, error } = await supabase.auth.getUser(token);
  if (error || !user) return false;
  return true;
}

export async function GET(request: NextRequest) {
  const authed = await isAuthenticated(request);
  if (!authed) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const volunteers = await getAllVolunteers();
  const stats = await getVolunteerStats();
  return NextResponse.json({ volunteers, stats });
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, email, phone, city, age, skills, message } = body;

    if (!name || !email || !phone || !city) {
      return NextResponse.json(
        { error: "Name, email, phone, and city are required" },
        { status: 400 }
      );
    }

    const volunteer = await createVolunteer({
      name,
      email,
      phone,
      city,
      age: age ?? null,
      skills: skills ?? null,
      message: message ?? null,
    });

    return NextResponse.json({ volunteer }, { status: 201 });
  } catch (error: any) {
    console.error("ACTUAL POSTGRESQL ERROR:", error);
    return NextResponse.json({ error: error.message || "Failed to create volunteer" }, { status: 500 });
  }
}
