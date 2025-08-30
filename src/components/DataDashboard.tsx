import React, { useState, useEffect } from 'react';
import { TrendingUp, Thermometer, Droplets, Wind, Wifi } from 'lucide-react';

interface SensorData {
  timestamp: string;
  temperature: number;
  humidity: number;
  airQuality: number;
}

const DataDashboard: React.FC = () => {
  const [sensorData, setSensorData] = useState<SensorData[]>([]);
  const [currentData, setCurrentData] = useState<SensorData | null>(null);
  const [isConnected, setIsConnected] = useState(true);

  // Generate realistic sensor data
  const generateSensorData = (): SensorData => {
    const now = new Date();
    const baseTemp = 22;
    const baseHumidity = 60;
    const baseAirQuality = 85;

    return {
      timestamp: now.toLocaleTimeString(),
      temperature: baseTemp + (Math.random() - 0.5) * 6,
      humidity: baseHumidity + (Math.random() - 0.5) * 20,
      airQuality: baseAirQuality + (Math.random() - 0.5) * 30
    };
  };

  useEffect(() => {
    // Initialize with some data
    const initialData = Array.from({ length: 10 }, (_, i) => {
      const timestamp = new Date(Date.now() - (9 - i) * 5000);
      return {
        timestamp: timestamp.toLocaleTimeString(),
        temperature: 22 + (Math.random() - 0.5) * 6,
        humidity: 60 + (Math.random() - 0.5) * 20,
        airQuality: 85 + (Math.random() - 0.5) * 30
      };
    });
    setSensorData(initialData);
    setCurrentData(initialData[initialData.length - 1]);

    // Update data every 5 seconds
    const interval = setInterval(() => {
      const newData = generateSensorData();
      setCurrentData(newData);
      setSensorData(prev => [...prev.slice(-9), newData]);
      
      // Simulate occasional disconnections
      setIsConnected(Math.random() > 0.1);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const createChart = (data: number[], color: string, max: number) => {
    const normalizedData = data.map(value => (value / max) * 100);
    const points = normalizedData.map((value, index) => 
      `${(index / (normalizedData.length - 1)) * 100},${100 - value}`
    ).join(' ');

    return (
      <svg className="w-full h-24" viewBox="0 0 100 100" preserveAspectRatio="none">
        <polyline
          fill="none"
          stroke={color}
          strokeWidth="2"
          points={points}
          className="animate-drawLine"
        />
        <defs>
          <linearGradient id={`gradient-${color}`} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor={color} stopOpacity="0.3" />
            <stop offset="100%" stopColor={color} stopOpacity="0" />
          </linearGradient>
        </defs>
        <polygon
          fill={`url(#gradient-${color})`}
          points={`0,100 ${points} 100,100`}
        />
      </svg>
    );
  };

  if (!currentData) return null;

  return (
    <section id="dashboard" className="py-20 bg-white dark:bg-gray-800 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Live <span className="text-green-700 dark:text-green-400">Data Dashboard</span>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Real-time sensor readings from connected IoT devices
          </p>
          
          <div className="flex items-center justify-center mt-4">
            <div className={`flex items-center space-x-2 px-4 py-2 rounded-full ${
              isConnected ? 'bg-green-100 dark:bg-green-900/20 text-green-700 dark:text-green-400' : 'bg-red-100 dark:bg-red-900/20 text-red-700 dark:text-red-400'
            }`}>
              <div className={`w-2 h-2 rounded-full ${isConnected ? 'bg-green-500' : 'bg-red-500'} animate-pulse`}></div>
              <Wifi className="h-4 w-4" />
              <span className="text-sm font-medium">
                {isConnected ? 'Connected' : 'Reconnecting...'}
              </span>
            </div>
          </div>
        </div>

        {/* Current Readings */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          <div className="bg-gradient-to-br from-orange-100 to-red-100 dark:from-orange-900/20 dark:to-red-900/20 rounded-xl p-6 shadow-lg">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className="p-3 bg-orange-200 dark:bg-orange-800 rounded-full">
                  <Thermometer className="h-6 w-6 text-orange-700 dark:text-orange-400" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white">Temperature</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-300">Current reading</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-3xl font-bold text-orange-700 dark:text-orange-400">
                  {currentData.temperature.toFixed(1)}°C
                </p>
              </div>
            </div>
            {createChart(sensorData.map(d => d.temperature), '#ea580c', 40)}
          </div>

          <div className="bg-gradient-to-br from-blue-100 to-cyan-100 dark:from-blue-900/20 dark:to-cyan-900/20 rounded-xl p-6 shadow-lg">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className="p-3 bg-blue-200 dark:bg-blue-800 rounded-full">
                  <Droplets className="h-6 w-6 text-blue-700 dark:text-blue-400" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white">Humidity</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-300">Current reading</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-3xl font-bold text-blue-700 dark:text-blue-400">
                  {currentData.humidity.toFixed(1)}%
                </p>
              </div>
            </div>
            {createChart(sensorData.map(d => d.humidity), '#0284c7', 100)}
          </div>

          <div className="bg-gradient-to-br from-green-100 to-emerald-100 dark:from-green-900/20 dark:to-emerald-900/20 rounded-xl p-6 shadow-lg">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className="p-3 bg-green-200 dark:bg-green-800 rounded-full">
                  <Wind className="h-6 w-6 text-green-700 dark:text-green-400" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white">Air Quality</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-300">AQI Index</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-3xl font-bold text-green-700 dark:text-green-400">
                  {Math.round(currentData.airQuality)}
                </p>
              </div>
            </div>
            {createChart(sensorData.map(d => d.airQuality), '#16a34a', 150)}
          </div>
        </div>

        {/* Detailed Charts */}
        <div className="bg-white dark:bg-gray-700 rounded-xl shadow-lg p-8">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white">Sensor Trends</h3>
            <div className="flex space-x-2">
              <button className="bg-amber-600 hover:bg-amber-700 text-white px-4 py-2 rounded-lg transition-colors duration-200">
                Export CSV
              </button>
              <button className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg transition-colors duration-200">
                <TrendingUp className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Chart Container */}
          <div className="h-64 bg-gray-50 dark:bg-gray-600 rounded-lg flex items-center justify-center mb-6">
            <div className="relative w-full h-full p-4">
              {/* Temperature Chart */}
              <svg className="absolute inset-4 w-auto h-auto" viewBox="0 0 100 50">
                {sensorData.map((data, index) => {
                  if (index === 0) return null;
                  const prevData = sensorData[index - 1];
                  const x1 = ((index - 1) / (sensorData.length - 1)) * 100;
                  const y1 = 50 - ((prevData.temperature - 15) / 20) * 50;
                  const x2 = (index / (sensorData.length - 1)) * 100;
                  const y2 = 50 - ((data.temperature - 15) / 20) * 50;
                  
                  return (
                    <line
                      key={index}
                      x1={x1}
                      y1={y1}
                      x2={x2}
                      y2={y2}
                      stroke="#ea580c"
                      strokeWidth="1.5"
                      className="animate-drawLine"
                    />
                  );
                })}
              </svg>
              
              {/* Chart Labels */}
              <div className="absolute bottom-2 left-4 text-xs text-gray-500 dark:text-gray-400">
                Temperature (°C)
              </div>
            </div>
          </div>

          {/* Data Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-200 dark:border-gray-600">
                  <th className="text-left py-2 text-gray-900 dark:text-white">Time</th>
                  <th className="text-left py-2 text-gray-900 dark:text-white">Temperature</th>
                  <th className="text-left py-2 text-gray-900 dark:text-white">Humidity</th>
                  <th className="text-left py-2 text-gray-900 dark:text-white">Air Quality</th>
                </tr>
              </thead>
              <tbody>
                {sensorData.slice(-5).reverse().map((data, index) => (
                  <tr key={index} className="border-b border-gray-100 dark:border-gray-600">
                    <td className="py-2 text-gray-600 dark:text-gray-300">{data.timestamp}</td>
                    <td className="py-2 text-orange-600 dark:text-orange-400 font-medium">
                      {data.temperature.toFixed(1)}°C
                    </td>
                    <td className="py-2 text-blue-600 dark:text-blue-400 font-medium">
                      {data.humidity.toFixed(1)}%
                    </td>
                    <td className="py-2 text-green-600 dark:text-green-400 font-medium">
                      {Math.round(data.airQuality)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DataDashboard;