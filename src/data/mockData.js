// Mock data for Metro Route Finder - 15 stations network
export const metroStations = {
  'CS': {
    id: 'CS',
    name: 'Central Square',
    description: 'Main interchange station in the city center',
    coordinates: { x: 400, y: 300 },
    color: '#e74c3c'
  },
  'EM': {
    id: 'EM',
    name: 'East Market',
    description: 'Commercial hub and market area',
    coordinates: { x: 600, y: 250 },
    color: '#f39c12'
  },
  'RF': {
    id: 'RF',
    name: 'Riverfront',
    description: 'Scenic area along the river',
    coordinates: { x: 300, y: 150 },
    color: '#16a085'
  },
  'UP': {
    id: 'UP',
    name: 'University Park',
    description: 'Academic district and university campus',
    coordinates: { x: 200, y: 350 },
    color: '#3498db'
  },
  'CM': {
    id: 'CM',
    name: 'City Mall',
    description: 'Major shopping and entertainment center',
    coordinates: { x: 500, y: 400 },
    color: '#9b59b6'
  },
  'OT': {
    id: 'OT',
    name: 'Old Town',
    description: 'Historic district with heritage buildings',
    coordinates: { x: 150, y: 200 },
    color: '#8b4513'
  },
  'SR': {
    id: 'SR',
    name: 'Stadium Road',
    description: 'Sports complex and entertainment venues',
    coordinates: { x: 250, y: 100 },
    color: '#e67e22'
  },
  'TV': {
    id: 'TV',
    name: 'Tech Valley',
    description: 'IT park and technology companies',
    coordinates: { x: 350, y: 450 },
    color: '#2ecc71'
  },
  'GG': {
    id: 'GG',
    name: 'Green Garden',
    description: 'Botanical garden and nature park',
    coordinates: { x: 600, y: 500 },
    color: '#27ae60'
  },
  'HT': {
    id: 'HT',
    name: 'Hilltop',
    description: 'Elevated residential area with city views',
    coordinates: { x: 700, y: 350 },
    color: '#95a5a6'
  },
  'WE': {
    id: 'WE',
    name: 'West End',
    description: 'Western business and residential district',
    coordinates: { x: 100, y: 100 },
    color: '#34495e'
  },
  'AT': {
    id: 'AT',
    name: 'Airport Terminal',
    description: 'International airport connection',
    coordinates: { x: 50, y: 50 },
    color: '#7f8c8d'
  },
  'BB': {
    id: 'BB',
    name: 'Business Bay',
    description: 'Financial district and corporate offices',
    coordinates: { x: 450, y: 150 },
    color: '#2c3e50'
  },
  'MV': {
    id: 'MV',
    name: 'Marina View',
    description: 'Waterfront dining and entertainment',
    coordinates: { x: 650, y: 100 },
    color: '#1abc9c'
  },
  'NP': {
    id: 'NP',
    name: 'North Point',
    description: 'Northern suburban residential area',
    coordinates: { x: 750, y: 200 },
    color: '#e91e63'
  }
};

export const metroConnections = [
  { from: 'CS', to: 'EM', distance: 5, time: 5, fare: 10 },
  { from: 'CS', to: 'RF', distance: 7, time: 7, fare: 12 },
  { from: 'CS', to: 'UP', distance: 10, time: 10, fare: 15 },
  { from: 'EM', to: 'CM', distance: 4, time: 4, fare: 8 },
  { from: 'EM', to: 'RF', distance: 3, time: 3, fare: 6 },
  { from: 'RF', to: 'OT', distance: 6, time: 6, fare: 10 },
  { from: 'RF', to: 'SR', distance: 8, time: 8, fare: 12 },
  { from: 'UP', to: 'CM', distance: 6, time: 6, fare: 9 },
  { from: 'UP', to: 'TV', distance: 5, time: 5, fare: 8 },
  { from: 'CM', to: 'GG', distance: 4, time: 4, fare: 7 },
  { from: 'OT', to: 'SR', distance: 4, time: 4, fare: 6 },
  { from: 'OT', to: 'WE', distance: 7, time: 7, fare: 11 },
  { from: 'SR', to: 'BB', distance: 5, time: 5, fare: 9 },
  { from: 'TV', to: 'GG', distance: 3, time: 3, fare: 5 },
  { from: 'TV', to: 'HT', distance: 7, time: 7, fare: 10 },
  { from: 'GG', to: 'HT', distance: 4, time: 4, fare: 6 },
  { from: 'WE', to: 'AT', distance: 8, time: 8, fare: 14 },
  { from: 'BB', to: 'AT', distance: 6, time: 6, fare: 9 },
  { from: 'BB', to: 'MV', distance: 4, time: 4, fare: 7 },
  { from: 'HT', to: 'NP', distance: 8, time: 8, fare: 12 },
  { from: 'MV', to: 'NP', distance: 6, time: 6, fare: 9 }
];

// Build adjacency list for graph algorithms
export const buildGraph = () => {
  const graph = {};
  
  // Initialize graph with all stations
  Object.keys(metroStations).forEach(station => {
    graph[station] = [];
  });
  
  // Add connections (bidirectional)
  metroConnections.forEach(connection => {
    graph[connection.from].push({
      station: connection.to,
      distance: connection.distance,
      time: connection.time,
      fare: connection.fare
    });
    
    graph[connection.to].push({
      station: connection.from,
      distance: connection.distance,
      time: connection.time,
      fare: connection.fare
    });
  });
  
  return graph;
};