import { NextResponse } from "next/server";
import stats from "@/assets/data/globalStats.json";

export async function GET() {
  return NextResponse.json({
    updatedAt: new Date().toISOString(),
    payload: stats
  });
}
