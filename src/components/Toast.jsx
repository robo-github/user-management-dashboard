import { useEffect } from "react";
import { FiCheckCircle, FiXCircle, FiX } from "react-icons/fi";

const ToastItem = ({ id, message, type, onClose }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose(id);
    }, 3000);

    return () => clearTimeout(timer);
  }, [id, onClose]);

  const isSuccess = type === "success";

  return (
    <div className="flex items-center gap-3 rounded-md bg-white px-4 py-3 shadow-lg border border-slate-200 animate-slide-up w-72 sm:w-80 transition-all duration-300">
      {isSuccess ? (
        <FiCheckCircle className="text-xl text-green-500 shrink-0" />
      ) : (
        <FiXCircle className="text-xl text-red-500 shrink-0" />
      )}
      
      <p className="text-sm font-medium text-slate-700 flex-1">{message}</p>
      
      <button 
        onClick={() => onClose(id)} 
        className="ml-2 rounded-full p-1 text-slate-400 hover:bg-slate-100 transition-colors shrink-0"
      >
        <FiX />
      </button>
    </div>
  );
};

const Toast = ({ toasts, onClose }) => {
  if (!toasts || toasts.length === 0) return null;

  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-3 pointer-events-none">
      {toasts.map((toast) => (
        <div key={toast.id} className="pointer-events-auto">
          <ToastItem
            id={toast.id}
            message={toast.message}
            type={toast.type}
            onClose={onClose}
          />
        </div>
      ))}
    </div>
  );
};

export default Toast;
