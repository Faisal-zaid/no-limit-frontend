"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { CircleCheck, CircleAlert, Minus, Plus, ShoppingCart, Trash2 } from "lucide-react";
import SiteHeader from "@/components/SiteHeader";
import PageHeading from "@/components/PageHeading";
import OrderList from "@/components/OrderList";
import { useCart, dataURLToFile } from "@/context/CartContext";
import { errorMessage, formatKsh } from "@/lib/format";

// Uploaded images are stored in the cart as { type: "image", dataUrl, name }.
function CustomValue({ value }) {
  if (value?.type === "image" && value.dataUrl) {
    return (
      <img src={value.dataUrl} alt={value.name || "Your upload"} className="h-16 w-16 rounded-lg border border-line object-cover" />
    );
  }
  return <span className="break-words">{String(value)}</span>;
}

const checkoutSchema = z.object({
  customerName: z
    .string()
    .trim()
    .min(2, "Name must be at least 2 characters")
    .max(100, "Name is too long")
    .regex(
      /^[A-Za-zÀ-ÖØ-öø-ÿ\s'-]+$/,
      "Name can only contain letters, spaces, apostrophes and hyphens",
    ),

  customerEmail: z
    .string()
    .trim()
    .email("Please enter a valid email address")
    .max(150, "Email is too long"),

  customerPhone: z
    .string()
    .trim()
    .regex(
      /^(?:07|01)\d{8}$/,
      "Enter a valid Kenyan phone number e.g. 0712345678",
    ),
});

// =====================================================
// CART PAGE
// =====================================================

const CHECKOUT_FIELDS = [
  { name: "customerName", label: "Full name", type: "text", autoComplete: "name", placeholder: "Jane Wanjiru" },
  { name: "customerEmail", label: "Email address", type: "email", autoComplete: "email", placeholder: "jane@example.com" },
  { name: "customerPhone", label: "M-Pesa phone number", type: "tel", inputMode: "numeric", autoComplete: "tel-national", placeholder: "0712345678", hint: "The payment prompt will be sent to this number." },
];

export default function CartPage() {
  const {
    cart,
    cartLoaded,
    removeFromCart,
    increaseQuantity,
    decreaseQuantity,
    clearCart,
    cartTotal,
  } = useCart();

  // ===================================================
  // CUSTOMER DETAILS
  // ===================================================

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(checkoutSchema),
    mode: "onBlur",
  });

  // ===================================================
  // CHECKOUT STATE
  // ===================================================

  const [isSubmitting, setIsSubmitting] = useState(false);

  // ===================================================
  // PAYMENT STATE
  // ===================================================

  const [paymentStatus, setPaymentStatus] = useState(null);

  const [currentOrderId, setCurrentOrderId] = useState(null);

  const [mpesaReceipt, setMpesaReceipt] = useState(null);

  const [paymentMessage, setPaymentMessage] = useState("");

  const [orders, setOrders] = useState([]);
  const [ordersLoading, setOrdersLoading] = useState(true);
  const [ordersError, setOrdersError] = useState("");
  const [signedOut, setSignedOut] = useState(false);

  const fetchMyOrders = useCallback(async () => {
      try {
        setOrdersLoading(true);
        setOrdersError("");

        const response = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/my-orders`,
          {
            method: "GET",
            credentials: "include",
          },
        );

        if (response.status === 401) {
          setSignedOut(true);
          return;
        }

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.detail || "Unable to load your orders.");
        }

        setOrders(data);
      } catch (error) {
        console.error("MY ORDERS ERROR:", error);
        setOrdersError(error.message);
      } finally {
        setOrdersLoading(false);
      }
    }, []);

  useEffect(() => {
    fetchMyOrders();
  }, [fetchMyOrders]);

  // =====================================================
  // POLL PAYMENT STATUS
  // =====================================================

  useEffect(() => {
    if (!currentOrderId) {
      return;
    }

    let attempts = 0;
    let timer;
    let cancelled = false;

    const maxAttempts = 60;

    const checkPaymentStatus = async () => {
      try {
        attempts++;

        const response = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/mpesa/payment-status/${currentOrderId}`, { credentials: "include" });

        const data = await response.json();
        if (cancelled) return;

        console.log("PAYMENT STATUS:", data);

        if (!response.ok) {
          throw new Error(data.detail || "Unable to check payment status.");
        }

        // =============================================
        // PAYMENT SUCCESS
        // =============================================

        if (data.payment_status === "Paid") {
          setPaymentStatus("Paid");

          setMpesaReceipt(data.mpesa_receipt_number);

          setPaymentMessage("Payment received successfully!");

          setIsSubmitting(false);

          // Clear cart only AFTER payment succeeds
          clearCart();

          reset();

           await fetchMyOrders();

          return;
        }

        // =============================================
        // PAYMENT FAILED
        // =============================================

        if (data.payment_status === "Failed") {
          setPaymentStatus("Failed");

          setPaymentMessage(
            "M-Pesa payment was cancelled or failed. Your cart has been kept.",
          );

          setIsSubmitting(false);

          return;
        }

        // =============================================
        // TIMEOUT
        // =============================================

        if (attempts >= maxAttempts) {
          setPaymentStatus("Timeout");

          setPaymentMessage(
            "We could not confirm your payment. Please check your M-Pesa messages before trying again.",
          );

          setIsSubmitting(false);

          return;
        }

        // =============================================
        // STILL PENDING
        // =============================================

        setPaymentStatus("Pending");

        setPaymentMessage("Waiting for M-Pesa payment confirmation...");

        timer = setTimeout(checkPaymentStatus, 3000);
      } catch (error) {
        console.error("PAYMENT STATUS ERROR:", error);

        setPaymentMessage("Unable to check payment status. Please wait...");

        if (attempts < maxAttempts) {
          timer = setTimeout(checkPaymentStatus, 3000);
        } else {
          setIsSubmitting(false);
        }
      }
    };

    checkPaymentStatus();

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [currentOrderId, clearCart, reset, fetchMyOrders]);

  // =====================================================
  // PLACE ORDER
  // =====================================================

  async function placeOrder(formData) {
    if (cart.length === 0) {
      alert("Your cart is empty.");
      return;
    }

    try {
      setIsSubmitting(true);

      const customerName = formData.customerName;
      const customerEmail = formData.customerEmail;
      const customerPhone = formData.customerPhone;

      setPaymentStatus(null);
      setPaymentMessage("");
      setMpesaReceipt(null);
      setCurrentOrderId(null);

      // =================================================
      // PREPARE CHECKOUT ITEMS
      // =================================================

      const checkoutItems = [];

      // =================================================
      // PROCESS EACH CART ITEM
      // =================================================

      for (const item of cart) {
        const customValues = item.custom_values || {};

        const fields = [];

        // =================================================
        // PROCESS CUSTOM VALUES
        // =================================================

        for (const [fieldId, value] of Object.entries(customValues)) {
          // -----------------------------------------------
          // IGNORE EMPTY VALUES
          // -----------------------------------------------

          if (value === null || value === undefined || value === "") {
            continue;
          }

          // =================================================
          // NEW IMAGE OBJECT
          // =================================================

          if (
            value &&
            typeof value === "object" &&
            value.type === "image" &&
            value.dataUrl
          ) {
            console.log("UPLOADING CUSTOM IMAGE:", value.name);

            const imageFile = await dataURLToFile(
              value.dataUrl,
              value.name,
              value.mimeType,
            );

            const imageFormData = new FormData();

            imageFormData.append("image", imageFile);

            const imageResponse = await fetch(
              `${process.env.NEXT_PUBLIC_API_URL}/upload-custom-image`,
              { credentials: "include",
                method: "POST",
                body: imageFormData,
              });

            const imageData = await imageResponse.json();

            if (!imageResponse.ok) {
              console.error("CUSTOM IMAGE UPLOAD FAILED:", imageData);

              throw new Error(
                imageData.detail || `Failed to upload image for ${item.name}`,
              );
            }

            console.log("CUSTOM IMAGE UPLOADED:", imageData.image_url);

            fields.push({
              product_field_id: Number(fieldId),

              value: imageData.image_url,
            });

            continue;
          }

          // =================================================
          // OLD FILE OBJECT
          // =================================================

          if (value instanceof File) {
            console.log("UPLOADING FILE:", value.name);

            const imageFormData = new FormData();

            imageFormData.append("image", value);

            const imageResponse = await fetch(
              `${process.env.NEXT_PUBLIC_API_URL}/upload-custom-image`,
              { credentials: "include",
                method: "POST",
                body: imageFormData,
              });

            const imageData = await imageResponse.json();

            if (!imageResponse.ok) {
              console.error("CUSTOM IMAGE UPLOAD FAILED:", imageData);

              throw new Error(
                imageData.detail || `Failed to upload image for ${item.name}`,
              );
            }

            fields.push({
              product_field_id: Number(fieldId),

              value: imageData.image_url,
            });

            continue;
          }

          // =================================================
          // NORMAL VALUE
          // =================================================

          fields.push({
            product_field_id: Number(fieldId),

            value: String(value),
          });
        }

        // =================================================
        // ADD ITEM TO CHECKOUT
        // =================================================

        checkoutItems.push({
          product_id: Number(item.product_id),

          quantity: Number(item.quantity),

          fields,
        });
      }

      console.log("CHECKOUT ITEMS:", checkoutItems);

      // =================================================
      // CREATE ORDER
      // =================================================

      const checkoutResponse = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/checkout`,
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
          },

          credentials: "include",

          body: JSON.stringify({
            customer_name: customerName.trim(),
            customer_email: customerEmail.trim(),
            customer_phone: customerPhone.trim(),
            items: checkoutItems,
          }),
        },
      );
      const checkoutData = await checkoutResponse.json();

      console.log("CHECKOUT RESPONSE:", checkoutData);

      // =================================================
      // CHECK CHECKOUT RESPONSE
      // =================================================

      if (!checkoutResponse.ok) {
        throw new Error(errorMessage(checkoutData, "Checkout failed. Please sign in and try again."));
      }

      const orderId = checkoutData.order_id;

      if (!orderId) {
        throw new Error("Order was created but no order ID was returned.");
      }

      console.log("ORDER CREATED:", orderId);

      setCurrentOrderId(orderId);

      // =================================================
      // SEND M-PESA STK PUSH
      // =================================================

      setPaymentStatus("Sending");

      setPaymentMessage("Sending M-Pesa payment request...");

      const mpesaResponse = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/mpesa/stkpush`,
        { credentials: "include",
          method: "POST",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify({
            order_id: orderId,

            phone_number: customerPhone.trim(),
          }),
        });

      const mpesaData = await mpesaResponse.json();

      console.log("M-PESA RESPONSE:", mpesaData);

      // =================================================
      // CHECK M-PESA RESPONSE
      // =================================================

      if (!mpesaResponse.ok) {
        throw new Error(errorMessage(mpesaData, "Could not start M-Pesa payment."));
      }

      // =================================================
      // STK PUSH SENT
      // =================================================

      setPaymentStatus("Pending");

      setPaymentMessage(
        mpesaData.message || "Check your phone and enter your M-Pesa PIN.",
      );

      console.log("STK PUSH SENT SUCCESSFULLY");
    } catch (error) {
      console.error("CHECKOUT ERROR:", error);

      setPaymentStatus("Failed");

      setPaymentMessage(
        error.message || "Something went wrong while placing the order.",
      );

      setIsSubmitting(false);
    }
  }

  function resetPayment() {
    setPaymentStatus(null);
    setCurrentOrderId(null);
    setPaymentMessage("");
    setMpesaReceipt(null);
  }

  const waiting = paymentStatus === "Pending" || paymentStatus === "Sending";

  return (
    <main className="flex-1">
      <SiteHeader />
      <PageHeading title="Your cart" />

      <div className="page-container space-y-12 pb-12">
        {!cartLoaded ? (
          <p role="status" className="text-muted">Loading your cart…</p>
        ) : cart.length === 0 && !paymentStatus ? (
          <div className="card mx-auto max-w-md p-8 text-center sm:p-10">
            <ShoppingCart size={40} className="mx-auto text-brand" aria-hidden="true" />
            <h2 className="mt-4 text-xl font-bold text-ink">Your cart is empty</h2>
            <p className="mt-2 text-muted">Find something to brand and it will show up here.</p>
            <Link href="/productspage" className="btn btn-primary mt-6">Browse products</Link>
          </div>
        ) : (
          <div className="grid items-start gap-6 lg:grid-cols-[1fr_24rem]">
            {cart.length > 0 && (
              <section aria-label="Items in your cart" className="min-w-0 space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-bold text-ink">
                    {cart.length} {cart.length === 1 ? "item" : "items"}
                  </h2>
                  <button
                    type="button"
                    onClick={() => window.confirm("Remove everything from your cart?") && clearCart()}
                    disabled={isSubmitting}
                    className="btn btn-danger"
                  >
                    Clear cart
                  </button>
                </div>

                <ul className="space-y-4">
                  {cart.map((item) => (
                    <li key={item.cart_id} className="card p-4 sm:p-5">
                      <div className="flex gap-4">
                        {item.image && (
                          <img src={item.image} alt="" className="h-20 w-20 shrink-0 rounded-xl bg-brand-soft object-cover sm:h-28 sm:w-28" />
                        )}
                        <div className="min-w-0 flex-1">
                          <h3 className="font-bold break-words text-ink">{item.name}</h3>
                          <p className="text-sm text-muted">{formatKsh(item.base_price)} each</p>
                          <p className="mt-1 font-semibold text-ink">{formatKsh(item.base_price * item.quantity)}</p>
                        </div>
                      </div>

                      {Object.keys(item.custom_values || {}).length > 0 && (
                        <dl className="mt-4 space-y-2 rounded-xl bg-surface p-4 text-sm">
                          {Object.entries(item.custom_values).map(([fieldId, value]) => (
                            <div key={fieldId} className="flex flex-wrap gap-x-2">
                              <dt className="text-muted">{item.custom_labels?.[fieldId] || "Customisation"}:</dt>
                              <dd className="min-w-0 font-medium text-ink"><CustomValue value={value} /></dd>
                            </div>
                          ))}
                        </dl>
                      )}

                      <div className="mt-4 flex items-center justify-between gap-3">
                        <div className="flex items-center gap-2">
                          <button type="button" aria-label={`Decrease quantity of ${item.name}`} onClick={() => decreaseQuantity(item.cart_id)} disabled={isSubmitting || item.quantity <= 1} className="btn btn-secondary w-11 px-0">
                            <Minus size={16} aria-hidden="true" />
                          </button>
                          <span className="min-w-8 text-center font-semibold text-ink">{item.quantity}</span>
                          <button type="button" aria-label={`Increase quantity of ${item.name}`} onClick={() => increaseQuantity(item.cart_id)} disabled={isSubmitting} className="btn btn-secondary w-11 px-0">
                            <Plus size={16} aria-hidden="true" />
                          </button>
                        </div>
                        <button type="button" aria-label={`Remove ${item.name}`} onClick={() => removeFromCart(item.cart_id)} disabled={isSubmitting} className="btn btn-danger px-3">
                          <Trash2 size={16} aria-hidden="true" />
                          <span className="hidden sm:inline">Remove</span>
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            <section aria-label="Checkout" className="card p-5 sm:p-6 lg:sticky lg:top-6 lg:col-start-2">
              {paymentStatus === "Paid" ? (
                <div role="status" className="py-4 text-center">
                  <CircleCheck size={48} className="mx-auto text-green-600" aria-hidden="true" />
                  <h2 className="mt-3 text-xl font-bold text-ink">Payment successful</h2>
                  <p className="mt-2 text-muted">Your order has been received and is being processed.</p>
                  {currentOrderId && <p className="mt-4 text-sm text-muted">Order #{currentOrderId}</p>}
                  {mpesaReceipt && (
                    <p className="text-sm text-muted">M-Pesa receipt: <span className="font-semibold">{mpesaReceipt}</span></p>
                  )}
                  <Link href="/productspage" className="btn btn-primary mt-6">Continue shopping</Link>
                </div>
              ) : waiting ? (
                <div role="status" className="py-4 text-center">
                  <div aria-hidden="true" className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-line border-t-brand" />
                  <h2 className="mt-4 text-xl font-bold text-ink">Check your phone</h2>
                  <p className="mt-2 font-medium text-brand">{paymentMessage}</p>
                  <p className="mt-4 text-sm text-muted">Please keep this page open while we wait for confirmation.</p>
                  {currentOrderId && <p className="mt-3 text-xs text-muted">Order #{currentOrderId}</p>}
                </div>
              ) : paymentStatus === "Failed" || paymentStatus === "Timeout" ? (
                <div role="alert" className="py-4 text-center">
                  <CircleAlert size={48} className="mx-auto text-red-600" aria-hidden="true" />
                  <h2 className="mt-3 text-xl font-bold text-ink">
                    {paymentStatus === "Timeout" ? "Payment not confirmed" : "Payment failed"}
                  </h2>
                  <p className="mt-2 text-muted">{paymentMessage}</p>
                  <button type="button" onClick={resetPayment} className="btn btn-primary mt-6 w-full">Try again</button>
                </div>
              ) : (
                <>
                  <h2 className="mb-4 text-lg font-bold text-ink">Checkout</h2>
                  <form onSubmit={handleSubmit(placeOrder)} noValidate className="space-y-4">
                    {CHECKOUT_FIELDS.map(({ name, label, hint, ...input }) => (
                      <div key={name}>
                        <label htmlFor={name} className="label">{label}</label>
                        <input id={name} {...input} {...register(name)} disabled={isSubmitting} aria-invalid={Boolean(errors[name])} className="field" />
                        {errors[name] ? (
                          <p className="mt-1 text-sm text-red-600">{errors[name].message}</p>
                        ) : (
                          hint && <p className="mt-1 text-xs text-muted">{hint}</p>
                        )}
                      </div>
                    ))}

                    <div className="flex justify-between border-t border-line pt-4 text-lg font-bold text-ink">
                      <span>Total</span>
                      <span>{formatKsh(cartTotal)}</span>
                    </div>

                    <button type="submit" disabled={isSubmitting} className="btn btn-primary w-full">
                      {isSubmitting ? "Starting M-Pesa payment…" : "Pay with M-Pesa"}
                    </button>
                  </form>
                </>
              )}
            </section>
          </div>
        )}

        <section>
          <h2 className="mb-4 text-xl font-bold text-ink">My orders</h2>
          {ordersLoading ? (
            <p className="text-muted">Loading your orders…</p>
          ) : signedOut ? (
            <div className="card flex flex-col items-start gap-3 p-5 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-muted">Sign in to check out and see your past orders.</p>
              <Link href="/login" className="btn btn-secondary">Sign in</Link>
            </div>
          ) : ordersError ? (
            <p className="alert-error">{ordersError}</p>
          ) : orders.length === 0 ? (
            <p className="card p-5 text-muted">You haven&apos;t placed any orders yet.</p>
          ) : (
            <OrderList orders={orders} />
          )}
        </section>
      </div>
    </main>
  );
}
