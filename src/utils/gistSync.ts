import type { GistAuthConfig, ProgressData } from '../types/learning';
import { isValidProgressData, mergeProgress } from './storage';

const GIST_AUTH_KEY = 'n1tyhalal_gist_auth_v1';
const GIST_FILENAME = 'n1tyhalal-progress.json';
const GIST_DESCRIPTION = 'N1tyHalal Progress Sync';

export function loadGistAuth(): GistAuthConfig {
  try {
    const raw = localStorage.getItem(GIST_AUTH_KEY);
    if (!raw) return { token: '', gistId: '', lastSyncedAt: null };
    const parsed = JSON.parse(raw) as Partial<GistAuthConfig>;
    return {
      token: typeof parsed.token === 'string' ? parsed.token : '',
      gistId: typeof parsed.gistId === 'string' ? parsed.gistId : '',
      lastSyncedAt: typeof parsed.lastSyncedAt === 'string' ? parsed.lastSyncedAt : null
    };
  } catch {
    return { token: '', gistId: '', lastSyncedAt: null };
  }
}

export function saveGistAuth(config: GistAuthConfig): void {
  try {
    localStorage.setItem(GIST_AUTH_KEY, JSON.stringify(config));
  } catch {
    // Abaikan jika storage gagal
  }
}

export function clearGistAuth(): void {
  try {
    localStorage.removeItem(GIST_AUTH_KEY);
  } catch {
    // Abaikan
  }
}

interface GithubGistFile {
  filename?: string;
  content?: string;
}

interface GithubGistResponse {
  id: string;
  files: Record<string, GithubGistFile>;
}

function authHeaders(token: string) {
  return {
    Authorization: `Bearer ${token.trim()}`,
    Accept: 'application/vnd.github+json',
    'Content-Type': 'application/json'
  };
}

function parseGistError(status: number): string {
  if (status === 401) return 'Token GitHub tidak valid atau sudah kedaluwarsa. Periksa kembali izin gist.';
  if (status === 403) return 'Akses ditolak oleh GitHub. Pastikan token memiliki centang izin "gist".';
  if (status === 404) return 'Gist tidak ditemukan. Kosongkan kolom Gist ID agar aplikasi mencarinya otomatis.';
  return `Sinkronisasi gagal dengan status HTTP ${status}.`;
}

export async function connectAndSyncGist(
  tokenInput: string,
  optionalGistId: string,
  currentProgress: ProgressData
): Promise<{ gistId: string; mergedProgress: ProgressData; syncedAt: string }> {
  const token = tokenInput.trim();
  if (!token) {
    throw new Error('Masukkan GitHub Personal Access Token (izin gist) terlebih dahulu.');
  }

  let gistId = optionalGistId.trim();
  let remoteProgress: ProgressData | null = null;

  // 1. Jika Gist ID sudah diketahui, ambil langsung
  if (gistId) {
    const res = await fetch(`https://api.github.com/gists/${encodeURIComponent(gistId)}`, {
      headers: authHeaders(token)
    });
    if (!res.ok) throw new Error(parseGistError(res.status));
    const data = (await res.json()) as GithubGistResponse;
    const rawContent = data.files?.[GIST_FILENAME]?.content;
    if (rawContent) {
      const parsed = JSON.parse(rawContent);
      if (isValidProgressData(parsed)) {
        remoteProgress = parsed;
      }
    }
  } else {
    // 2. Cari Secret Gist yang sudah pernah dibuat sebelumnya
    const listRes = await fetch('https://api.github.com/gists?per_page=100', {
      headers: authHeaders(token)
    });
    if (!listRes.ok) throw new Error(parseGistError(listRes.status));
    const gists = (await listRes.json()) as GithubGistResponse[];
    const match = gists.find((g) => Boolean(g.files && g.files[GIST_FILENAME]));
    if (match) {
      gistId = match.id;
      const detailRes = await fetch(`https://api.github.com/gists/${encodeURIComponent(gistId)}`, {
        headers: authHeaders(token)
      });
      if (detailRes.ok) {
        const detail = (await detailRes.json()) as GithubGistResponse;
        const rawContent = detail.files?.[GIST_FILENAME]?.content;
        if (rawContent) {
          try {
            const parsed = JSON.parse(rawContent);
            if (isValidProgressData(parsed)) remoteProgress = parsed;
          } catch {
            remoteProgress = null;
          }
        }
      }
    }
  }

  const mergedProgress = remoteProgress
    ? mergeProgress(currentProgress, remoteProgress)
    : { ...currentProgress, updatedAt: new Date().toISOString() };

  const payload = {
    description: GIST_DESCRIPTION,
    public: false,
    files: {
      [GIST_FILENAME]: {
        content: JSON.stringify(mergedProgress, null, 2)
      }
    }
  };

  if (gistId) {
    const patchRes = await fetch(`https://api.github.com/gists/${encodeURIComponent(gistId)}`, {
      method: 'PATCH',
      headers: authHeaders(token),
      body: JSON.stringify(payload)
    });
    if (!patchRes.ok) throw new Error(parseGistError(patchRes.status));
  } else {
    const postRes = await fetch('https://api.github.com/gists', {
      method: 'POST',
      headers: authHeaders(token),
      body: JSON.stringify(payload)
    });
    if (!postRes.ok) throw new Error(parseGistError(postRes.status));
    const created = (await postRes.json()) as GithubGistResponse;
    gistId = created.id;
  }

  const syncedAt = new Date().toISOString();
  saveGistAuth({ token, gistId, lastSyncedAt: syncedAt });

  return { gistId, mergedProgress, syncedAt };
}
