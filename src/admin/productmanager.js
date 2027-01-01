
"use client";

import { useEffect, useState } from "react";
import { formatKsh } from "@/lib/format";
import SectionHeader from "@/admin/sectionheader";
import ProductEditor from "@/admin/producteditor";

export default function ProductManager() {
  const [showForm, setShowForm] = useState(false);
  const [search, setSearch] = useState("");
  const [editing, setEditing] = useState(null);
  const [notice, setNotice] = useState({ type: "", text: "" });
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);

  // Product information
  const [name, setName] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [basePrice, setBasePrice] = useState("");
  const [stock, setStock] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState(null);

  // Custom fields
  const [fields, setFields] = useState([]);

  // ==============================
  // LOAD CATEGORIES
  // ==============================

  async function loadCategories() {
    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/category`, { credentials: "include" });

      if (!response.ok) {
        throw new Error("Failed to load categories");
      }

      const data = await response.json();
      setCategories(data);
    } catch (error) {
      console.error("Error loading categories:", error);
    }
  }

  // ==============================
  // LOAD PRODUCTS
  // ==============================

  async function loadProducts() {
    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/product`, { credentials: "include" });

      if (!response.ok) {
        throw new Error("Failed to load products");
      }

      const data = await response.json();
      setProducts(data);
    } catch (error) {
      console.error("Error loading products:", error);
    }
  }

  useEffect(() => {
    loadCategories();
    loadProducts();
  }, []);

  // ==============================
  // DELETE PRODUCT
  // ==============================

  async function deleteProduct(product) {
    if (!window.confirm(`Delete "${product.name}"? This cannot be undone.`)) return;
    setNotice({ type: "", text: "" });

    // Usually the database refusing to remove a product that orders still point to
    const failed = `Could not delete "${product.name}". If it has been ordered before, set its stock to 0 instead.`;

    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/product/${product.id}`,
        { method: "DELETE", credentials: "include" });

      if (!response.ok) {
        setNotice({ type: "error", text: failed });
        return;
      }

      setNotice({ type: "success", text: `"${product.name}" was deleted.` });
      loadProducts();
    } catch (error) {
      console.error("Delete product error:", error);
      setNotice({ type: "error", text: failed });
    }
  }

  // ==============================
  // ADD FIELD
  // ==============================

  function addField() {
    setFields((previous) => [
      ...previous,
      {
        temporaryId: Date.now() + Math.random(),
        label: "",
        field_type: "text",
        required: false,
        placeholder: "",
        options: [],
      },
    ]);
  }

  // ==============================
  // REMOVE FIELD
  // ==============================

  function removeField(fieldId) {
    setFields((previous) =>
      previous.filter(
        (field) => field.temporaryId !== fieldId
      )
    );
  }

  // ==============================
  // UPDATE FIELD
  // ==============================

  function updateField(fieldId, property, value) {
    setFields((previous) =>
      previous.map((field) => {
        if (field.temporaryId === fieldId) {
          return {
            ...field,
            [property]: value,
          };
        }

        return field;
      })
    );
  }

  // ==============================
  // ADD OPTION
  // ==============================

  function addOption(fieldId) {
    setFields((previous) =>
      previous.map((field) => {
        if (field.temporaryId !== fieldId) {
          return field;
        }

        return {
          ...field,
          options: [
            ...field.options,
            {
              temporaryId: Date.now() + Math.random(),
              value: "",
            },
          ],
        };
      })
    );
  }

  // ==============================
  // UPDATE OPTION
  // ==============================

  function updateOption(fieldId, optionId, value) {
    setFields((previous) =>
      previous.map((field) => {
        if (field.temporaryId !== fieldId) {
          return field;
        }

        return {
          ...field,
          options: field.options.map((option) => {
            if (option.temporaryId === optionId) {
              return {
                ...option,
                value,
              };
            }

            return option;
          }),
        };
      })
    );
  }

  // ==============================
  // REMOVE OPTION
  // ==============================

  function removeOption(fieldId, optionId) {
    setFields((previous) =>
      previous.map((field) => {
        if (field.temporaryId !== fieldId) {
          return field;
        }

        return {
          ...field,
          options: field.options.filter(
            (option) =>
              option.temporaryId !== optionId
          ),
        };
      })
    );
  }

  // ==============================
  // CREATE PRODUCT
  // ==============================

  async function createProduct(e) {
    e.preventDefault();

    try {
      // ==================================
      // VALIDATE STOCK
      // ==================================

      if (Number(stock) < 0) {
        alert("Stock cannot be negative.");
        return;
      }

      // ==================================
      // VALIDATE CUSTOM FIELDS
      // ==================================

      for (const field of fields) {
        if (!field.label.trim()) {
          alert("Every custom field needs a label.");
          return;
        }

        if (
          field.field_type === "dropdown" &&
          field.options.some(
            (option) => !option.value.trim()
          )
        ) {
          alert(
            `Please fill in all options for "${field.label}".`
          );
          return;
        }
      }

      // ==================================
      // STEP 1: CREATE PRODUCT
      // ==================================

      const productForm = new FormData();

      productForm.append("name", name);
      productForm.append("category_id", categoryId);
      productForm.append("base_price", basePrice);
      productForm.append("stock", stock);
      productForm.append("description", description);

      if (image) {
        productForm.append("image", image);
      }

      const productResponse = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/product`,
        { credentials: "include",
          method: "POST",
          body: productForm,
        });

      const productData =
        await productResponse.json();

      if (!productResponse.ok) {
        console.error(productData);

        alert(
          productData.detail ||
            productData.message ||
            "Failed to create product."
        );

        return;
      }

      console.log(
        "PRODUCT CREATED:",
        productData
      );

      // ==================================
      // STEP 2: GET CREATED PRODUCT ID
      // ==================================

      const productId =
        productData.product_id;

      if (!productId) {
        alert(
          "Product was created, but its ID could not be found."
        );

        return;
      }

      console.log(
        "CREATED PRODUCT ID:",
        productId
      );

      // ==================================
      // STEP 3: CREATE CUSTOM FIELDS
      // ==================================

      for (const field of fields) {
        /*
          ProductFieldSchema on your backend
          expects JSON.

          NOT FormData.
        */

        const fieldResponse =
          await fetch(
            `${process.env.NEXT_PUBLIC_API_URL}/productfield`,
            { credentials: "include",
              method: "POST",

              headers: {
                "Content-Type":
                  "application/json",
              },

              body: JSON.stringify({
                product_id: Number(
                  productId
                ),

                label:
                  field.label.trim(),

                field_type:
                  field.field_type,

                required:
                  Boolean(field.required),

                placeholder:
                  field.placeholder || "",
              }),
            });

        const fieldData =
          await fieldResponse.json();

        console.log(
          "FIELD RESPONSE:",
          fieldData
        );

        if (!fieldResponse.ok) {
          console.error(
            "FIELD CREATION FAILED:",
            fieldData
          );

          continue;
        }

        // ==================================
        // STEP 4: FIND CREATED FIELD
        // ==================================

        const fieldsResponse =
          await fetch(
            `${process.env.NEXT_PUBLIC_API_URL}/productfield`, { credentials: "include" });

        const allFields =
          await fieldsResponse.json();

        const createdField =
          allFields
            .filter(
              (item) =>
                Number(item.product_id) ===
                Number(productId)
            )
            .filter(
              (item) =>
                item.label ===
                field.label.trim()
            )
            .sort(
              (a, b) => b.id - a.id
            )[0];

        if (!createdField) {
          console.error(
            "Could not find created field:",
            field
          );

          continue;
        }

        const fieldId =
          createdField.id;

        console.log(
          "CREATED FIELD:",
          createdField
        );

        // ==================================
        // STEP 5: CREATE OPTIONS
        // ==================================

        if (
          field.field_type ===
          "dropdown"
        ) {
          for (const option of field.options) {
            if (!option.value.trim()) {
              continue;
            }

            /*
              ProductFieldOptionSchema
              expects JSON.
            */

            const optionResponse =
              await fetch(
                `${process.env.NEXT_PUBLIC_API_URL}/productfieldoption`,
                { credentials: "include",
                  method: "POST",

                  headers: {
                    "Content-Type":
                      "application/json",
                  },

                  body: JSON.stringify({
                    field_id: Number(
                      fieldId
                    ),

                    value:
                      option.value.trim(),
                  }),
                });

            const optionData =
              await optionResponse.json();

            console.log(
              "OPTION RESPONSE:",
              optionData
            );

            if (!optionResponse.ok) {
              console.error(
                "OPTION CREATION FAILED:",
                optionData
              );
            }
          }
        }
      }

      // ==================================
      // SUCCESS
      // ==================================

      alert(
        "Product and customization options created successfully!"
      );

      // ==================================
      // CLEAR FORM
      // ==================================

      setName("");
      setCategoryId("");
      setBasePrice("");
      setStock("");
      setDescription("");
      setImage(null);
      setFields([]);

      // ==================================
      // REFRESH PRODUCTS
      // ==================================

      await loadProducts();

    } catch (error) {
      console.error(
        "ERROR CREATING PRODUCT:",
        error
      );

      alert(
        "Something went wrong while creating the product."
      );
    }
  }

  // ==============================
  // UI
  // ==============================

  return (
    <section className="space-y-6">

      <SectionHeader title="Products" description={`${products.length} in the shop`}>
        <button type="button" onClick={() => setShowForm((open) => !open)} aria-expanded={showForm} className="btn btn-primary">
          {showForm ? "Close form" : "Add product"}
        </button>
      </SectionHeader>

      <form
        onSubmit={createProduct}
        hidden={!showForm}
        className="card max-w-3xl space-y-5 p-5 sm:p-6"
      >

        {/* PRODUCT NAME */}

        <div>
          <label htmlFor="product-name" className="label">
            Product Name
          </label>

          <input id="product-name"
            type="text"
            value={name}
            onChange={(e) =>
              setName(e.target.value)
            }
            className="field"
            required
          />
        </div>


        {/* CATEGORY */}

        <div>
          <label htmlFor="product-categoryId" className="label">
            Category
          </label>

          <select id="product-categoryId"
            value={categoryId}
            onChange={(e) =>
              setCategoryId(e.target.value)
            }
            className="field"
            required
          >
            <option value="">
              Select category
            </option>

            {categories.map(
              (category) => (
                <option
                  key={category.id}
                  value={category.id}
                >
                  {category.name}
                </option>
              )
            )}
          </select>
        </div>


        {/* PRICE */}

        <div>
          <label htmlFor="product-basePrice" className="label">
            Base Price
          </label>

          <input id="product-basePrice"
            type="number"
            min="0"
            value={basePrice}
            onChange={(e) =>
              setBasePrice(e.target.value)
            }
            className="field"
            required
          />
        </div>


        {/* STOCK */}

        <div>
          <label htmlFor="product-stock" className="label">
            Stock
          </label>

          <input id="product-stock"
            type="number"
            min="0"
            value={stock}
            onChange={(e) =>
              setStock(e.target.value)
            }
            className="field"
            placeholder="e.g. 20"
            required
          />

          <p className="mt-1 text-sm text-muted">
            Number of units currently available.
          </p>
        </div>


        {/* DESCRIPTION */}

        <div>
          <label htmlFor="product-description" className="label">
            Description
          </label>

          <textarea id="product-description"
            value={description}
            onChange={(e) =>
              setDescription(e.target.value)
            }
            className="field"
            rows="4"
          />
        </div>


        {/* IMAGE */}

        <div>
          <label className="label">
            Product Image
          </label>

          <input
            aria-label="Product image"
            className="block w-full text-sm text-muted file:mr-3 file:min-h-11 file:cursor-pointer file:rounded-xl file:border file:border-line file:bg-white file:px-4 file:font-semibold file:text-ink"
            type="file"
            accept="image/*"
            onChange={(e) =>
              setImage(
                e.target.files?.[0] ||
                  null
              )
            }
            required
          />
        </div>


        {/* ================================= */}
        {/* CUSTOMIZATION */}
        {/* ================================= */}

        <div className="border-t border-line pt-5">

          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">

            <h2 className="font-bold text-ink">
              Product Customization
            </h2>

            <button
              type="button"
              onClick={addField}
              className="btn btn-secondary"
            >
              + Add Custom Field
            </button>

          </div>


          {/* FIELDS */}

          <div className="space-y-4">

            {fields.map(
              (field, index) => (

                <div
                  key={field.temporaryId}
                  className="rounded-xl border border-line bg-surface p-4"
                >

                  <div className="flex flex-wrap items-center justify-between gap-2">

                    <h3 className="font-semibold text-ink">
                      Custom Field {index + 1}
                    </h3>

                    <button
                      type="button"
                      onClick={() =>
                        removeField(
                          field.temporaryId
                        )
                      }
                      className="btn btn-danger"
                    >
                      Remove Field
                    </button>

                  </div>


                  {/* LABEL */}

                  <div className="mt-4">

                    <label className="label">
                      Label
                    </label>

                    <input
                      type="text"
                      placeholder="e.g. Size"
                      value={field.label}
                      onChange={(e) =>
                        updateField(
                          field.temporaryId,
                          "label",
                          e.target.value
                        )
                      }
                      className="field"
                    />

                  </div>


                  {/* TYPE */}

                  <div className="mt-4">

                    <label className="label">
                      Field Type
                    </label>

                    <select
                      value={
                        field.field_type
                      }
                      onChange={(e) =>
                        updateField(
                          field.temporaryId,
                          "field_type",
                          e.target.value
                        )
                      }
                      className="field"
                    >

                      <option value="text">
                        Text
                      </option>

                      <option value="number">
                        Number
                      </option>

                      <option value="dropdown">
                        Dropdown
                      </option>

                      <option value="image">
                        Image Upload
                      </option>

                      <option value="textarea">
                        Textarea
                      </option>

                      <option value="date">
                        Date
                      </option>

                    </select>

                  </div>


                  {/* REQUIRED */}

                  <div className="mt-4">

                    <label className="flex gap-2 items-center">

                      <input
                        type="checkbox"
                        checked={
                          field.required
                        }
                        onChange={(e) =>
                          updateField(
                            field.temporaryId,
                            "required",
                            e.target.checked
                          )
                        }
                      />

                      Required field

                    </label>

                  </div>


                  {/* PLACEHOLDER */}

                  <div className="mt-4">

                    <label className="label">
                      Placeholder
                    </label>

                    <input
                      type="text"
                      placeholder="e.g. Enter your name"
                      value={
                        field.placeholder
                      }
                      onChange={(e) =>
                        updateField(
                          field.temporaryId,
                          "placeholder",
                          e.target.value
                        )
                      }
                      className="field"
                    />

                  </div>


                  {/* DROPDOWN OPTIONS */}

                  {field.field_type ===
                    "dropdown" && (

                    <div className="mt-6 border-t pt-4">

                      <div className="flex flex-wrap items-center justify-between gap-2">

                        <h4 className="font-semibold">
                          Dropdown Options
                        </h4>

                        <button
                          type="button"
                          onClick={() =>
                            addOption(
                              field.temporaryId
                            )
                          }
                          className="btn btn-secondary"
                        >
                          + Add Option
                        </button>

                      </div>


                      <div className="space-y-2 mt-3">

                        {field.options.map(
                          (option) => (

                            <div
                              key={
                                option.temporaryId
                              }
                              className="flex gap-2"
                            >

                              <input
                                type="text"
                                placeholder="e.g. Small"
                                value={
                                  option.value
                                }
                                onChange={(e) =>
                                  updateOption(
                                    field.temporaryId,
                                    option.temporaryId,
                                    e.target.value
                                  )
                                }
                                className="field flex-1"
                              />

                              <button
                                type="button"
                                onClick={() =>
                                  removeOption(
                                    field.temporaryId,
                                    option.temporaryId
                                  )
                                }
                                className="btn btn-danger px-3"
                              >
                                Remove
                              </button>

                            </div>

                          )
                        )}

                      </div>

                    </div>

                  )}

                </div>

              )
            )}

          </div>

        </div>


        {/* SUBMIT */}

        <button
          type="submit"
          className="btn btn-primary w-full sm:w-auto"
        >
          Create Product
        </button>

      </form>


      <div className="space-y-4">
        <input type="search" aria-label="Search products" placeholder="Search products" value={search} onChange={(e) => setSearch(e.target.value)} className="field max-w-sm" />
        {notice.text && (
          <p role={notice.type === "error" ? "alert" : "status"} className={notice.type === "error" ? "alert-error" : "alert-success"}>
            {notice.text}
          </p>
        )}
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
          {products
            .filter((product) => product.name?.toLowerCase().includes(search.trim().toLowerCase()))
            .map((product) => (
            <li key={product.id} className="card flex flex-col overflow-hidden">
              <div className="aspect-square bg-brand-soft">
                {product.image && (
                  <img src={product.image} alt="" loading="lazy" className="h-full w-full object-cover" />
                )}
              </div>
              <div className="p-3 text-sm text-muted">
                <h3 className="font-semibold break-words text-ink">{product.name}</h3>
                <p>{formatKsh(product.base_price)}</p>
                <p className={product.stock <= 5 ? "font-semibold text-red-700" : undefined}>
                  {product.stock <= 5 ? "Low stock" : "Stock"}: {product.stock}
                </p>
                <p>{categories.find((category) => category.id === product.category_id)?.name}</p>
              </div>
              <div className="mt-auto flex flex-wrap gap-2 px-3 pb-3">
                <button type="button" onClick={() => { setNotice({ type: "", text: "" }); setEditing(product); }} aria-label={`Edit ${product.name}`} className="btn btn-secondary flex-1">
                  Edit
                </button>
                <button type="button" onClick={() => deleteProduct(product)} aria-label={`Delete ${product.name}`} className="btn btn-danger flex-1">
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>

      {editing && (
        <ProductEditor
          key={editing.id}
          product={editing}
          categories={categories}
          onClose={() => setEditing(null)}
          onSaved={() => {
            setNotice({ type: "success", text: "Product updated." });
            setEditing(null);
            loadProducts();
          }}
        />
      )}

    </section>
  );
}

