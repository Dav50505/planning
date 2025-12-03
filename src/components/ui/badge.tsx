"use client";

import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium transition-colors",
  {
    variants: {
      variant: {
        default: "bg-slate-100 text-slate-700",
        primary: "bg-indigo-100 text-indigo-700",
        secondary: "bg-violet-100 text-violet-700",
        success: "bg-emerald-100 text-emerald-700",
        warning: "bg-amber-100 text-amber-700",
        danger: "bg-red-100 text-red-700",
        info: "bg-sky-100 text-sky-700",
        outline: "border border-slate-200 text-slate-700",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}

// Status-specific badges
const statusVariants: Record<string, VariantProps<typeof badgeVariants>["variant"]> = {
  draft: "default",
  ready_to_submit: "info",
  submitted: "primary",
  under_review: "secondary",
  corrections_required: "warning",
  approved: "success",
  on_hold: "warning",
  rejected: "danger",
  expired: "default",
};

const statusLabels: Record<string, string> = {
  draft: "Draft",
  ready_to_submit: "Ready to Submit",
  submitted: "Submitted",
  under_review: "Under Review",
  corrections_required: "Corrections Required",
  approved: "Approved",
  on_hold: "On Hold",
  rejected: "Rejected",
  expired: "Expired",
};

export function StatusBadge({ status }: { status: string }) {
  return (
    <Badge variant={statusVariants[status] || "default"}>
      {statusLabels[status] || status}
    </Badge>
  );
}

export { Badge, badgeVariants };




