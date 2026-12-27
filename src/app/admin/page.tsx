"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useLocale } from "@/lib/i18n/LocaleContext";
import { Users, Activity, ShieldCheck } from "lucide-react";

interface AdminUserRow {
  id: string;
  name: string;
  email: string;
  role: string;
  hasGoogle: boolean;
  isActiveNow: boolean;
  createdAt: string;
}

export default function AdminPage() {
  const { isRtl } = useLocale();
  const router = useRouter();
  const [users, setUsers] = useState<AdminUserRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("/api/admin/users")
      .then(async (res) => {
        if (res.status === 401) {
          router.push("/sign-in");
          return;
        }
        if (res.status === 403) {
          setError(isRtl ? "هذه الصفحة مخصصة للأدمن فقط." : "Admin access required.");
          return;
        }
        const data = await res.json();
        setUsers(data.users || []);
      })
      .finally(() => setLoading(false));
  }, [router, isRtl]);

  if (loading) {
    return <div className="p-12 text-center text-sm">Loading...</div>;
  }

  if (error) {
    return <div className="p-12 text-center text-sm font-bold text-red-600">{error}</div>;
  }

  const activeCount = users.filter((u) => u.isActiveNow).length;

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 space-y-6">
      <div className="flex items-center gap-2">
        <ShieldCheck className="h-6 w-6 text-terracotta-600" />
        <h1 className="text-2xl font-bold text-forest-900">
          {isRtl ? "لوحة تحكم الأدمن" : "Admin Dashboard"}
        </h1>
      </div>

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-border-warm bg-surface p-5 flex items-center gap-4">
          <Users className="h-8 w-8 text-forest-900" />
          <div>
            <p className="text-xs text-forest-800/70">
              {isRtl ? "إجمالي المستخدمين" : "Total Users"}
            </p>
            <p className="text-2xl font-extrabold">{users.length}</p>
          </div>
        </div>
        <div className="rounded-2xl border border-border-warm bg-surface p-5 flex items-center gap-4">
          <Activity className="h-8 w-8 text-green-600" />
          <div>
            <p className="text-xs text-forest-800/70">
              {isRtl ? "جلسات نشطة الآن" : "Active Sessions Now"}
            </p>
            <p className="text-2xl font-extrabold">{activeCount}</p>
          </div>
        </div>
      </div>

      {/* Users Table */}
      <div className="overflow-x-auto rounded-2xl border border-border-warm bg-surface">
        <table className="w-full text-sm">
          <thead className="border-b border-border-warm bg-cream-subtle text-xs uppercase text-forest-800">
            <tr>
              <th className="px-4 py-3 text-start">{isRtl ? "الاسم" : "Name"}</th>
              <th className="px-4 py-3 text-start">{isRtl ? "الإيميل" : "Email"}</th>
              <th className="px-4 py-3 text-start">{isRtl ? "الصلاحية" : "Role"}</th>
              <th className="px-4 py-3 text-start">{isRtl ? "الحالة" : "Status"}</th>
              <th className="px-4 py-3 text-start">{isRtl ? "طريقة الدخول" : "Auth"}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border-warm">
            {users.map((u) => (
              <tr key={u.id}>
                <td className="px-4 py-3 font-semibold">{u.name}</td>
                <td className="px-4 py-3 text-forest-800/80">{u.email}</td>
                <td className="px-4 py-3">
                  <span className="rounded-full bg-cream-subtle px-2.5 py-0.5 text-xs font-bold">
                    {u.role}
                  </span>
                </td>
                <td className="px-4 py-3">
                  {u.isActiveNow ? (
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-green-700">
                      <span className="h-2 w-2 rounded-full bg-green-600" />
                      {isRtl ? "متصل الآن" : "Active"}
                    </span>
                  ) : (
                    <span className="text-xs text-forest-800/50">
                      {isRtl ? "غير متصل" : "Offline"}
                    </span>
                  )}
                </td>
                <td className="px-4 py-3 text-xs">
                  {u.hasGoogle ? "Google" : "Email/Password"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
