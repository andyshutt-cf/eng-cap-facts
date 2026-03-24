export const runtime = "nodejs";

import { NextResponse } from "next/server";
import { fetchEngineeringEmployees } from "@/lib/hibob/people-search";
import { transformToStats } from "@/lib/hibob/transform";

export async function GET() {
  try {
    const fetchResult = await fetchEngineeringEmployees();
    const stats = transformToStats(fetchResult);
    return NextResponse.json(stats);
  } catch (error) {
    console.error("Failed to fetch engineering stats:", error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Unknown error" },
      { status: 500 }
    );
  }
}
