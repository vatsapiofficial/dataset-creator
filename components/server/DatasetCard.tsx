import Link from 'next/link';
import { Dataset } from '@/lib/db';

export default function DatasetCard({ dataset }: { dataset: Dataset }) {
  return (
    <div className="border rounded-lg p-4 shadow-sm hover:shadow-md transition-shadow">
      <h2 className="text-xl font-semibold mb-2">{dataset.name}</h2>
      <p className="text-gray-600 mb-4 line-clamp-2">{dataset.description}</p>
      <div className="flex justify-between items-center text-sm text-gray-500">
        <span>{dataset.annotationsCount} annotations</span>
        <Link
          href={`/datasets/${dataset.id}`}
          className="text-blue-600 hover:underline font-medium"
        >
          View Details
        </Link>
      </div>
    </div>
  );
}
