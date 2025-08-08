import React, { useEffect, useState } from "react";

export default function Mentors() {
  const [mentors, setMentors] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/mentors")
      .then((res) => res.json())
      .then((result) => {
        setMentors(result.data || []);
      })
      .catch((err) => console.error("Error loading mentors:", err));
  }, []);

  return (
    <div className="p-6">
      <div className="mb-5">
        <h1 className="text-2xl font-semibold">All Mentors</h1>
        <p className="text-sm text-gray-500">Total: {mentors.length}</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-1 lg:grid-cols-2 xl:grid-cols-3">
        {mentors.map((m) => (
          <MentorCard key={m._id} m={m} />
        ))}
      </div>

      {mentors.length === 0 && (
        <div className="p-10 text-center text-gray-500 border rounded-2xl mt-4">
          No mentors found
        </div>
      )}
    </div>
  );
}

function MentorCard({ m }) {
  return (
    <div className="group rounded-2xl border bg-white  overflow-hidden shadow-sm hover:shadow transition w-84">
      {/* Top banner */}
      <div
        className="h-20 w-full"
        style={{
          background: "linear-gradient(135deg,#06b6d4,#4f46e5,#ec4899)",
        }}
      />
      {/* Avatar */}
      <div className="-mt-10 px-4">
        <img
          src={m.profileImg}
          alt={m.name}
          className="h-20 w-20 rounded-2xl ring-4 ring-white object-cover"
        />
      </div>

      {/* Content */}
      <div className="px-4 pb-4 mt-2">
        <div className="flex items-start justify-between gap-3">
          <div>
            <div className="text-lg font-semibold leading-tight">{m.name}</div>
            <div className="text-sm text-gray-600">
              {m.designation} • {m.departmentName}
            </div>
          </div>
          <span className="text-xs bg-yellow-100 text-yellow-700 px-2 py-0.5 rounded-full">
            {m.reviews}
          </span>
        </div>

        {/* meta */}
        <div className="mt-2 grid grid-cols-2 gap-2 text-xs text-gray-600">
          <div>
            <span className="text-gray-500">Gender:</span> {m.gender}
          </div>
          <div>
            <span className="text-gray-500">DOB:</span> {m.dateOfBirth}
          </div>
          <div className="truncate">
            <span className="text-gray-500">Email:</span> {m.email}
          </div>
          <div className="truncate">
            <span className="text-gray-500">Phone:</span> {m.contactNo}
          </div>
        </div>

        {/* skills */}
        {m.specialized_area?.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-1">
            {m.specialized_area.slice(0, 4).map((s, i) => (
              <span
                key={i}
                className="text-xs px-2 py-1 rounded-full bg-gray-50 border"
              >
                {s}
              </span>
            ))}
          </div>
        )}

        {/* bio */}
        {m.bio && (
          <p className="mt-3 text-sm text-gray-700 line-clamp-2">{m.bio}</p>
        )}
      </div>
    </div>
  );
}
