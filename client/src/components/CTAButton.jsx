import React from 'react';

const CTAButton = () => {
  return (
    <div className="text-center">
      <a
        href="https://example.com"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-block bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
      >
        Buy Now
      </a>
    </div>
  );
};

export default CTAButton;
