import type { NextApiRequest, NextApiResponse } from "next";

import { prisma } from "@/lib/prisma";
import { validateNoticeInput } from "@/lib/notices";

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  const id = Number(req.query.id);

  if (Number.isNaN(id)) {
    return res.status(400).json({ message: "Notice id is invalid." });
  }

  if (req.method === "GET") {
    try {
      const notice = await prisma.notice.findUnique({
        where: { id }
      });

      if (!notice) {
        return res.status(404).json({ message: "Notice not found." });
      }

      return res.status(200).json({ notice });
    } catch {
      return res.status(500).json({ message: "Unable to fetch the notice." });
    }
  }

  if (req.method === "PUT") {
    const validation = validateNoticeInput(req.body);

    if (!validation.success) {
      return res.status(400).json({ errors: validation.errors });
    }

    try {
      // Checking whether the notice exists.
      const existingNotice = await prisma.notice.findUnique({
        where: { id }
      });

      if (!existingNotice) {
        return res.status(404).json({ message: "Notice not found." });
      }

      // Updating the existing notice.
      const notice = await prisma.notice.update({
        where: { id },
        data: validation.data
      });

      return res.status(200).json({ notice });
    } catch {
      return res.status(500).json({ message: "Unable to update the notice." });
    }
  }

  if (req.method === "DELETE") {
    try {
      const existingNotice = await prisma.notice.findUnique({
        where: { id }
      });

      if (!existingNotice) {
        return res.status(404).json({ message: "Notice not found." });
      }

      await prisma.notice.delete({
        where: { id }
      });

      return res.status(200).json({ message: "Notice deleted successfully." });
    } catch {
      return res.status(500).json({ message: "Unable to delete the notice." });
    }
  }

  res.setHeader("Allow", ["GET", "PUT", "DELETE"]);
  return res.status(405).json({ message: `Method ${req.method} Not Allowed` });
}

