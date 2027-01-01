"use client";

import { useEffect, useRef, useState } from "react";
import { errorMessage } from "@/lib/format";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export default function ProductEditor({ product, categories, onClose, onSaved }) {
  const dialog = useRef(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  // showModal gives Escape to close and keeps focus inside the window
  useEffect(() => {
    if (!dialog.current.open) dialog.current.showModal();
  }, []);

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");

    const form = new FormData(event.currentTarget);
    // An empty file input still submits a blank file, which would replace the picture
    if (!form.get("image")?.size) form.delete("image");

    setSaving(true);
    try {
      const response = await fetch(`${API_URL}/product/${product.id}`, {
        method: "PATCH",
        credentials: "include",
        body: form,
      });
      const data = await response.json();

      // The API reports some failures with a 200 and only a message
      if (!response.ok || data.message !== "Product updated successfully") {
        setError(data.message || errorMessage(data, "Could not update the product."));
        return;
      }
      onSaved();
    } catch (error) {
      console.error("Update product error:", error);
      setError("Unable to connect to the server. Please try again.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <dialog
      ref={dialog}
      onClose={onClose}
      aria-labelledby="edit-product-title"
      className="m-auto max-h-[92svh] w-[min(36rem,calc(100%-1.5rem))] overflow-y-auto rounded-2xl bg-white p-5 shadow-xl backdrop:bg-black/50 sm:p-6"
    >
      <h3 id="edit-product-title" className="mb-4 text-xl font-bold text-ink">Edit product</h3>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="edit-name" className="label">Product name</label>
          <input id="edit-name" name="name" defaultValue={product.name} className="field" required />
        </div>

        <div>
          <label htmlFor="edit-category" className="label">Category</label>
          <select id="edit-category" name="category_id" defaultValue={product.category_id} className="field" required>
            <option value="">Select category</option>
            {categories.map((category) => (
              <option key={category.id} value={category.id}>{category.name}</option>
            ))}
          </select>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label htmlFor="edit-price" className="label">Base price (KSh)</label>
            <input id="edit-price" name="base_price" type="number" min="0" step="1" defaultValue={product.base_price} className="field" required />
          </div>
          <div>
            <label htmlFor="edit-stock" className="label">Stock</label>
            <input id="edit-stock" name="stock" type="number" min="0" step="1" defaultValue={product.stock} className="field" required />
          </div>
        </div>

        <div>
          <label htmlFor="edit-description" className="label">Description</label>
          <textarea id="edit-description" name="description" rows="4" defaultValue={product.description} className="field" required />
        </div>

        <div>
          <label htmlFor="edit-image" className="label">New image (optional)</label>
          <input id="edit-image" name="image" type="file" accept="image/*" className="block w-full text-sm text-muted file:mr-3 file:min-h-11 file:cursor-pointer file:rounded-xl file:border file:border-line file:bg-white file:px-4 file:font-semibold file:text-ink" />
        </div>

        {error && <p role="alert" className="alert-error">{error}</p>}

        <div className="flex flex-wrap justify-end gap-3">
          <button type="button" onClick={() => dialog.current.close()} className="btn btn-secondary">Cancel</button>
          <button type="submit" disabled={saving} className="btn btn-primary">
            {saving ? "Saving…" : "Save changes"}
          </button>
        </div>
      </form>
    </dialog>
  );
}
