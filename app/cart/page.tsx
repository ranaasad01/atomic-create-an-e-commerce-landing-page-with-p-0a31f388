"use client";

import { useCartStore } from "@/lib/cart-store";
import Link from "next/link";
import { Trash2, Plus, Minus, ShoppingCart, ArrowLeft, ArrowRight } from 'lucide-react';

export default function CartPage() {
  const { items, removeItem, updateQuantity, totalPrice, clearCart } = useCartStore();
  const total = totalPrice();
  const shipping = total > 50 ? 0 : 5.99;
  const tax = total * 0.08;
  const orderTotal = total + shipping + tax;

  if (items.length === 0) {
    return (
      <main className="min-h-screen bg-slate-50 flex flex-col items-center justify-center px-4">
        <div className="text-center max-w-md">
          <div className="w-24 h-24 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <ShoppingCart className="w-10 h-10 text-indigo-400" />
          </div>
          <h1 className="text-2xl font-bold text-slate-900 mb-3">Your cart is empty</h1>
          <p className="text-slate-500 mb-8">
            Looks like you haven&apos;t added anything yet. Explore our products and find something you love!
          </p>
          <Link
            href="/"
            className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-8 py-3.5 rounded-full transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Continue Shopping
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-extrabold text-slate-900">Shopping Cart</h1>
            <p className="text-slate-500 mt-1">{items.length} item{items.length !== 1 ? "s" : ""} in your cart</p>
          </div>
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-indigo-600 hover:text-indigo-800 text-sm font-medium transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Continue Shopping
          </Link>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {items.map(({ product, quantity }) => (
              <div
                key={product.id}
                className="bg-white rounded-2xl border border-slate-100 shadow-sm p-4 flex gap-4 items-start"
              >
                {/* Image */}
                <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-xl overflow-hidden bg-slate-50 flex-shrink-0">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Details */}
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-medium text-indigo-600 uppercase tracking-wide mb-0.5">
                    {product.category}
                  </p>
                  <h3 className="text-sm font-semibold text-slate-900 leading-snug mb-1 line-clamp-2">
                    {product.name}
                  </h3>
                  <p className="text-xs text-slate-400 mb-3 line-clamp-1">{product.description}</p>

                  <div className="flex items-center justify-between flex-wrap gap-3">
                    {/* Quantity controls */}
                    <div className="flex items-center gap-2 bg-slate-100 rounded-full px-1 py-1">
                      <button
                        onClick={() => updateQuantity(product.id, quantity - 1)}
                        className="w-7 h-7 rounded-full bg-white shadow-sm flex items-center justify-center hover:bg-slate-50 transition-colors"
                        aria-label="Decrease quantity"
                      >
                        <Minus className="w-3.5 h-3.5 text-slate-600" />
                      </button>
                      <span className="text-sm font-semibold text-slate-900 w-6 text-center">
                        {quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(product.id, quantity + 1)}
                        className="w-7 h-7 rounded-full bg-white shadow-sm flex items-center justify-center hover:bg-slate-50 transition-colors"
                        aria-label="Increase quantity"
                      >
                        <Plus className="w-3.5 h-3.5 text-slate-600" />
                      </button>
                    </div>

                    {/* Price + Remove */}
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <p className="text-base font-bold text-slate-900">
                          ${(product.price * quantity).toFixed(2)}
                        </p>
                        {quantity > 1 && (
                          <p className="text-xs text-slate-400">${product.price.toFixed(2)} each</p>
                        )}
                      </div>
                      <button
                        onClick={() => removeItem(product.id)}
                        className="w-8 h-8 rounded-full bg-red-50 hover:bg-red-100 flex items-center justify-center text-red-400 hover:text-red-600 transition-colors"
                        aria-label="Remove item"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}

            {/* Clear cart */}
            <div className="flex justify-end pt-2">
              <button
                onClick={clearCart}
                className="text-sm text-slate-400 hover:text-red-500 transition-colors flex items-center gap-1.5"
              >
                <Trash2 className="w-4 h-4" />
                Clear all items
              </button>
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 sticky top-24">
              <h2 className="text-lg font-bold text-slate-900 mb-6">Order Summary</h2>

              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-sm">
                  <span className="text-slate-500">Subtotal</span>
                  <span className="font-medium text-slate-900">${total.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-500">Shipping</span>
                  <span className="font-medium text-slate-900">
                    {shipping === 0 ? (
                      <span className="text-emerald-600 font-semibold">Free</span>
                    ) : (
                      "$" + shipping.toFixed(2)
                    )}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-500">Tax (8%)</span>
                  <span className="font-medium text-slate-900">${tax.toFixed(2)}</span>
                </div>
                {shipping > 0 && (
                  <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 text-xs text-amber-700">
                    Add <span className="font-bold">${(50 - total).toFixed(2)}</span> more to get free shipping!
                  </div>
                )}
                <div className="border-t border-slate-100 pt-3 flex justify-between">
                  <span className="font-bold text-slate-900">Total</span>
                  <span className="font-bold text-xl text-slate-900">${orderTotal.toFixed(2)}</span>
                </div>
              </div>

              <button className="w-full flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-4 rounded-xl transition-colors hover:shadow-lg hover:shadow-indigo-200 mb-3">
                Checkout
                <ArrowRight className="w-4 h-4" />
              </button>

              <p className="text-center text-xs text-slate-400">
                Secure checkout &bull; 30-day returns &bull; Free exchanges
              </p>

              {/* Trust badges */}
              <div className="mt-6 pt-6 border-t border-slate-100 grid grid-cols-3 gap-3 text-center">
                {[
                  { icon: "&#128274;", label: "Secure" },
                  { icon: "&#128666;", label: "Fast Ship" },
                  { icon: "&#10003;", label: "Easy Returns" },
                ].map((badge) => (
                  <div key={badge.label} className="flex flex-col items-center gap-1">
                    <span className="text-xl">{badge.icon}</span>
                    <span className="text-xs text-slate-500 font-medium">{badge.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
