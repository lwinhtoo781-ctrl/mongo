import corsHeaders from "@/lib/cors";
import { getClientPromise } from "@/lib/mongodb";
import { NextResponse } from "next/server";

/**
 * CORS preflight
 */
export async function OPTIONS() {
  return new Response(null, { status: 200, headers: corsHeaders });
}

/**
 * GET /api/user
 * List all users (READ)
 */
export async function GET() {
  try {
    const client = await getClientPromise();
    const db = client.db("wad-01");

    const users = await db
      .collection("user")
      .find({}, { projection: { password: 0 } }) // hide password
      .toArray();

    return NextResponse.json(users, { status: 200, headers: corsHeaders });
  } catch (e) {
    return NextResponse.json(
      { message: e.toString() },
      { status: 500, headers: corsHeaders }
    );
  }
}

/**
 * POST /api/user
 * Create user (optional but good to have)
 */
export async function POST(req) {
  try {
    const body = await req.json();
    const { username, email, firstname, lastname, status } = body;

    if (!username || !email) {
      return NextResponse.json(
        { message: "username and email are required" },
        { status: 400, headers: corsHeaders }
      );
    }

    const client = await getClientPromise();
    const db = client.db("wad-01");

    const newUser = {
      username,
      email,
      firstname: firstname || "",
      lastname: lastname || "",
      status: status || "ACTIVE",
      createdAt: new Date(),
    };

    const result = await db.collection("user").insertOne(newUser);

    return NextResponse.json(
      { _id: result.insertedId, ...newUser },
      { status: 201, headers: corsHeaders }
    );
  } catch (e) {
    return NextResponse.json(
      { message: e.toString() },
      { status: 500, headers: corsHeaders }
    );
  }
}