import { NextResponse } from "next/server";
import { replicate, CONTROLNET_SCRIBBLE_VERSION } from "@/lib/replicate";

export async function POST(request: Request) {
  try {
    const { image, prompt } = await request.json();

    if (!image || !prompt) {
      return NextResponse.json(
        { error: "Image and prompt are required" },
        { status: 400 }
      );
    }

    if (!process.env.REPLICATE_API_TOKEN) {
      return NextResponse.json(
        { error: "REPLICATE_API_TOKEN is not configured" },
        { status: 500 }
      );
    }

    const prediction = await replicate.predictions.create({
      version: CONTROLNET_SCRIBBLE_VERSION,
      input: {
        image,
        prompt,
        num_samples: "1",
        image_resolution: "512",
        ddim_steps: 20,
        scale: 9,
      },
    });

    return NextResponse.json(
      { id: prediction.id, status: prediction.status },
      { status: 201 }
    );
  } catch (error) {
    console.error("Generation error:", error);
    return NextResponse.json(
      { error: "Failed to create prediction" },
      { status: 500 }
    );
  }
}
