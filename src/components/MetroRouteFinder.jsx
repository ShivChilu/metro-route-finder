import React, { useState, useEffect } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { MapPin, Navigation2, Zap, Clock, IndianRupee } from 'lucide-react';
import MetroMap from './MetroMap';
import RouteComparison from './RouteComparison';
import { metroStations, buildGraph } from '../data/mockData';
import { findBothRoutes } from '../utils/dijkstra';

const MetroRouteFinder = () => {
  const [selectedSource, setSelectedSource] = useState('');
  const [selectedDestination, setSelectedDestination] = useState('');
  const [routes, setRoutes] = useState(null);
  const [isAnimating, setIsAnimating] = useState(false);
  const [graph] = useState(() => buildGraph());

  const stationOptions = Object.entries(metroStations).map(([id, station]) => ({
    value: id,
    label: `${station.name} (${id})`
  }));

  const handleFindRoute = () => {
    if (!selectedSource || !selectedDestination) {
      alert('Please select both source and destination stations');
      return;
    }

    if (selectedSource === selectedDestination) {
      alert('Source and destination cannot be the same');
      return;
    }

    setIsAnimating(true);
    const foundRoutes = findBothRoutes(graph, selectedSource, selectedDestination);
    setRoutes(foundRoutes);
    
    // Stop animation after both routes are shown
    setTimeout(() => setIsAnimating(false), 3000);
  };

  const handleStationSelect = (stationId) => {
    if (!selectedSource) {
      setSelectedSource(stationId);
    } else if (!selectedDestination && stationId !== selectedSource) {
      setSelectedDestination(stationId);
    } else {
      // Reset and set new source
      setSelectedSource(stationId);
      setSelectedDestination('');
      setRoutes(null);
    }
  };

  const handleNewSearch = () => {
    setSelectedSource('');
    setSelectedDestination('');
    setRoutes(null);
    setIsAnimating(false);
  };

  const handleSwapStations = () => {
    const temp = selectedSource;
    setSelectedSource(selectedDestination);
    setSelectedDestination(temp);
  };

  // Auto-find route when both stations are selected
  useEffect(() => {
    if (selectedSource && selectedDestination && selectedSource !== selectedDestination) {
      setTimeout(() => handleFindRoute(), 500);
    }
  }, [selectedSource, selectedDestination]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-blue-50 to-indigo-100">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-center gap-3">
            <Navigation2 className="h-8 w-8 text-blue-600" />
            <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              Metro Route Finder
            </h1>
          </div>
          <p className="text-center text-slate-600 mt-2">
            Find optimal metro routes using Dijkstra's algorithm • 15 Station Network
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-6">
        {/* Main Content - Split Layout */}
        <div className="grid lg:grid-cols-5 gap-6 h-[calc(100vh-200px)]">
          
          {/* Left Side - Dashboard */}
          <div className="lg:col-span-2 space-y-6 overflow-y-auto">
            
            {/* Route Selection Dashboard */}
            <Card className="p-6 shadow-lg sticky top-0 bg-white/95 backdrop-blur-sm">
              <h2 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
                <MapPin className="h-5 w-5 text-blue-600" />
                Journey Planner
              </h2>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    From Station
                  </label>
                  <Select value={selectedSource} onValueChange={setSelectedSource}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select source station" />
                    </SelectTrigger>
                    <SelectContent>
                      {stationOptions.map(option => (
                        <SelectItem key={option.value} value={option.value}>
                          {option.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="flex justify-center">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handleSwapStations}
                    disabled={!selectedSource || !selectedDestination}
                    className="text-xs"
                  >
                    ⇅ Swap
                  </Button>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    To Station
                  </label>
                  <Select value={selectedDestination} onValueChange={setSelectedDestination}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select destination station" />
                    </SelectTrigger>
                    <SelectContent>
                      {stationOptions
                        .filter(option => option.value !== selectedSource)
                        .map(option => (
                          <SelectItem key={option.value} value={option.value}>
                            {option.label}
                          </SelectItem>
                        ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="flex gap-2">
                  <Button
                    onClick={handleFindRoute}
                    disabled={!selectedSource || !selectedDestination || selectedSource === selectedDestination}
                    className="flex-1 flex items-center gap-2 bg-blue-600 hover:bg-blue-700"
                    size="sm"
                  >
                    <Zap className="h-4 w-4" />
                    Find Routes
                  </Button>
                  
                  <Button
                    onClick={handleNewSearch}
                    variant="outline"
                    size="sm"
                  >
                    Clear
                  </Button>
                </div>

                {/* Status Indicator */}
                <div className="text-center text-sm">
                  {!selectedSource && (
                    <div className="text-slate-500 bg-slate-50 rounded p-2">
                      👆 Select source station
                    </div>
                  )}
                  {selectedSource && !selectedDestination && (
                    <div className="text-blue-600 bg-blue-50 rounded p-2">
                      👆 Select destination station
                    </div>
                  )}
                  {selectedSource && selectedDestination && (
                    <div className="text-green-600 bg-green-50 rounded p-2 flex items-center justify-center gap-2">
                      ✅ Ready to find optimal routes
                    </div>
                  )}
                </div>
              </div>
            </Card>

            {/* Quick Stats */}
            {selectedSource && selectedDestination && (
              <Card className="p-4">
                <h3 className="font-semibold text-slate-800 mb-3">Journey Summary</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-slate-600">From:</span>
                    <span className="font-medium">{metroStations[selectedSource]?.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600">To:</span>
                    <span className="font-medium">{metroStations[selectedDestination]?.name}</span>
                  </div>
                  {routes && (
                    <>
                      <div className="flex justify-between pt-2 border-t">
                        <span className="text-slate-600">Fastest:</span>
                        <span className="font-medium text-blue-600">
                          {routes.fastest.totalTime}min • ₹{routes.fastest.totalFare}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-600">Cheapest:</span>
                        <span className="font-medium text-orange-600">
                          {routes.cheapest.totalTime}min • ₹{routes.cheapest.totalFare}
                        </span>
                      </div>
                    </>
                  )}
                </div>
              </Card>
            )}

            {/* Route Results */}
            {routes && (
              <div className="space-y-4">
                <RouteComparison routes={routes} onNewSearch={handleNewSearch} />
              </div>
            )}

            {/* Algorithm Info */}
            <Card className="p-4 bg-gradient-to-r from-indigo-50 to-blue-50 border-indigo-200">
              <div className="flex items-center gap-3 mb-3">
                <div className="p-2 bg-indigo-100 rounded-lg">
                  <Zap className="h-5 w-5 text-indigo-600" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-800">Dijkstra's Algorithm</h3>
                  <p className="text-xs text-slate-600">
                    Optimal pathfinding in weighted graphs
                  </p>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="bg-white p-3 rounded-lg">
                  <div className="font-semibold text-slate-700">Time Complexity</div>
                  <div className="text-slate-600">O((V + E) log V)</div>
                </div>
                <div className="bg-white p-3 rounded-lg">
                  <div className="font-semibold text-slate-700">Implementation</div>
                  <div className="text-slate-600">Priority Queue</div>
                </div>
              </div>
            </Card>

            {/* Network Stats */}
            <Card className="p-4">
              <h3 className="font-semibold text-slate-800 mb-3">Network Statistics</h3>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-600">15</div>
                  <div className="text-slate-600">Stations</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-600">21</div>
                  <div className="text-slate-600">Connections</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-orange-600">126</div>  
                  <div className="text-slate-600">Total Minutes</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-purple-600">208</div>
                  <div className="text-slate-600">Total Fare</div>
                </div>
              </div>
            </Card>

          </div>

          {/* Right Side - Metro Map */}
          <div className="lg:col-span-3">
            <MetroMap
              routes={routes}
              selectedStations={[selectedSource, selectedDestination].filter(Boolean)}
              onStationSelect={handleStationSelect}
              isAnimating={isAnimating}
            />
          </div>

        </div>
      </div>
    </div>
  );
};

export default MetroRouteFinder;