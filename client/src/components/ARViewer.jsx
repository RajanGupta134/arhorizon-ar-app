import React from 'react';

const ARViewer = () => {
  return (
    <div className="aspect-video w-full rounded border bg-gray-100 my-4">
      <iframe
        className="w-full h-full"
        src="https://www.youtube.com/embed/ScMzIvxBSi4"
        title="AR Experience"
        allowFullScreen
      ></iframe>
    </div>
  );
};

export default ARViewer;
