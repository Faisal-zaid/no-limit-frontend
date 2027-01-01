"use client";

import { useEffect, useState } from "react";
import SectionHeader from "@/admin/sectionheader";

export default function CategoryManager() {
  const [categories, setCategories] = useState([]);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // =========================
  // FORM STATE
  // =========================

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [subheading, setSubheading] = useState("");
  const [image, setImage] = useState(null);

  // =========================
  // EDITING STATE
  // =========================

  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const formOpen = showForm || editingId !== null;


  // =========================
  // GET CATEGORIES
  // =========================

  async function loadCategories() {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/category`, { credentials: "include" });

      if (!response.ok) {
        throw new Error("Failed to fetch categories");
      }

      const data = await response.json();

      setCategories(data);
    } catch (error) {
      console.error(error);
      setError("Could not load categories.");
    } finally {
      setLoading(false);
    }
  }


  // Load categories when component mounts
  useEffect(() => {
    loadCategories();
  }, []);


  // =========================
  // CREATE CATEGORY
  // =========================

  async function createCategory() {
    try {
      setError("");

      if (!name || !description || !subheading || !image) {
        setError("Please fill in all fields and select an image.");
        return;
      }

      const formData = new FormData();

      formData.append("name", name);
      formData.append("description", description);
      formData.append("subheading", subheading);
      formData.append("image", image);

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/category`,
        { credentials: "include",
          method: "POST",
          body: formData,
        });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.detail || "Failed to create category");
      }

      console.log(data);

      // Clear form
      clearForm();

      // Get updated categories
      await loadCategories();

    } catch (error) {
      console.error(error);
      setError(error.message);
    }
  }


  // =========================
  // UPDATE CATEGORY
  // =========================

  async function updateCategory() {
    try {
      setError("");

      const formData = new FormData();

      formData.append("name", name);
      formData.append("description", description);
      formData.append("subheading", subheading);

      // Image is optional during update
      if (image) {
        formData.append("image", image);
      }

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/category/${editingId}`,
        { credentials: "include",
          method: "PATCH",
          body: formData,
        });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.detail || "Failed to update category");
      }

      console.log(data);

      clearForm();

      await loadCategories();

    } catch (error) {
      console.error(error);
      setError(error.message);
    }
  }


  // =========================
  // DELETE CATEGORY
  // =========================

  async function deleteCategory(categoryId) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this category?"
    );

    if (!confirmed) {
      return;
    }

    try {
      setError("");

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/category/${categoryId}`,
        { credentials: "include",
          method: "DELETE",
        });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.detail || "Failed to delete category");
      }

      console.log(data);

      await loadCategories();

    } catch (error) {
      console.error(error);
      setError(error.message);
    }
  }


  // =========================
  // START EDITING
  // =========================

  function startEditing(category) {
    setEditingId(category.id);

    setName(category.name);
    setDescription(category.description || "");
    setSubheading(category.subheading || "");

    // Don't automatically put the old image
    // into the file input.
    setImage(null);
  }


  // =========================
  // CLEAR FORM
  // =========================

  function clearForm() {
    setEditingId(null);

    setName("");
    setDescription("");
    setSubheading("");
    setImage(null);

    // Reset file input
    const fileInput = document.getElementById("category-image");

    if (fileInput) {
      fileInput.value = "";
    }
  }


  // =========================
  // FORM SUBMIT
  // =========================

  async function handleSubmit(event) {
    event.preventDefault();

    if (editingId) {
      await updateCategory();
    } else {
      await createCategory();
    }
  }


  // =========================
  // UI
  // =========================

  return (
    <section className="space-y-6">

      {/* HEADER */}

      <SectionHeader title="Categories" description={`${categories.length} in the shop`}>
        {editingId === null && (
          <button type="button" onClick={() => setShowForm((open) => !open)} aria-expanded={showForm} className="btn btn-primary">
            {showForm ? "Close form" : "Add category"}
          </button>
        )}
      </SectionHeader>


      {/* ERROR */}

      {error && (
        <div className="alert-error">
          {error}
        </div>
      )}


      {/* =========================
          CATEGORY FORM
      ========================= */}

      <form
        onSubmit={handleSubmit}
        hidden={!formOpen}
        className="card max-w-2xl space-y-4 p-5 sm:p-6"
      >

        <h3 className="font-bold text-ink">
          {editingId
            ? "Edit Category"
            : "Create Category"}
        </h3>


        {/* NAME */}

        <input
          type="text"
          placeholder="Category name"
          aria-label="Category name"
          value={name}
          onChange={(event) => setName(event.target.value)}
          className="field"
        />


        {/* DESCRIPTION */}

        <textarea
          placeholder="Description"
          aria-label="Description"
          value={description}
          onChange={(event) =>
            setDescription(event.target.value)
          }
          className="field"
        />


        {/* SUBHEADING */}

        <input
          type="text"
          placeholder="Subheading"
          aria-label="Subheading"
          value={subheading}
          onChange={(event) =>
            setSubheading(event.target.value)
          }
          className="field"
        />


        {/* IMAGE */}

        <input
          id="category-image"
          aria-label="Category image"
          type="file"
          accept="image/*"
          onChange={(event) =>
            setImage(event.target.files[0])
          }
          className="block w-full text-sm text-muted file:mr-3 file:min-h-11 file:cursor-pointer file:rounded-xl file:border file:border-line file:bg-white file:px-4 file:font-semibold file:text-ink"
        />


        {/* BUTTONS */}

        <div className="flex flex-wrap gap-3">

          <button
            type="submit"
            className="btn btn-primary"
          >
            {editingId
              ? "Update Category"
              : "Create Category"}
          </button>


          {editingId && (
            <button
              type="button"
              onClick={() => {
                clearForm();
                setShowForm(false);
              }}
              className="btn btn-secondary"
            >
              Cancel
            </button>
          )}

        </div>

      </form>


      {/* =========================
          CATEGORY LIST
      ========================= */}

      <div>


        {loading ? (
          <p>Loading categories...</p>
        ) : categories.length === 0 ? (
          <p>No categories found.</p>
        ) : (

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">

            {categories.map((category) => (

              <div
                key={category.id}
                className="card flex flex-col overflow-hidden"
              >

                {/* IMAGE */}

                {category.image && (
                  <img
                    src={category.image}
                    alt={category.name}
                    className="aspect-[4/3] w-full bg-brand-soft object-cover"
                  />
                )}


                {/* CONTENT */}

                <div className="flex flex-1 flex-col p-4">

                  <h3 className="font-bold break-words text-ink">
                    {category.name}
                  </h3>

                  <p className="mt-1 text-sm text-muted">
                    {category.subheading}
                  </p>

                  <p className="mt-1 text-sm text-muted">
                    {category.description}
                  </p>


                  {/* ACTIONS */}

                  <div className="mt-auto flex gap-3 pt-4">

                    <button
                      onClick={() => {
                        startEditing(category);
                        window.scrollTo({ top: 0 });
                      }}
                      className="btn btn-secondary"
                    >
                      Edit
                    </button>


                    <button
                      onClick={() =>
                        deleteCategory(category.id)
                      }
                      className="btn btn-danger"
                    >
                      Delete
                    </button>

                  </div>

                </div>

              </div>

            ))}

          </div>

        )}

      </div>

    </section>
  );
}