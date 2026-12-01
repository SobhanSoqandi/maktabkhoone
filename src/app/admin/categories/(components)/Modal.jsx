import { FiX } from "react-icons/fi";

export default function Modal({ title, onClose, children, wide }) {
  return (
    <div
      onClick={onClose}
      className="z-50 fixed inset-0 flex justify-center items-center bg-black/40 p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={`bg-white rounded-2xl w-full max-h-[90vh] overflow-y-auto ${wide ? "max-w-2xl" : "max-w-sm"}`}
      >
        <div className="flex justify-between items-center p-4 border-gray-100 border-b">
          <h2 className="font-bold">{title}</h2>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-800">
            <FiX size={20} />
          </button>
        </div>
        <div className="p-4">{children}</div>
      </div>
    </div>
  );
}
