import { NextRequest, NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";
import { updateVolunteerStatus } from "@/lib/db";

// Helper function to check if the admin is logged in securely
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

// to update volunteer status (Approve/Reject)
export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const authed = await isAuthenticated(request);
  if (!authed) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  
  const { id } = await params;
  const body = await request.json();
  const volunteer = await updateVolunteerStatus(id, body.status);

  if (!volunteer) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  return NextResponse.json({ volunteer });
}