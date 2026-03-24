interface ErrorBannerProps {
  message: string;
  onRetry?: () => void;
}

export default function ErrorBanner({ message, onRetry }: ErrorBannerProps) {
  return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <div className="bg-red-950 border border-red-800 rounded-lg p-6 max-w-lg w-full text-center">
        <p className="text-red-400 font-semibold mb-2">Failed to load data</p>
        <p className="text-red-300 text-sm mb-4 font-mono break-all">{message}</p>
        {onRetry && (
          <button
            onClick={onRetry}
            className="px-4 py-2 bg-red-800 hover:bg-red-700 text-white text-sm rounded transition-colors"
          >
            Retry
          </button>
        )}
      </div>
    </div>
  );
}
