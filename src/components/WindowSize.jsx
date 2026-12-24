
import { useState, useEffect } from "react";

function WindowSize() {
  const [size, setSize] = useState({
    width: window.innerWidth,
    height: window.innerHeight
  });

  useEffect(() => {
    function handleResize() {
      setSize({
        width: window.innerWidth,
        height: window.innerHeight
      });
    }

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <div className="card p-4 shadow">
      <h3>useWindowSize</h3>

      <p>Width: {size.width}px</p>

      <p>Height: {size.height}px</p>

      <h5>
        {size.width < 768 ? "Mobile Screen" : "Desktop Screen"}
      </h5>
    </div>
  );
}

export default WindowSize;
