import React, { useEffect, useState } from "react";
import {
  getPeople,
  createPerson,
  updatePerson,
  deletePerson,
} from "./services/personService";

export default function App() {
  const [people, setPeople] = useState([]);
  const [form, setForm] = useState({ name: "", age: "", blood_group: "A+" });
  const [editId, setEditId] = useState(null);

  const fetchPeople = async () => {
    const res = await getPeople();
    setPeople(res.data);
  };

  useEffect(() => {
    fetchPeople();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editId) {
      await updatePerson(editId, form);
      setEditId(null);
    } else {
      await createPerson(form);
    }
    setForm({ name: "", age: "", blood_group: "A+" });
    fetchPeople();
  };

  const handleDelete = async (id) => {
    await deletePerson(id);
    fetchPeople();
  };

  const handleEdit = (person) => {
    setForm(person);
    setEditId(person.id);
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center p-6">
      <div className="w-full max-w-2xl bg-white rounded-2xl shadow-lg p-6">
        <h1 className="text-3xl font-bold text-center mb-6 text-indigo-600">
          People Manager
        </h1>

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="flex flex-col gap-4 bg-gray-50 p-4 rounded-xl"
        >
          <input
            name="name"
            placeholder="Name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="p-2 border rounded-lg focus:ring-2 focus:ring-indigo-400"
            required
          />
          <input
            name="age"
            type="number"
            placeholder="Age"
            value={form.age}
            onChange={(e) => setForm({ ...form, age: e.target.value })}
            className="p-2 border rounded-lg focus:ring-2 focus:ring-indigo-400"
            required
          />
          <select
            name="blood_group"
            value={form.blood_group}
            onChange={(e) => setForm({ ...form, blood_group: e.target.value })}
            className="p-2 border rounded-lg focus:ring-2 focus:ring-indigo-400"
          >
            <option>A+</option><option>A-</option>
            <option>B+</option><option>B-</option>
            <option>O+</option><option>O-</option>
            <option>AB+</option><option>AB-</option>
          </select>
          <button
            type="submit"
            className="bg-indigo-500 hover:bg-indigo-600 text-white font-semibold py-2 rounded-lg transition"
          >
            {editId ? "Update" : "Add"}
          </button>
        </form>

        {/* Table */}
        <h2 className="text-xl font-semibold mt-8 mb-4">People List</h2>
        <table className="w-full border-collapse rounded-lg overflow-hidden shadow-sm">
          <thead className="bg-indigo-100 text-left">
            <tr>
              <th className="p-3">Name</th>
              <th className="p-3">Age</th>
              <th className="p-3">Blood Group</th>
              <th className="p-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {people.map((p) => (
              <tr
                key={p.id}
                className="border-b hover:bg-gray-50 transition"
              >
                <td className="p-3">{p.name}</td>
                <td className="p-3">{p.age}</td>
                <td className="p-3">{p.blood_group}</td>
                <td className="p-3 flex gap-2">
                  <button
                    onClick={() => handleEdit(p)}
                    className="bg-yellow-400 hover:bg-yellow-500 text-white px-3 py-1 rounded-lg"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(p.id)}
                    className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-lg"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
            {people.length === 0 && (
              <tr>
                <td colSpan="4" className="p-3 text-center text-gray-500">
                  No people found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
