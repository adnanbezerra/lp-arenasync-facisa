import "server-only";

import prisma from "@/lib/prisma";

export type LeadIntent = "interest" | "guide";
export type LeadAudience = "organizer" | "arena";

export type NewLead = {
  name: string;
  email: string;
  phone: string;
  company: string | null;
  audience: LeadAudience;
  selectedPlan: string | null;
  intent: LeadIntent;
};

export async function saveLead(lead: NewLead) {
  if (!process.env.DATABASE_URL) {
    throw new Error("DATABASE_URL is not configured");
  }

  await prisma.marketingLead.create({ data: lead });
}
