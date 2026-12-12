import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    totalTasks: 24,
    doneTasks: 23,
    openTasks: 1,
    capa: 3
  });
}