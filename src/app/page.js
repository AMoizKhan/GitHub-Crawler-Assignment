import RepoTable from "@/components/RepoTable";

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-500 flex flex-col items-center justify-center">
      <h1 className="text-4xl font-extrabold mb-8">GitHub Crawler Dashboard</h1>
      <RepoTable />
    </main>
  );
}
