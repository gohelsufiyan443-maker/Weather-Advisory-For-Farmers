import { Farm } from '../types';

// Store for user-added farms
let userAddedFarms: Farm[] = [];

const DEFAULT_FARM: Farm = {
  id: 'saskatoon-farm',
  name: 'The Saskatoon Farm',
  location: {
    latitude: 50.9171,
    longitude: -106.6338,
  },
  size: 240,
  crops: [
    {
      id: '1',
      name: 'Saskatoon Berries',
      type: 'Berry',
      plantingDate: new Date('2024-04-15'),
      harvestDate: new Date('2024-08-15'),
      irrigationType: 'drip',
    },
    {
      id: '2',
      name: 'Wheat',
      type: 'Grain',
      plantingDate: new Date('2024-05-01'),
      harvestDate: new Date('2024-09-15'),
      irrigationType: 'sprinkler',
    },
  ],
};

const MOCK_FARMS: Farm[] = [
  {
    id: '1',
    name: 'Green Valley Farm',
    location: {
      latitude: 39.8283,
      longitude: -98.5795,
    },
    size: 150,
    crops: [
      {
        id: '1',
        name: 'Corn',
        type: 'Grain',
        plantingDate: new Date('2024-04-15'),
        harvestDate: new Date('2024-09-15'),
        irrigationType: 'sprinkler',
      },
      {
        id: '2',
        name: 'Soybeans',
        type: 'Legume',
        plantingDate: new Date('2024-05-01'),
        harvestDate: new Date('2024-10-01'),
        irrigationType: 'drip',
      },
    ],
  },
  {
    id: '2',
    name: 'Sunrise Organic Farm',
    location: {
      latitude: 40.2161,
      longitude: -98.4847,
    },
    size: 200,
    crops: [
      {
        id: '1',
        name: 'Organic Wheat',
        type: 'Grain',
        plantingDate: new Date('2024-04-01'),
        harvestDate: new Date('2024-09-01'),
        irrigationType: 'drip',
      },
      {
        id: '2',
        name: 'Alfalfa',
        type: 'Legume',
        plantingDate: new Date('2024-03-15'),
        harvestDate: new Date('2024-08-15'),
        irrigationType: 'sprinkler',
      },
      {
        id: '3',
        name: 'Barley',
        type: 'Grain',
        plantingDate: new Date('2024-04-20'),
        harvestDate: new Date('2024-08-20'),
        irrigationType: 'drip',
      },
    ],
  },
  {
    id: '3',
    name: 'Golden Harvest Farm',
    location: {
      latitude: 39.6452,
      longitude: -98.2031,
    },
    size: 180,
    crops: [
      {
        id: '1',
        name: 'Sorghum',
        type: 'Grain',
        plantingDate: new Date('2024-05-10'),
        harvestDate: new Date('2024-10-10'),
        irrigationType: 'sprinkler',
      },
      {
        id: '2',
        name: 'Sunflowers',
        type: 'Oil Crop',
        plantingDate: new Date('2024-05-01'),
        harvestDate: new Date('2024-09-30'),
        irrigationType: 'drip',
      },
    ],
  },
  {
    id: '4',
    name: 'Prairie Heritage Farm',
    location: {
      latitude: 39.7564,
      longitude: -98.7065,
    },
    size: 220,
    crops: [
      {
        id: '1',
        name: 'Winter Wheat',
        type: 'Grain',
        plantingDate: new Date('2023-10-01'),
        harvestDate: new Date('2024-07-01'),
        irrigationType: 'sprinkler',
      },
      {
        id: '2',
        name: 'Canola',
        type: 'Oil Crop',
        plantingDate: new Date('2024-04-01'),
        harvestDate: new Date('2024-08-30'),
        irrigationType: 'drip',
      },
      {
        id: '3',
        name: 'Peas',
        type: 'Legume',
        plantingDate: new Date('2024-04-10'),
        harvestDate: new Date('2024-07-20'),
        irrigationType: 'drip',
      },
    ],
  },
  {
    id: '5',
    name: 'Lakeside Agricultural Estate',
    location: {
      latitude: 40.1164,
      longitude: -98.0472,
    },
    size: 320,
    crops: [
      {
        id: '1',
        name: 'Rice',
        type: 'Grain',
        plantingDate: new Date('2024-05-15'),
        harvestDate: new Date('2024-11-15'),
        irrigationType: 'flood',
      },
      {
        id: '2',
        name: 'Millet',
        type: 'Grain',
        plantingDate: new Date('2024-06-01'),
        harvestDate: new Date('2024-10-01'),
        irrigationType: 'sprinkler',
      },
      {
        id: '3',
        name: 'Cotton',
        type: 'Fiber Crop',
        plantingDate: new Date('2024-04-15'),
        harvestDate: new Date('2024-11-01'),
        irrigationType: 'drip',
      },
    ],
  },
  // Indian Farms
  {
    id: 'india-1',
    name: 'Rajendra Farm - Punjab',
    location: {
      latitude: 31.1471,
      longitude: 75.5413,
    },
    size: 120,
    crops: [
      {
        id: '1',
        name: 'Wheat',
        type: 'Grain',
        plantingDate: new Date('2024-10-15'),
        harvestDate: new Date('2025-03-15'),
        irrigationType: 'sprinkler',
      },
      {
        id: '2',
        name: 'Rice',
        type: 'Grain',
        plantingDate: new Date('2024-06-01'),
        harvestDate: new Date('2024-10-30'),
        irrigationType: 'flood',
      },
    ],
  },
  {
    id: 'india-2',
    name: 'Sharma Sugar Farm - Uttar Pradesh',
    location: {
      latitude: 26.8467,
      longitude: 80.9462,
    },
    size: 85,
    crops: [
      {
        id: '1',
        name: 'Sugarcane',
        type: 'Cash Crop',
        plantingDate: new Date('2024-09-01'),
        harvestDate: new Date('2025-02-01'),
        irrigationType: 'drip',
      },
      {
        id: '2',
        name: 'Wheat',
        type: 'Grain',
        plantingDate: new Date('2024-10-20'),
        harvestDate: new Date('2025-03-30'),
        irrigationType: 'sprinkler',
      },
    ],
  },
  {
    id: 'india-3',
    name: 'Kerala Spice Estate - Kerala',
    location: {
      latitude: 10.8505,
      longitude: 76.2711,
    },
    size: 60,
    crops: [
      {
        id: '1',
        name: 'Pepper',
        type: 'Spice',
        plantingDate: new Date('2024-03-15'),
        harvestDate: new Date('2024-12-01'),
        irrigationType: 'drip',
      },
      {
        id: '2',
        name: 'Cardamom',
        type: 'Spice',
        plantingDate: new Date('2024-03-01'),
        harvestDate: new Date('2024-10-15'),
        irrigationType: 'rainfed',
      },
      {
        id: '3',
        name: 'Coconut',
        type: 'Tree Crop',
        plantingDate: new Date('2020-01-01'),
        harvestDate: new Date('2024-09-01'),
        irrigationType: 'rainfed',
      },
    ],
  },
  {
    id: 'india-4',
    name: 'Maharashtra Cotton Farm',
    location: {
      latitude: 19.7515,
      longitude: 75.7139,
    },
    size: 140,
    crops: [
      {
        id: '1',
        name: 'Cotton',
        type: 'Fiber Crop',
        plantingDate: new Date('2024-05-15'),
        harvestDate: new Date('2024-11-30'),
        irrigationType: 'drip',
      },
      {
        id: '2',
        name: 'Jowar',
        type: 'Grain',
        plantingDate: new Date('2024-06-01'),
        harvestDate: new Date('2024-10-15'),
        irrigationType: 'sprinkler',
      },
    ],
  },
  {
    id: 'india-5',
    name: 'Himachal Apple Orchard',
    location: {
      latitude: 31.7894,
      longitude: 77.1126,
    },
    size: 95,
    crops: [
      {
        id: '1',
        name: 'Apple',
        type: 'Fruit',
        plantingDate: new Date('2020-02-01'),
        harvestDate: new Date('2024-09-30'),
        irrigationType: 'drip',
      },
      {
        id: '2',
        name: 'Almond',
        type: 'Nut Crop',
        plantingDate: new Date('2020-01-15'),
        harvestDate: new Date('2024-08-31'),
        irrigationType: 'drip',
      },
    ],
  },
  {
    id: 'india-6',
    name: 'Tamil Nadu Rice Farm',
    location: {
      latitude: 11.1271,
      longitude: 79.2803,
    },
    size: 110,
    crops: [
      {
        id: '1',
        name: 'Rice',
        type: 'Grain',
        plantingDate: new Date('2024-06-15'),
        harvestDate: new Date('2024-11-01'),
        irrigationType: 'flood',
      },
      {
        id: '2',
        name: 'Groundnut',
        type: 'Oil Crop',
        plantingDate: new Date('2024-05-01'),
        harvestDate: new Date('2024-10-30'),
        irrigationType: 'sprinkler',
      },
    ],
  },
];

export const getFarmsNearLocation = async (): Promise<Farm[]> => {
  await new Promise(resolve => setTimeout(resolve, 500));

  // Return all available farms (both mock and user-added)
  const allFarms = [...MOCK_FARMS, ...userAddedFarms];
  
  // If no farms exist, return the default farm
  return allFarms.length > 0 ? allFarms : [DEFAULT_FARM];
};

export const addUserFarm = (farm: Farm): void => {
  // Generate unique ID for user-added farms
  const farmWithId = {
    ...farm,
    id: `user-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
  };
  userAddedFarms.push(farmWithId);
};

export const getAllFarms = (): Farm[] => {
  return [...MOCK_FARMS, ...userAddedFarms];
};

export const getUserAddedFarms = (): Farm[] => {
  return [...userAddedFarms];
};

export const deleteFarm = (farmId: string): void => {
  userAddedFarms = userAddedFarms.filter(farm => farm.id !== farmId);
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

function toRad(degrees: number): number {
  return degrees * (Math.PI / 180);
}