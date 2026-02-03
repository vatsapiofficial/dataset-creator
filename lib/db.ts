export interface Dataset {
  id: string;
  name: string;
  description: string;
  createdAt: string;
  annotationsCount: number;
}

const mockDatasets: Dataset[] = [
  {
    id: '1',
    name: 'Image Classification Dataset',
    description: 'A collection of images for general classification tasks.',
    createdAt: new Date().toISOString(),
    annotationsCount: 150,
  },
  {
    id: '2',
    name: 'Object Detection Dataset',
    description: 'Bounding box annotations for various objects in urban environments.',
    createdAt: new Date().toISOString(),
    annotationsCount: 42,
  },
  {
    id: '3',
    name: 'Sentiment Analysis Data',
    description: 'Text samples with labeled sentiment scores.',
    createdAt: new Date().toISOString(),
    annotationsCount: 1200,
  },
];

export const db = {
  dataset: {
    findMany: async () => {
      // Simulate network delay
      await new Promise((resolve) => setTimeout(resolve, 500));
      return mockDatasets;
    },
    findOne: async (id: string) => {
      // Simulate network delay
      await new Promise((resolve) => setTimeout(resolve, 300));
      return mockDatasets.find((d) => d.id === id);
    },
  },
};
