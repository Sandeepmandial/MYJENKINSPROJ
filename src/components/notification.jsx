import React, { useState, useEffect } from "react";

const Notification = (props) => {
  const [status, setStatus] = useState(null);

  useEffect(() => {
    if (props.status) {
      setStatus(props.status);
    }

    const timer = setTimeout(() => {
      setStatus(null);
    }, 1000);

    return () => clearTimeout(timer);
  }, [props.status]);

  return (
    <>
      {status && (
        <div
          className={`fixed top-5 right-5 z-50 p-4 rounded-lg shadow-lg animate-fade-in-out ${
            status === "success"
              ? "bg-green-500 text-white"
              : status === "error"
              ? "bg-red-500 text-white"
              : status === "pending"
              ? "bg-yellow-500 text-black"
              : "bg-gray-500 text-white"
          }`}
        >
          <span className="text-xl font-semibold">{props.title}</span>
          <p className="text-lg">{props.message}</p>
        </div>
      )}
    </>
  );
};

export default Notification;
