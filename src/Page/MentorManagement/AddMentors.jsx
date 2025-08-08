// Page/MentorManagement/AddMentors.jsx
import React, { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

const AddMentors = () => {
  const nav = useNavigate();

  const [form, setForm] = useState({
    id: "",
    name: "",
    gender: "male",
    dateOfBirth: "",
    email: "",
    contactNo: "",
    emergencyContact: "",
    address: "",
    profileImg: "",
    designation: "",
    departmentName: "",
    specialized_area: "",            // comma separated
    education_qualification: "",     // comma separated
    workExperience: "",              // comma separated
    experienceYears: "",
    experienceTrainedStudents: "",
    reviews: "",
    bio: "",
    lifeJourney: "",
  });

  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState("");
  const [serverErrors, setServerErrors] = useState([]);

  const change = (k, v) => setForm((s) => ({ ...s, [k]: v }));

  // ন্যূনতম required ফিল্ড
  const canSubmit = useMemo(
    () =>
      form.name?.trim() &&
      form.email?.trim() &&
      form.designation?.trim() &&
      form.departmentName?.trim(),
    [form]
  );

  const onSubmit = async (e) => {
    e.preventDefault();
    setMsg("");
    setServerErrors([]);
    if (!canSubmit) {
      setMsg("Please fill required fields (Name, Email, Designation, Department).");
      return;
    }

    setLoading(true);

    // payload sanitize + type conversion
    const payload = {
      id: form.id?.trim() || undefined, // optional
      name: form.name.trim(),
      gender: form.gender || "other",
      // যদি তোমার backend ISO চায়, তাহলে নিচের লাইন রাখো, না হলে form.dateOfBirth
      dateOfBirth: form.dateOfBirth ? new Date(form.dateOfBirth).toISOString() : "",
      email: form.email.trim(),
      contactNo: form.contactNo?.trim() || "",
      emergencyContact: form.emergencyContact?.trim() || "",
      address: form.address?.trim() || "",
      profileImg: form.profileImg?.trim() || "",
      designation: form.designation.trim(),
      departmentName: form.departmentName.trim(),
      specialized_area: form.specialized_area
        ? form.specialized_area.split(",").map((s) => s.trim()).filter(Boolean)
        : [],
      education_qualification: form.education_qualification
        ? form.education_qualification.split(",").map((s) => s.trim()).filter(Boolean)
        : [],
      workExperience: form.workExperience
        ? form.workExperience.split(",").map((s) => s.trim()).filter(Boolean)
        : [],
      experienceYears: form.experienceYears?.trim() || "",
      experienceTrainedStudents: form.experienceTrainedStudents?.trim() || "",
      reviews: form.reviews ? Number(form.reviews) : 0,
      bio: form.bio?.trim() || "",
      lifeJourney: form.lifeJourney?.trim() || "",
    };

    try {
      const res = await fetch("http://localhost:5000/api/mentors/create-mentor", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          // Authorization: "Bearer " + (localStorage.getItem("accessToken") || "")
        },
        body: JSON.stringify(payload),
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        console.log("Validation error details:", data);
        setServerErrors(Array.isArray(data?.errors) ? data.errors : []);
        throw new Error(data?.message || data?.error || "Validation failed (400)");
      }

      setMsg("Mentor created ✅");
      setTimeout(() => nav("/mentors"), 800);
    } catch (err) {
      setMsg(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 w-284 mx-auto">
      <h1 className="text-2xl font-semibold mb-4">Add Mentor</h1>

      {/* Server-side error summary */}
      {serverErrors.length > 0 && (
        <div className="mb-3 rounded-md border border-red-200 bg-red-50 p-3 text-sm text-red-700">
          <div className="font-medium mb-1">Please fix the following:</div>
          <ul className="list-disc list-inside">
            {serverErrors.map((e, i) => (
              <li key={i}>
                {e.path ? <b>{String(e.path).replaceAll("_", " ")}:</b> : null}{" "}
                {e.message || JSON.stringify(e)}
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* General info message */}
      {msg && (
        <div className={`mb-3 text-sm ${msg.includes("✅") ? "text-green-600" : "text-red-600"}`}>
          {msg}
        </div>
      )}

      <form onSubmit={onSubmit} className="space-y-6">
        {/* Basic Info */}
        <section className="rounded-2xl border border-gray-300 bg-white p-4">
          <h2 className="text-sm font-semibold text-gray-700 mb-3">Basic Information</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <Field label="ID">
              <input
                className="border border-gray-300 rounded-md px-3 py-2 w-full"
                placeholder="e.g., mentor003"
                value={form.id}
                onChange={(e) => change("id", e.target.value)}
              />
            </Field>

            <Field label="Full Name*" required>
              <input
                className="border border-gray-300 rounded-md px-3 py-2 w-full"
                placeholder="e.g., Sheikh Sakibul Hasan"
                value={form.name}
                onChange={(e) => change("name", e.target.value)}
                required
              />
            </Field>

            <Field label="Gender">
              <select
                className="border border-gray-300 rounded-md px-3 py-2 w-full"
                value={form.gender}
                onChange={(e) => change("gender", e.target.value)}
              >
                <option>male</option>
                <option>female</option>
                <option>other</option>
              </select>
            </Field>

            <Field label="Date of Birth">
              <input
                type="date"
                className="border border-gray-300 rounded-md px-3 py-2 w-full"
                value={form.dateOfBirth}
                onChange={(e) => change("dateOfBirth", e.target.value)}
              />
            </Field>

            <Field label="Email*" required>
              <input
                type="email"
                className="border border-gray-300 rounded-md px-3 py-2 w-full"
                placeholder="e.g., sakib@example.com"
                value={form.email}
                onChange={(e) => change("email", e.target.value)}
                required
              />
            </Field>

            <Field label="Contact No">
              <input
                className="border border-gray-300 rounded-md px-3 py-2 w-full"
                placeholder="e.g., 01XXXXXXXXX"
                value={form.contactNo}
                onChange={(e) => change("contactNo", e.target.value)}
              />
            </Field>

            <Field label="Emergency Contact">
              <input
                className="border border-gray-300 rounded-md px-3 py-2 w-full"
                placeholder="e.g., 01XXXXXXXXX"
                value={form.emergencyContact}
                onChange={(e) => change("emergencyContact", e.target.value)}
              />
            </Field>

            <Field label="Address" className="md:col-span-2">
              <input
                className="border border-gray-300 rounded-md px-3 py-2 w-full"
                placeholder="e.g., Dhaka, Bangladesh"
                value={form.address}
                onChange={(e) => change("address", e.target.value)}
              />
            </Field>
          </div>
        </section>

        {/* Job / Profile */}
        <section className="rounded-2xl border border-gray-300 bg-white p-4">
          <h2 className="text-sm font-semibold text-gray-700 mb-3">Profile & Job</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <Field label="Designation*" required>
              <input
                className="border border-gray-300 rounded-md px-3 py-2 w-full"
                placeholder="e.g., MERN Developer"
                value={form.designation}
                onChange={(e) => change("designation", e.target.value)}
                required
              />
            </Field>

            <Field label="Department*" required>
              <input
                className="border border-gray-300 rounded-md px-3 py-2 w-full"
                placeholder="e.g., Development"
                value={form.departmentName}
                onChange={(e) => change("departmentName", e.target.value)}
                required
              />
            </Field>

            <Field label="Profile Image URL">
              <input
                className="border border-gray-300 rounded-md px-3 py-2 w-full"
                placeholder="https://.../photo.jpg"
                value={form.profileImg}
                onChange={(e) => change("profileImg", e.target.value)}
              />
            </Field>
          </div>
        </section>

        {/* Arrays */}
        <section className="rounded-2xl border border-gray-300 bg-white p-4">
          <h2 className="text-sm font-semibold text-gray-700 mb-3">Expertise & Background</h2>
          <div className="grid grid-cols-1 gap-3">
            <Field label="Specialized Area (comma separated)">
              <input
                className="border border-gray-300 rounded-md px-3 py-2 w-full"
                placeholder="React, Node, TypeScript"
                value={form.specialized_area}
                onChange={(e) => change("specialized_area", e.target.value)}
              />
            </Field>

            <Field label="Education (comma separated)">
              <input
                className="border border-gray-300 rounded-md px-3 py-2 w-full"
                placeholder="BSc in CSE, Google UX Cert"
                value={form.education_qualification}
                onChange={(e) => change("education_qualification", e.target.value)}
              />
            </Field>

            <Field label="Work Experience (comma separated)">
              <input
                className="border border-gray-300 rounded-md px-3 py-2 w-full"
                placeholder="Company A (2019-22), Freelancer (2023-Now)"
                value={form.workExperience}
                onChange={(e) => change("workExperience", e.target.value)}
              />
            </Field>
          </div>
        </section>

        {/* Extras */}
        <section className="rounded-2xl border border-gray-300 bg-white p-4">
          <h2 className="text-sm font-semibold text-gray-700 mb-3">Extras</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <Field label="Experience Years">
              <input
                className="border border-gray-300 rounded-md px-3 py-2 w-full"
                placeholder="e.g., 3"
                value={form.experienceYears}
                onChange={(e) => change("experienceYears", e.target.value)}
              />
            </Field>

            <Field label="Trained Students">
              <input
                className="border border-gray-300 rounded-md px-3 py-2 w-full"
                placeholder="e.g., 100+"
                value={form.experienceTrainedStudents}
                onChange={(e) => change("experienceTrainedStudents", e.target.value)}
              />
            </Field>

            <Field label="Reviews (0-5)">
              <input
                type="number"
                min="0"
                max="5"
                step="0.1"
                className="border border-gray-300 rounded-md px-3 py-2 w-full"
                placeholder="4.8"
                value={form.reviews}
                onChange={(e) => change("reviews", e.target.value)}
              />
            </Field>
          </div>

          <Field label="Bio" className="mt-3">
            <textarea
              className="border border-gray-300 rounded-md px-3 py-2 w-full"
              rows={3}
              placeholder="Short bio..."
              value={form.bio}
              onChange={(e) => change("bio", e.target.value)}
            />
          </Field>

          <Field label="Life Journey" className="mt-3">
            <textarea
              className="border border-gray-300 rounded-md px-3 py-2 w-full"
              rows={3}
              placeholder="From ... to ..."
              value={form.lifeJourney}
              onChange={(e) => change("lifeJourney", e.target.value)}
            />
          </Field>
        </section>

        <div className="pt-1 flex gap-2">
          <button
            disabled={loading || !canSubmit}
            className={`px-4 py-2 rounded-md text-white ${loading || !canSubmit ? "opacity-60 cursor-not-allowed" : ""}`}
            style={{ background: "linear-gradient(135deg, var(--brand-1,#06b6d4), var(--brand-2,#4f46e5))" }}
          >
            {loading ? "Saving..." : "Save"}
          </button>
          <button
            type="button"
            onClick={() => nav(-1)}
            className="px-4 py-2 rounded-md border border-gray-300 hover:bg-gray-50"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

// ছোট হেল্পার: লেবেল + কন্টেন্ট র‍্যাপ
function Field({ label, required, className = "", children }) {
  return (
    <div className={className}>
      <label className="block text-sm font-medium text-gray-600 mb-1">
        {label} {required ? <span className="text-red-500">*</span> : null}
      </label>
      {children}
    </div>
  );
}

export default AddMentors;
