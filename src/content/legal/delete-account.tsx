import Link from "next/link";
import type { ReactNode } from "react";
import { LegalCallout } from "@/components/legal/LegalCallout";
import { DeleteRequestSlot } from "@/components/legal/DeleteRequestSlot";

export const deleteAccountContent = {
  title: "Delete Account",
  description:
    "BattleNix account deletion information including what is removed, what may be retained, and how to request deletion through verified account channels.",
  sections: [
    {
      id: "overview",
      title: "1. Overview",
      content: (
        <>
          <p>
            You can request deletion through the authenticated in-app support flow. The request is
            verified against your signed-in account before it is processed.
          </p>
          <p>
            Account deletion is designed to permanently remove the account from active platform use,
            subject to legal, security, or operational exceptions described below.
          </p>
        </>
      ),
    },
    {
      id: "what-gets-deleted",
      title: "2. What May Be Deleted",
      content: (
        <>
          <p>
            We remove or anonymize personal account data within 90 days after verifying your request, except records we must keep for legal compliance or security, fraud, payment, accounting, or dispute matters.
          </p>
        </>
      ),
    },
    {
      id: "what-may-be-retained",
      title: "3. What May Be Retained",
      content: (
        <>
          <p>
            BattleNix may retain limited records where required for legal compliance, security,
            fraud prevention, payment investigation, account integrity, or accounting and dispute
            handling. This retention may apply even after an account is deleted.
          </p>
        </>
      ),
    },
    {
      id: "before-you-request-deletion",
      title: "4. Active Participation",
      content: (
        <>
          <p>
            Before requesting deletion, withdraw any existing wallet balance and check pending transactions or active tournament participation. Contact support if you need help with an unresolved balance or event.
          </p>
          <ul className="list-disc space-y-2 pl-5">
            <li>Review any wallet balance or pending transaction</li>
            <li>Check active tournament participation</li>
            <li>Review team ownership and membership</li>
          </ul>
        </>
      ),
    },
    {
      id: "how-requests-are-verified",
      title: "5. How Requests Are Verified",
      content: (
        <>
          <p>
            A request must be made through an account-controlled support flow and verified as belonging to the account holder. A request sent using an email address, username, or user ID alone is not sufficient.
          </p>
          <LegalCallout title="Note" tone="info">
            Never include your password, one-time passcode, or other login secret in a support message.
          </LegalCallout>
        </>
      ),
    },
    {
      id: "how-to-request-deletion",
      title: "6. How to Request Deletion",
      content: (
        <>
          <p>In the app, open <strong>You → Help &amp; Support → + (Create Ticket)</strong>. Select <strong>Account Issue</strong>, enter a subject and describe that you are requesting account deletion, then submit the ticket while signed in. BattleNix may ask you to verify the request through the same account.</p>
          <DeleteRequestSlot />
          <div className="mt-3">
            <Link href="/contact" className="text-white underline decoration-[#e5484d] underline-offset-4">
              View Contact options
            </Link>
          </div>
        </>
      ),
    },
    {
      id: "what-happens-next",
      title: "7. What Happens Next",
      content: (
        <>
          <p>
            We complete verified deletion requests within 90 days. Some records may be retained where legally required; see the Privacy Policy for details.
          </p>
        </>
      ),
    },
    {
      id: "support-contact",
      title: "8. Contact",
      content: (
        <>
          <p>
            If you need help with an account deletion request, contact the support route published by
            BattleNix or use the Contact page for the current channels.
          </p>
          <Link href="/contact" className="text-white underline decoration-[#e5484d] underline-offset-4">
            Contact BattleNix support
          </Link>
        </>
      ),
    },
  ],
} satisfies {
  title: string;
  description: string;
  sections: Array<{ id: string; title: string; content: ReactNode }>;
};
