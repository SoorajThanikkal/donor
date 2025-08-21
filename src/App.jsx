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
  const [loading, setLoading] = useState(true); // Start as true

  const fetchPeople = async () => {
    setLoading(true);
    try {
      const res = await getPeople();
      setPeople(res.data);
    } catch (err) {
      console.error("Error fetching people:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPeople();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (editId) {
        await updatePerson(editId, form);
        setEditId(null);
      } else {
        await createPerson(form);
      }
      setForm({ name: "", age: "", blood_group: "A+" });
      await fetchPeople();
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    setLoading(true);
    try {
      await deletePerson(id);
      await fetchPeople();
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (person) => {
    setForm(person);
    setEditId(person.id);
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center p-4 sm:p-6">
      <div className="w-full max-w-4xl bg-white rounded-2xl shadow-lg p-4 sm:p-6">
        <h1 className="text-2xl sm:text-3xl font-bold text-center mb-6 text-indigo-600">
          People Manager
        </h1>

        {/* Full Page Loader */}
        {loading ? (
          <div className="flex justify-center items-center h-64">
            <div className="w-12 h-12 border-4 border-indigo-500 border-dashed rounded-full animate-spin"></div>
          </div>
        ) : (
          <>
            {/* Form */}
            <form
              onSubmit={handleSubmit}
              className="flex flex-col sm:flex-row sm:flex-wrap gap-4 bg-gray-50 p-4 rounded-xl"
            >
              <input
                name="name"
                placeholder="Name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="flex-1 min-w-[140px] p-2 border rounded-lg focus:ring-2 focus:ring-indigo-400"
                required
              />
              <input
                name="age"
                type="number"
                placeholder="Age"
                value={form.age}
                onChange={(e) => setForm({ ...form, age: e.target.value })}
                className="flex-1 min-w-[100px] p-2 border rounded-lg focus:ring-2 focus:ring-indigo-400"
                required
              />
              <select
                name="blood_group"
                value={form.blood_group}
                onChange={(e) =>
                  setForm({ ...form, blood_group: e.target.value })
                }
                className="flex-1 min-w-[120px] p-2 border rounded-lg focus:ring-2 focus:ring-indigo-400"
              >
                <option>A+</option>
                <option>A-</option>
                <option>B+</option>
                <option>B-</option>
                <option>O+</option>
                <option>O-</option>
                <option>AB+</option>
                <option>AB-</option>
              </select>
              <button
                type="submit"
                className="bg-indigo-500 hover:bg-indigo-600 text-white font-semibold py-2 px-4 rounded-lg transition w-full sm:w-auto"
              >
                {editId ? "Update" : "Add"}
              </button>
            </form>

            {/* Table */}
            <h2 className="text-lg sm:text-xl font-semibold mt-8 mb-4">
              People List
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse rounded-lg overflow-hidden shadow-sm text-sm sm:text-base">
                <thead className="bg-indigo-100 text-left">
                  <tr>
                    <th className="p-2 sm:p-3">Name</th>
                    <th className="p-2 sm:p-3">Age</th>
                    <th className="p-2 sm:p-3">Blood Group</th>
                    <th className="p-2 sm:p-3">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {people.map((p) => (
                    <tr
                      key={p.id}
                      className="border-b hover:bg-gray-50 transition"
                    >
                      <td className="p-2 sm:p-3">{p.name}</td>
                      <td className="p-2 sm:p-3">{p.age}</td>
                      <td className="p-2 sm:p-3">{p.blood_group}</td>
                      <td className="p-2 sm:p-3 flex flex-col sm:flex-row gap-2">
                        <button
                          onClick={() => handleEdit(p)}
                          className="bg-yellow-400 hover:bg-yellow-500 text-white px-3 py-1 rounded-lg text-sm"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleDelete(p.id)}
                          className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-lg text-sm"
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                  {people.length === 0 && (
                    <tr>
                      <td
                        colSpan="4"
                        className="p-3 text-center text-gray-500"
                      >
                        No people found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
