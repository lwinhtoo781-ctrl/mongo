import corsHeaders from "@/lib/cors";
import { getClientPromise } from "@/lib/mongodb";
import { ObjectId } from "mongodb";
import { NextResponse } from "next/server";

export async function OPTIONS() {
  return new Response(null, { status: 200, headers: corsHeaders });
}

/**
 * PATCH /api/user/:id
 * Update user
 */
export async function PATCH(req, { params }) {
  try {
    const { id } = params;
    const body = await req.json();

    const client = await getClientPromise();
    const db = client.db("wad-01");

    const result = await db.collection("user").updateOne(
      { _id: new ObjectId(id) },
      { $set: body }
    );

    return NextResponse.json(result, { status: 200, headers: corsHeaders });
  } catch (e) {
    return NextResponse.json(
      { message: e.toString() },
      { status: 500, headers: corsHeaders }
    );
  }
}

/**
 * DELETE /api/user/:id
 * Soft delete (status = DELETED)
 */
export async function DELETE(req, { params }) {
  try {
    const { id } = params;

    const client = await getClientPromise();
    const db = client.db("wad-01");

    const result = await db.collection("user").updateOne(
      { _id: new ObjectId(id) },
      { $set: { status: "DELETED" } }
    );

    return NextResponse.json(result, { status: 200, headers: corsHeaders });
  } catch (e) {
    return NextResponse.json(
      { message: e.toString() },
      { status: 500, headers: corsHeaders }
    );
  }
}