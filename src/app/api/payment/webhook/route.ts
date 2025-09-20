import { processStripeWehookEvent } from "@/lib/actions/payment";
import { errorResponse, successResponse } from "@/lib/utils";

export async function POST(request: Request) {
  try {
    await processStripeWehookEvent(request);
  } catch (_) {}
  return successResponse({}, "Success", 200);
}
