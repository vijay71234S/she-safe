"use client";

import { useState } from "react";
import { Users, ShieldCheck, Ban, Trash2 } from "lucide-react";

export default function AdminUsersPage() {
  const [users, setUsers] = useState([
    { id: "u1", name: "Elena Rostova", email: "elena@shesafe.demo", role: "user", status: "Active" },
    { id: "u2", name: "Sarah Connor", email: "admin@shesafe.demo", role: "admin", status: "Active" },
    { id: "u3", name: "Grace Hope NGO", email: "ngo@shesafe.demo", role: "organization", status: "Verified" },
  ]);

  return (
    <div className="space-y-6">
      <div className="glass-panel rounded-3xl p-6 border border-amber-500/40">
        <h1 className="text-2xl font-black text-white flex items-center gap-2">
          <Users className="h-6 w-6 text-amber-400" />
          <span>User Role & Account Management</span>
        </h1>
        <p className="text-xs text-purple-300/80 mt-1">
          Review registered accounts, update user roles, and suspend problematic accounts.
        </p>
      </div>

      <div className="glass-panel rounded-2xl p-4 border border-purple-800/30 overflow-x-auto">
        <table className="w-full text-left text-xs text-purple-200">
          <thead className="border-b border-purple-800/40 text-[11px] uppercase text-purple-400 font-bold">
            <tr>
              <th className="p-3">User Name</th>
              <th className="p-3">Email</th>
              <th className="p-3">Role</th>
              <th className="p-3">Status</th>
              <th className="p-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-purple-900/30">
            {users.map((u) => (
              <tr key={u.id}>
                <td className="p-3 font-semibold text-white">{u.name}</td>
                <td className="p-3 font-mono">{u.email}</td>
                <td className="p-3 uppercase font-bold text-fuchsia-400">{u.role}</td>
                <td className="p-3">
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                    {u.status}
                  </span>
                </td>
                <td className="p-3 text-right space-x-2">
                  <button className="px-2 py-1 rounded bg-amber-500/20 text-amber-300 text-[10px] font-bold">
                    Edit Role
                  </button>
                  <button className="px-2 py-1 rounded bg-rose-500/20 text-rose-300 text-[10px] font-bold">
                    Suspend
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
