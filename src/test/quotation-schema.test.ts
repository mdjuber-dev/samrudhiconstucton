import { describe, expect, it } from "vitest";

import {
  ENQUIRY_STATUS_VALUES,
  isHoneypotFilled,
  quotationSubmissionSchema,
} from "@/lib/quotation-schema";

const validSubmission = {
  submission_key: "4e4b98e8-92a9-4c8f-bbb0-d2b1d90cd9ce",
  name: "Asha Rao",
  phone: "+91 98765 43210",
  email: "asha@example.com",
  location: "Mysuru",
  plot_size: "30 x 40 ft",
  construction_type: "residential",
  floors: "2",
  estimated_budget: null,
  website: "",
} as const;

describe("quotation submission validation", () => {
  it("accepts a complete enquiry with an optional budget", () => {
    expect(quotationSubmissionSchema.safeParse(validSubmission).success).toBe(true);
  });

  it("rejects a contact number with fewer than ten digits", () => {
    expect(quotationSubmissionSchema.safeParse({ ...validSubmission, phone: "12345" }).success).toBe(false);
  });

  it("rejects an estimated budget above ₹1,000,000,000", () => {
    expect(quotationSubmissionSchema.safeParse({ ...validSubmission, estimated_budget: 1_000_000_001 }).success).toBe(false);
  });

  it("identifies a filled honeypot without treating an empty field as spam", () => {
    expect(isHoneypotFilled(" ")).toBe(false);
    expect(isHoneypotFilled("website.example")).toBe(true);
  });
});

describe("quotation follow-up statuses", () => {
  it("permits only the five requested statuses", () => {
    expect(ENQUIRY_STATUS_VALUES).toEqual(["New", "Contacted", "Quotation Sent", "Converted", "Closed"]);
  });
});