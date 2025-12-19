
import React from 'react';
import { Product } from '../types';
import { Icons } from '../constants';

interface SidebarProps {
  cart: Product[];
  removeFromCart: (id: string) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ cart, removeFromCart }) => {
  const totalPrice = cart.reduce((acc, curr) => {
    const price = parseFloat(curr.price.replace(/[^0-9.]/g, '')) || 0;
    return acc + price;
  }, 0);

  return (
    <div className="w-80 h-full glass border-l border-zinc-800 flex flex-col hidden lg:flex">
      <div className="p-6 border-b border-zinc-800">
        <div className="flex items-center gap-2 mb-2">
          <Icons.Cart />
          <h2 className="text-xl font-outfit font-bold">Your AuraCart</h2>
        </div>
        <p className="text-zinc-400 text-sm">Review your selected items</p>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {cart.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-center opacity-50 space-y-2">
            <Icons.Cart />
            <p className="text-sm">Your cart is empty</p>
          </div>
        ) : (
          cart.map((item) => (
            <div key={item.id} className="group relative glass p-3 rounded-xl border border-zinc-800 hover:border-zinc-700 transition-all">
              <button 
                onClick={() => removeFromCart(item.id)}
                className="absolute -top-2 -right-2 bg-red-500/80 hover:bg-red-500 text-white p-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity z-10"
              >
                <Icons.Plus />
              </button>
              <div className="flex gap-3">
                <img src={item.image} alt={item.name} className="w-16 h-16 rounded-lg object-cover bg-zinc-900" />
                <div className="flex-1 min-w-0">
                  <h3 className="text-sm font-semibold truncate">{item.name}</h3>
                  <p className="text-xs text-zinc-400 truncate">{item.price}</p>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      <div className="p-6 border-t border-zinc-800 bg-zinc-900/50">
        <div className="flex justify-between items-center mb-4">
          <span className="text-zinc-400">Estimated Total</span>
          <span className="text-xl font-bold font-outfit">${totalPrice.toFixed(2)}</span>
        </div>
        <button 
          disabled={cart.length === 0}
          className="w-full py-3 aura-gradient rounded-xl font-bold hover:shadow-[0_0_20px_rgba(168,85,247,0.4)] transition-all disabled:opacity-50 disabled:grayscale"
        >
          Checkout
        </button>
      </div>
    </div>
  );
};
