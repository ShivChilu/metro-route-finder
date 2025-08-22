// Dijkstra's Algorithm Implementation for Metro Route Finding

class PriorityQueue {
  constructor() {
    this.elements = [];
  }
  
  enqueue(element, priority) {
    this.elements.push({ element, priority });
    this.elements.sort((a, b) => a.priority - b.priority);
  }
  
  dequeue() {
    return this.elements.shift();
  }
  
  isEmpty() {
    return this.elements.length === 0;
  }
}

export const dijkstra = (graph, start, end, mode = 'time') => {
  const distances = {};
  const previous = {};
  const visited = new Set();
  const pq = new PriorityQueue();
  
  // Initialize distances
  Object.keys(graph).forEach(station => {
    distances[station] = Infinity;
    previous[station] = null;
  });
  
  distances[start] = 0;
  pq.enqueue(start, 0);
  
  while (!pq.isEmpty()) {
    const { element: current } = pq.dequeue();
    
    if (visited.has(current)) continue;
    visited.add(current);
    
    if (current === end) break;
    
    graph[current].forEach(neighbor => {
      const weight = mode === 'time' ? neighbor.time : 
                    mode === 'fare' ? neighbor.fare : neighbor.distance;
      const newDistance = distances[current] + weight;
      
      if (newDistance < distances[neighbor.station]) {
        distances[neighbor.station] = newDistance;
        previous[neighbor.station] = current;
        pq.enqueue(neighbor.station, newDistance);
      }
    });
  }
  
  // Reconstruct path
  const path = [];
  let currentStation = end;
  
  while (currentStation !== null) {
    path.unshift(currentStation);
    currentStation = previous[currentStation];
  }
  
  // Calculate route details
  let totalDistance = 0;
  let totalTime = 0;
  let totalFare = 0;
  
  for (let i = 0; i < path.length - 1; i++) {
    const current = path[i];
    const next = path[i + 1];
    const connection = graph[current].find(conn => conn.station === next);
    
    if (connection) {
      totalDistance += connection.distance;
      totalTime += connection.time;
      totalFare += connection.fare;
    }
  }
  
  return {
    path: path.length > 1 && distances[end] !== Infinity ? path : [],
    totalDistance,
    totalTime,
    totalFare,
    isValid: path.length > 1 && distances[end] !== Infinity
  };
};

export const findBothRoutes = (graph, start, end) => {
  const fastestRoute = dijkstra(graph, start, end, 'time');
  const cheapestRoute = dijkstra(graph, start, end, 'fare');
  
  return {
    fastest: fastestRoute,
    cheapest: cheapestRoute
  };
};