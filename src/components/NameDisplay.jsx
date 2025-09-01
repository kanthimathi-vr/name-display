import React, { useState } from 'react';

const NameDisplay = () => {
  const [name, setName] = useState('');

  return (
    <div className="bg-white p-8 rounded-lg shadow-md max-w-md w-full mx-auto">
      <h2 className="text-2xl font-bold mb-4 text-center">📝 Enter Your Name</h2>
      <input
        type="text"
        placeholder="Type your name..."
        value={name}
        onChange={(e) => setName(e.target.value)}
        className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
      <p className="mt-6 text-lg text-center text-gray-700">
        {name ? `Hello, ${name}! 👋` : 'Your name will appear here...'}
      </p>
    </div>
  );
};

export default NameDisplay;
