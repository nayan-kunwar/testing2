// app/page.tsx
export default async function Home() {
  const res = await fetch("http://server:4000/api/healthcheck", {
    // ensures fresh data every render (no caching)
    cache: "no-store",
  });

  const data = await res.json();

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
        <h1 className="text-8xl text-amber-500">Next.js App is running</h1>
        <pre className="mt-12 text-lg text-blue-600">
          {JSON.stringify(data, null, 2)}
        </pre>
      </main>
    </div>
  );
}
