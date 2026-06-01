import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Leaf, Plus } from 'lucide-react';
import { Plant } from '../types';
interface AddPlantModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (plant: Plant) => void;
}
export function AddPlantModal({ isOpen, onClose, onAdd }: AddPlantModalProps) {
  const [name, setName] = useState('');
  const [status, setStatus] = useState<Plant['status']>('Healthy');
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    const newPlant: Plant = {
      id: Math.random().toString(36).substring(2, 9),
      name: name.trim(),
      status,
      image:
      'https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?auto=format&fit=crop&q=80&w=400',
      scientificName: 'Unknown species',
      watering: 'Water regularly',
      sunlight: 'Moderate light',
      temperature: 'Room temperature',
      notes: 'Newly added plant.'
    };
    onAdd(newPlant);
    setName('');
    setStatus('Healthy');
    onClose();
  };
  const statusOptions: Plant['status'][] = ['Healthy', 'Needs Water', 'Growing'];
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
          className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[92%] max-w-md bg-white rounded-3xl shadow-2xl z-50 overflow-hidden">
          
            <div className="flex items-center justify-between p-4 border-b border-gray-100">
              <h3 className="text-lg font-bold text-gray-800">Add New Plant</h3>
              <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-full transition-colors">
              
                <X className="w-5 h-5 text-gray-600" />
              </button>
            </div>
            <form onSubmit={handleSubmit} className="p-5 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Plant Name
                </label>
                <div className="relative">
                  <Leaf className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Ficus, Monstera..."
                  className="w-full pl-12 pr-4 py-3 bg-gray-50 rounded-xl border border-gray-200 focus:outline-none focus:border-primary focus:bg-white transition-colors text-sm"
                  required />
                
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Current Status
                </label>
                <div className="flex flex-wrap gap-2">
                  {statusOptions.map((s) =>
                <button
                  key={s}
                  type="button"
                  onClick={() => setStatus(s)}
                  className={`py-2 px-4 rounded-xl text-sm font-medium border transition-colors ${status === s ? 'bg-primary text-white border-primary' : 'bg-gray-50 text-gray-700 border-gray-200 hover:border-primary'}`}>
                  
                      {s}
                    </button>
                )}
                </div>
              </div>
              <button
              type="submit"
              disabled={!name.trim()}
              className="w-full flex items-center justify-center gap-2 bg-primary hover:bg-primary-dark disabled:bg-gray-300 text-white py-3 rounded-xl font-semibold transition-colors">
              
                <Plus className="w-5 h-5" />
                Add Plant
              </button>
            </form>
          </motion.div>
        </>
      }
    </AnimatePresence>);

}