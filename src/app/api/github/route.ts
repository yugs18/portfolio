import { NextRequest, NextResponse } from "next/server";
import { getGitHubPortfolioData } from "@/lib/github";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  const forceRefresh = request.nextUrl.searchParams.get("refresh") === "1";

  try {
    const payload = await getGitHubPortfolioData(forceRefresh);
    return NextResponse.json(payload, {
      status: 200,
      headers: {
        "Cache-Control": "public, s-maxage=300, stale-while-revalidate=600",
      },
    });
  } catch (error) {
    const message =
      error instanceof Error
        ? error.message
        : "Unable to synchronize with GitHub at this moment.";
    return NextResponse.json(
      {
        error: "GITHUB_SYNC_FAILED",
        message,
      },
      { status: 502 }
    );
  }
}
