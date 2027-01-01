"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import PageHeading from "@/components/PageHeading";
import OrderList from "@/components/OrderList";
import { errorMessage } from "@/lib/format";

export default function AccountPage() {
  const router = useRouter();

  const [user, setUser] = useState(null);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const API_URL = process.env.NEXT_PUBLIC_API_URL;

  useEffect(() => {
    async function loadAccount() {
      try {
        setLoading(true);
        setError("");

        // ============================================
        // GET LOGGED-IN USER
        // ============================================

        const userResponse = await fetch(`${API_URL}/users/me`, {
          method: "GET",
          credentials: "include",
        });

        const userData = await userResponse.json();

        if (!userResponse.ok) {
          router.replace("/login");
          return;
        }

        setUser(userData);

        // ============================================
        // GET CUSTOMER ORDERS
        // ============================================

        const ordersResponse = await fetch(`${API_URL}/my-orders`, {
          method: "GET",
          credentials: "include",
        });

        const ordersData = await ordersResponse.json();

        if (!ordersResponse.ok) {
          throw new Error(errorMessage(ordersData, "Unable to load your orders."));
        }

        setOrders(ordersData);
      } catch (error) {
        console.error("ACCOUNT ERROR:", error);
        setError(error.message || "Something went wrong.");
      } finally {
        setLoading(false);
      }
    }

    loadAccount();
  }, [API_URL, router]);

  // ================================================
  // LOGOUT
  // ================================================

  async function handleLogout() {
    try {
      await fetch(`${API_URL}/logout`, {
        method: "POST",
        credentials: "include",
      });

      router.push("/login");
    } catch (error) {
      console.error("LOGOUT ERROR:", error);
    }
  }

  // Stay on the loading message while a signed-out visitor is redirected.
  const body = loading || (!user && !error) ? (
    <p role="status" className="page-container pb-12 text-muted">Loading your account…</p>
  ) : error ? (
    <div className="page-container pb-12">
      <div className="card mx-auto max-w-md p-8 text-center">
        <p role="alert" className="alert-error">{error}</p>
        <Link href="/login" className="btn btn-primary mt-5">Go to sign in</Link>
      </div>
    </div>
  ) : (
    <div className="page-container space-y-10 pb-12">
      <section className="card flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
        <div className="flex min-w-0 items-center gap-4">
          <span aria-hidden="true" className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand-soft text-lg font-bold text-brand uppercase">
            {user.username?.[0]}
          </span>
          <div className="min-w-0">
            <h2 className="font-bold break-words text-ink">{user.username}</h2>
            <p className="text-sm break-all text-muted">{user.email}</p>
          </div>
        </div>
        <button type="button" onClick={handleLogout} className="btn btn-secondary">Log out</button>
      </section>

      <section>
        <h2 className="mb-4 text-xl font-bold text-ink">My orders</h2>
        {orders.length === 0 ? (
          <div className="card p-8 text-center">
            <p className="text-muted">You haven&apos;t placed any orders yet.</p>
            <Link href="/productspage" className="btn btn-primary mt-5">Start shopping</Link>
          </div>
        ) : (
          <OrderList orders={orders} />
        )}
      </section>
    </div>
  );

  return (
    <main className="flex-1">
      <SiteHeader />
      <PageHeading title="My account" />
      {body}
    </main>
  );
}
