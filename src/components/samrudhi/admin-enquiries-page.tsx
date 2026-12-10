import { useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { LogOut, RefreshCw } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { SiteFooter, SiteHeader } from "@/components/samrudhi/site-shell";
import { supabase } from "@/integrations/supabase/client";
import { getAdminQuotationEnquiries, updateAdminQuotationEnquiryStatus } from "@/lib/quotation.functions";
import { ENQUIRY_STATUS_VALUES, enquiryStatusSchema } from "@/lib/quotation-schema";
import { COMPANY } from "@/lib/samrudhi-content";
import type { Tables } from "@/integrations/supabase/types";

type Enquiry = Pick<
  Tables<"quotation_enquiries">,
  | "id"
  | "reference_code"
  | "name"
  | "phone"
  | "email"
  | "location"
  | "plot_size"
  | "construction_type"
  | "floors"
  | "estimated_budget"
  | "status"
  | "created_at"
>;

const dateFormatter = new Intl.DateTimeFormat("en-IN", { dateStyle: "medium", timeStyle: "short" });
const budgetFormatter = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 });

function formatBudget(value: number | null) {
  return value === null ? "Not provided" : budgetFormatter.format(value);
}

function EnquiryStatus({ enquiry, onChange, disabled = false }: { enquiry: Enquiry; onChange: (status: Enquiry["status"]) => void; disabled?: boolean }) {
  return (
    <Select
      disabled={disabled}
      onValueChange={(value) => {
        const parsed = enquiryStatusSchema.safeParse(value);
        if (parsed.success) onChange(parsed.data);
      }}
      value={enquiry.status}
    >
      <SelectTrigger aria-label={`Follow-up status for ${enquiry.reference_code}`} className="min-w-40 bg-background">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {ENQUIRY_STATUS_VALUES.map((status) => <SelectItem key={status} value={status}>{status}</SelectItem>)}
      </SelectContent>
    </Select>
  );
}

export function AdminEnquiriesPage() {
  const loadEnquiries = useServerFn(getAdminQuotationEnquiries);
  const updateStatus = useServerFn(updateAdminQuotationEnquiryStatus);
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const { data: enquiries = [], error, isPending, refetch } = useQuery({
    queryKey: ["admin", "quotation-enquiries"],
    queryFn: () => loadEnquiries(),
  });

  async function handleStatusChange(id: string, status: Enquiry["status"]) {
    setUpdatingId(id);
    setNotice(null);
    try {
      await updateStatus({ data: { id, status } });
      await queryClient.invalidateQueries({ queryKey: ["admin", "quotation-enquiries"] });
      setNotice("Follow-up status updated.");
    } catch {
      setNotice("The status could not be updated. Please try again.");
    } finally {
      setUpdatingId(null);
    }
  }

  async function handleSignOut() {
    await queryClient.cancelQueries();
    queryClient.clear();
    const { error: signOutError } = await supabase.auth.signOut();
    if (signOutError) {
      setNotice("Sign-out could not be completed. Please try again.");
      return;
    }
    await navigate({ to: "/auth", replace: true });
  }

  const isAdminDenied = error instanceof Error && error.message.toLowerCase().includes("administrator");

  return (
    <>
      <SiteHeader />
      <main className="min-h-[65vh] bg-muted py-8 sm:py-12">
        <div className="site-container">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-border pb-5">
            <div>
              <p className="section-kicker">Private workspace</p>
              <h1 className="display-font mt-2 text-4xl font-semibold leading-tight text-primary sm:text-5xl">Customer enquiries</h1>
              <p className="mt-2 text-sm text-muted-foreground">Project details and follow-up status, newest first.</p>
            </div>
            <div className="flex gap-2">
              <Button disabled={isPending} onClick={() => { void refetch(); }} size="sm" variant="outline">
                <RefreshCw aria-hidden="true" /> Refresh
              </Button>
              <Button onClick={() => { void handleSignOut(); }} size="sm" variant="outline">
                <LogOut aria-hidden="true" /> Sign out
              </Button>
            </div>
          </div>

          {notice ? <p className="mt-4 border border-border bg-background px-4 py-3 text-sm text-foreground" role="status">{notice}</p> : null}

          {isPending ? (
            <div className="mt-6 grid min-h-48 place-items-center border border-border bg-background text-sm text-muted-foreground" role="status">Loading enquiries…</div>
          ) : isAdminDenied ? (
            <div className="mt-6 border border-secondary/50 bg-background p-6 sm:p-8">
              <h2 className="font-display text-2xl font-semibold text-primary">Administrator access isn’t assigned</h2>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">
                This account is signed in, but it has not been assigned Samrudhi administrator access. Contact {COMPANY.contactName} at {COMPANY.phone} to confirm the authorized account.
              </p>
            </div>
          ) : error ? (
            <div className="mt-6 border border-destructive/30 bg-background p-6 text-sm text-destructive" role="alert">Enquiries could not be loaded. Please refresh and try again.</div>
          ) : enquiries.length === 0 ? (
            <div className="mt-6 grid min-h-48 place-items-center border border-dashed border-border bg-background px-5 py-10 text-center">
              <div>
                <h2 className="font-display text-2xl font-semibold text-primary">No enquiries yet</h2>
                <p className="mt-2 text-sm text-muted-foreground">New customer requests will appear here after they are saved.</p>
              </div>
            </div>
          ) : (
            <>
              <p className="mt-5 text-xs font-semibold uppercase text-muted-foreground">Showing {enquiries.length} {enquiries.length === 1 ? "enquiry" : "enquiries"}</p>
              <div className="mt-3 hidden overflow-x-auto border border-border bg-background lg:block">
                <table className="w-full min-w-[72rem] border-collapse text-left text-sm">
                  <thead className="bg-primary text-primary-foreground">
                    <tr>
                      <th className="px-3 py-3 font-semibold" scope="col">Reference / date</th>
                      <th className="px-3 py-3 font-semibold" scope="col">Customer</th>
                      <th className="px-3 py-3 font-semibold" scope="col">Contact</th>
                      <th className="px-3 py-3 font-semibold" scope="col">Project</th>
                      <th className="px-3 py-3 font-semibold" scope="col">Plot / floors</th>
                      <th className="px-3 py-3 font-semibold" scope="col">Budget</th>
                      <th className="px-3 py-3 font-semibold" scope="col">Follow-up</th>
                    </tr>
                  </thead>
                  <tbody>
                    {enquiries.map((enquiry) => (
                      <tr className="border-t border-border align-top" key={enquiry.id}>
                        <td className="px-3 py-3">
                          <p className="font-semibold text-primary">{enquiry.reference_code}</p>
                          <p className="mt-1 text-xs text-muted-foreground">{dateFormatter.format(new Date(enquiry.created_at))}</p>
                        </td>
                        <td className="px-3 py-3 font-medium">{enquiry.name}</td>
                        <td className="px-3 py-3">
                          <a className="block text-primary underline-offset-2 hover:underline" href={`tel:${enquiry.phone}`}>{enquiry.phone}</a>
                          <a className="mt-1 block text-xs text-muted-foreground underline-offset-2 hover:underline" href={`mailto:${enquiry.email}`}>{enquiry.email}</a>
                        </td>
                        <td className="max-w-56 px-3 py-3">
                          <p>{enquiry.construction_type.replaceAll("-", " ")}</p>
                          <p className="mt-1 text-xs text-muted-foreground">{enquiry.location}</p>
                        </td>
                        <td className="px-3 py-3 text-xs text-muted-foreground">{enquiry.plot_size}<br />{enquiry.floors} floors</td>
                        <td className="whitespace-nowrap px-3 py-3">{formatBudget(enquiry.estimated_budget)}</td>
                        <td className="px-3 py-3"><EnquiryStatus disabled={updatingId === enquiry.id} enquiry={enquiry} onChange={(status) => { void handleStatusChange(enquiry.id, status); }} /></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="mt-3 grid gap-3 lg:hidden">
                {enquiries.map((enquiry) => (
                  <article className="min-w-0 border border-border bg-background p-4" key={enquiry.id}>
                    <div className="flex flex-wrap items-start justify-between gap-3 border-b border-border pb-3">
                      <div className="min-w-0">
                        <p className="break-all font-semibold text-primary">{enquiry.reference_code}</p>
                        <p className="mt-1 text-xs text-muted-foreground">{dateFormatter.format(new Date(enquiry.created_at))}</p>
                      </div>
                      <p className="text-sm font-semibold">{formatBudget(enquiry.estimated_budget)}</p>
                    </div>
                    <h2 className="mt-3 text-lg font-semibold">{enquiry.name}</h2>
                    <div className="mt-2 grid grid-cols-2 gap-3 text-sm">
                      <div className="min-w-0"><p className="text-xs text-muted-foreground">Phone</p><a className="break-all text-primary" href={`tel:${enquiry.phone}`}>{enquiry.phone}</a></div>
                      <div className="min-w-0"><p className="text-xs text-muted-foreground">Email</p><a className="break-all text-primary" href={`mailto:${enquiry.email}`}>{enquiry.email}</a></div>
                      <div><p className="text-xs text-muted-foreground">Project location</p><p>{enquiry.location}</p></div>
                      <div><p className="text-xs text-muted-foreground">Plot / floors</p><p>{enquiry.plot_size} · {enquiry.floors} floors</p></div>
                      <div className="col-span-2"><p className="text-xs text-muted-foreground">Construction type</p><p>{enquiry.construction_type.replaceAll("-", " ")}</p></div>
                    </div>
                    <div className="mt-4 border-t border-border pt-3">
                      <p className="mb-2 text-xs font-semibold text-muted-foreground">Follow-up status</p>
                      <EnquiryStatus disabled={updatingId === enquiry.id} enquiry={enquiry} onChange={(status) => { void handleStatusChange(enquiry.id, status); }} />
                    </div>
                  </article>
                ))}
              </div>
            </>
          )}
        </div>
      </main>
      <SiteFooter />
    </>
  );
}