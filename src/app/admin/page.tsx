"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  BarChart3,
  Check,
  Clock,
  Download,
  Lock,
  LogOut,
  Users,
  X,
} from "lucide-react";
import { supabase } from "@/lib/supabase";

type Volunteer = {
  id: string;
  name: string;
  email: string;
  phone: string;
  city: string;
  age: number | null;
  skills: string | null;
  message: string | null;
  status: string;
  created_at: string;
};

type Stats = { total: number; pending: number; approved: number };

export default function AdminPage() {
  const [authenticated, setAuthenticated] = useState(false);
  const [sessionToken, setSessionToken] = useState<string | null>(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [volunteers, setVolunteers] = useState<Volunteer[]>([]);
  const [stats, setStats] = useState<Stats>({ total: 0, pending: 0, approved: 0 });
  const [loading, setLoading] = useState(false);

  const fetchData = async (token: string) => {
    setLoading(true);
    try {
      const res = await fetch("/api/volunteers", {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (res.status === 401) {
        setAuthenticated(false);
        setSessionToken(null);
        return;
      }
      const data = await res.json();
      setVolunteers(data.volunteers);
      setStats(data.stats);
      setAuthenticated(true);
      setSessionToken(token);
    } catch {
      setLoginError("Failed to load data");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session) {
        fetchData(session.access_token);
      } else {
        setAuthenticated(false);
      }
    });

    const { data: authListener } = supabase.auth.onAuthStateChange((event, session) => {
      if (session) {
        fetchData(session.access_token);
      } else {
        setAuthenticated(false);
        setSessionToken(null);
      }
    });

    return () => {
      authListener.subscription.unsubscribe();
    };
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError("");
    setLoading(true);
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    
    if (error) {
      setLoginError(error.message);
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    setAuthenticated(false);
    setSessionToken(null);
    setEmail("");
    setPassword("");
  };

  const updateStatus = async (id: string, status: string) => {
    if (!sessionToken) return;
    await fetch(`/api/volunteers/${id}`, {
      method: "PATCH",
      headers: { 
        "Content-Type": "application/json",
        "Authorization": `Bearer ${sessionToken}`
      },
      body: JSON.stringify({ status }),
    });
    fetchData(sessionToken);
  };

  const exportCSV = () => {
    const headers = ["ID", "Name", "Email", "Phone", "City", "Age", "Skills", "Status", "Date"];
    const rows = volunteers.map((v) =>
      [v.id, v.name, v.email, v.phone, v.city, v.age ?? "", v.skills ?? "", v.status, v.created_at].join(",")
    );
    const csv = [headers.join(","), ...rows].join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "volunteers-report.csv";
    a.click();
  };

  if (!authenticated) {
    return (
      <div style={{ minHeight: "70vh", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <motion.div
          className="card"
          style={{ padding: "2.5rem", width: "min(400px, 90%)" }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div style={{ textAlign: "center", marginBottom: "1.5rem" }}>
            <Lock size={32} style={{ color: "var(--teal)", margin: "0 auto 0.75rem" }} />
            <h2 style={{ fontWeight: 800 }}>Admin Login</h2>
            <p style={{ color: "var(--text-muted)", fontSize: "0.9rem" }}>
              NayePankh Volunteer Management
            </p>
          </div>
          <form onSubmit={handleLogin}>
            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@example.com"
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="password">Password</label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                required
              />
            </div>
            {loginError && (
              <p style={{ color: "#e74c3c", fontSize: "0.85rem", marginBottom: "1rem" }}>{loginError}</p>
            )}
            <button type="submit" className="btn btn-primary" style={{ width: "100%", justifyContent: "center" }}>
              Login
            </button>
          </form>
        </motion.div>
      </div>
    );
  }

  return (
    <>
      <div className="page-hero" style={{ padding: "4rem 0 3rem" }}>
        <div className="container" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "1rem" }}>
          <div>
            <h1>Admin Dashboard</h1>
            <p>Volunteer Information Management System</p>
          </div>
          <div style={{ display: "flex", gap: "0.75rem" }}>
            <button className="btn btn-secondary" onClick={exportCSV}>
              <Download size={16} /> Export Report
            </button>
            <button className="btn btn-outline" onClick={handleLogout} style={{ color: "white", borderColor: "white" }}>
              <LogOut size={16} /> Logout
            </button>
          </div>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div className="grid-3" style={{ marginBottom: "2.5rem" }}>
            {[
              { label: "Total Volunteers", value: stats.total, icon: Users, color: "var(--teal)" },
              { label: "Pending", value: stats.pending, icon: Clock, color: "var(--gold)" },
              { label: "Approved", value: stats.approved, icon: Check, color: "#27ae60" },
            ].map((s, i) => (
              <motion.div
                key={s.label}
                className="card stat-card"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
              >
                <s.icon size={28} style={{ color: s.color, margin: "0 auto 0.5rem" }} />
                <h3>{s.value}</h3>
                <p>{s.label}</p>
              </motion.div>
            ))}
          </div>

          <div className="card" style={{ overflow: "auto" }}>
            <div style={{ padding: "1.25rem", borderBottom: "1px solid var(--border)", display: "flex", alignItems: "center", gap: "0.5rem" }}>
              <BarChart3 size={20} style={{ color: "var(--teal)" }} />
              <h3 style={{ fontWeight: 700 }}>Volunteer Registrations</h3>
            </div>
            {loading ? (
              <p style={{ padding: "2rem", textAlign: "center", color: "var(--text-muted)" }}>Loading...</p>
            ) : volunteers.length === 0 ? (
              <p style={{ padding: "2rem", textAlign: "center", color: "var(--text-muted)" }}>
                No volunteer registrations yet.
              </p>
            ) : (
              <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.9rem" }}>
                <thead>
                  <tr style={{ background: "var(--cream)", textAlign: "left" }}>
                    {["Name", "Email", "Phone", "City", "Skills", "Status", "Date", "Actions"].map((h) => (
                      <th key={h} style={{ padding: "0.85rem 1rem", fontWeight: 600 }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {volunteers.map((v) => (
                    <tr key={v.id} style={{ borderTop: "1px solid var(--border)" }}>
                      <td style={{ padding: "0.85rem 1rem" }}>{v.name}</td>
                      <td style={{ padding: "0.85rem 1rem" }}>{v.email}</td>
                      <td style={{ padding: "0.85rem 1rem" }}>{v.phone}</td>
                      <td style={{ padding: "0.85rem 1rem" }}>{v.city}</td>
                      <td style={{ padding: "0.85rem 1rem" }}>{v.skills || "—"}</td>
                      <td style={{ padding: "0.85rem 1rem" }}>
                        <span
                          className="badge"
                          style={{
                            background: v.status === "approved" ? "rgba(39,174,96,0.15)" : "rgba(244,162,97,0.15)",
                            color: v.status === "approved" ? "#27ae60" : "var(--gold)",
                          }}
                        >
                          {v.status}
                        </span>
                      </td>
                      <td style={{ padding: "0.85rem 1rem", whiteSpace: "nowrap" }}>
                        {new Date(v.created_at).toLocaleDateString()}
                      </td>
                      <td style={{ padding: "0.85rem 1rem" }}>
                        <div style={{ display: "flex", gap: "0.35rem" }}>
                          {v.status !== "approved" && (
                            <button
                              onClick={() => updateStatus(v.id, "approved")}
                              style={{ background: "#27ae60", color: "white", border: "none", borderRadius: 6, padding: "4px 8px", cursor: "pointer" }}
                              title="Approve"
                            >
                              <Check size={14} />
                            </button>
                          )}
                          {v.status !== "rejected" && (
                            <button
                              onClick={() => updateStatus(v.id, "rejected")}
                              style={{ background: "#e74c3c", color: "white", border: "none", borderRadius: 6, padding: "4px 8px", cursor: "pointer" }}
                              title="Reject"
                            >
                              <X size={14} />
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
