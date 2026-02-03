import { db } from '@/lib/db';
import DatasetCard from '@/components/server/DatasetCard';

export default async function DatasetList() {
  const datasets = await db.dataset.findMany();

  return (
    <div className="container mx-auto py-8">
      <h1 className="text-3xl font-bold mb-8">Datasets</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {datasets.map((dataset) => (
          <DatasetCard key={dataset.id} dataset={dataset} />
        ))}
      </div>
    </div>
  );
}
