function Spinner() {
  return (
    <div className="flex min-h-[240px] items-center justify-center">
      <div
        className="h-12 w-12 animate-spin rounded-full border-4 border-slate-300 border-t-slate-900"
        aria-label="Loading photos"
        role="status"
      />
    </div>
  );
}

export default Spinner;
