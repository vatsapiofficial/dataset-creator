import Link from 'next/link';

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen py-2">
      <main className="flex flex-col items-center justify-center w-full flex-1 px-20 text-center">
        <h1 className="text-6xl font-bold">
          Welcome to <span className="text-blue-600">Dataset Creator</span>
        </h1>

        <p className="mt-3 text-2xl">
          Get started by viewing your{' '}
          <Link href="/datasets" className="text-blue-600 hover:underline">
            datasets
          </Link>
        </p>
      </main>
    </div>
  );
}
