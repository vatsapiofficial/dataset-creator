import { db } from '@/lib/db';
import Link from 'next/link';
import { notFound } from 'next/navigation';

export default async function DatasetDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const dataset = await db.dataset.findOne(id);

  if (!dataset) {
    notFound();
  }

  return (
    <div className="container mx-auto py-8">
      <Link href="/datasets" className="text-blue-600 hover:underline mb-4 inline-block">
        ← Back to Datasets
      </Link>
      <div className="bg-white shadow rounded-lg p-6">
        <h1 className="text-3xl font-bold mb-4">{dataset.name}</h1>
        <p className="text-gray-700 mb-6">{dataset.description}</p>

        <div className="grid grid-cols-2 gap-4 mb-8">
          <div className="border rounded p-4">
            <span className="block text-gray-500 text-sm">Created At</span>
            <span className="font-semibold">{new Date(dataset.createdAt).toLocaleDateString()}</span>
          </div>
          <div className="border rounded p-4">
            <span className="block text-gray-500 text-sm">Annotations</span>
            <span className="font-semibold">{dataset.annotationsCount}</span>
          </div>
        </div>

        <div className="flex gap-4">
          <Link
            href={`/datasets/${id}/annotate`}
            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Start Annotating
          </Link>
          <button className="border border-gray-300 px-6 py-2 rounded-lg hover:bg-gray-50 transition-colors">
            Download Dataset
          </button>
        </div>
      </div>
    </div>
  );
}
