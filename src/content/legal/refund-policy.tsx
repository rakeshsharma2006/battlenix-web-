import Link from "next/link";
import type { ReactNode } from "react";
import { LegalCallout } from "@/components/legal/LegalCallout";

export const refundContent = {
  title: "Refund & Cancellation Policy",
  description:
    "BattleNix policy for payment disputes, failed transactions, tournament cancellations, match disruption, and support steps for refund-related queries.",
  sections: [
    {
      id: "successful-registration",
      title: "1. Successful Registration",
      content: (
        <p>Paid-entry registration is currently unavailable. This policy continues to apply to eligible transactions made before it was disabled.</p>
      ),
    },
    {
      id: "failed-payment",
      title: "2. Failed Payment",
      content: (
        <>
          <p>If payment was completed but registration failed, BattleNix will issue a full refund to the original payment method. Contact support with the transaction reference so the payment can be matched to the registration.</p>
        </>
      ),
    },
    {
      id: "duplicate-payment",
      title: "3. Duplicate Payment",
      content: (
        <>
          <p>Duplicate payments will be refunded in full to the original payment method. Contact support with both transaction references.</p>
        </>
      ),
    },
    {
      id: "tournament-cancellation",
      title: "4. Tournament Cancellation",
      content: (
        <>
          <p>If a paid match is cancelled, BattleNix will issue a full refund of the entry fee to the original payment method.</p>
        </>
      ),
    },
    {
      id: "match-cancellation",
      title: "5. Match Cancellation",
      content: (
        <>
          <p>If a paid match is cancelled, BattleNix will issue a full refund of the entry fee to the original payment method. For other match disruptions, follow the event notice and contact support.</p>
        </>
      ),
    },
    {
      id: "technical-failure",
      title: "6. Technical Failure",
      content: (
        <>
          <p>If a technical issue affects registration or participation, contact support with the event name and relevant details. Any review depends on the information available for that case.</p>
        </>
      ),
    },
    {
      id: "disqualification",
      title: "7. Disqualification",
      content: (
        <>
          <p>Disqualification and any payment consequences are governed by the relevant event rules and applicable platform policies. Review those terms for the specific event.</p>
        </>
      ),
    },
    {
      id: "payment-reversal",
      title: "8. Payment Reversal",
      content: (
        <>
          <p>Eligible refunds are returned to the original payment method within 7 working days.</p>
        </>
      ),
    },
    {
      id: "withdrawal-issues",
      title: "9. Withdrawal Issues",
      content: (
        <>
          <p>For a withdrawal or balance issue, check the wallet status in the app and contact support with the relevant transaction details.</p>
        </>
      ),
    },
    {
      id: "refund-processing",
      title: "10. Refund Processing",
      content: (
        <>
          <p>Approved refunds are returned to the original payment method within 7 working days.</p>
        </>
      ),
    },
    {
      id: "non-refundable-cases",
      title: "11. Non-Refundable Cases",
      content: (
        <>
          <p>A transaction is non-refundable only where that condition was clearly stated before payment and is permitted by applicable law. Nothing in this policy limits rights that cannot be excluded under law.</p>
        </>
      ),
    },
    {
      id: "support",
      title: "12. Support",
      content: (
        <>
          <LegalCallout title="What to include when contacting support" tone="info">
            <ul className="list-disc space-y-1 pl-5">
              <li>Transaction ID or payment reference</li>
              <li>Registered phone number or email</li>
              <li>Tournament name</li>
              <li>Screenshot or reference details where available</li>
            </ul>
          </LegalCallout>
          <p>
            For support requests, please use the Contact page or the in-app support channel. We will
            review the issue and update you through the available communication route.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href="/contact" className="inline-flex min-h-11 items-center rounded-lg border border-[#26262c] px-3 py-2 text-zinc-200 hover:text-white">
              Contact us
            </Link>
            <Link href="/help" className="inline-flex min-h-11 items-center rounded-lg border border-[#26262c] px-3 py-2 text-zinc-200 hover:text-white">
              Help Center
            </Link>
          </div>
        </>
      ),
    },
  ],
} satisfies {
  title: string;
  description: string;
  sections: Array<{ id: string; title: string; content: ReactNode }>;
};
