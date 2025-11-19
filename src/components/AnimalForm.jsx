import { useState } from "react";
import Alert from "./Alert.jsx";

export default function AnimalForm({ onSubmit, submitError }) {
  const [form, setForm] = useState({
    name: "",
    type: "",
    age: "",
    weight: "",
    status: "healthy",
  });

  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);

  function validate(field, value) {
    let msg = "";

    if (field === "name" && value.trim().length < 2) {
      msg = "Name must have at least 2 characters.";
    }
    if (field === "age" && (value < 0 || value === "")) {
      msg = "Age must be 0 or higher.";
    }
    if (field === "weight" && (value <= 0 || value === "")) {
      msg = "Weight must be greater than 0.";
    }

    setErrors((prev) => ({ ...prev, [field]: msg }));
  }

  function handleChange(e) {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
    validate(name, value);
  }

  async function handleSubmit(e) {
    e.preventDefault();

    // chequeo si hay errores antes de enviar
    for (const key in form) {
      validate(key, form[key]);
    }

    const hasErrors = Object.values(errors).some((e) => e);
    if (hasErrors) return;

    try {
      await onSubmit(form);
      setForm({ name: "", type: "", age: "", weight: "", status: "healthy" });
      setSuccess(true);

      setTimeout(() => setSuccess(false), 2000);
    } catch (err) {
      console.error(err);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {submitError && <Alert variant="error">{submitError}</Alert>}
      {success && <Alert variant="success">Animal added successfully!</Alert>}

      {/* NAME */}
      <div>
        <label className="block text-sm mb-1">Name</label>
        <input
          name="name"
          value={form.name}
          onChange={handleChange}
          className="w-full rounded border px-3 py-2"
        />
        {errors.name && <p className="text-red-500 text-sm">{errors.name}</p>}
      </div>

      {/* TYPE */}
      <div>
        <label className="block text-sm mb-1">Type</label>
        <input
          name="type"
          value={form.type}
          onChange={handleChange}
          className="w-full rounded border px-3 py-2"
        />
      </div>

      {/* AGE */}
      <div>
        <label className="block text-sm mb-1">Age</label>
        <input
          type="number"
          name="age"
          value={form.age}
          onChange={handleChange}
          className="w-full rounded border px-3 py-2"
        />
        {errors.age && <p className="text-red-500 text-sm">{errors.age}</p>}
      </div>

      {/* WEIGHT */}
      <div>
        <label className="block text-sm mb-1">Weight (kg)</label>
        <input
          type="number"
          name="weight"
          value={form.weight}
          onChange={handleChange}
          className="w-full rounded border px-3 py-2"
        />
        {errors.weight && <p className="text-red-500 text-sm">{errors.weight}</p>}
      </div>

      {/* STATUS */}
      <div>
        <label className="block text-sm mb-1">Status</label>
        <select
          name="status"
          value={form.status}
          onChange={handleChange}
          className="w-full rounded border px-3 py-2"
        >
          <option value="healthy">healthy</option>
          <option value="review">review</option>
          <option value="sick">sick</option>
        </select>
      </div>

      <button
        type="submit"
        className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
      >
        Add animal
      </button>
    </form>
  );
}
