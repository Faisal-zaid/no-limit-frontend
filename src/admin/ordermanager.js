
"use client";

import { useEffect, useState } from "react";
import { formatKsh } from "@/lib/format";
import { statusClass } from "@/components/OrderList";

export default function OrderManager() {
  const [orders, setOrders] = useState([]);
  const [historyOrders, setHistoryOrders] = useState([]);

  const [activeTab, setActiveTab] = useState("active");

  const [loading, setLoading] = useState(true);
  const [updatingStatus, setUpdatingStatus] = useState(false);

  const [selectedOrder, setSelectedOrder] = useState(null);
  const [orderItems, setOrderItems] = useState([]);
  const [loadingDetails, setLoadingDetails] = useState(false);

  const [selectedStatus, setSelectedStatus] = useState("");

  // =====================================================
  // SEARCH
  // =====================================================

  const [searchTerm, setSearchTerm] = useState("");

  // =====================================================
  // FETCH ORDERS WHEN COMPONENT LOADS
  // =====================================================

  // Escape closes the open order
  useEffect(() => {
    if (!selectedOrder) return;
    const onKey = (event) => event.key === "Escape" && closeOrder();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selectedOrder]);

  useEffect(() => {
    fetchOrders();
    fetchOrderHistory();
  }, []);

  // =====================================================
  // FETCH ACTIVE ORDERS
  // Pending + Processing
  // =====================================================

  async function fetchOrders() {
    try {
      setLoading(true);

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/order`, { credentials: "include" });

      if (!response.ok) {
        throw new Error("Failed to fetch orders");
      }

      const data = await response.json();

      setOrders(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error("Failed to load orders:", error);
      setOrders([]);
    } finally {
      setLoading(false);
    }
  }

  // =====================================================
  // FETCH ORDER HISTORY
  // Completed + Cancelled
  // =====================================================

  async function fetchOrderHistory() {
    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/order/history`, { credentials: "include" });

      if (!response.ok) {
        throw new Error("Failed to fetch order history");
      }

      const data = await response.json();

      setHistoryOrders(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error("Failed to load order history:", error);
      setHistoryOrders([]);
    }
  }

  // =====================================================
  // REFRESH BOTH ACTIVE ORDERS AND HISTORY
  // =====================================================

  async function refreshOrders() {
    await Promise.all([
      fetchOrders(),
      fetchOrderHistory(),
    ]);
  }

  // =====================================================
  // OPEN ORDER DETAILS
  // =====================================================

  async function openOrder(order) {
    try {
      setSelectedOrder(order);
      setSelectedStatus(order.status);
      setLoadingDetails(true);
      setOrderItems([]);

      // =====================================================
      // GET ORDER ITEMS
      // =====================================================

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/orderitem/order/${order.id}`, { credentials: "include" });

      if (!response.ok) {
        console.error(
          `Error ${response.status}: Failed to fetch order items`
        );

        setLoadingDetails(false);
        return;
      }

      const items = await response.json();

      if (!Array.isArray(items)) {
        console.error(
          "Expected an array of order items, received:",
          items
        );

        setLoadingDetails(false);
        return;
      }

      // =====================================================
      // GET CUSTOMIZATION VALUES FOR EACH ITEM
      // =====================================================

      const itemsWithDetails = await Promise.all(
        items.map(async (item) => {
          try {
            const valueResponse = await fetch(
              `${process.env.NEXT_PUBLIC_API_URL}/orderitemfieldvalue/orderitem/${item.id}`, { credentials: "include" });

            let customValues = [];

            if (valueResponse.ok) {
              const parsedValues = await valueResponse.json();

              if (Array.isArray(parsedValues)) {
                customValues = parsedValues;
              }
            }

            return {
              ...item,
              customValues,
            };
          } catch (error) {
            console.error(
              `Failed to fetch customization values for item ${item.id}:`,
              error
            );

            return {
              ...item,
              customValues: [],
            };
          }
        })
      );

      setOrderItems(itemsWithDetails);
    } catch (error) {
      console.error("Failed to load order details:", error);
    } finally {
      setLoadingDetails(false);
    }
  }

  // =====================================================
  // CLOSE ORDER DETAILS
  // =====================================================

  function closeOrder() {
    setSelectedOrder(null);
    setOrderItems([]);
    setSelectedStatus("");
  }

  // =====================================================
  // UPDATE ORDER STATUS
  // =====================================================

  async function updateOrderStatus() {
    if (!selectedOrder) {
      return;
    }

    try {
      setUpdatingStatus(true);

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/order/${selectedOrder.id}`,
        { credentials: "include",
          method: "PATCH",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify({
            customer_name: selectedOrder.customer_name,
            customer_email: selectedOrder.customer_email,
            customer_phone: selectedOrder.customer_phone,
            status: selectedStatus,
            total_price: selectedOrder.total_price,
          }),
        });

      if (!response.ok) {
        const errorData = await response.json();

        console.error(
          "Failed to update order:",
          errorData
        );

        alert("Failed to update order status.");

        return;
      }

      // Update the selected order immediately
      const updatedOrder = {
        ...selectedOrder,
        status: selectedStatus,
      };

      setSelectedOrder(updatedOrder);

      // Refresh active orders and history
      await refreshOrders();

      alert(
        `Order #${selectedOrder.id} is now ${selectedStatus}.`
      );

      // If completed or cancelled, close modal
      // because the order has moved into history.
      if (
        selectedStatus === "Completed" ||
        selectedStatus === "Cancelled"
      ) {
        closeOrder();
      }
    } catch (error) {
      console.error(
        "Failed to update order status:",
        error
      );

      alert(
        "Something went wrong while updating the order."
      );
    } finally {
      setUpdatingStatus(false);
    }
  }

  // =====================================================
  // DOWNLOAD CUSTOMER IMAGE
  // =====================================================

  async function downloadCustomImage(
    imageUrl,
    fieldLabel
  ) {
    try {
      const response = await fetch(imageUrl);

      if (!response.ok) {
        throw new Error("Failed to download image");
      }

      const blob = await response.blob();

      const blobUrl =
        window.URL.createObjectURL(blob);

      const link = document.createElement("a");

      link.href = blobUrl;

      link.download =
        `${fieldLabel || "customer-customization"}.jpg`;

      document.body.appendChild(link);

      link.click();

      document.body.removeChild(link);

      window.URL.revokeObjectURL(blobUrl);
    } catch (error) {
      console.error(
        "Failed to download image:",
        error
      );

      // Fallback if Cloudinary blocks browser download
      window.open(imageUrl, "_blank");
    }
  }

  // =====================================================
  // STATUS COLOR
  // =====================================================


  // =====================================================
  // CURRENT ORDERS TO DISPLAY
  // =====================================================

  const displayedOrders =
    activeTab === "active"
      ? orders
      : historyOrders;

  // =====================================================
  // SEARCH ORDERS
  //
  // Searches by:
  // 1. Customer name
  // 2. Customer phone number
  // =====================================================

  const filteredOrders = displayedOrders.filter(
    (order) => {
      const search = searchTerm
        .trim()
        .toLowerCase();

      // If search box is empty,
      // show all orders.
      if (!search) {
        return true;
      }

      const customerName =
        String(order.customer_name || "")
          .toLowerCase();

      const customerPhone =
        String(order.customer_phone || "")
          .toLowerCase();

      return (
        customerName.includes(search) ||
        customerPhone.includes(search)
      );
    }
  );

  // =====================================================
  // LOADING SCREEN
  // =====================================================

  if (loading) {
    return (
      <div className="card p-6 text-muted">
        Loading orders...
      </div>
    );
  }

  // =====================================================
  // MAIN UI
  // =====================================================

  return (
    <>
      <section className="card p-4 sm:p-6">

        {/* =================================================
            HEADER
        ================================================= */}

        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 mb-6">

          <div>
            <h2 className="text-xl font-bold text-ink">
              Orders
            </h2>

            <p className="mt-1 text-sm text-muted">
              Manage customer orders and track their progress.
            </p>
          </div>

          <button
            onClick={refreshOrders}
            className="btn btn-secondary"
          >
            Refresh
          </button>

        </div>

        {/* =================================================
            TABS
        ================================================= */}

        <div className="scrollbar-hide mb-6 flex gap-2 overflow-x-auto p-1">

          <button
            onClick={() => {
              setActiveTab("active");
              setSearchTerm("");
            }}
            aria-current={activeTab === "active" ? "true" : undefined}
            className="chip"
          >
            Active Orders ({orders.length})
          </button>

          <button
            onClick={() => {
              setActiveTab("history");
              setSearchTerm("");
            }}
            aria-current={activeTab === "history" ? "true" : undefined}
            className="chip"
          >
            Order History ({historyOrders.length})
          </button>

        </div>

        {/* =================================================
    SEARCH
================================================= */}

<div className="mb-6">

  <div className="flex flex-col sm:flex-row gap-3">

    {/* SEARCH INPUT */}

    <div className="relative flex-1">

      <input
        type="search"
        value={searchTerm}
        onChange={(event) =>
          setSearchTerm(event.target.value)
        }
        aria-label="Search orders"
        placeholder="Customer name or phone number"
        className="field"
      />

    </div>

    {/* CLEAR BUTTON */}

    {searchTerm && (
      <button
        onClick={() => setSearchTerm("")}
        className="btn btn-secondary"
      >
        Clear
      </button>
    )}

  </div>

  {/* SEARCH RESULT COUNT */}

  {searchTerm.trim() && (
    <p className="text-sm text-gray-500 mt-2">
      Showing {filteredOrders.length}{" "}
      {filteredOrders.length === 1
        ? "order"
        : "orders"}{" "}
      matching "{searchTerm}"
    </p>
  )}

</div>
          

        {/* =================================================
            NO ORDERS / NO SEARCH RESULTS
        ================================================= */}

        {filteredOrders.length === 0 ? (

          <div className="text-center py-12">

            <p className="text-gray-500 text-lg">

              {searchTerm.trim()
                ? "No orders found matching your search."
                : activeTab === "active"
                ? "No active orders."
                : "No order history yet."}

            </p>

            {searchTerm.trim() && (
              <button
                onClick={() => setSearchTerm("")}
                className="btn btn-secondary mt-3"
              >
                Clear search
              </button>
            )}

          </div>

        ) : (

          <div className="space-y-4">

            {filteredOrders.map((order) => (

              <div
                key={order.id}
                onClick={() => openOrder(order)}
                className="cursor-pointer rounded-xl border border-line p-4 transition hover:border-brand hover:shadow-md sm:p-5"
              >

                <div className="flex justify-between items-start gap-4">

                  {/* CUSTOMER */}

                  <div>

                    <h3 className="text-lg font-bold">
                      Order #{order.id}
                    </h3>

                    <p className="text-gray-700">
                      {order.customer_name}
                    </p>

                    <p className="text-gray-500">
                      {order.customer_phone}
                    </p>

                  </div>

                  {/* PRICE + STATUS */}

                  <div className="text-right">

                    <p className="font-bold">
                      {formatKsh(order.total_price)}
                    </p>

                    <span
                      className={`
                        inline-block
                        mt-2
                        px-3
                        py-1
                        rounded-full
                        text-sm
                        font-semibold
                        ${statusClass(order.status)}
                      `}
                    >
                      {order.status}
                    </span>

                  </div>

                </div>

                <button type="button" className="mt-3 block min-h-6 cursor-pointer text-sm font-semibold text-brand">
                  View order details →
                </button>

              </div>

            ))}

          </div>

        )}

      </section>

      {/* =====================================================
          ORDER DETAILS MODAL
      ===================================================== */}

      {selectedOrder && (

        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-3 sm:p-4"
        >

          <div
            className="max-h-[92svh] w-full max-w-3xl overflow-y-auto overscroll-contain rounded-2xl bg-white p-4 shadow-xl sm:p-6"
          >

            {/* =================================================
                MODAL HEADER
            ================================================= */}

            <div className="flex justify-between items-start mb-6">

              <div>

                <h2 className="text-xl font-bold text-ink">
                  Order #{selectedOrder.id}
                </h2>

                <p className="text-gray-600">
                  {selectedOrder.customer_name}
                </p>

              </div>

              <button
                onClick={closeOrder}
                aria-label="Close order"
                className="btn btn-secondary w-11 shrink-0 px-0 text-xl"
              >
                ×
              </button>

            </div>

            {/* =================================================
                ORDER STATUS
            ================================================= */}

            <div
              className="mb-6 rounded-xl bg-brand-soft p-4"
            >

              <h3 className="font-bold mb-3">
                Order Status
              </h3>

              <div className="flex flex-col sm:flex-row gap-3">

                <select
                  value={selectedStatus}
                  onChange={(event) =>
                    setSelectedStatus(
                      event.target.value
                    )
                  }
                  className="field sm:flex-1"
                >

                  <option value="Pending">
                    Pending
                  </option>

                  <option value="Processing">
                    Processing
                  </option>

                  <option value="Completed">
                    Completed
                  </option>

                  <option value="Cancelled">
                    Cancelled
                  </option>

                </select>

                <button
                  onClick={updateOrderStatus}
                  disabled={
                    updatingStatus ||
                    selectedStatus ===
                      selectedOrder.status
                  }
                  className="btn btn-primary"
                >

                  {updatingStatus
                    ? "Updating..."
                    : "Update Status"}

                </button>

              </div>

              <p className="text-sm text-gray-500 mt-3">

                Current status:{" "}

                <span className="font-semibold">
                  {selectedOrder.status}
                </span>

              </p>

            </div>

            {/* =================================================
                CUSTOMER DETAILS
            ================================================= */}

            <div
              className="mb-6 rounded-xl bg-surface p-4 break-words"
            >

              <h3 className="font-bold mb-3">
                Customer Details
              </h3>

              <p>
                <span className="font-semibold">
                  Name:
                </span>{" "}
                {selectedOrder.customer_name}
              </p>

              <p>
                <span className="font-semibold">
                  Email:
                </span>{" "}
                {selectedOrder.customer_email}
              </p>

              <p>
                <span className="font-semibold">
                  Phone:
                </span>{" "}
                {selectedOrder.customer_phone}
              </p>

            </div>

            {/* =================================================
                ORDER ITEMS
            ================================================= */}

            <h3 className="text-xl font-bold mb-4">
              Products Ordered
            </h3>

            {loadingDetails ? (

              <p>
                Loading order details...
              </p>

            ) : orderItems.length === 0 ? (

              <p className="text-gray-500">
                No products found for this order.
              </p>

            ) : (

              <div className="space-y-5">

                {orderItems.map((item) => (

                  <div
                    key={item.id}
                    className="rounded-xl border border-line p-4"
                  >

                    {/* =================================================
                        PRODUCT INFORMATION
                    ================================================= */}

                    <div
                      className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-between"
                    >

                      <div className="flex gap-4">

                        {/* PRODUCT IMAGE */}

                        {item.product_image && (

                          <img
                            src={item.product_image}
                            alt={item.product_name}
                            className="
                              w-20
                              h-20
                              object-cover
                              rounded-lg
                              border
                            "
                          />

                        )}

                        {/* PRODUCT DETAILS */}

                        <div>

                          <h4 className="font-bold text-lg">
                            {item.product_name}
                          </h4>

                          <p className="text-gray-600">
                            Quantity: {item.quantity}
                          </p>

                          <p className="text-gray-600">
                            Price: KSh {item.base_price}
                          </p>

                        </div>

                      </div>

                      {/* ORDER ITEM NUMBER */}

                      <span
                        className="h-fit self-start rounded-full bg-brand-soft px-3 py-1 text-xs font-semibold whitespace-nowrap text-brand"
                      >
                        Order Item #{item.id}
                      </span>

                    </div>

                    {/* =================================================
                        CUSTOMER CUSTOMIZATION
                    ================================================= */}

                    {item.customValues &&
                      item.customValues.length > 0 && (

                        <div
                          className="
                            mt-5
                            bg-gray-50
                            rounded-lg
                            p-4
                          "
                        >

                          <h5 className="font-bold mb-4">
                            Customer Customization
                          </h5>

                          <div className="space-y-4">

                            {item.customValues.map(
                              (value) => {

                                const isImage =
                                  value.field_type ===
                                    "image" ||
                                  (
                                    typeof value.value ===
                                      "string" &&
                                    (
                                      value.value.includes(
                                        "cloudinary.com"
                                      ) ||
                                      value.value.includes(
                                        "res.cloudinary.app"
                                      ) ||
                                      value.value.includes(
                                        "res.cloudinary.com"
                                      )
                                    )
                                  );

                                return (

                                  <div
                                    key={value.id}
                                    className="
                                      border-b
                                      pb-4
                                      last:border-b-0
                                    "
                                  >

                                    {/* FIELD NAME */}

                                    <p className="text-sm text-gray-500 mb-1">
                                      {value.field_label}
                                    </p>

                                    {/* IMAGE CUSTOMIZATION */}

                                    {isImage ? (

                                      <div className="mt-3">

                                        <p className="font-semibold mb-3">
                                          Customer Image
                                        </p>

                                        <div className="flex flex-col sm:flex-row gap-4 items-start">

                                          <img
                                            src={value.value}
                                            alt="Customer customization"
                                            className="h-48 w-48 max-w-full rounded-lg border border-line object-cover"
                                          />

                                          <div className="flex flex-col gap-2">

                                            {/* DOWNLOAD */}

                                            <button
                                              onClick={() =>
                                                downloadCustomImage(
                                                  value.value,
                                                  value.field_label
                                                )
                                              }
                                              className="btn btn-primary"
                                            >
                                              Download Image
                                            </button>

                                            {/* OPEN */}

                                            <a
                                              href={value.value}
                                              target="_blank"
                                              rel="noopener noreferrer"
                                              className="py-2 text-sm font-semibold text-brand underline"
                                            >
                                              Open Full Image →
                                            </a>

                                          </div>

                                        </div>

                                      </div>

                                    ) : (

                                      /* NORMAL CUSTOMIZATION VALUE */

                                      <p className="font-semibold">
                                        {value.value}
                                      </p>

                                    )}

                                  </div>

                                );
                              }
                            )}

                          </div>

                        </div>

                      )}

                  </div>

                ))}

              </div>

            )}

            {/* =================================================
                ORDER TOTAL
            ================================================= */}

            <div
              className="
                border-t
                mt-6
                pt-5
                flex
                justify-between
                text-lg
                font-bold
              "
            >

              <span>
                Total
              </span>

              <span className="text-purple-600">
                {formatKsh(selectedOrder.total_price)}
              </span>

            </div>

          </div>

        </div>

      )}

    </>
  );
}

