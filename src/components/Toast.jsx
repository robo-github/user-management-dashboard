import { useEffect } from "react";
import { FiCheckCircle, FiXCircle, FiX } from "react-icons/fi";

const Toast = ({ message, type = "success", onClose }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, 3000);

    return () => clearTimeout(timer);
  }, [onClose]);

  if (!message) return null;

  const isSuccess = type === "success";

  return (
    <div className="fixed bottom-4 right-4 z-50 flex items-center gap-3 rounded-lg bg-white px-4 py-3 shadow-lg border border-slate-200 animate-slide-up">
      {isSuccess ? (
        <FiCheckCircle className="text-xl text-green-500" />
      ) : (
        <FiXCircle className="text-xl text-red-500" />
      )}
      
      <p className="text-sm font-medium text-slate-700">{message}</p>
      
      <button 
        onClick={onClose} 
        className="ml-2 rounded-full p-1 text-slate-400 hover:bg-slate-100 transition-colors"
      >
        <FiX />
      </button>
    </div>
  );
};

export default Toast;
