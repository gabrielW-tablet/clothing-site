"use client";

import { useEffect, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Trash2 } from "lucide-react";

interface AdminUser {
  id: string;
  email: string;
  name: string;
  role: string;
  phone: string | null;
  city: string | null;
  country: string | null;
  createdAt: string;
}

export default function AdminUsersPage() {
  const [users, setUsers] = useState<AdminUser[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchUsers = () => {
    fetch("/api/admin/users")
      .then((res) => res.json())
      .then((data) => {
        setUsers(Array.isArray(data) ? data : []);
        setLoading(false);
      });
  };

  useEffect(() => { fetchUsers(); }, []);

  const updateRole = async (userId: string, role: string) => {
    await fetch("/api/admin/users", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ userId, role }),
    });
    fetchUsers();
  };

  const deleteUser = async (userId: string) => {
    if (!confirm("Delete this user?")) return;
    await fetch("/api/admin/users", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ userId }),
    });
    fetchUsers();
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-gold border-t-transparent" />
      </div>
    );
  }

  return (
    <div>
      <h2 className="text-lg font-light mb-6">Users ({users.length})</h2>

      <div className="border border-gray-100 overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-gray-50">
            <tr>
              <th className="text-left p-4 text-xs uppercase tracking-wider font-medium">User</th>
              <th className="text-left p-4 text-xs uppercase tracking-wider font-medium hidden sm:table-cell">Location</th>
              <th className="text-left p-4 text-xs uppercase tracking-wider font-medium hidden md:table-cell">Joined</th>
              <th className="text-left p-4 text-xs uppercase tracking-wider font-medium">Role</th>
              <th className="text-right p-4 text-xs uppercase tracking-wider font-medium">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {users.map((user) => (
              <tr key={user.id} className="hover:bg-gray-50">
                <td className="p-4">
                  <p className="font-light">{user.name}</p>
                  <p className="text-xs text-luxury-muted">{user.email}</p>
                </td>
                <td className="p-4 hidden sm:table-cell text-luxury-muted">
                  {user.city ? `${user.city}, ${user.country}` : "—"}
                </td>
                <td className="p-4 hidden md:table-cell text-luxury-muted">
                  {new Date(user.createdAt).toLocaleDateString()}
                </td>
                <td className="p-4">
                  <select
                    value={user.role}
                    onChange={(e) => updateRole(user.id, e.target.value)}
                    className="text-xs border border-gray-200 px-2 py-1 focus:border-gold focus:outline-none"
                  >
                    <option value="CUSTOMER">Customer</option>
                    <option value="ADMIN">Admin</option>
                  </select>
                </td>
                <td className="p-4 text-right">
                  <button onClick={() => deleteUser(user.id)} className="p-1 hover:text-red-500">
                    <Trash2 size={16} />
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
