import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { enquiryStatusSchema, isHoneypotFilled, quotationSubmissionSchema } from "@/lib/quotation-schema";

export const submitQuotationEnquiry = createServerFn({ method: "POST" })
  .inputValidator((input) => quotationSubmissionSchema.parse(input))
  .handler(async ({ data }) => {
    if (isHoneypotFilled(data.website)) {
      return { ok: false as const, message: "Your enquiry couldn’t be sent. Please check the form and try again." };
    }

    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data: referenceCode, error } = await supabaseAdmin.rpc("submit_quotation_enquiry", {
      p_submission_key: data.submission_key,
      p_name: data.name,
      p_phone: data.phone,
      p_email: data.email,
      p_location: data.location,
      p_plot_size: data.plot_size,
      p_construction_type: data.construction_type,
      p_floors: data.floors,
      // The generated RPC types omit nullability for numeric arguments, while this function accepts NULL.
      p_estimated_budget: data.estimated_budget as number,
    });

    if (error || typeof referenceCode !== "string" || referenceCode.length === 0) {
      return {
        ok: false as const,
        message: "We couldn’t save your enquiry just yet. Please try again; your details are still in this form.",
      };
    }

    return { ok: true as const, referenceCode };
  });

export const getAdminQuotationEnquiries = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const { data: isAdmin, error: roleError } = await context.supabase.rpc("has_role", {
      _user_id: context.userId,
      _role: "admin",
    });
    if (roleError || isAdmin !== true) throw new Error("Administrator access is required.");

    const { data, error } = await context.supabase
      .from("quotation_enquiries")
      .select("id, reference_code, name, phone, email, location, plot_size, construction_type, floors, estimated_budget, status, created_at")
      .order("created_at", { ascending: false })
      .limit(100);

    if (error) throw new Error("Enquiries could not be loaded.");
    return data ?? [];
  });

const updateStatusSchema = z.object({
  id: z.string().uuid(),
  status: enquiryStatusSchema,
});

export const updateAdminQuotationEnquiryStatus = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input) => updateStatusSchema.parse(input))
  .handler(async ({ data, context }) => {
    const { data: isAdmin, error: roleError } = await context.supabase.rpc("has_role", {
      _user_id: context.userId,
      _role: "admin",
    });
    if (roleError || isAdmin !== true) throw new Error("Administrator access is required.");

    const { data: updated, error } = await context.supabase
      .from("quotation_enquiries")
      .update({ status: data.status })
      .eq("id", data.id)
      .select("id, status")
      .maybeSingle();

    if (error || !updated) throw new Error("The enquiry status could not be updated.");
    return updated;
  });