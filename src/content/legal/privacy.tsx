import Link from "next/link";
import type { ReactNode } from "react";
import { LegalCallout } from "@/components/legal/LegalCallout";

export const privacyContent = {
  title: "Privacy Policy",
  description:
    "BattleNix privacy policy covering account data, gaming and team data, transaction information, device data, and platform support practices.",
  sections: [
    {
      id: "who-we-are",
      title: "1. Who We Are",
      content: (
        <>
          <p>
            BattleNix is a platform focused on BGMI and Free Fire tournament participation,
            registration, and result tracking. We process data so users can create accounts,
            manage teams, join events, monitor status, and receive relevant platform updates.
          </p>
        </>
      ),
    },
    {
      id: "information-we-collect",
      title: "2. Information We Collect",
      content: (
        <>
          <p>
            We may collect information needed to operate the platform, including account profile
            details, in-game identifiers, team membership information, tournament participation data,
            payment status and transaction metadata, device or technical information, and push
            notification identifiers where applicable.
          </p>
        </>
      ),
    },
    {
      id: "account-data",
      title: "3. Account Data",
      content: (
        <>
          <p>
            BattleNix may collect account identifiers, profile details, contact details, and user
            preferences that are necessary to set up access, manage team membership, and support
            tournament participation.
          </p>
          <p>
            Account information should be kept accurate so the platform can deliver the correct team,
            tournament, wallet, and support experience.
          </p>
        </>
      ),
    },
    {
      id: "gaming-data",
      title: "4. Gaming Data",
      content: (
        <>
          <p>
            BattleNix may process game-related information such as user identifiers, profile names,
            tournament participation, qualifying data, team assignment details, match registration,
            results, and related status updates for BGMI and Free Fire events.
          </p>
          <p>
            This information supports tournament operations, leaderboard tracking, and the
            event-specific experience within the app.
          </p>
        </>
      ),
    },
    {
      id: "team-data",
      title: "5. Team Data",
      content: (
        <>
          <p>
            Team information may include team name, membership status, role, roster information,
            registration details, and match participation status for active or completed events.
          </p>
          <p>
            Team data may be shared internally within the platform to support scheduling,
            tournament access, and verification, where applicable.
          </p>
        </>
      ),
    },
    {
      id: "payment-transaction-data",
      title: "6. Payment / Transaction Data",
      content: (
        <>
          <p>
            BattleNix may process payment and transaction metadata required for tournament entry,
            wallet activity, or related platform operations. This may include transaction status,
            payment method type, amount, order references, provider transaction IDs, submitted UTR,
            and payout or refund-related metadata.
          </p>
          <p>
            BattleNix stores payment records including order and transaction references, amount,
            currency, purpose, status, submitted UTR, and payment-provider response or checkout
            metadata. We also store the UPI ID supplied for a withdrawal with that payout request.
          </p>
        </>
      ),
    },
    {
      id: "device-technical-data",
      title: "7. Device / Technical Data",
      content: (
        <>
          <p>
            We may collect device, app, or technical information such as operating system details,
            app version, network information, crash or error analytics, and related event metadata
            necessary to improve stability and support the platform.
          </p>
        </>
      ),
    },
    {
      id: "push-notification-fcm-data",
      title: "8. Push Notification / FCM Data",
      content: (
        <>
          <p>
            Where push notifications are enabled, BattleNix may use a device token or equivalent
            notification identifier to deliver alerts related to match updates, tournament status,
            wallet updates, and account messages.
          </p>
          <p>
            Users can manage notification preferences in the app or device settings where available.
          </p>
        </>
      ),
    },
    {
      id: "referral-attribution-data",
      title: "9. Referral Attribution Data",
      content: (
        <>
          <p>
            Where referral or attribution features are enabled, BattleNix may process source,
            campaign, or attribution data to understand how a user arrived or how certain platform
            activities are connected to a referral flow.
          </p>
          <p>
            Referral information may be used for internal analytics, verification, and feature
            enforcement where the flow is available.
          </p>
        </>
      ),
    },
    {
      id: "how-we-use-information",
      title: "10. How We Use Information",
      content: (
        <>
          <p>
            We use personal and platform information to create and manage accounts, support team and
            tournament workflows, process registration and wallet activity, review results, deliver
            notifications, and provide support where needed.
          </p>
          <p>
            Information may also be used to maintain platform integrity, enforce rules, prevent
            misuse, and improve performance and reliability for the app and website experience.
          </p>
        </>
      ),
    },
    {
      id: "how-information-is-shared",
      title: "11. How Information Is Shared",
      content: (
        <>
          <p>
            BattleNix may share information internally with teams, tournament systems, support
            and service providers that help operate the platform. Tournament details and results
            may be visible to other participants as described in the app.
          </p>
          <p>
            We may also share information with third parties where required for legal compliance,
            platform security, account investigation, payment processing, or support-related
            workflows.
          </p>
        </>
      ),
    },
    {
      id: "payment-providers",
      title: "12. Payment Providers",
      content: (
        <p>ZapUPI processes payment orders for BattleNix. BattleNix stores the transaction and payment metadata described above and the UPI ID you submit for withdrawals. We do not store your payment-app password or authentication credentials.</p>
      ),
    },
    {
      id: "public-tournament-information",
      title: "13. Public Tournament Information",
      content: (
        <p>
          Tournament participation can include team, player, group, match, and result information visible to other participants or on tournament views. Review the app and event details for the information displayed for a specific tournament.
        </p>
      ),
    },
    {
      id: "data-security",
      title: "14. Data Security",
      content: (
        <p>
          BattleNix uses administrative, technical, and operational measures intended to protect account and platform data. No system can guarantee absolute security. Users should protect their credentials and device access.
        </p>
      ),
    },
    {
      id: "data-retention",
      title: "15. Data Retention",
      content: (
        <p>We retain account data while your account is active. After account deletion, we remove or anonymize personal account data within 90 days, except records we must keep to meet legal obligations or to address security, fraud, payment, accounting, or dispute matters.</p>
      ),
    },
    {
      id: "account-deletion",
      title: "16. Account Deletion",
      content: (
        <>
          <p>To request deletion, use the account-controlled support steps on the Account Deletion page. We may verify that the request comes from the account holder.</p>
          <Link href="/delete-account" className="text-white underline decoration-[#e5484d] underline-offset-4">Read the Account Deletion page</Link>
        </>
      ),
    },
    {
      id: "childrens-privacy",
      title: "17. Children’s Privacy",
      content: (
        <p>BattleNix is for people aged 18 or older only. If we learn that an account belongs to someone under 18, we will close the account and delete its personal data, except records we are legally required to retain.</p>
      ),
    },
    {
      id: "third-party-services",
      title: "18. Third-Party Services",
      content: (
        <>
          <p>BattleNix uses the following services to operate the app and website:</p>
          <ul className="list-disc space-y-2 pl-5">
            <li>Website hosting: Vercel; backend hosting: AWS Lightsail.</li>
            <li>Database: MongoDB Atlas.</li>
            <li>Authentication: BattleNix account authentication and Google Sign-In.</li>
            <li>Push notifications: Firebase Cloud Messaging.</li>
            <li>Password-reset email: Resend.</li>
            <li>Payment processing: ZapUPI.</li>
            <li>Image uploads: Cloudinary when configured; otherwise images are stored on the BattleNix server.</li>
            <li>We do not currently configure a separate analytics or crash-reporting provider in the app or backend code.</li>
          </ul>
          <p>BGMI and Free Fire are third-party games and are not owned by BattleNix.</p>
        </>
      ),
    },
    {
      id: "user-requests",
      title: "19. User Requests",
      content: (
        <p>You may withdraw consent for future processing by contacting us; withdrawal does not affect processing that occurred before withdrawal and may limit features that need the information. You may request access to, correction of, or deletion of your personal data through in-app support or by emailing battlenix2025@gmail.com. We may verify your identity before acting on a request.</p>
      ),
    },
    {
      id: "policy-changes",
      title: "20. Changes",
      content: (
        <p>This Privacy Policy may be revised to reflect changes in the platform or applicable requirements. The last-updated date appears at the top of this page.</p>
      ),
    },
    {
      id: "contact",
      title: "21. Contact",
      content: (
        <>
          <p>For privacy questions, email battlenix2025@gmail.com or use in-app support. You may also contact our Grievance Officer, Arjun, at battlenix2025@gmail.com.</p>
          <LegalCallout title="Note" tone="info">Do not include passwords, OTPs, or other login secrets in support messages.</LegalCallout>
        </>
      ),
    },
  ],
} satisfies {
  title: string;
  description: string;
  sections: Array<{ id: string; title: string; content: ReactNode }>;
};
