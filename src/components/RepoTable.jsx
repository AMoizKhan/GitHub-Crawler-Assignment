"use client";
import { useEffect, useState } from "react";

export default function RepoTable() {
  const [repos, setRepos] = useState([]);

  useEffect(() => {
    fetch("/api/crawl")
      .then((r) => r.json())
      .then(() => fetch("/api/getRepos"))
      .then((r) => r.json())
      .then((data) => {
        if (Array.isArray(data.repos)) {
          setRepos(data.repos);
        } else {
          console.error("Expected array but got:", data);
          setRepos([]);
        }
      })
      .catch((err) => console.error("Error fetching repos:", err));
  }, []);

  return (
    <div className="p-4 sm:p-6 overflow-x-auto">
      <h2 className="text-xl sm:text-2xl font-bold mb-4 text-center sm:text-left">
        GitHub Repo Stars
      </h2>

      <div className="overflow-x-auto rounded-lg shadow-sm border border-gray-300">
        <table className="min-w-full table-auto text-sm sm:text-base">
          <thead>
            <tr className="bg-gray-900 text-white text-left">
              <th className="px-3 sm:px-4 py-2 border">Name</th>
              <th className="px-3 sm:px-4 py-2 border">Owner</th>
              <th className="px-3 sm:px-4 py-2 border">Stars</th>
            </tr>
          </thead>
          <tbody>
            {repos.map((r, i) => (
              <tr
                key={i}
                className="hover:bg-gray-100 transition-colors text-white"
              >
                <td className="px-3 sm:px-4 py-2 border break-words">{r.name}</td>
                <td className="px-3 sm:px-4 py-2 border break-words">{r.owner}</td>
                <td className="px-3 sm:px-4 py-2 border text-center">{r.stars}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
