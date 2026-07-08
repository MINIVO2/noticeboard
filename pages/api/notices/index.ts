import type { NextApiRequest, NextApiResponse } from "next";

import { prisma } from "@/lib/prisma";
import { validateNoticeInput } from "@/lib/notices";

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method === "GET") {
    try {
      // Fetching all notices from the database.
      const notices = await prisma.notice.findMany({
        orderBy: [
          { priority: "desc" },
          { publishDate: "desc" },
          { createdAt: "desc" }
        ]
      });

      return res.status(200).json({ notices });
    } catch {
      // Handling unexpected server errors.
      return res.status(500).json({ message: "Unable to fetch notices." });
    }
  }

  if (req.method === "POST") {
    const validation = validateNoticeInput(req.body);

    if (!validation.success) {
      // Validating the request body before saving.
      return res.status(400).json({ errors: validation.errors });
    }

    try {
      const notice = await prisma.notice.create({
        data: validation.data
      });

      return res.status(201).json({ notice });
    } catch {
      // Returning the response to the client.
      return res.status(500).json({ message: "Unable to create the notice." });
    }
  }

  res.setHeader("Allow", ["GET", "POST"]);
  return res.status(405).json({ message: `Method ${req.method} Not Allowed` });
}

