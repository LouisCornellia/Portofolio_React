import { useState, useEffect } from "react";

const PreLoader = () => {
  const [loadings, setloading] = useState(true);

  useEffect(() => {
    setTimeout(() => setloading(false), 3000);
  }, []);
  return (
    loadings && (
      <div className="w-screen h-screen flex fixed items-center justify-center bg-black z-50">
        <span className="loading loading-spinner text-primary loading-xl"></span>
      </div>
    )
  );
};

export default PreLoader;
