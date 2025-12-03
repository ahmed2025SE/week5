import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../../api/api";
import { toast } from "react-toastify";

const ProductForm = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const isEdit = Boolean(id);

  const [form, setForm] = useState({
    title: "",
    price: 0,
    category: "",
    description: "",
    stock: 0,
    rating: 0,
  });

  useEffect(() => {
    if (isEdit) {
      api
        .get(`/products/${id}`)
        .then((res) =>
          setForm({
            title: res.data.title,
            price: res.data.price,
            category: res.data.category,
            description: res.data.description,
            stock: res.data.stock,
            rating: res.data.rating,
          })
        )
        .catch(console.error);
    }
  }, [id]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm({
      ...form,
      [e.target.name]:
        e.target.name === "price" ? Number(e.target.value) : e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      if (isEdit) {
        await api.put(`/products/${id}`, form);
          toast.success("Product updated successfully!");
      } else {
        await api.post(`/products/add`, form);
        toast.success("Product added successfully!");
      }

      navigate("/dashboard/products");
    } catch (err) {
      console.error(err);
      toast.error("Something went wrong.");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-md">
      <input
        name="title"
        placeholder="Title"
        value={form.title}
        onChange={handleChange}
        className="border p-2 mb-2 w-full"
      />

      <input
        name="price"
        type="number"
        placeholder="Price"
        value={form.price}
        onChange={handleChange}
        className="border p-2 mb-2 w-full"
      />

      <input
        name="category"
        placeholder="Category"
        value={form.category}
        onChange={handleChange}
        className="border p-2 mb-2 w-full"
      />

      <textarea
        name="description"
        placeholder="Description"
        value={form.description}
        onChange={handleChange}
        className="border p-2 mb-2 w-full"
      />

      <button
        type="submit"
        className="bg-green-500 text-white px-4 py-2 border-t mt-5 rounded"
      >
        {isEdit ? "Update" : "Create"} Product
      </button>
    </form>
  );
};

export default ProductForm;