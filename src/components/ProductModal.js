"use client";

import { useEffect, useRef, useState } from "react";
import { Minus, Plus, X } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { formatKsh } from "@/lib/format";

export default function ProductModal({ product, fields, options, onClose, onAdded }) {
  const { addToCart } = useCart();
  const dialogRef = useRef(null);
  const [values, setValues] = useState({});
  const [quantity, setQuantity] = useState(1);
  const [error, setError] = useState("");
  const [adding, setAdding] = useState(false);

  // A native dialog traps focus and closes on Escape for us.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog.open) dialog.showModal();
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, []);

  function setValue(fieldId, value) {
    setValues((previous) => ({ ...previous, [fieldId]: value }));
    setError("");
  }

  async function handleSubmit(event) {
    event.preventDefault();

    const missing = fields.find((field) => {
      if (!field.required) return false;
      const value = values[field.id];
      if (field.field_type === "image") return !(value instanceof File);
      return String(value ?? "").trim() === "";
    });
    if (missing) {
      setError(`${missing.label} is required.`);
      return;
    }

    setAdding(true);
    const added = await addToCart({
      product_id: product.id,
      name: product.name,
      description: product.description,
      base_price: Number(product.base_price),
      image: product.image,
      quantity,
      custom_values: values,
      custom_labels: Object.fromEntries(fields.map((field) => [field.id, field.label])),
    });

    if (added) {
      onAdded(product.name);
      onClose();
    } else {
      setAdding(false);
      setError("We could not add that image to your cart. Try a smaller file.");
    }
  }

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onClick={(event) => event.target === dialogRef.current && onClose()}
      aria-labelledby="product-title"
      className="m-auto max-h-[92svh] w-[min(32rem,calc(100vw-1.5rem))] overflow-y-auto overscroll-contain rounded-2xl bg-white p-0 text-ink shadow-2xl backdrop:bg-black/50"
    >
      <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-line bg-white p-4 sm:px-6">
        <div>
          <h2 id="product-title" className="text-lg font-bold sm:text-xl">{product.name}</h2>
          <p className="font-semibold text-brand">{formatKsh(product.base_price)}</p>
        </div>
        <button type="button" onClick={onClose} aria-label="Close" className="btn btn-secondary px-0 w-11 shrink-0">
          <X size={20} aria-hidden="true" />
        </button>
      </div>

      {product.image && (
        <img src={product.image} alt={product.name} className="max-h-64 w-full bg-brand-soft object-contain" />
      )}

      <form onSubmit={handleSubmit} noValidate className="space-y-5 p-4 sm:p-6">
        {product.description && <p className="text-sm text-muted">{product.description}</p>}

        {fields.map((field) => (
          <Field
            key={field.id}
            field={field}
            value={values[field.id]}
            options={options.filter((option) => Number(option.field_id) === Number(field.id))}
            onChange={(value) => setValue(field.id, value)}
          />
        ))}

        <div>
          <span className="label">Quantity</span>
          <div className="flex items-center gap-4">
            <button type="button" aria-label="Decrease quantity" onClick={() => setQuantity(Math.max(1, quantity - 1))} className="btn btn-secondary w-11 px-0">
              <Minus size={18} aria-hidden="true" />
            </button>
            <span className="min-w-8 text-center text-lg font-bold" aria-live="polite">{quantity}</span>
            <button type="button" aria-label="Increase quantity" onClick={() => setQuantity(quantity + 1)} className="btn btn-secondary w-11 px-0">
              <Plus size={18} aria-hidden="true" />
            </button>
          </div>
        </div>

        {error && <p role="alert" className="alert-error">{error}</p>}

        <button type="submit" disabled={adding} className="btn btn-primary w-full">
          {adding ? "Adding…" : `Add to cart · ${formatKsh(product.base_price * quantity)}`}
        </button>
      </form>
    </dialog>
  );
}

function Field({ field, value, options, onChange }) {
  const id = `field-${field.id}`;
  const type = field.field_type;
  const common = { id, className: "field", required: field.required };

  return (
    <div>
      <label htmlFor={id} className="label">
        {field.label}
        {field.required && <span className="ml-1 text-red-600">*</span>}
      </label>

      {type === "dropdown" ? (
        <>
          <select {...common} value={value || ""} onChange={(event) => onChange(event.target.value)}>
            <option value="">{field.placeholder || `Select ${field.label}`}</option>
            {options.map((option) => (
              <option key={option.id} value={option.value}>{option.value}</option>
            ))}
          </select>
          {options.length === 0 && (
            <p className="mt-1.5 text-sm text-red-600">No options are available for this yet.</p>
          )}
        </>
      ) : type === "textarea" ? (
        <textarea {...common} rows={3} value={value || ""} placeholder={field.placeholder || ""} onChange={(event) => onChange(event.target.value)} />
      ) : type === "image" ? (
        <>
          <input {...common} type="file" accept="image/*" onChange={(event) => onChange(event.target.files?.[0])} />
          {value instanceof File && <ImagePreview file={value} />}
        </>
      ) : (
        <input
          {...common}
          type={type === "number" || type === "date" ? type : "text"}
          value={value || ""}
          placeholder={field.placeholder || ""}
          onChange={(event) => onChange(event.target.value)}
        />
      )}
    </div>
  );
}

// The object URL is tied to the element, so it is released when the preview goes.
function ImagePreview({ file }) {
  return (
    <img
      key={`${file.name}-${file.lastModified}`}
      ref={(node) => {
        if (!node) return;
        const url = URL.createObjectURL(file);
        node.src = url;
        return () => URL.revokeObjectURL(url);
      }}
      alt={`Preview of ${file.name}`}
      className="mt-3 h-32 w-32 rounded-xl border border-line object-cover"
    />
  );
}
