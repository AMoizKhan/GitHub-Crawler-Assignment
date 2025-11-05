// import client, { GET_REPOS } from "@/lib/githubClient";
// import { createTable, insertRepo } from "@/lib/db";

// export async function GET() {
//   await createTable();
//   const res = await client.query({ query: GET_REPOS });
//   const repos = res.data.search.edges.map((e) => ({
//     name: e.node.name,
//     owner: e.node.owner.login,
//     stars: e.node.stargazerCount,
//   }));

//   for (const repo of repos) await insertRepo(repo);

//   return Response.json({ success: true, count: repos.length });
// }
import client, { GET_REPOS } from "@/lib/githubClient";
import { createTable, insertRepo } from "@/lib/db";

export async function GET() {
  try {
    await createTable();

    const res = await client.query({ query: GET_REPOS });
    const repos = res.data.search.edges.map((e) => ({
      name: e.node.name,
      owner: e.node.owner.login,
      stars: e.node.stargazerCount,
    }));

    for (const repo of repos) {
      await insertRepo(repo);
    }

    return Response.json({ success: true, count: repos.length });
  } catch (error) {
    console.error("Error:", error);
    return Response.json({ success: false, error: error.message }, { status: 500 });
  }
}
