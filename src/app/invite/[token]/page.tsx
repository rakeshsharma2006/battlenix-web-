import type { Metadata } from "next";
import Link from "next/link";
import {
  Users,
  Swords,
  ShieldAlert,
  ArrowRight,
  Download,
  AlertCircle,
  Clock,
  Sparkles,
} from "lucide-react";

import { Container } from "@/components/ui/Container";
import { fetchPublicInviteDetails } from "@/lib/api";
import { PLAY_STORE_URL, SITE_URL } from "@/lib/constants";
import { formatCurrencyINR, normalizeGameLabel } from "@/lib/tournaments";
import { InviteActionButtons } from "@/components/invite/InviteActionButtons";

type InvitePageProps = {
  params: Promise<{ token: string }>;
};

export async function generateMetadata({ params }: InvitePageProps): Promise<Metadata> {
  const { token } = await params;
  const { invite } = await fetchPublicInviteDetails(token);

  if (!invite) {
    return {
      title: "Team Invitation | BattleNix Esports",
      description: "Join your friend's team on BattleNix — India's premier esports competition platform.",
      robots: { index: false, follow: false },
    };
  }

  const inviterName = invite.invitedBy?.username || "A player";
  const matchTitle = invite.match?.title || "Match";
  const game = normalizeGameLabel(invite.match?.game || "");

  const title = `${inviterName} invited you to join a team | BattleNix`;
  const description = `Join ${inviterName}'s team for ${matchTitle} (${game}) on BattleNix. Download the app to play and compete.`;

  return {
    title: { absolute: title },
    description,
    robots: { index: false, follow: false },
    openGraph: {
      title,
      description,
      type: "website",
      siteName: "BattleNix",
      url: `${SITE_URL}/invite/${token}`,
    },
    twitter: {
      card: "summary",
      title,
      description,
    },
  };
}

export default async function InviteFallbackPage({ params }: InvitePageProps) {
  const { token } = await params;
  const { invite, status, error } = await fetchPublicInviteDetails(token);

  const inviteCanonicalUrl = `${SITE_URL}/invite/${encodeURIComponent(token)}`;
  const appDeepLink = `battlenix://invite/${encodeURIComponent(token)}`;

  // Invalid or expired state
  if (!invite) {
    let headline = "Invitation Unavailable";
    let message = error || "This invitation link could not be found or has already expired.";

    if (status === 410) {
      headline = "Invitation Expired";
      message = "This invitation link has expired. Please ask your team leader to send a new invite link.";
    } else if (status === 409) {
      headline = "Slot Already Filled";
      message = error || "This team slot is no longer open or the match is already at full capacity.";
    } else if (status === 404) {
      headline = "Invitation Not Found";
      message = "This invitation does not exist or was cancelled by the team leader.";
    }

    return (
      <main className="min-h-screen bg-[#070709] py-16 text-white sm:py-24">
        <Container className="max-w-xl">
          <div className="rounded-2xl border border-red-950/60 bg-[#0f0e13] p-8 text-center shadow-2xl shadow-red-950/20 sm:p-12">
            <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl border border-red-500/20 bg-red-500/10">
              <ShieldAlert className="h-8 w-8 text-[#ff6368]" aria-hidden="true" />
            </div>

            <span className="inline-block rounded-full border border-red-500/30 bg-red-950/40 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-red-300">
              Status: Unavailable
            </span>

            <h1 className="mt-4 text-2xl font-extrabold text-white sm:text-3xl">
              {headline}
            </h1>

            <p className="mt-3 text-sm text-gray-400 sm:text-base">
              {message}
            </p>

            <div className="mt-8 flex flex-col gap-3">
              <a
                href={PLAY_STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#e5484d] to-[#d83a52] px-6 py-3 text-sm font-bold text-white shadow-lg shadow-[#e5484d]/20 transition-all hover:brightness-110"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download BattleNix on Google Play</span>
              </a>

              <Link
                href="/"
                className="inline-flex min-h-11 items-center justify-center rounded-xl border border-[#2a2a32] bg-[#141418] px-5 py-2.5 text-sm font-semibold text-gray-300 transition-all hover:border-gray-500 hover:text-white"
              >
                Go to BattleNix Home
              </Link>
            </div>
          </div>
        </Container>
      </main>
    );
  }

  // Valid invite details
  const inviter = invite.invitedBy;
  const match = invite.match;
  const gameLabel = normalizeGameLabel(match?.game || "");
  const isFree = invite.isFree;
  const isOwnerPaid = invite.isOwnerPaid;
  const feeToPay = invite.feeToPay;


  const feeBadge = isFree ? (
    <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/40 bg-emerald-950/40 px-3 py-1 text-xs font-bold uppercase tracking-wider text-emerald-400">
      <Sparkles className="h-3 w-3" /> Free Entry
    </span>
  ) : isOwnerPaid ? (
    <span className="inline-flex items-center gap-1 rounded-full border border-blue-500/40 bg-blue-950/40 px-3 py-1 text-xs font-bold uppercase tracking-wider text-blue-400">
      <Sparkles className="h-3 w-3" /> Paid by Leader
    </span>
  ) : (
    <span className="inline-flex items-center gap-1 rounded-full border border-amber-500/40 bg-amber-950/40 px-3 py-1 text-xs font-bold uppercase tracking-wider text-amber-300">
      Entry: {formatCurrencyINR(feeToPay)}
    </span>
  );

  return (
    <main className="min-h-screen bg-[#070709] py-12 text-white sm:py-20">
      <Container className="max-w-2xl">
        {/* Main Card */}
        <div className="relative overflow-hidden rounded-3xl border border-[#23232c] bg-gradient-to-b from-[#14141b] to-[#0c0c11] p-6 shadow-2xl sm:p-10">
          {/* Subtle glow accent */}
          <div className="pointer-events-none absolute -top-24 left-1/2 h-52 w-96 -translate-x-1/2 rounded-full bg-[#e5484d]/15 blur-3xl" />

          {/* Header section */}
          <div className="relative z-10 text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#e5484d]/30 bg-[#e5484d]/10 px-3 py-1 text-xs font-bold tracking-wide text-[#ff777b]">
              <Swords className="h-3.5 w-3.5" />
              <span>TEAM INVITATION</span>
            </div>

            <h1 className="mt-4 text-2xl font-black tracking-tight text-white sm:text-3xl lg:text-4xl">
              You&apos;ve Been Invited to Join a Team!
            </h1>

            <p className="mt-3 text-sm text-gray-300 sm:text-base">
              <strong className="text-white">{inviter?.username || "A teammate"}</strong> has reserved a slot for you in an upcoming BattleNix match.
            </p>
          </div>

          {/* Inviter & Match Details Box */}
          <div className="relative z-10 mt-8 rounded-2xl border border-[#272733] bg-[#0c0c12]/90 p-5 sm:p-7">
            {/* Inviter Info Row */}
            <div className="flex items-center justify-between border-b border-[#20202a] pb-4">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-[#e5484d]/20 to-[#1e1e28] border border-[#e5484d]/30 font-bold text-white text-lg">
                  {inviter?.username ? inviter.username.substring(0, 2).toUpperCase() : "T"}
                </div>
                <div>
                  <span className="text-xs uppercase tracking-wider text-gray-400">Invited By</span>
                  <div className="text-base font-bold text-white">{inviter?.username || "Team Leader"}</div>
                </div>
              </div>
              <div>{feeBadge}</div>
            </div>

            {/* Match Information */}
            <div className="mt-5 space-y-4">
              <div>
                <span className="text-xs uppercase tracking-wider text-gray-400">Match Name</span>
                <div className="text-lg font-extrabold text-white sm:text-xl">
                  {match?.title || "BattleNix Match"}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-2 sm:grid-cols-3">
                <div className="rounded-xl border border-[#1e1e28] bg-[#14141c] p-3">
                  <div className="flex items-center gap-1.5 text-xs text-gray-400">
                    <Swords className="h-3.5 w-3.5 text-[#ff777b]" />
                    <span>Game</span>
                  </div>
                  <div className="mt-1 font-bold text-white">{gameLabel}</div>
                </div>

                <div className="rounded-xl border border-[#1e1e28] bg-[#14141c] p-3">
                  <div className="flex items-center gap-1.5 text-xs text-gray-400">
                    <Users className="h-3.5 w-3.5 text-blue-400" />
                    <span>Mode</span>
                  </div>
                  <div className="mt-1 font-bold text-white">{match?.mode || "Squad"}</div>
                </div>

                <div className="col-span-2 rounded-xl border border-[#1e1e28] bg-[#14141c] p-3 sm:col-span-1">
                  <div className="flex items-center gap-1.5 text-xs text-gray-400">
                    <Clock className="h-3.5 w-3.5 text-amber-400" />
                    <span>Slot</span>
                  </div>
                  <div className="mt-1 font-bold text-white">Slot #{invite.slotIndex + 1}</div>
                </div>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="relative z-10 mt-8 space-y-4">
            <InviteActionButtons
              appDeepLink={appDeepLink}
              inviteCode={invite.inviteCode}
              inviteUrl={inviteCanonicalUrl}
            />

            <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2 text-xs text-gray-400">
              <span className="flex items-center gap-1.5">
                <AlertCircle className="h-3.5 w-3.5 text-[#e5484d]" />
                Requires BattleNix Android app installed to join.
              </span>
              <a
                href={PLAY_STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-semibold text-[#ff777b] hover:underline"
              >
                <span>Get App on Play Store</span>
                <ArrowRight className="h-3 w-3" />
              </a>
            </div>
          </div>

          {/* Install Instructions Guide */}
          <div className="relative z-10 mt-10 rounded-2xl border border-[#202029] bg-[#0c0c11] p-5 sm:p-6 text-left">
            <h2 className="text-sm font-bold uppercase tracking-wider text-gray-300">
              How to accept this invitation:
            </h2>
            <ol className="mt-3 space-y-2.5 text-xs text-gray-400 sm:text-sm">
              <li className="flex items-start gap-2.5">
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#e5484d]/20 text-[11px] font-bold text-[#ff777b]">
                  1
                </span>
                <span>
                  Tap <strong>Open in BattleNix</strong> above if you already have the app installed.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#e5484d]/20 text-[11px] font-bold text-[#ff777b]">
                  2
                </span>
                <span>
                  If you don&apos;t have the app, download <strong>BattleNix Esports</strong> from the Google Play Store.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#e5484d]/20 text-[11px] font-bold text-[#ff777b]">
                  3
                </span>
                <span>
                  After installation, open this link again or enter code{" "}
                  <strong className="font-mono text-white">{invite.inviteCode || token.substring(0, 8)}</strong> inside the app to join your squad!
                </span>
              </li>
            </ol>
          </div>
        </div>
      </Container>
    </main>
  );
}
