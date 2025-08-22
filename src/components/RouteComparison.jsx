import React from 'react';
import { Card } from './ui/card';
import { Clock, MapPin, IndianRupee, Navigation } from 'lucide-react';

const RouteComparison = ({ routes, onNewSearch }) => {
  if (!routes || (!routes.fastest.isValid && !routes.cheapest.isValid)) {
    return (
      <div className="text-center py-8">
        <Navigation className="mx-auto h-12 w-12 text-slate-400 mb-4" />
        <h3 className="text-lg font-semibold text-slate-600 mb-2">
          No Route Found
        </h3>
        <p className="text-slate-500">
          Please select source and destination stations to find routes.
        </p>
      </div>
    );
  }

  const RouteCard = ({ route, title, color, icon: Icon }) => (
    <Card className={`p-6 border-l-4 border-l-${color}-500 hover:shadow-lg transition-all duration-300`}>
      <div className="flex items-center gap-3 mb-4">
        <Icon className={`h-6 w-6 text-${color}-500`} />
        <h3 className="text-lg font-bold text-slate-800">{title}</h3>
      </div>
      
      {route.isValid ? (
        <div className="space-y-4">
          {/* Route path */}
          <div>
            <h4 className="text-sm font-semibold text-slate-600 mb-2">Route Path</h4>
            <div className="flex flex-wrap gap-2">
              {route.path.map((station, index) => (
                <div key={index} className="flex items-center">
                  <span className={`px-3 py-1 rounded-full text-sm font-medium bg-${color}-100 text-${color}-800`}>
                    {station}
                  </span>
                  {index < route.path.length - 1 && (
                    <span className="mx-2 text-slate-400">→</span>
                  )}
                </div>
              ))}
            </div>
          </div>
          
          {/* Route metrics */}
          <div className="grid grid-cols-3 gap-4">
            <div className="text-center p-3 bg-slate-50 rounded-lg">
              <Clock className="h-5 w-5 mx-auto mb-2 text-slate-600" />
              <div className="text-xl font-bold text-slate-800">{route.totalTime}</div>
              <div className="text-xs text-slate-500">minutes</div>
            </div>
            
            <div className="text-center p-3 bg-slate-50 rounded-lg">
              <MapPin className="h-5 w-5 mx-auto mb-2 text-slate-600" />
              <div className="text-xl font-bold text-slate-800">{route.totalDistance}</div>
              <div className="text-xs text-slate-500">km</div>
            </div>
            
            <div className="text-center p-3 bg-slate-50 rounded-lg">
              <IndianRupee className="h-5 w-5 mx-auto mb-2 text-slate-600" />
              <div className="text-xl font-bold text-slate-800">₹{route.totalFare}</div>
              <div className="text-xs text-slate-500">fare</div>
            </div>
          </div>
          
          {/* Stations count */}
          <div className="text-sm text-slate-600">
            <span className="font-medium">{route.path.length}</span> stations • 
            <span className="font-medium"> {route.path.length - 1}</span> connections
          </div>
        </div>
      ) : (
        <div className="text-center py-6">
          <p className="text-slate-500">No valid route found</p>
        </div>
      )}
    </Card>
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-slate-800">Route Comparison</h2>
        <button
          onClick={onNewSearch}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200 text-sm font-medium"
        >
          New Search
        </button>
      </div>
      
      <div className="grid md:grid-cols-2 gap-6">
        <RouteCard
          route={routes.fastest}
          title="Fastest Route"
          color="blue"
          icon={Clock}
        />
        
        <RouteCard
          route={routes.cheapest}
          title="Cheapest Route"
          color="orange"
          icon={IndianRupee}
        />
      </div>
      
      {/* Comparison summary */}
      {routes.fastest.isValid && routes.cheapest.isValid && (
        <Card className="p-6 bg-gradient-to-r from-blue-50 to-orange-50">
          <h3 className="text-lg font-bold text-slate-800 mb-4">Quick Comparison</h3>
          <div className="grid grid-cols-3 gap-4 text-sm">
            <div>
              <div className="font-semibold text-slate-600">Time Difference</div>
              <div className="text-slate-800">
                {Math.abs(routes.fastest.totalTime - routes.cheapest.totalTime)} minutes
              </div>
            </div>
            <div>
              <div className="font-semibold text-slate-600">Distance Difference</div>
              <div className="text-slate-800">
                {Math.abs(routes.fastest.totalDistance - routes.cheapest.totalDistance)} km
              </div>
            </div>
            <div>
              <div className="font-semibold text-slate-600">Fare Difference</div>
              <div className="text-slate-800">
                ₹{Math.abs(routes.fastest.totalFare - routes.cheapest.totalFare)}
              </div>
            </div>
          </div>
        </Card>
      )}
    </div>
  );
};

export default RouteComparison;