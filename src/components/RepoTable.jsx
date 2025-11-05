// "use client";
// import { useEffect, useState } from "react";

// export default function RepoTable() {
//   const [repos, setRepos] = useState([]);

//   useEffect(() => {
//     fetch("/api/crawl")
//       .then((r) => r.json())
//       .then(() => fetch("/api/getRepos"))
//       .then((r) => r.json())
//       .then(setRepos);
//   }, []);

//   return (
//     <div className="p-6">
//       <h2 className="text-2xl font-bold mb-4">GitHub Repo Stars</h2>
//       <table className="table-auto w-full border border-gray-300">
//         <thead>
//           <tr className="bg-gray-900">
//             <th className="px-4 py-2 border">Name</th>
//             <th className="px-4 py-2 border">Owner</th>
//             <th className="px-4 py-2 border">Stars</th>
//           </tr>
//         </thead>
//         <tbody>
//           {repos.map((r, i) => (
//             <tr key={i}>
//               <td className="px-4 py-2 border">{r.name}</td>
//               <td className="px-4 py-2 border">{r.owner}</td>
//               <td className="px-4 py-2 border">{r.stars}</td>
//             </tr>
//           ))}
//         </tbody>
//       </table>
//     </div>
//   );
// }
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
        // Ensure repos is an array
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
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">GitHub Repo Stars</h2>
      <table className="table-auto w-full border border-gray-300">
        <thead>
          <tr className="bg-gray-900 text-white">
            <th className="px-4 py-2 border">Name</th>
            <th className="px-4 py-2 border">Owner</th>
            <th className="px-4 py-2 border">Stars</th>
          </tr>
        </thead>
        <tbody>
          {repos.map((r, i) => (
            <tr key={i}>
              <td className="px-4 py-2 border">{r.name}</td>
              <td className="px-4 py-2 border">{r.owner}</td>
              <td className="px-4 py-2 border">{r.stars}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
