import type {
  PublicTournamentsResponse,
  PublicTournamentDetailResponse,
  PublicTournamentListItem,
  PublicTournamentDetail,
  PublicMatchDetail,
  PublicMatchDetailResponse,
  PublicTournamentMatchSummary,
} from "./tournaments";

const DEFAULT_API_URL = "https://battlenix-backend-production.up.railway.app";

export function getApiBaseUrl(): string {
  const url = process.env.NEXT_PUBLIC_API_URL?.trim() || DEFAULT_API_URL;
  return url.replace(/\/+$/, "");
}

export type FetchTournamentsOptions = {
  game?: "BGMI" | "FREE_FIRE";
  status?: string;
  page?: number;
  limit?: number;
};

export async function fetchPublicTournaments(
  options: FetchTournamentsOptions = {},
): Promise<{ tournaments: PublicTournamentListItem[]; total: number; error: string | null }> {
  const baseUrl = getApiBaseUrl();
  const params = new URLSearchParams();

  if (options.game) params.set("game", options.game);
  if (options.status) params.set("status", options.status);
  if (options.page) params.set("page", String(options.page));
  params.set("limit", String(options.limit ?? 50));

  const endpoint = `${baseUrl}/public/tournaments?${params.toString()}`;

  try {
    const res = await fetch(endpoint, {
      next: { revalidate: 30 },
      headers: {
        Accept: "application/json",
      },
    });

    if (!res.ok) {
      return {
        tournaments: [],
        total: 0,
        error: `Server responded with status ${res.status}`,
      };
    }

    const json: PublicTournamentsResponse = await res.json();
    if (json.success && Array.isArray(json.data)) {
      return {
        tournaments: json.data,
        total: json.pagination?.total ?? json.data.length,
        error: null,
      };
    }

    return {
      tournaments: [],
      total: 0,
      error: "Unexpected response structure from server",
    };
  } catch (err) {
    const message = err instanceof Error ? err.message : "Network error";
    return {
      tournaments: [],
      total: 0,
      error: message,
    };
  }
}

export async function fetchPublicTournamentById(
  id: string,
): Promise<{ tournament: PublicTournamentDetail | null; status: number; error: string | null }> {
  // Validate MongoDB ObjectId 24 hex chars
  if (!id || !/^[0-9a-fA-F]{24}$/.test(id)) {
    return { tournament: null, status: 400, error: "Invalid tournament ID" };
  }

  const baseUrl = getApiBaseUrl();
  const endpoint = `${baseUrl}/public/tournaments/${id}`;

  try {
    const res = await fetch(endpoint, {
      next: { revalidate: 30 },
      headers: {
        Accept: "application/json",
      },
    });

    if (res.status === 404) {
      return { tournament: null, status: 404, error: "Tournament not found" };
    }

    if (!res.ok) {
      return {
        tournament: null,
        status: res.status,
        error: `Server responded with status ${res.status}`,
      };
    }

    const json: PublicTournamentDetailResponse = await res.json();
    if (json.success && json.data) {
      return {
        tournament: json.data,
        status: 200,
        error: null,
      };
    }

    return {
      tournament: null,
      status: 500,
      error: "Unexpected response structure from server",
    };
  } catch (err) {
    const message = err instanceof Error ? err.message : "Network error";
    return {
      tournament: null,
      status: 0,
      error: message,
    };
  }
}

export async function fetchPublicMatchById(
  tournamentId: string,
  matchId: string,
): Promise<{ match: PublicMatchDetail | null; status: number; error: string | null }> {
  if (
    !tournamentId ||
    !/^[0-9a-fA-F]{24}$/.test(tournamentId) ||
    !matchId ||
    !/^[0-9a-fA-F]{24}$/.test(matchId)
  ) {
    return { match: null, status: 400, error: "Invalid tournament or match ID" };
  }

  const baseUrl = getApiBaseUrl();
  const endpoint = `${baseUrl}/public/tournaments/${tournamentId}/matches/${matchId}`;

  try {
    const res = await fetch(endpoint, {
      next: { revalidate: 15 },
      headers: {
        Accept: "application/json",
      },
    });

    if (res.status === 404) {
      return { match: null, status: 404, error: "Match not found" };
    }

    if (!res.ok) {
      return {
        match: null,
        status: res.status,
        error: `Server responded with status ${res.status}`,
      };
    }

    const json: PublicMatchDetailResponse = await res.json();
    if (json.success && json.data) {
      return {
        match: json.data,
        status: 200,
        error: null,
      };
    }

    return {
      match: null,
      status: 500,
      error: "Unexpected response structure from server",
    };
  } catch (err) {
    const message = err instanceof Error ? err.message : "Network error";
    return {
      match: null,
      status: 0,
      error: message,
    };
  }
}

export async function fetchPublicTournamentMatches(
  tournamentId: string,
): Promise<PublicTournamentMatchSummary[]> {
  if (!tournamentId || !/^[0-9a-fA-F]{24}$/.test(tournamentId)) {
    return [];
  }

  const baseUrl = getApiBaseUrl();

  try {
    // 1. Fetch tournament groups
    const grpRes = await fetch(`${baseUrl}/tournament/${tournamentId}/groups`, {
      next: { revalidate: 30 },
      headers: { Accept: "application/json" },
    });
    if (!grpRes.ok) return [];
    const grpJson = await grpRes.json();
    const groups: Array<{ _id: string }> = Array.isArray(grpJson.groups) ? grpJson.groups : [];
    if (!groups.length) return [];

    // 2. Fetch matches for groups
    const matchPromises = groups.map(async (g) => {
      try {
        const mRes = await fetch(`${baseUrl}/tournament/groups/${g._id}/matches`, {
          next: { revalidate: 15 },
          headers: { Accept: "application/json" },
        });
        if (!mRes.ok) return [];
        const mJson = await mRes.json();
        return Array.isArray(mJson.matches) ? (mJson.matches as PublicTournamentMatchSummary[]) : [];
      } catch {
        return [];
      }
    });

    const results = await Promise.all(matchPromises);
    const flattened = results.flat();
    return flattened.sort((a, b) => {
      if (a.stageNumber !== b.stageNumber) return a.stageNumber - b.stageNumber;
      return a.matchNumber - b.matchNumber;
    });
  } catch {
    return [];
  }
}

export type PublicInviteInviter = {
  _id: string;
  username: string;
  avatar?: string | null;
};

export type PublicInviteMatch = {
  _id: string;
  title: string;
  game: string;
  mode: string;
  entryFee: number;
  startTime?: string | null;
  maxPlayers: number;
  playersCount: number;
};

export type PublicInviteData = {
  _id: string;
  token: string;
  inviteCode?: string;
  inviteLink?: string;
  inviteUrl?: string;
  paymentMode: string;
  paymentStatus: string;
  paidAmount?: number;
  slotIndex: number;
  invitedBy: PublicInviteInviter;
  isFree: boolean;
  isOwnerPaid: boolean;
  isOwnerPaymentPending: boolean;
  isPaymentRequired: boolean;
  feeToPay: number;
  remainingSlots: number;
  match: PublicInviteMatch;
};

export type PublicInviteResponse = {
  invite: PublicInviteData | null;
  status: number;
  error: string | null;
};

export async function fetchPublicInviteDetails(
  tokenOrCode: string
): Promise<PublicInviteResponse> {
  const clean = (tokenOrCode || "").trim();
  if (!clean) {
    return { invite: null, status: 400, error: "Invalid invitation link or code" };
  }

  const baseUrl = getApiBaseUrl();
  const endpoint = `${baseUrl}/matches/invite/${encodeURIComponent(clean)}`;

  try {
    const res = await fetch(endpoint, {
      cache: "no-store",
      headers: {
        Accept: "application/json",
      },
    });

    if (res.status === 404) {
      return { invite: null, status: 404, error: "Invitation not found or already used." };
    }
    if (res.status === 410) {
      return { invite: null, status: 410, error: "This invitation link has expired." };
    }
    if (res.status === 409) {
      const data = await res.json().catch(() => ({}));
      return {
        invite: null,
        status: 409,
        error: data.message || "This match or slot is no longer available to join.",
      };
    }

    if (!res.ok) {
      return {
        invite: null,
        status: res.status,
        error: `Server responded with status ${res.status}`,
      };
    }

    const data = await res.json();
    if (data && data.invite) {
      return {
        invite: data.invite,
        status: 200,
        error: null,
      };
    }

    return {
      invite: null,
      status: 500,
      error: "Unexpected response structure from server",
    };
  } catch (err) {
    const message = err instanceof Error ? err.message : "Network error";
    return {
      invite: null,
      status: 0,
      error: message,
    };
  }
}

