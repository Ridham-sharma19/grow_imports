import { NextResponse } from "next/server";

import { parseCSV } from "@/lib/csv";
import { mapToCRM } from "@/lib/crm";

export async function POST(request: Request) {
  try {
    const formData = await request.formData();

    const file = formData.get("file");

    if (!(file instanceof File)) {
      return NextResponse.json(
        {
          success: false,
          message: "CSV file is required.",
        },
        { status: 400 }
      );
    }

    
    const rows = await parseCSV(file);
   
    const result = await mapToCRM(rows);

    return NextResponse.json({
      success: true,
      ...result,
    });

  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        message: error instanceof Error
          ? error.message
          : "Internal Server Error",
      },
      { status: 500 }
    );
  }
}