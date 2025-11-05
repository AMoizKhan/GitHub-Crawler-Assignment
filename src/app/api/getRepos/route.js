// import { pool } from "@/lib/db";

// export async function GET() {
//   try {
//     const result = await pool.query("SELECT * FROM repos ORDER BY stars DESC");
//     return Response.json({ success: true, repos: result.rows });
//   } catch (error) {
//     console.error(error);
//     return Response.json({ success: false, error: error.message });
//   }
// }
import pool from "@/lib/db";

export async function GET() {
  try {
    const result = await pool.query("SELECT * FROM repos ORDER BY stars DESC");
    return Response.json({ success: true, repos: result.rows });
  } catch (error) {
    console.error("Error fetching repos:", error);
    return Response.json({ success: false, error: error.message });
  }
}
