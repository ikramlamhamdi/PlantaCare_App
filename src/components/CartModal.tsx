import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react';
import { useCart } from '../contexts/CartContext';
import { useToast } from '../contexts/ToastContext';
export function CartModal() {
  const {
    isCartOpen,
    setIsCartOpen,
    items,
    updateQuantity,
    totalPrice,
    clearCart
  } = useCart();
  const { showToast } = useToast();
  const handleCheckout = () => {
    if (items.length === 0) return;
    clearCart();
    setIsCartOpen(false);
    showToast('Checkout successful! Thank you for your order.', 'success');
  };
  return (
    <AnimatePresence>
      {isCartOpen &&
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
          onClick={() => setIsCartOpen(false)}
          className="fixed inset-0 bg-black/40 z-50" />
        
          <motion.div
          initial={{
            x: '100%'
          }}
          animate={{
            x: 0
          }}
          exit={{
            x: '100%'
          }}
          transition={{
            type: 'spring',
            damping: 25,
            stiffness: 200
          }}
          className="fixed top-0 right-0 bottom-0 w-full max-w-md bg-white z-50 shadow-2xl flex flex-col">
          
            <div className="flex items-center justify-between p-6 border-b border-gray-100">
              <div className="flex items-center gap-2">
                <ShoppingBag className="w-6 h-6 text-primary" />
                <h2 className="text-xl font-bold text-gray-800">Your Cart</h2>
              </div>
              <button
              onClick={() => setIsCartOpen(false)}
              className="p-2 hover:bg-gray-100 rounded-full transition-colors">
              
                <X className="w-5 h-5 text-gray-500" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6">
              {items.length === 0 ?
            <div className="h-full flex flex-col items-center justify-center text-gray-400">
                  <ShoppingBag className="w-16 h-16 mb-4 opacity-20" />
                  <p>Your cart is empty</p>
                </div> :

            <div className="space-y-4">
                  {items.map((item) =>
              <div
                key={item.product.id}
                className="flex gap-4 bg-gray-50 rounded-2xl p-3">
                
                      <div className="w-20 h-20 rounded-xl overflow-hidden bg-white shrink-0">
                        <img
                    src={item.product.image}
                    alt={item.product.name}
                    className="w-full h-full object-cover" />
                  
                      </div>
                      <div className="flex-1 flex flex-col justify-between">
                        <div>
                          <h3 className="font-semibold text-gray-800 line-clamp-1">
                            {item.product.name}
                          </h3>
                          <p className="text-primary font-bold">
                            ${item.product.price.toFixed(2)}
                          </p>
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2 bg-white rounded-lg p-1">
                            <button
                        onClick={() =>
                        updateQuantity(item.product.id, -1)
                        }
                        className="p-1 hover:bg-gray-100 rounded-md transition-colors text-gray-600"
                        aria-label="Decrease quantity">
                        
                              {item.quantity === 1 ?
                        <Trash2 className="w-4 h-4 text-red-500" /> :

                        <Minus className="w-4 h-4" />
                        }
                            </button>
                            <span className="w-6 text-center text-sm font-medium">
                              {item.quantity}
                            </span>
                            <button
                        onClick={() => updateQuantity(item.product.id, 1)}
                        className="p-1 hover:bg-gray-100 rounded-md transition-colors text-gray-600"
                        aria-label="Increase quantity">
                        
                              <Plus className="w-4 h-4" />
                            </button>
                          </div>
                          <p className="font-semibold text-gray-800">
                            ${(item.product.price * item.quantity).toFixed(2)}
                          </p>
                        </div>
                      </div>
                    </div>
              )}
                </div>
            }
            </div>

            <div className="p-6 border-t border-gray-100 bg-gray-50">
              <div className="flex items-center justify-between mb-4">
                <span className="text-gray-600 font-medium">Total</span>
                <span className="text-2xl font-bold text-primary-dark">
                  ${totalPrice.toFixed(2)}
                </span>
              </div>
              <button
              onClick={handleCheckout}
              disabled={items.length === 0}
              className="w-full bg-primary hover:bg-primary-dark disabled:bg-gray-300 text-white py-4 rounded-2xl font-semibold text-lg transition-colors shadow-lg">
              
                Checkout
              </button>
            </div>
          </motion.div>
        </>
      }
    </AnimatePresence>);

}