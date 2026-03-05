"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Search,
  Heart,
  ShoppingCart,
  ArrowLeft,
  Calendar,
  Clock,
  Store,
  CreditCard,
} from "lucide-react";

const CheckoutPage: React.FC = () => {
  const [deliveryMethod, setDeliveryMethod] = useState<"delivery" | "store">(
    "delivery"
  );
  const [agreed, setAgreed] = useState(false);

  // Form state
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    phone: "",
    email: "",
    city: "",
    address: "",
    zipCode: "",
  });

  // Error state
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [showErrors, setShowErrors] = useState(false);

  // Handle input changes
  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    // Clear error for this field when user starts typing
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: "" }));
    }
  };

  // Validation function
  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.firstName.trim()) {
      newErrors.firstName = "First name is required";
    }

    if (!formData.lastName.trim()) {
      newErrors.lastName = "Last name is required";
    }

    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number is required";
    } else if (!/^\d{3}-\d{4}$/.test(formData.phone.trim())) {
      newErrors.phone = "Phone must be in format: 555-0115";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Invalid email format";
    }

    if (!formData.city.trim()) {
      newErrors.city = "City is required";
    }

    if (!formData.address.trim()) {
      newErrors.address = "Address is required";
    }

    if (!formData.zipCode.trim()) {
      newErrors.zipCode = "Zip code is required";
    } else if (!/^\d{5}$/.test(formData.zipCode.trim())) {
      newErrors.zipCode = "Zip code must be 5 digits";
    }

    if (!agreed) {
      newErrors.agreement = "You must accept the terms";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle checkout
  const handleCheckout = (e: React.MouseEvent) => {
    e.preventDefault();
    setShowErrors(true);

    if (validateForm()) {
      // Store data in localStorage
      const checkoutData = {
        ...formData,
        deliveryMethod,
        timestamp: new Date().toISOString(),
      };

      localStorage.setItem("checkoutData", JSON.stringify(checkoutData));
      
      window.location.href = "/success";
    }
  };


  return (
    <div className="min-h-screen bg-gray-50 text-black">
      <main className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-8">
              <Link href="/">
              <button className="p-2 cursor-pointer hover:bg-gray-200 rounded-lg transition">
                <ArrowLeft className="w-5 h-5" />
              </button>
              </Link>
              <h1 className="text-3xl font-bold">Checkout</h1>
            </div>

            <div className="bg-white rounded-2xl p-6 mb-6 shadow-sm">
              <h2 className="text-lg font-semibold mb-4">
                1. Contact information
              </h2>
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="block text-xs text-gray-500 mb-2 uppercase">
                    First Name *
                  </label>
                  <input
                    type="text"
                    placeholder="Name"
                    value={formData.firstName}
                    onChange={(e) =>
                      handleInputChange("firstName", e.target.value)
                    }
                    className={`w-full px-4 py-2.5 border rounded-lg focus:outline-none focus:border-blue-400 ${
                      showErrors && errors.firstName
                        ? "border-red-500"
                        : "border-gray-200"
                    }`}
                  />
                  {showErrors && errors.firstName && (
                    <p className="text-red-500 text-xs mt-1">
                      {errors.firstName}
                    </p>
                  )}
                </div>
                <div>
                  <label className="block text-xs text-gray-500 mb-2 uppercase">
                    Last Name *
                  </label>
                  <input
                    type="text"
                    placeholder="Name"
                    value={formData.lastName}
                    onChange={(e) =>
                      handleInputChange("lastName", e.target.value)
                    }
                    className={`w-full px-4 py-2.5 border rounded-lg focus:outline-none focus:border-blue-400 ${
                      showErrors && errors.lastName
                        ? "border-red-500"
                        : "border-gray-200"
                    }`}
                  />
                  {showErrors && errors.lastName && (
                    <p className="text-red-500 text-xs mt-1">
                      {errors.lastName}
                    </p>
                  )}
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-gray-500 mb-2 uppercase">
                    Phone *
                  </label>
                  <div className="flex gap-2">
                    <div className="flex items-center gap-2 px-3 py-2.5 border border-gray-200 rounded-lg bg-gray-50">
                      <span className="text-lg">🇺🇸</span>
                      <span className="text-sm">+380</span>
                    </div>
                    <div className="relative flex-1 w-full md:w-auto">
                      <input
                        type="text"
                        placeholder="555-0115"
                        value={formData.phone}
                        onChange={(e) =>
                          handleInputChange("phone", e.target.value)
                        }
                        className={`w-54 lg:w-60 pl-4 pr-12 py-3 border rounded-lg focus:outline-none focus:border-blue-400 ${
                          showErrors && errors.phone
                            ? "border-red-500"
                            : "border-gray-200"
                        }`}
                      />
                      
                    </div>
                  </div>
                  {showErrors && errors.phone && (
                    <p className="text-red-500 text-xs mt-1">{errors.phone}</p>
                  )}
                </div>
              </div>
              <div>
                <label className="block text-xs mt-6 text-gray-500 mb-2 uppercase">
                  E-mail *
                </label>
                <input
                  type="email"
                  placeholder="Dionysix@gmail.com"
                  value={formData.email}
                  onChange={(e) => handleInputChange("email", e.target.value)}
                  className={`w-full px-4 py-2.5 border rounded-lg focus:outline-none focus:border-blue-400 ${
                    showErrors && errors.email
                      ? "border-red-500"
                      : "border-gray-200"
                  }`}
                />
                {showErrors && errors.email && (
                  <p className="text-red-500 text-xs mt-1">{errors.email}</p>
                )}
              </div>
            </div>

            <div className="bg-white rounded-2xl p-6 mb-6 shadow-sm">
              <h2 className="text-lg font-semibold mb-4">2. Address</h2>
              <div className="flex gap-4 mb-6">
                <button
                  onClick={() => setDeliveryMethod("delivery")}
                  className={`flex items-center gap-2 px-6 py-3 rounded-xl border-2 transition ${
                    deliveryMethod === "delivery"
                      ? "border-blue-400 bg-blue-50"
                      : "border-gray-200 hover:border-gray-300"
                  }`}
                >
                  <div className="w-5 h-5 bg-blue-500 rounded-full flex items-center justify-center">
                    <CreditCard className="w-3 h-3 text-white" />
                  </div>
                  <span className="font-medium">Delivery</span>
                </button>
              </div>

              <div className="grid grid-cols-12 gap-4">
                <div className="col-span-3">
                  <label className="block text-xs text-gray-500 mb-2 uppercase">
                    City *
                  </label>
                  <input
                    type="text"
                    placeholder="New Jersey"
                    value={formData.city}
                    onChange={(e) => handleInputChange("city", e.target.value)}
                    className={`w-full px-4 py-2.5 border rounded-lg focus:outline-none focus:border-blue-400 ${
                      showErrors && errors.city
                        ? "border-red-500"
                        : "border-gray-200"
                    }`}
                  />
                  {showErrors && errors.city && (
                    <p className="text-red-500 text-xs mt-1">{errors.city}</p>
                  )}
                </div>
                <div className="col-span-6">
                  <label className="block text-xs text-gray-500 mb-2 uppercase">
                    Address *
                  </label>
                  <input
                    type="text"
                    placeholder="2464 Royal Ln. Mesa"
                    value={formData.address}
                    onChange={(e) =>
                      handleInputChange("address", e.target.value)
                    }
                    className={`w-full px-4 py-2.5 border rounded-lg focus:outline-none focus:border-blue-400 ${
                      showErrors && errors.address
                        ? "border-red-500"
                        : "border-gray-200"
                    }`}
                  />
                  {showErrors && errors.address && (
                    <p className="text-red-500 text-xs mt-1">
                      {errors.address}
                    </p>
                  )}
                </div>
                <div className="col-span-3">
                  <label className="block text-xs text-gray-500 mb-2 uppercase">
                    Zip Code *
                  </label>
                  <input
                    type="text"
                    placeholder="45463"
                    value={formData.zipCode}
                    onChange={(e) =>
                      handleInputChange("zipCode", e.target.value)
                    }
                    className={`w-full px-4 py-2.5 border rounded-lg focus:outline-none focus:border-blue-400 ${
                      showErrors && errors.zipCode
                        ? "border-red-500"
                        : "border-gray-200"
                    }`}
                  />
                  {showErrors && errors.zipCode && (
                    <p className="text-red-500 text-xs mt-1">
                      {errors.zipCode}
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl p-6 shadow-sm sticky top-8 lg:mt-16">
              <h2 className="text-lg font-semibold mb-6">Order</h2>

              <div className="relative mb-6 group perspective-1000">
                <div
                  className="bg-linear-to-br from-pink-50 to-purple-50 rounded-2xl p-8 transform transition-transform duration-300 hover:rotate-y-5"
                  style={{ transformStyle: "preserve-3d" }}
                >
                  <div
                    className="relative mb-4"
                    style={{ transform: "translateZ(40px)" }}
                  >
                    <img src="/bag.png" alt="" />
                  </div>
                </div>
              </div>

              <div className="mb-6">
                <h3 className="font-semibold text-lg mb-2">
                  Nike Sportswear Men's T-Shirt
                </h3>
                <div className="flex gap-4 text-sm mb-2">
                  <div>
                    <span className="text-gray-500">SIZE: </span>
                    <select className="font-medium border-none outline-none bg-transparent">
                      <option>XL</option>
                      <option>L</option>
                      <option>M</option>
                    </select>
                  </div>
                  <div>
                    <span className="text-gray-500">SHAPE: </span>
                    <span className="font-medium">Rectangle</span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-gray-400 line-through text-sm">
                    $133
                  </span>
                  <span className="text-red-500 font-bold text-xl">$69</span>
                </div>
              </div>

              <div className="border-t border-gray-200 pt-4 mb-4 space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">SUBTOTAL</span>
                  <span className="font-semibold">$133</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">DISCOUNT</span>
                  <span className="font-semibold text-red-500">-$70</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">SHIPPING</span>
                  <span className="font-semibold">Free</span>
                </div>
              </div>

              <div className="border-t border-gray-200 pt-4 mb-6">
                <div className="flex justify-between items-center">
                  <span className="font-semibold">TOTAL</span>
                  <span className="font-bold text-2xl">$69</span>
                </div>
              </div>

              <button
                onClick={handleCheckout}
                className="w-full bg-black cursor-pointer text-white font-semibold py-3.5 rounded-xl transition flex items-center justify-center gap-2 mb-4 hover:bg-gray-800"
              >
                Checkout →
              </button>

              <label className="flex items-start gap-2 text-xs text-gray-600 cursor-pointer">
                <input
                  type="checkbox"
                  checked={agreed}
                  onChange={(e) => setAgreed(e.target.checked)}
                  className="mt-0.5 w-4 h-4 text-blue-500 border-gray-300 rounded focus:ring-blue-500"
                />
                <span>
                  By confirming the order, I accept the{" "}
                  <a href="#" className="text-blue-500 hover:underline">
                    terms of the user agreement
                  </a>
                </span>
              </label>
              {showErrors && errors.agreement && (
                <p className="text-red-500 text-xs mt-2">{errors.agreement}</p>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default CheckoutPage;