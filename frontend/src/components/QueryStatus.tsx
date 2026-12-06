type Props = {
  query: { isPending: boolean; isError: boolean; refetch: () => unknown };
  loadingText: string;
  errorText: string;
};

// Shows the loading spinner or the error with a retry button.
// Shows nothing when the data is ready.
export default function QueryStatus({ query, loadingText, errorText }: Props) {
  if (query.isPending) {
    return (
      <p role="status" className="flex items-center gap-2 text-slate-600">
        <span
          aria-hidden="true"
          className="h-4 w-4 animate-spin rounded-full border-2 border-slate-300 border-t-blue-600"
        />
        {loadingText}
      </p>
    );
  }

  if (query.isError) {
    return (
      <div
        role="alert"
        className="flex flex-wrap items-center gap-3 rounded bg-red-50 px-3 py-2 text-sm text-red-800"
      >
        <span>{errorText}</span>
        <button
          type="button"
          onClick={() => void query.refetch()}
          className="rounded border border-red-300 bg-white px-3 py-1 hover:bg-red-100"
        >
          Reintentar
        </button>
      </div>
    );
  }

  return null;
}
