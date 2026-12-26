const ErrorMessage = ({ message, onRetry }) => (
  <div className="bg-red-100 border border-red-400 text-red-700 px-6 py-4 rounded-lg text-center">
    <p className="mb-4">{message}</p>
    <button
      type="button"
      onClick={onRetry}
      className="bg-red-700 text-white px-4 py-2 rounded hover:bg-red-800 transition-colors duration-300 cursor-pointer"
    >
      Retry
    </button>
  </div>
);

export default ErrorMessage;
