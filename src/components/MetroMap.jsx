import React, { useState, useEffect } from 'react';
import { metroStations, metroConnections } from '../data/mockData';

const MetroMap = ({ routes, selectedStations, onStationSelect, isAnimating }) => {
  const [hoveredStation, setHoveredStation] = useState(null);
  const [animatedPaths, setAnimatedPaths] = useState({});

  useEffect(() => {
    if (routes && isAnimating) {
      // Animate fastest route
      if (routes.fastest && routes.fastest.path.length > 1) {
        animatePath(routes.fastest.path, 'fastest');
      }
      
      // Animate cheapest route with delay
      if (routes.cheapest && routes.cheapest.path.length > 1) {
        setTimeout(() => {
          animatePath(routes.cheapest.path, 'cheapest');
        }, 1000);
      }
    }
  }, [routes, isAnimating]);

  const animatePath = (path, routeType) => {
    path.forEach((station, index) => {
      setTimeout(() => {
        setAnimatedPaths(prev => ({
          ...prev,
          [`${routeType}-${index}`]: true
        }));
      }, index * 300);
    });
  };

  const getConnectionPath = (from, to) => {
    const fromStation = metroStations[from];
    const toStation = metroStations[to];
    return `M ${fromStation.coordinates.x} ${fromStation.coordinates.y} L ${toStation.coordinates.x} ${toStation.coordinates.y}`;
  };

  const getConnectionMidpoint = (from, to) => {
    const fromStation = metroStations[from];
    const toStation = metroStations[to];
    return {
      x: (fromStation.coordinates.x + toStation.coordinates.x) / 2,
      y: (fromStation.coordinates.y + toStation.coordinates.y) / 2
    };
  };

  const isConnectionInRoute = (from, to, route) => {
    if (!route || !route.path) return false;
    const path = route.path;
    for (let i = 0; i < path.length - 1; i++) {
      if ((path[i] === from && path[i + 1] === to) || 
          (path[i] === to && path[i + 1] === from)) {
        return true;
      }
    }
    return false;
  };

  const getConnectionColor = (from, to) => {
    const inFastest = routes?.fastest && isConnectionInRoute(from, to, routes.fastest);
    const inCheapest = routes?.cheapest && isConnectionInRoute(from, to, routes.cheapest);
    
    if (inFastest && inCheapest) return '#e74c3c'; // Red for both
    if (inFastest) return '#3498db'; // Blue for fastest
    if (inCheapest) return '#f39c12'; // Orange for cheapest
    return '#95a5a6'; // Gray for normal
  };

  const getConnectionWidth = (from, to) => {
    const inRoute = routes && (
      isConnectionInRoute(from, to, routes.fastest) || 
      isConnectionInRoute(from, to, routes.cheapest)
    );
    return inRoute ? '4' : '2';
  };

  const getConnectionInfo = (from, to) => {
    return metroConnections.find(conn => 
      (conn.from === from && conn.to === to) || 
      (conn.from === to && conn.to === from)
    );
  };

  return (
    <div className="relative bg-gradient-to-br from-slate-50 to-slate-100 rounded-xl p-6 shadow-lg h-full">
      <div className="mb-4">
        <h2 className="text-xl font-bold text-slate-800 mb-2">Interactive Metro Network</h2>
        <p className="text-sm text-slate-600">
          Click stations to select routes • Hover for details • Lines show distances
        </p>
      </div>
      
      <svg 
        width="100%" 
        height="700" 
        className="w-full"
        viewBox="0 0 800 600"
      >
        {/* Connection lines with distance labels */}
        {metroConnections.map((connection, index) => {
          const midpoint = getConnectionMidpoint(connection.from, connection.to);
          const connectionInfo = getConnectionInfo(connection.from, connection.to);
          
          return (
            <g key={index}>
              {/* Connection line */}
              <path
                d={getConnectionPath(connection.from, connection.to)}
                stroke={getConnectionColor(connection.from, connection.to)}
                strokeWidth={getConnectionWidth(connection.from, connection.to)}
                strokeLinecap="round"
                className="transition-all duration-500 ease-in-out"
              />
              
              {/* Distance label on connection */}
              <g transform={`translate(${midpoint.x}, ${midpoint.y})`}>
                <rect
                  x="-15"
                  y="-10"
                  width="30"
                  height="20"
                  rx="10"
                  fill="white"
                  stroke="#e2e8f0"
                  strokeWidth="1"
                  className="opacity-90"
                />
                <text
                  textAnchor="middle"
                  dy="4"
                  className="text-xs font-semibold fill-slate-700"
                >
                  {connectionInfo?.distance}km
                </text>
              </g>
            </g>
          );
        })}
        
        {/* Station nodes with full names */}
        {Object.entries(metroStations).map(([stationId, station]) => {
          const isSelected = selectedStations.includes(stationId);
          const isInFastestRoute = routes?.fastest?.path?.includes(stationId);
          const isInCheapestRoute = routes?.cheapest?.path?.includes(stationId);
          
          return (
            <g key={stationId}>
              {/* Station circle */}
              <circle
                cx={station.coordinates.x}
                cy={station.coordinates.y}
                r={isSelected ? "18" : "14"}
                fill={station.color}
                stroke={isSelected ? "#2c3e50" : "#fff"}
                strokeWidth={isSelected ? "4" : "3"}
                className={`cursor-pointer transition-all duration-300 ease-in-out hover:r-16`}
                onMouseEnter={() => setHoveredStation(stationId)}
                onMouseLeave={() => setHoveredStation(null)}
                onClick={() => onStationSelect(stationId)}
              />
              
              {/* Station ID label */}
              <text
                x={station.coordinates.x}
                y={station.coordinates.y - 35}
                textAnchor="middle"
                className="text-sm font-bold fill-slate-800 pointer-events-none"
              >
                {station.id}
              </text>
              
              {/* Full station name */}
              <text
                x={station.coordinates.x}
                y={station.coordinates.y - 20}
                textAnchor="middle"
                className="text-xs font-medium fill-slate-600 pointer-events-none"
              >
                {station.name}
              </text>
              
              {/* Route indicators - Static */}
              {isInFastestRoute && (
                <circle
                  cx={station.coordinates.x - 10}
                  cy={station.coordinates.y - 10}
                  r="4"
                  fill="#3498db"
                />
              )}
              {isInCheapestRoute && (
                <circle
                  cx={station.coordinates.x + 10}
                  cy={station.coordinates.y - 10}
                  r="4"
                  fill="#f39c12"
                />
              )}
              
              {/* Selection indicator */}
              {isSelected && (
                <text
                  x={station.coordinates.x}
                  y={station.coordinates.y + 5}
                  textAnchor="middle"
                  className="text-xs font-bold fill-white pointer-events-none"
                >
                  {selectedStations[0] === stationId ? 'START' : 'END'}
                </text>
              )}
            </g>
          );
        })}
      </svg>
      
      {/* Station hover tooltip */}
      {hoveredStation && (
        <div className="absolute top-4 right-4 bg-white rounded-lg shadow-xl p-4 border max-w-xs z-10 border-l-4 border-l-blue-500">
          <h3 className="font-bold text-slate-800 text-lg">
            {metroStations[hoveredStation].name}
          </h3>
          <p className="text-sm text-slate-600 mt-1 mb-2">
            {metroStations[hoveredStation].description}
          </p>
          <div className="text-xs text-slate-500">
            <div><strong>Station ID:</strong> {hoveredStation}</div>
            <div><strong>Network Position:</strong> {metroStations[hoveredStation].coordinates.x}, {metroStations[hoveredStation].coordinates.y}</div>
          </div>
          
          {/* Show connections from this station */}
          <div className="mt-3 pt-2 border-t border-slate-200">
            <div className="text-xs font-semibold text-slate-700 mb-1">Direct Connections:</div>
            <div className="space-y-1">
              {metroConnections
                .filter(conn => conn.from === hoveredStation || conn.to === hoveredStation)
                .map((conn, idx) => {
                  const otherStation = conn.from === hoveredStation ? conn.to : conn.from;
                  return (
                    <div key={idx} className="text-xs text-slate-600 flex justify-between">
                      <span>{metroStations[otherStation].name}</span>
                      <span className="text-blue-600 font-medium">{conn.distance}km • ₹{conn.fare}</span>
                    </div>
                  );
                })}
            </div>
          </div>
        </div>
      )}
      
      {/* Legend */}
      <div className="absolute bottom-4 right-4 bg-white rounded-lg shadow-lg p-4 border">
        <h4 className="font-semibold text-slate-800 mb-2">Route Legend</h4>
        <div className="space-y-2 text-sm">
          <div className="flex items-center gap-2">
            <div className="w-4 h-1 bg-blue-500 rounded"></div>
            <span className="text-slate-600">Fastest Route</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-1 bg-orange-500 rounded"></div>
            <span className="text-slate-600">Cheapest Route</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-1 bg-red-500 rounded"></div>
            <span className="text-slate-600">Common Path</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-slate-400 rounded-full"></div>
            <span className="text-slate-600">Distance Labels</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MetroMap;