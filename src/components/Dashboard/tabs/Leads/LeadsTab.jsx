"use client";

import React, { useState } from "react";
import { useDashboard } from "@/components/Dashboard/DashboardContext";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
  SheetFooter
} from "@/components/ui/sheet";
import {
  Inbox,
  Search,
  Mail,
  Phone,
  Calendar,
  User,
  ArrowUpRight,
  CheckCircle2,
  Shield,
  Copy,
  ExternalLink,
  Sparkles,
  Filter
} from "lucide-react";

const LeadsTab = () => {
  const { activeClient, role, leads } = useDashboard();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedLeadForSheet, setSelectedLeadForSheet] = useState(null);
  const [copiedNotice, setCopiedNotice] = useState(false);

  const clientLeads = role === "client" 
    ? leads.filter((l) => l.clientSlug === activeClient?.slug)
    : leads.filter((l) => l.clientSlug === activeClient?.slug || activeClient?.slug === "egostix-internal");

  const filteredLeads = clientLeads.filter(
    (l) =>
      l.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      l.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleCopyData = () => {
    if (!selectedLeadForSheet) return;
    const text = `Name: ${selectedLeadForSheet.name}\nEmail: ${selectedLeadForSheet.email}\nPhone: ${selectedLeadForSheet.phone || 'N/A'}`;
    navigator.clipboard.writeText(text);
    setCopiedNotice(true);
    setTimeout(() => setCopiedNotice(false), 2500);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      {/* Filter and Search Bar */}
      <div className="hm-card p-3.5 sm:p-4 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        <div className="relative flex-1 w-full">
          <Search className="absolute left-3.5 top-3.5 size-4 text-[var(--color-muted)]" />
          <input
            type="text"
            placeholder="Search leads by contact name or email..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="hm-input w-full pl-10 pr-4 py-2.5 text-sm font-sans min-h-[44px]"
          />
        </div>
        <div className="flex items-center gap-3 self-end sm:self-auto shrink-0">
          <span className="text-xs font-sans text-[var(--color-ink-2)]">
            Showing <strong className="font-mono text-[var(--color-ink)] tabular">{filteredLeads.length}</strong> of{" "}
            <strong className="font-mono text-[var(--color-ink)] tabular">{clientLeads.length}</strong> leads
          </span>
        </div>
      </div>

      {/* Leads Container (Mobile Cards + Desktop Table) */}
      <div className="hm-card overflow-hidden">
        <div className="p-3.5 sm:p-4 border-b border-[var(--color-rule)] bg-[var(--color-paper-2)] flex flex-wrap items-center justify-between gap-2">
          <h4 className="text-xs font-display font-bold text-[var(--color-ink)] uppercase tracking-wider">
            Inbound Qualified Contact Records
          </h4>
          <span className="text-[10px] font-mono text-[var(--color-accent)] font-bold bg-[var(--color-accent-wash)] border border-[var(--color-accent-2)]/40 px-2.5 py-1 rounded-[var(--radius-input)]">
            CRM Sync Active
          </span>
        </div>

        {/* Mobile View: Responsive Lead Cards (Visible on <sm screens) */}
        <div className="block sm:hidden divide-y divide-[var(--color-rule)]">
          {filteredLeads.length === 0 ? (
            <div className="py-10 px-4 text-center text-[var(--color-muted)] font-mono text-xs">
              No captured leads found matching query.
            </div>
          ) : (
            filteredLeads.map((lead) => (
              <div
                key={lead.id}
                className="p-4 space-y-3 hover:bg-[var(--color-paper-2)]/60 transition"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="size-8 rounded-full bg-[var(--color-accent-wash)] border border-[var(--color-accent-2)]/40 flex items-center justify-center font-display font-bold text-xs text-[var(--color-accent)] uppercase shrink-0">
                      {lead.name.slice(0, 2).toUpperCase()}
                    </div>
                    <div className="min-w-0">
                      <h5 className="font-display text-xs font-bold text-[var(--color-ink)] truncate">
                        {lead.name}
                      </h5>
                      <p className="text-[11px] text-[var(--color-ink-2)] truncate font-sans">
                        {lead.email}
                      </p>
                    </div>
                  </div>
                  <span className="text-[10px] font-mono text-[var(--color-muted)] shrink-0">
                    {lead.date || "Recent"}
                  </span>
                </div>

                {lead.notes && (
                  <p className="text-[11px] text-[var(--color-ink-2)] font-sans line-clamp-2 bg-[var(--color-paper-2)] p-2.5 rounded-[var(--radius-input)] border border-[var(--color-rule)]">
                    {lead.notes}
                  </p>
                )}

                {/* Mobile Direct Action Buttons */}
                <div className="grid grid-cols-3 gap-2 pt-1 border-t border-[var(--color-rule)]">
                  {lead.phone ? (
                    <a
                      href={`tel:${lead.phone}`}
                      className="flex items-center justify-center gap-1.5 py-2 px-2 rounded-[var(--radius-input)] bg-[var(--color-accent-wash)] text-[var(--color-accent)] font-mono text-[11px] font-semibold transition min-h-[40px]"
                    >
                      <Phone className="size-3.5" />
                      <span>Call</span>
                    </a>
                  ) : (
                    <button
                      disabled
                      className="hm-btn-secondary flex items-center justify-center gap-1.5 py-2 px-2 text-[var(--color-muted)] font-mono text-[11px] min-h-[40px] opacity-60"
                    >
                      <Phone className="size-3.5" />
                      <span>No Tel</span>
                    </button>
                  )}

                  <a
                    href={`mailto:${lead.email}`}
                    className="flex items-center justify-center gap-1.5 py-2 px-2 rounded-[var(--radius-input)] bg-[var(--color-accent-wash)] text-[var(--color-accent)] font-mono text-[11px] font-semibold transition min-h-[40px]"
                  >
                    <Mail className="size-3.5" />
                    <span>Email</span>
                  </a>

                  <button
                    onClick={() => setSelectedLeadForSheet(lead)}
                    className="hm-btn-secondary flex items-center justify-center gap-1.5 py-2 px-2 font-mono text-[11px] font-semibold min-h-[40px]"
                  >
                    <span>Details</span>
                    <ArrowUpRight className="size-3.5" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Desktop View: Full Data Table (Visible on sm: and up) */}
        <div className="hidden sm:block overflow-x-auto">
          <table className="w-full text-left text-xs font-sans">
            <thead className="bg-[var(--color-paper-2)] text-[10px] font-mono uppercase text-[var(--color-muted)] border-b border-[var(--color-rule)]">
              <tr>
                <th className="py-3 px-4 font-semibold">Contact Name</th>
                <th className="py-3 px-4 font-semibold">Email Address</th>
                <th className="py-3 px-4 font-semibold">Phone Number</th>
                <th className="py-3 px-4 font-semibold">Date Captured</th>
                <th className="py-3 px-4 font-semibold text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--color-rule)]">
              {filteredLeads.length === 0 ? (
                <tr>
                  <td colSpan={5} className="py-12 text-center text-[var(--color-muted)] font-mono text-xs">
                    No captured leads found matching query.
                  </td>
                </tr>
              ) : (
                filteredLeads.map((lead) => (
                  <tr
                    key={lead.id}
                    onClick={() => setSelectedLeadForSheet(lead)}
                    className="cursor-pointer hover:bg-[var(--color-accent-wash)]/50 transition-colors group"
                  >
                    <td className="py-3.5 px-4 text-[var(--color-ink)] font-semibold font-display flex items-center gap-2">
                      <User className="size-4 text-[var(--color-accent)] group-hover:scale-110 transition shrink-0" />
                      <span>{lead.name}</span>
                    </td>
                    <td className="py-3.5 px-4 text-[var(--color-ink-2)]">{lead.email}</td>
                    <td className="py-3.5 px-4 text-[var(--color-ink-2)] font-mono">{lead.phone || "N/A"}</td>
                    <td className="py-3.5 px-4 text-[var(--color-muted)] font-mono text-[11px]">{lead.date || "Today"}</td>
                    <td className="py-3.5 px-4 text-right">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedLeadForSheet(lead);
                        }}
                        className="text-xs font-mono text-[var(--color-accent)] font-bold underline-offset-2 hover:underline min-h-[36px] px-2 py-1 inline-flex items-center"
                      >
                        View Transcript -&gt;
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Slide-Over Sheet Component for Lead Inspection */}
      <Sheet open={!!selectedLeadForSheet} onOpenChange={(open) => !open && setSelectedLeadForSheet(null)}>
        <SheetContent side="right" className="w-full sm:max-w-md bg-[var(--color-paper)] text-[var(--color-ink)] border-l border-[var(--color-rule)] p-4 sm:p-6 overflow-y-auto space-y-6">
          {selectedLeadForSheet && (
            <>
              <SheetHeader className="text-left space-y-2 border-b border-[var(--color-rule)] pb-4">
                <div className="flex items-center gap-2">
                  <span className="p-1.5 rounded-[var(--radius-input)] bg-[var(--color-accent-wash)] border border-[var(--color-accent-2)]/40 text-[var(--color-accent)] shrink-0">
                    <Sparkles className="size-4" />
                  </span>
                  <SheetTitle className="text-base font-display font-bold text-[var(--color-ink)]">
                    Lead CRM Record &amp; Transcript
                  </SheetTitle>
                </div>
                <SheetDescription className="text-xs text-[var(--color-ink-2)] font-sans">
                  Captured via <strong className="text-[var(--color-ink)]">{selectedLeadForSheet.source || "AI Web Chat Concierge"}</strong>
                </SheetDescription>
              </SheetHeader>

              <div className="space-y-4 sm:space-y-5 text-xs font-sans">
                <div className="hm-well space-y-1.5 p-3.5 sm:p-4">
                  <span className="text-[10px] font-mono uppercase text-[var(--color-muted)] font-bold">Contact Name</span>
                  <p className="text-sm sm:text-base font-bold font-display text-[var(--color-ink)]">{selectedLeadForSheet.name}</p>
                </div>

                <div className="space-y-1.5">
                  <span className="text-[10px] font-mono uppercase text-[var(--color-muted)] font-bold">Email Address</span>
                  <p className="text-[var(--color-ink)] font-medium flex items-center gap-2 text-xs">
                    <Mail className="size-4 text-[var(--color-accent)] shrink-0" />
                    <a href={`mailto:${selectedLeadForSheet.email}`} className="hover:underline text-[var(--color-accent)] break-all">
                      {selectedLeadForSheet.email}
                    </a>
                  </p>
                </div>

                <div className="space-y-1.5">
                  <span className="text-[10px] font-mono uppercase text-[var(--color-muted)] font-bold">Phone Number</span>
                  <p className="text-[var(--color-ink)] font-mono flex items-center gap-2 text-xs">
                    <Phone className="size-4 text-[var(--color-accent)] shrink-0" />
                    {selectedLeadForSheet.phone ? (
                      <a href={`tel:${selectedLeadForSheet.phone}`} className="hover:underline text-[var(--color-accent)]">
                        {selectedLeadForSheet.phone}
                      </a>
                    ) : (
                      "Unprovided"
                    )}
                  </p>
                </div>

                <div className="space-y-1.5">
                  <span className="text-[10px] font-mono uppercase text-[var(--color-muted)] font-bold">AI Chat Inquiry Notes</span>
                  <div className="hm-well p-3.5 sm:p-4 text-[var(--color-ink-2)] leading-relaxed text-xs">
                    {selectedLeadForSheet.notes || "Lead submitted inquiry regarding high-throughput custom web portal and AI concierge pricing models."}
                  </div>
                </div>

                {copiedNotice && (
                  <div className="p-3 bg-[var(--color-accent-wash)] border border-[var(--color-accent-2)]/50 text-[var(--color-accent)] rounded-[var(--radius-input)] font-mono text-xs flex items-center gap-2">
                    <CheckCircle2 className="size-4 text-[var(--color-accent)] shrink-0" />
                    <span>Contact details copied to clipboard!</span>
                  </div>
                )}
              </div>

              <SheetFooter className="pt-4 border-t border-[var(--color-rule)] flex flex-col sm:flex-row gap-2">
                <button
                  onClick={handleCopyData}
                  className="hm-btn-secondary w-full sm:w-auto flex-1 py-2.5 px-4 font-mono text-xs flex items-center justify-center gap-2 min-h-[44px]"
                >
                  <Copy className="size-3.5" />
                  <span>Copy Record</span>
                </button>
                <a
                  href={`mailto:${selectedLeadForSheet.email}`}
                  className="hm-btn-primary w-full sm:w-auto flex-1 py-2.5 px-4 font-mono font-semibold text-xs flex items-center justify-center gap-2 min-h-[44px]"
                >
                  <Mail className="size-3.5" />
                  <span>Email Lead</span>
                </a>
              </SheetFooter>
            </>
          )}
        </SheetContent>
      </Sheet>
    </div>
  );
};

export default LeadsTab;
