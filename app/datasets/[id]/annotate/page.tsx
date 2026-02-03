import { db } from '@/lib/db';
import AnnotationInterface from '@/components/client/AnnotationInterface';
import { notFound } from 'next/navigation';

export default async function AnnotatePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const dataset = await db.dataset.findOne(id);

  if (!dataset) {
    notFound();
  }

  return (
    <div className="h-screen overflow-hidden">
      <AnnotationInterface datasetId={dataset.id} datasetName={dataset.name} />
    </div>
  );
}
