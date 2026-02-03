'use client';

import { useState } from 'react';
import Link from 'next/link';

interface AnnotationInterfaceProps {
  datasetId: string;
  datasetName: string;
}

export default function AnnotationInterface({ datasetId, datasetName }: AnnotationInterfaceProps) {
  const [currentAnnotation, setCurrentAnnotation] = useState('');
  const [annotations, setAnnotations] = useState<string[]>([]);

  const handleAddAnnotation = () => {
    if (currentAnnotation.trim()) {
      setAnnotations([...annotations, currentAnnotation]);
      setCurrentAnnotation('');
    }
  };

  return (
    <div className="flex flex-col h-full">
      <header className="bg-gray-800 text-white p-4 flex justify-between items-center">
        <div>
          <h1 className="text-xl font-bold">{datasetName}</h1>
          <p className="text-sm text-gray-400">Dataset ID: {datasetId}</p>
        </div>
        <Link
          href={`/datasets/${datasetId}`}
          className="bg-gray-700 hover:bg-gray-600 px-4 py-2 rounded transition-colors"
        >
          Exit Editor
        </Link>
      </header>

      <main className="flex-1 p-6 bg-gray-100 overflow-y-auto">
        <div className="max-w-2xl mx-auto bg-white rounded-lg shadow p-6">
          <h2 className="text-lg font-semibold mb-4">Add New Annotation</h2>
          <textarea
            className="w-full border rounded-md p-2 mb-4 h-32"
            placeholder="Type your annotation here..."
            value={currentAnnotation}
            onChange={(e) => setCurrentAnnotation(e.target.value)}
          />
          <button
            onClick={handleAddAnnotation}
            className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition-colors"
          >
            Save Annotation
          </button>

          <div className="mt-8">
            <h3 className="text-md font-semibold mb-2">Recent Annotations ({annotations.length})</h3>
            <ul className="space-y-2">
              {annotations.map((ann, index) => (
                <li key={index} className="bg-gray-50 p-3 rounded border">
                  {ann}
                </li>
              ))}
              {annotations.length === 0 && (
                <li className="text-gray-500 italic">No annotations yet.</li>
              )}
            </ul>
          </div>
        </div>
      </main>
    </div>
  );
}
