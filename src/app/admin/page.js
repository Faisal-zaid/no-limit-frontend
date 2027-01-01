"use client";

import { useEffect, useState } from "react";

import SectionHeader from "@/admin/sectionheader";
import CategoryManager from "@/admin/categorymanager";
import ProductManager from "@/admin/productmanager";
import OrderManager from "@/admin/ordermanager";
import Link from "next/link";
import { ExternalLink, LayoutGrid, LogOut, Package, ShoppingBag, Users } from "lucide-react";
import { AuthCard, PasswordField, TextField } from "@/components/AuthCard";

const API_URL = process.env.NEXT_PUBLIC_API_URL;
const TABS = [
  { name: "Orders", Icon: ShoppingBag },
  { name: "Products", Icon: Package },
  { name: "Categories", Icon: LayoutGrid },
  { name: "Team", Icon: Users },
];

export default function Admin() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [tab, setTab] = useState("Orders");
  const [adminName, setAdminName] = useState("");

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  // --------------------------------
  // Admin management
  // --------------------------------
  const [promoteUsername, setPromoteUsername] = useState("");
  const [promoting, setPromoting] = useState(false);
  const [promoteMessage, setPromoteMessage] = useState("");
  const [promoteError, setPromoteError] = useState("");

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // --------------------------------
  // Check authentication on page load
  // --------------------------------
  useEffect(() => {
    const checkAuthentication = async () => {
      try {
        const response = await fetch(`${API_URL}/users/me`, {
          method: "GET",
          credentials: "include",
        });

        if (response.ok) {
          const user = await response.json();

          // Only allow admins into the admin panel
          if (user.role === "admin") {
            setAdminName(user.username);
            setIsLoggedIn(true);
          } else {
            setIsLoggedIn(false);
            setError(
              "You do not have permission to access the admin panel."
            );
          }
        } else {
          setIsLoggedIn(false);
        }
      } catch (error) {
        console.error("Authentication check failed:", error);
        setIsLoggedIn(false);
      } finally {
        setCheckingAuth(false);
      }
    };

    checkAuthentication();
  }, []);

  // --------------------------------
  // Login
  // --------------------------------
  const handleLogin = async (e) => {
    e.preventDefault();

    setError("");
    setLoading(true);

    try {
      const response = await fetch(`${API_URL}/token`, {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
        credentials: "include",
        body: new URLSearchParams({
          username: username,
          password: password,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(
          data.detail || "Login failed. Please check your credentials."
        );
        return;
      }

      // Verify the newly authenticated user
      const userResponse = await fetch(`${API_URL}/users/me`, {
        method: "GET",
        credentials: "include",
      });

      if (!userResponse.ok) {
        setError(
          "Login succeeded, but the user could not be verified."
        );
        return;
      }

      const user = await userResponse.json();

      // Only admins can access this panel
      if (user.role !== "admin") {
        // Logout immediately if a non-admin logs in
        await fetch(`${API_URL}/logout`, {
          method: "POST",
          credentials: "include",
        });

        setError(
          "You do not have permission to access the admin panel."
        );
        return;
      }

      setAdminName(user.username);
      setIsLoggedIn(true);
      setUsername("");
      setPassword("");
    } catch (error) {
      console.error("Login error:", error);
      setError("Unable to connect to the server. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // --------------------------------
  // Registration

  // --------------------------------
  const handlePromoteUser = async (e) => {
    e.preventDefault();

    setPromoteMessage("");
    setPromoteError("");

    if (!promoteUsername.trim()) {
      setPromoteError("Please enter a username.");
      return;
    }

    setPromoting(true);

    try {
      const response = await fetch(
        `${API_URL}/admin/users/${encodeURIComponent(
          promoteUsername.trim()
        )}/promote`,
        {
          method: "POST",
          credentials: "include",
        }
      );

      const data = await response.json();

      if (!response.ok) {
        setPromoteError(data.detail || "Failed to promote user.");
        return;
      }

      // Promotion successful
      setPromoteMessage(`${data.username} is now an admin.`);
      setPromoteUsername("");
    } catch (error) {
      console.error("Promote user error:", error);
      setPromoteError(
        "Unable to connect to the server. Please try again."
      );
    } finally {
      setPromoting(false);
    }
  };

  // --------------------------------
  // Logout
  // --------------------------------
  const handleLogout = async () => {
    try {
      await fetch(`${API_URL}/logout`, {
        method: "POST",
        credentials: "include",
      });
    } catch (error) {
      console.error("Logout error:", error);
    } finally {
      setIsLoggedIn(false);
    }
  };

  // --------------------------------
  // Checking authentication
  // --------------------------------
  if (checkingAuth) {
    return (
      <main className="flex flex-1 items-center justify-center p-8">
        <p role="status" className="text-muted">Checking your access…</p>
      </main>
    );
  }

  if (!isLoggedIn) {
    return (
      <AuthCard
        title="Admin sign in"
        subtitle="Sign in to manage the shop."
        footer={
          <>
            Need an account?{" "}
            <Link href="/signup" className="font-semibold text-brand underline">Create one</Link>, then ask an admin to promote you.
          </>
        }
      >
        <form onSubmit={handleLogin} className="space-y-4">
          <TextField id="username" label="Username" autoComplete="username" autoCapitalize="none" value={username} onChange={(e) => setUsername(e.target.value)} />
          <PasswordField id="password" label="Password" autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} />
          {error && <p role="alert" className="alert-error">{error}</p>}
          <button type="submit" disabled={loading} className="btn btn-primary w-full">
            {loading ? "Signing in…" : "Sign in"}
          </button>
        </form>
      </AuthCard>
    );
  }

  return (
    <main className="flex-1 bg-surface lg:grid lg:grid-cols-[15rem_minmax(0,1fr)]">
      {/* Top bar on small screens, sidebar on large ones */}
      <aside className="border-b border-line bg-white lg:border-r lg:border-b-0">
        <div className="flex flex-col gap-3 p-4 lg:sticky lg:top-0 lg:h-svh lg:gap-6">
          <div className="flex items-center justify-between gap-3">
            <div className="min-w-0">
              <h1 className="text-lg font-bold text-ink">Shop admin</h1>
              <p className="truncate text-sm text-muted">Signed in as {adminName}</p>
            </div>
            <button type="button" onClick={handleLogout} className="btn btn-secondary shrink-0 lg:hidden">
              <LogOut size={16} aria-hidden="true" /> Log out
            </button>
          </div>

          <nav aria-label="Admin sections">
            <ul className="scrollbar-hide -mx-1 flex gap-2 overflow-x-auto p-1 lg:flex-col lg:gap-1">
              {TABS.map(({ name, Icon }) => (
                <li key={name} className="shrink-0">
                  <button
                    type="button"
                    onClick={() => setTab(name)}
                    aria-current={tab === name ? "page" : undefined}
                    className="chip gap-2 lg:min-h-11 lg:w-full lg:rounded-xl lg:border-transparent lg:aria-[current]:border-brand"
                  >
                    <Icon size={18} aria-hidden="true" />
                    {name}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          <div className="mt-auto hidden flex-col gap-2 lg:flex">
            <Link href="/" className="btn btn-secondary">
              <ExternalLink size={16} aria-hidden="true" /> View shop
            </Link>
            <button type="button" onClick={handleLogout} className="btn btn-secondary">
              <LogOut size={16} aria-hidden="true" /> Log out
            </button>
          </div>
        </div>
      </aside>

      <div className="mx-auto w-full max-w-6xl min-w-0 px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
        {tab === "Orders" && <OrderManager />}
        {tab === "Products" && <ProductManager />}
        {tab === "Categories" && <CategoryManager />}
        {tab === "Team" && (
          <section className="space-y-6">
            <SectionHeader title="Team" description="Give another account access to this panel." />
            <div className="card max-w-2xl p-5 sm:p-6">
              <h3 className="font-bold text-ink">Add an admin</h3>
              <p className="mt-1 mb-4 text-sm text-muted">Enter the username of an existing customer account.</p>
              <form onSubmit={handlePromoteUser} className="flex flex-col gap-3 sm:flex-row">
                <input aria-label="Customer username" value={promoteUsername} onChange={(e) => setPromoteUsername(e.target.value)} placeholder="Customer's username" autoCapitalize="none" className="field sm:flex-1" />
                <button type="submit" disabled={promoting} className="btn btn-primary">
                  {promoting ? "Promoting…" : "Make admin"}
                </button>
              </form>
              {promoteMessage && <p role="status" className="alert-success mt-4">{promoteMessage}</p>}
              {promoteError && <p role="alert" className="alert-error mt-4">{promoteError}</p>}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}
