"use client";

import { useEffect, useState } from "react";
import { formatPrice } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { AGE_CATEGORIES, BRANDS } from "@/lib/utils";
import type { Product } from "@/types";
import { Plus, Pencil, Trash2, X } from "lucide-react";

const emptyProduct = {
  name: "",
  slug: "",
  description: "",
  brand: "Gucci",
  price: 0,
  compareAt: null as number | null,
  category: "ADULTS",
  sizes: "",
  colors: "",
  images: "",
  stock: 0,
  featured: false,
};

export default function AdminProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<string | null>(null);
  const [form, setForm] = useState(emptyProduct);
  const [saving, setSaving] = useState(false);

  const fetchProducts = () => {
    fetch("/api/products?limit=100")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data.products || []);
        setLoading(false);
      });
  };

  useEffect(() => { fetchProducts(); }, []);

  const openCreate = () => {
    setEditing(null);
    setForm(emptyProduct);
    setShowForm(true);
  };

  const openEdit = (product: Product) => {
    setEditing(product.id);
    setForm({
      name: product.name,
      slug: product.slug,
      description: product.description,
      brand: product.brand,
      price: product.price,
      compareAt: product.compareAt,
      category: product.category,
      sizes: product.sizes,
      colors: product.colors,
      images: product.images,
      stock: product.stock,
      featured: product.featured,
    });
    setShowForm(true);
  };

  const handleSave = async () => {
    setSaving(true);
    const url = editing ? `/api/products/${editing}` : "/api/products";
    const method = editing ? "PUT" : "POST";

    const res = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    setSaving(false);
    if (res.ok) {
      setShowForm(false);
      fetchProducts();
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this product?")) return;
    await fetch(`/api/products/${id}`, { method: "DELETE" });
    fetchProducts();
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
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-light">Products ({products.length})</h2>
        <Button onClick={openCreate} size="sm">
          <Plus size={16} className="mr-1" /> Add Product
        </Button>
      </div>

      {showForm && (
        <div className="border border-gray-100 p-6 mb-8 luxury-shadow">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-sm uppercase tracking-widest font-medium">
              {editing ? "Edit Product" : "New Product"}
            </h3>
            <button onClick={() => setShowForm(false)}><X size={20} /></button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input label="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
            <Input label="Slug" value={form.slug} onChange={(e) => setForm({ ...form, slug: e.target.value })} />
            <Input label="Brand" value={form.brand} onChange={(e) => setForm({ ...form, brand: e.target.value })} />
            <Select
              label="Category"
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
              options={AGE_CATEGORIES.map((c) => ({ value: c.value, label: c.label }))}
            />
            <Input label="Price" type="number" value={form.price} onChange={(e) => setForm({ ...form, price: parseFloat(e.target.value) })} />
            <Input label="Compare At Price" type="number" value={form.compareAt || ""} onChange={(e) => setForm({ ...form, compareAt: e.target.value ? parseFloat(e.target.value) : null })} />
            <Input label="Sizes (comma-separated)" value={form.sizes} onChange={(e) => setForm({ ...form, sizes: e.target.value })} />
            <Input label="Colors (comma-separated)" value={form.colors} onChange={(e) => setForm({ ...form, colors: e.target.value })} />
            <Input label="Stock" type="number" value={form.stock} onChange={(e) => setForm({ ...form, stock: parseInt(e.target.value) })} />
            <div className="flex items-center gap-2 pt-6">
              <input
                type="checkbox"
                id="featured"
                checked={form.featured}
                onChange={(e) => setForm({ ...form, featured: e.target.checked })}
              />
              <label htmlFor="featured" className="text-sm">Featured</label>
            </div>
            <div className="sm:col-span-2">
              <Input label="Images (comma-separated URLs)" value={form.images} onChange={(e) => setForm({ ...form, images: e.target.value })} />
            </div>
            <div className="sm:col-span-2">
              <label className="mb-2 block text-xs font-medium uppercase tracking-widest text-luxury-muted">Description</label>
              <textarea
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                className="w-full border border-gray-200 px-4 py-3 text-sm focus:border-gold focus:outline-none"
                rows={3}
              />
            </div>
          </div>
          <Button onClick={handleSave} loading={saving} className="mt-6">
            {editing ? "Update Product" : "Create Product"}
          </Button>
        </div>
      )}

      <div className="border border-gray-100 overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-gray-50">
            <tr>
              <th className="text-left p-4 text-xs uppercase tracking-wider font-medium">Product</th>
              <th className="text-left p-4 text-xs uppercase tracking-wider font-medium hidden sm:table-cell">Brand</th>
              <th className="text-left p-4 text-xs uppercase tracking-wider font-medium">Price</th>
              <th className="text-left p-4 text-xs uppercase tracking-wider font-medium hidden md:table-cell">Stock</th>
              <th className="text-left p-4 text-xs uppercase tracking-wider font-medium hidden md:table-cell">Status</th>
              <th className="text-right p-4 text-xs uppercase tracking-wider font-medium">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {products.map((product) => (
              <tr key={product.id} className="hover:bg-gray-50">
                <td className="p-4">
                  <p className="font-light">{product.name}</p>
                  <p className="text-xs text-luxury-muted">{product.category}</p>
                </td>
                <td className="p-4 hidden sm:table-cell text-luxury-muted">{product.brand}</td>
                <td className="p-4 font-medium">{formatPrice(product.price)}</td>
                <td className="p-4 hidden md:table-cell">
                  <Badge variant={product.stock <= 5 ? "danger" : "success"}>{product.stock}</Badge>
                </td>
                <td className="p-4 hidden md:table-cell">
                  {product.featured && <Badge variant="gold">Featured</Badge>}
                </td>
                <td className="p-4 text-right">
                  <div className="flex justify-end gap-2">
                    <button onClick={() => openEdit(product)} className="p-1 hover:text-gold"><Pencil size={16} /></button>
                    <button onClick={() => handleDelete(product.id)} className="p-1 hover:text-red-500"><Trash2 size={16} /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
