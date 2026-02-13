'use client';

import React, { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import {
  Plus,
  RefreshCw,
  Users,
  Eye,
  Link as LinkIcon,
  Trash2,
  Copy,
  Check,
} from 'lucide-react';

interface CodeStats {
  code: string;
  repName: string;
  clientName: string;
  totalVisits: number;
  uniqueVisitors: number;
  lastVisit: string | null;
  active: boolean;
  createdAt: string;
}

const ADMIN_PASSWORD_KEY = 'sd_admin_password';

export default function AdminDashboard() {
  const [password, setPassword] = useState('');
  const [authenticated, setAuthenticated] = useState(false);
  const [codes, setCodes] = useState<CodeStats[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  // New code form
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    code: '',
    repName: '',
    repEmail: '',
    clientName: '',
    clientEmail: '',
    maxUses: '',
    expiresAt: '',
  });

  const getStoredPassword = useCallback(() => {
    if (typeof window === 'undefined') return '';
    return sessionStorage.getItem(ADMIN_PASSWORD_KEY) || '';
  }, []);

  const fetchCodes = useCallback(
    async (pw?: string) => {
      const adminPw = pw || getStoredPassword();
      if (!adminPw) return;

      setLoading(true);
      setError('');
      try {
        const res = await fetch('/api/admin/codes', {
          headers: { 'x-admin-password': adminPw },
        });
        if (!res.ok) {
          if (res.status === 401) {
            setAuthenticated(false);
            sessionStorage.removeItem(ADMIN_PASSWORD_KEY);
            setError('Invalid password');
            return;
          }
          throw new Error('Failed to fetch codes');
        }
        const data = await res.json();
        setCodes(data.codes || []);
        setAuthenticated(true);
        sessionStorage.setItem(ADMIN_PASSWORD_KEY, adminPw);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Unknown error');
      } finally {
        setLoading(false);
      }
    },
    [getStoredPassword]
  );

  useEffect(() => {
    const stored = getStoredPassword();
    if (stored) {
      fetchCodes(stored);
    }
  }, [fetchCodes, getStoredPassword]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    fetchCodes(password);
  };

  const handleCreateCode = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    try {
      const res = await fetch('/api/admin/codes', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-admin-password': getStoredPassword(),
        },
        body: JSON.stringify({
          ...formData,
          maxUses: formData.maxUses ? parseInt(formData.maxUses, 10) : null,
          expiresAt: formData.expiresAt
            ? new Date(formData.expiresAt).toISOString()
            : null,
        }),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || 'Failed to create code');
      }

      setFormData({
        code: '',
        repName: '',
        repEmail: '',
        clientName: '',
        clientEmail: '',
        maxUses: '',
        expiresAt: '',
      });
      setShowForm(false);
      fetchCodes();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unknown error');
    }
  };

  const handleDeactivate = async (code: string) => {
    if (!confirm(`Deactivate code "${code}"? It will no longer work.`)) return;
    try {
      const res = await fetch(`/api/admin/codes?code=${code}`, {
        method: 'DELETE',
        headers: { 'x-admin-password': getStoredPassword() },
      });
      if (!res.ok) throw new Error('Failed to deactivate');
      fetchCodes();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unknown error');
    }
  };

  const copyLink = (code: string) => {
    const origin = window.location.origin;
    navigator.clipboard.writeText(`${origin}/p/${code}`);
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  // ── Login Screen ──────────────────────────────────────
  if (!authenticated) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gradient-to-b from-background to-selago/30 px-6">
        <form
          onSubmit={handleLogin}
          className="w-full max-w-sm rounded-xl border bg-card p-6 shadow-sm"
        >
          <Image
            src="/schoolday-logo.svg"
            alt="SchoolDay"
            width={120}
            height={32}
            className="mb-6"
          />
          <h1 className="font-heading text-lg font-semibold text-foreground">
            Admin Dashboard
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Enter admin password to manage preview codes.
          </p>
          {error && (
            <p className="mt-3 text-sm text-red-600">{error}</p>
          )}
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Admin password"
            className="mt-4 w-full rounded-lg border bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-primary/30"
            autoFocus
          />
          <button
            type="submit"
            className="mt-4 w-full rounded-full bg-primary px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-primary/90"
          >
            Sign In
          </button>
        </form>
      </div>
    );
  }

  // ── Dashboard ─────────────────────────────────────────
  const activeCodes = codes.filter((c) => c.active);
  const totalVisits = codes.reduce((sum, c) => sum + c.totalVisits, 0);
  const totalUnique = codes.reduce((sum, c) => sum + c.uniqueVisitors, 0);

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-selago/30">
      {/* Header */}
      <header className="flex items-center justify-between border-b px-6 py-4">
        <div className="flex items-center gap-3">
          <Image
            src="/schoolday-logo.svg"
            alt="SchoolDay"
            width={120}
            height={32}
          />
          <span className="text-sm font-medium text-muted-foreground">
            / Preview Admin
          </span>
        </div>
        <button
          onClick={() => fetchCodes()}
          className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
        >
          <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
          Refresh
        </button>
      </header>

      <main className="mx-auto max-w-5xl px-6 py-8">
        {error && (
          <div className="mb-6 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
            {error}
          </div>
        )}

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4">
          <StatCard
            icon={<LinkIcon className="h-5 w-5 text-primary" />}
            label="Active Codes"
            value={activeCodes.length}
          />
          <StatCard
            icon={<Eye className="h-5 w-5 text-accent" />}
            label="Total Visits"
            value={totalVisits}
          />
          <StatCard
            icon={<Users className="h-5 w-5 text-emerald-600" />}
            label="Unique Visitors"
            value={totalUnique}
          />
        </div>

        {/* Codes Table */}
        <div className="mt-8">
          <div className="flex items-center justify-between">
            <h2 className="font-heading text-lg font-semibold text-foreground">
              Preview Codes
            </h2>
            <button
              onClick={() => setShowForm(!showForm)}
              className="inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-primary/90"
            >
              <Plus className="h-4 w-4" />
              New Code
            </button>
          </div>

          {/* Create Form */}
          {showForm && (
            <form
              onSubmit={handleCreateCode}
              className="mt-4 rounded-xl border bg-card p-4 shadow-sm"
            >
              <div className="grid grid-cols-2 gap-3">
                <FormField
                  label="Code Slug"
                  placeholder="alex-springfield"
                  value={formData.code}
                  onChange={(v) => setFormData({ ...formData, code: v })}
                  required
                />
                <FormField
                  label="Client Name"
                  placeholder="Springfield USD"
                  value={formData.clientName}
                  onChange={(v) => setFormData({ ...formData, clientName: v })}
                  required
                />
                <FormField
                  label="Rep Name"
                  placeholder="Alex Johnson"
                  value={formData.repName}
                  onChange={(v) => setFormData({ ...formData, repName: v })}
                  required
                />
                <FormField
                  label="Rep Email"
                  placeholder="alex@schoolday.app"
                  type="email"
                  value={formData.repEmail}
                  onChange={(v) => setFormData({ ...formData, repEmail: v })}
                  required
                />
                <FormField
                  label="Client Email (optional)"
                  placeholder="jsmith@springfield.k12.us"
                  type="email"
                  value={formData.clientEmail}
                  onChange={(v) => setFormData({ ...formData, clientEmail: v })}
                />
                <FormField
                  label="Max Uses (optional)"
                  placeholder="Leave blank for unlimited"
                  type="number"
                  value={formData.maxUses}
                  onChange={(v) => setFormData({ ...formData, maxUses: v })}
                />
                <FormField
                  label="Expires At (optional)"
                  type="date"
                  value={formData.expiresAt}
                  onChange={(v) => setFormData({ ...formData, expiresAt: v })}
                />
              </div>
              <div className="mt-4 flex gap-2">
                <button
                  type="submit"
                  className="rounded-full bg-primary px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-primary/90"
                >
                  Create Code
                </button>
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="rounded-full border px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
                >
                  Cancel
                </button>
              </div>
            </form>
          )}

          {/* Table */}
          <div className="mt-4 overflow-hidden rounded-xl border bg-card shadow-sm">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b bg-muted/30 text-left">
                  <th className="px-4 py-3 font-medium text-muted-foreground">Code</th>
                  <th className="px-4 py-3 font-medium text-muted-foreground">Client</th>
                  <th className="px-4 py-3 font-medium text-muted-foreground">Rep</th>
                  <th className="px-4 py-3 font-medium text-muted-foreground text-center">
                    Visits
                  </th>
                  <th className="px-4 py-3 font-medium text-muted-foreground text-center">
                    Unique
                  </th>
                  <th className="px-4 py-3 font-medium text-muted-foreground">Last Visit</th>
                  <th className="px-4 py-3 font-medium text-muted-foreground">Status</th>
                  <th className="px-4 py-3 font-medium text-muted-foreground" />
                </tr>
              </thead>
              <tbody>
                {codes.length === 0 && (
                  <tr>
                    <td colSpan={8} className="px-4 py-8 text-center text-muted-foreground">
                      No codes yet. Create one to get started.
                    </td>
                  </tr>
                )}
                {codes.map((c) => (
                  <tr key={c.code} className="border-b last:border-0">
                    <td className="px-4 py-3">
                      <code className="rounded bg-muted px-1.5 py-0.5 text-xs font-mono">
                        {c.code}
                      </code>
                    </td>
                    <td className="px-4 py-3 text-foreground">{c.clientName}</td>
                    <td className="px-4 py-3 text-muted-foreground">{c.repName}</td>
                    <td className="px-4 py-3 text-center font-medium">{c.totalVisits}</td>
                    <td className="px-4 py-3 text-center font-medium">{c.uniqueVisitors}</td>
                    <td className="px-4 py-3 text-muted-foreground">
                      {c.lastVisit
                        ? new Date(c.lastVisit).toLocaleDateString()
                        : '—'}
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={`inline-flex rounded-full px-2 py-0.5 text-xs font-medium ${
                          c.active
                            ? 'bg-emerald-50 text-emerald-700'
                            : 'bg-red-50 text-red-700'
                        }`}
                      >
                        {c.active ? 'Active' : 'Inactive'}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-1">
                        <button
                          onClick={() => copyLink(c.code)}
                          title="Copy magic link"
                          className="rounded p-1 text-muted-foreground transition-colors hover:text-foreground"
                        >
                          {copiedCode === c.code ? (
                            <Check className="h-4 w-4 text-emerald-600" />
                          ) : (
                            <Copy className="h-4 w-4" />
                          )}
                        </button>
                        {c.active && (
                          <button
                            onClick={() => handleDeactivate(c.code)}
                            title="Deactivate code"
                            className="rounded p-1 text-muted-foreground transition-colors hover:text-red-600"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}

function StatCard({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: number;
}) {
  return (
    <div className="flex items-center gap-3 rounded-xl border bg-card p-4 shadow-sm">
      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-muted">
        {icon}
      </div>
      <div>
        <p className="text-2xl font-bold text-foreground">{value}</p>
        <p className="text-xs text-muted-foreground">{label}</p>
      </div>
    </div>
  );
}

function FormField({
  label,
  placeholder,
  type = 'text',
  value,
  onChange,
  required,
}: {
  label: string;
  placeholder?: string;
  type?: string;
  value: string;
  onChange: (value: string) => void;
  required?: boolean;
}) {
  return (
    <div>
      <label className="mb-1 block text-xs font-medium text-muted-foreground">
        {label}
      </label>
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        required={required}
        className="w-full rounded-lg border bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-primary/30"
      />
    </div>
  );
}
