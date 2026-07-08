import { NoticeCategory, NoticePriority, type Notice } from "@prisma/client";

export const categoryOptions = [
  { label: "Exam", value: NoticeCategory.EXAM },
  { label: "Event", value: NoticeCategory.EVENT },
  { label: "General", value: NoticeCategory.GENERAL }
] as const;

export const priorityOptions = [
  { label: "Normal", value: NoticePriority.NORMAL },
  { label: "Urgent", value: NoticePriority.URGENT }
] as const;

export type NoticeFormValues = {
  title: string;
  body: string;
  category: NoticeCategory;
  priority: NoticePriority;
  publishDate: string;
  imageUrl: string;
};

export type NoticePayload = {
  title: string;
  body: string;
  category: NoticeCategory;
  priority: NoticePriority;
  publishDate: Date;
  imageUrl: string | null;
};

export type NoticeRecord = Omit<Notice, "publishDate" | "createdAt" | "updatedAt"> & {
  publishDate: string;
  createdAt: string;
  updatedAt: string;
};

export type ValidationResult =
  | { success: true; data: NoticePayload }
  | { success: false; errors: string[] };

export function getNoticeFormValues(notice?: Notice): NoticeFormValues {
  if (!notice) {
    return {
      title: "",
      body: "",
      category: NoticeCategory.GENERAL,
      priority: NoticePriority.NORMAL,
      publishDate: new Date().toISOString().slice(0, 10),
      imageUrl: ""
    };
  }

  return {
    title: notice.title,
    body: notice.body,
    category: notice.category,
    priority: notice.priority,
    publishDate: notice.publishDate.toISOString().slice(0, 10),
    imageUrl: notice.imageUrl ?? ""
  };
}

export function getNoticeFormValuesFromRecord(notice: NoticeRecord): NoticeFormValues {
  return {
    title: notice.title,
    body: notice.body,
    category: notice.category,
    priority: notice.priority,
    publishDate: notice.publishDate.slice(0, 10),
    imageUrl: notice.imageUrl ?? ""
  };
}

export function validateNoticeInput(body: unknown): ValidationResult {
  if (!body || typeof body !== "object") {
    return {
      success: false,
      errors: ["Request body must be a valid object."]
    };
  }

  const payload = body as Record<string, unknown>;
  const title = typeof payload.title === "string" ? payload.title.trim() : "";
  const noticeBody = typeof payload.body === "string" ? payload.body.trim() : "";
  const category = payload.category;
  const priority = payload.priority;
  const publishDateValue = payload.publishDate;
  const imageUrlValue = typeof payload.imageUrl === "string" ? payload.imageUrl.trim() : "";

  const errors: string[] = [];

  if (!title) {
    errors.push("Title is required.");
  }

  if (!noticeBody) {
    errors.push("Body is required.");
  }

  if (!Object.values(NoticeCategory).includes(category as NoticeCategory)) {
    errors.push("Category must be Exam, Event, or General.");
  }

  if (!Object.values(NoticePriority).includes(priority as NoticePriority)) {
    errors.push("Priority must be Normal or Urgent.");
  }

  const publishDate = new Date(String(publishDateValue));

  if (!publishDateValue || Number.isNaN(publishDate.getTime())) {
    errors.push("Publish date is invalid.");
  }

  if (imageUrlValue) {
    try {
      const parsedUrl = new URL(imageUrlValue);

      if (!["http:", "https:"].includes(parsedUrl.protocol)) {
        errors.push("Image URL must start with http or https.");
      }
    } catch {
      errors.push("Image URL is invalid.");
    }
  }

  if (errors.length > 0) {
    return {
      success: false,
      errors
    };
  }

  return {
    success: true,
    data: {
      title,
      body: noticeBody,
      category: category as NoticeCategory,
      priority: priority as NoticePriority,
      publishDate,
      imageUrl: imageUrlValue || null
    }
  };
}

export function formatCategory(category: NoticeCategory): string {
  switch (category) {
    case NoticeCategory.EXAM:
      return "Exam";
    case NoticeCategory.EVENT:
      return "Event";
    case NoticeCategory.GENERAL:
      return "General";
    default:
      return category;
  }
}

export function formatPriority(priority: NoticePriority): string {
  return priority === NoticePriority.URGENT ? "Urgent" : "Normal";
}

export function formatPublishDate(date: Date): string {
  return new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric"
  }).format(date);
}

export function formatPublishDateFromString(date: string): string {
  return formatPublishDate(new Date(date));
}
