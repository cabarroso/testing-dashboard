import { triggerWorkflow } from "@/lib/github";
import { getServerSession } from "next-auth";

export async function POST(req: Request) {
  const session = await getServerSession();

  if (!session) {
    return Response.json(
      {
        error: "Unauthorized",
      },
      {
        status: 401,
      },
    );
  }

  try {
    const body = await req.json();

    const suite = body.suite;

    await triggerWorkflow(suite);

    return Response.json({
      success: true,
    });
  } catch (error) {
    return Response.json(
      {
        success: false,
        error,
      },
      {
        status: 500,
      },
    );
  }
}
