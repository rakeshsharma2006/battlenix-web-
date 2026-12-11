import Link from "next/link";
import type { ReactNode } from "react";

export const termsContent = {
  title: "Terms & Conditions",
  description: "Review BattleNix terms for accounts, teams, tournament participation, payments, fair play, and app use. Event details appear in the app.",
  sections: [
    { id: "acceptance", title: "1. Acceptance", content: <p>These Terms apply to use of BattleNix and its available app, website, team, and tournament features. Event-specific rules may also apply.</p> },
    { id: "eligibility", title: "2. Eligibility", content: <p>BattleNix is for people aged 18 or older only. By using the service, you confirm that you are at least 18 and that your participation is lawful where you live. We may request proof of age and may suspend or close an account if age eligibility cannot be verified.</p> },
    { id: "account", title: "3. Account", content: <p>Use the account options in the app and provide accurate information where requested. Protect your sign-in credentials and account access.</p> },
    { id: "one-account-policy", title: "4. One Account Policy", content: <p>Review the account rules and Fair Play Policy before participating. Multiple accounts used to bypass platform or event rules may be reviewed.</p> },
    { id: "team-membership", title: "5. Team Membership", content: <p>Teams and membership are managed using the options available in the app. Team participation is subject to the relevant event rules.</p> },
    { id: "tournament-registration", title: "6. Tournament Registration", content: <p>Registration depends on the event details, eligibility requirements, available places, and any required steps shown in the app.</p> },
    { id: "entry-fees", title: "7. Entry Fees", content: <p>Paid-entry tournament registration and coin purchases are currently unavailable. Free events and existing wallet services may remain available as shown in the app. Do not send payment for a new paid entry or coin purchase while these features are unavailable.</p> },
    { id: "match-check-in", title: "8. Match / Check-in", content: <p>Follow match and check-in instructions shown for the event. Requirements can vary between tournaments.</p> },
    { id: "results-scoring", title: "9. Results & Scoring", content: <p>Results and scoring follow the rules published for the relevant event. Check the app for event-specific information and updates.</p> },
    { id: "qualification", title: "10. Qualification", content: <p>Qualification and elimination depend on the event structure, standings, and applicable rules shown in the app.</p> },
    { id: "prize-distribution", title: "11. Prize Distribution", content: <p>Prize details, eligibility, and distribution information are event-specific. Review the published details in the app.</p> },
    { id: "wallet-withdrawals", title: "12. Wallet & Withdrawals", content: <p>For wallet accounting, 1 BattleNix coin is equivalent to ₹1. The minimum withdrawal request is 100 coins. Withdrawals are reviewed by BattleNix and paid to the UPI ID you provide; we aim to process a request within 3 working days. Keep your UPI ID accurate and review your request status in the app.</p> },
    { id: "refunds", title: "13. Refunds", content: <p>Payment and cancellation information is described in the <Link href="/refund-policy" className="text-white underline decoration-[#e5484d] underline-offset-4">Refund & Cancellation Policy</Link> and the applicable event details.</p> },
    { id: "fair-play", title: "14. Fair Play", content: <p>Players and teams are expected to follow event rules and the <Link href="/fair-play" className="text-white underline decoration-[#e5484d] underline-offset-4">Fair Play Policy</Link>.</p> },
    { id: "suspension", title: "15. Suspension", content: <p>Access or event participation may be restricted where platform rules, security review, or event requirements call for action. Refer to the Fair Play Policy.</p> },
    { id: "user-content", title: "16. User Responsibility", content: <><p>You are responsible for providing accurate age and account details; keeping your account, device, and sign-in credentials secure; all activity carried out through your account; your own conduct; following the rules of game publishers and event organizers; complying with local law; and providing the correct UPI ID for a withdrawal.</p><p><strong>Indemnity.</strong> To the extent permitted by law, you are responsible for claims, losses, and reasonable costs caused by your breach of these Terms, false information, cheating, or unlawful use of BattleNix.</p></> },
    { id: "third-party-games", title: "17. Third-Party Games", content: <p>BGMI and Free Fire are third-party games. BattleNix is not affiliated with or endorsed by Krafton or Garena. Game ownership and publisher rules remain with their respective owners.</p> },
    { id: "intellectual-property", title: "18. IP", content: <p>BattleNix branding and website materials are associated with the BattleNix service. Third-party names and marks belong to their respective owners.</p> },
    { id: "service-availability", title: "19. Service Availability", content: <p>App and website features may be unavailable or change. Tournament-specific notices and current app information should be checked before participation.</p> },
    { id: "liability", title: "20. Liability", content: <p>The service is provided “as available.” To the extent permitted by law, BattleNix is not liable for indirect losses or failures of game servers, networks, devices, or third parties. Nothing in these Terms limits any right or liability that cannot be limited under Indian law.</p> },
    { id: "dispute-resolution", title: "21. Dispute Resolution", content: <p>For a concern, first contact in-app support. If it is not resolved, contact the Grievance Officer using the details on the Contact page. These Terms are governed by Indian law, and courts at Kannauj, Uttar Pradesh have jurisdiction, subject to applicable law.</p> },
    { id: "changes", title: "22. Changes", content: <p>These Terms may be updated. The current version and last-updated date are published on this page.</p> },
    { id: "contact", title: "23. Contact", content: <p>For questions, use support options available in the app or the public <Link href="/contact" className="text-white underline decoration-[#e5484d] underline-offset-4">Contact page</Link>.</p> },
  ],
} satisfies {
  title: string;
  description: string;
  sections: Array<{ id: string; title: string; content: ReactNode }>;
};
