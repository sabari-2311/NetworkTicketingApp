import React from "react";

export default function Footer() {
  return (
    <footer className="bg-gradient-to-r from-gray-900 to-indigo-900 text-gray-100 py-6 w-full z-50 shadow-lg mt-auto">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <div className="flex items-center space-x-2">
            <span className="text-indigo-400 font-bold">Network</span>
            <span className="font-semibold">Ticketing</span>
          </div>

          <div className="text-sm text-gray-400">
            © 2025 Network Ticketing App. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
}
