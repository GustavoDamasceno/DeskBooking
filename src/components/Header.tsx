import React from 'react';

interface HeaderProps {
  title: string;
}

export default function Header({ title }: HeaderProps) {
  return (
    <header className="bg-white shadow-sm border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <h1 className="text-2xl font-bold text-gray-900">{title}</h1>
          <div className="text-sm text-gray-500">
            <div className="flex items-center space-x-2">
              <img
                src="src/senff-logo.png"
                alt="Senff Logo"
                className="h-8 w-auto"
              />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}


