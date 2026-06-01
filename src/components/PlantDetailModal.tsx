import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Droplets, Sun, Thermometer, Info } from 'lucide-react';
import { Plant } from '../types';
interface PlantDetailModalProps {
  plant: Plant | null;
  isOpen: boolean;
  onClose: () => void;
}
export function PlantDetailModal({
  plant,
  isOpen,
  onClose
}: PlantDetailModalProps) {
  if (!plant) return null;
  const getStatusColor = () => {
    switch (plant.status) {
      case 'Needs Water':
        return 'bg-blue-50 text-blue-700';
      case 'Growing':
        return 'bg-yellow-50 text-yellow-700';
      case 'Healthy':
        return 'bg-green-50 text-green-700';
    }
  };
  return (
    <AnimatePresence>
      {isOpen &&
      <>
          <motion.div
          initial={{
            opacity: 0
          }}
          animate={{
            opacity: 1
          }}
          exit={{
            opacity: 0
          }}
          onClick={onClose}
          className="fixed inset-0 bg-black/50 z-50" />
        
          <motion.div
          initial={{
            opacity: 0,
            scale: 0.9,
            y: 20
          }}
          animate={{
            opacity: 1,
            scale: 1,
            y: 0
          }}
          exit={{
            opacity: 0,
            scale: 0.9,
            y: 20
          }}
          className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[92%] max-w-lg max-h-[90vh] overflow-y-auto bg-white rounded-3xl shadow-2xl z-50">
          
            <div className="relative h-48">
              <img
              src={plant.image}
              alt={plant.name}
              className="w-full h-full object-cover" />
            
              <button
              onClick={onClose}
              className="absolute top-3 right-3 p-2 bg-white/90 hover:bg-white rounded-full transition-colors">
              
                <X className="w-5 h-5 text-gray-700" />
              </button>
            </div>

            <div className="p-6">
              <div className="flex items-start justify-between mb-1">
                <h2 className="text-2xl font-bold text-primary-dark">
                  {plant.name}
                </h2>
                <span
                className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor()}`}>
                
                  {plant.status}
                </span>
              </div>
              {plant.scientificName &&
            <p className="text-sm text-gray-500 italic mb-5">
                  {plant.scientificName}
                </p>
            }

              <div className="space-y-3">
                {plant.watering &&
              <div className="flex items-start gap-3 bg-blue-50 p-3 rounded-xl">
                    <Droplets className="w-5 h-5 text-blue-500 mt-0.5 shrink-0" />
                    <div>
                      <p className="text-sm font-medium text-gray-800">
                        Watering
                      </p>
                      <p className="text-xs text-gray-600">{plant.watering}</p>
                    </div>
                  </div>
              }

                {plant.sunlight &&
              <div className="flex items-start gap-3 bg-yellow-50 p-3 rounded-xl">
                    <Sun className="w-5 h-5 text-yellow-500 mt-0.5 shrink-0" />
                    <div>
                      <p className="text-sm font-medium text-gray-800">
                        Sunlight
                      </p>
                      <p className="text-xs text-gray-600">{plant.sunlight}</p>
                    </div>
                  </div>
              }

                {plant.temperature &&
              <div className="flex items-start gap-3 bg-orange-50 p-3 rounded-xl">
                    <Thermometer className="w-5 h-5 text-orange-500 mt-0.5 shrink-0" />
                    <div>
                      <p className="text-sm font-medium text-gray-800">
                        Temperature
                      </p>
                      <p className="text-xs text-gray-600">
                        {plant.temperature}
                      </p>
                    </div>
                  </div>
              }

                {plant.notes &&
              <div className="flex items-start gap-3 bg-green-50 p-3 rounded-xl">
                    <Info className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                    <div>
                      <p className="text-sm font-medium text-gray-800">Notes</p>
                      <p className="text-xs text-gray-600">{plant.notes}</p>
                    </div>
                  </div>
              }
              </div>
            </div>
          </motion.div>
        </>
      }
    </AnimatePresence>);

}