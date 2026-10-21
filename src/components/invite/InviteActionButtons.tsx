"use client";

import { useState } from "react";
import { Copy, Check, Smartphone } from "lucide-react";

interface InviteActionButtonsProps {
  appDeepLink: string;
  inviteCode?: string;
  inviteUrl: string;
}

export function InviteActionButtons({
  appDeepLink,
  inviteCode,
  inviteUrl,
}: InviteActionButtonsProps) {
  const [copiedCode, setCopiedCode] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  const handleOpenApp = () => {
    // Attempt custom URI scheme first
    window.location.href = appDeepLink;
  };

  const handleCopyCode = async () => {
    if (!inviteCode) return;
    try {
      if (typeof navigator !== "undefined" && navigator.clipboard) {
        await navigator.clipboard.writeText(inviteCode);
      } else {
        window.prompt("Copy invite code:", inviteCode);
      }
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 2500);
    } catch {
      window.prompt("Copy invite code:", inviteCode);
    }
  };

  const handleCopyLink = async () => {
    try {
      if (typeof navigator !== "undefined" && navigator.clipboard) {
        await navigator.clipboard.writeText(inviteUrl);
      } else {
        window.prompt("Copy invite link:", inviteUrl);
      }
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2500);
    } catch {
      window.prompt("Copy invite link:", inviteUrl);
    }
  };

  return (
    <div className="flex flex-col sm:flex-row items-center gap-3 w-full">
      <button
        id="open-battlenix-app-btn"
        type="button"
        onClick={handleOpenApp}
        className="w-full sm:flex-1 inline-flex min-h-12 items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-[#e5484d] to-[#d83a52] px-6 py-3 text-base font-bold text-white shadow-lg shadow-[#e5484d]/25 transition-all hover:brightness-110 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e5484d]"
      >
        <Smartphone className="h-5 w-5" aria-hidden="true" />
        <span>Open in BattleNix</span>
      </button>

      {inviteCode && (
        <button
          id="copy-invite-code-btn"
          type="button"
          onClick={handleCopyCode}
          className="w-full sm:w-auto inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-[#303038] bg-[#1a1a1f] px-5 py-3 text-sm font-semibold text-white transition-all hover:border-[#71717a] hover:bg-[#26262c] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e5484d]"
        >
          {copiedCode ? (
            <>
              <Check className="h-4 w-4 text-emerald-400" aria-hidden="true" />
              <span className="text-emerald-400 font-mono font-bold">Code Copied!</span>
            </>
          ) : (
            <>
              <Copy className="h-4 w-4 text-gray-400" aria-hidden="true" />
              <span>Copy Code: <strong className="font-mono text-[#ff777b]">{inviteCode}</strong></span>
            </>
          )}
        </button>
      )}

      <button
        id="copy-invite-link-btn"
        type="button"
        onClick={handleCopyLink}
        className="w-full sm:w-auto inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-[#303038] bg-[#1a1a1f] px-4 py-3 text-sm font-medium text-gray-300 transition-all hover:border-[#71717a] hover:bg-[#26262c] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e5484d]"
        aria-label="Copy invitation link"
      >
        {copiedLink ? (
          <>
            <Check className="h-4 w-4 text-emerald-400" aria-hidden="true" />
            <span className="text-emerald-400">Copied!</span>
          </>
        ) : (
          <>
            <Copy className="h-4 w-4 text-gray-400" aria-hidden="true" />
            <span>Copy Link</span>
          </>
        )}
      </button>
    </div>
  );
}
