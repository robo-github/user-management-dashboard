const Loading = () => {
  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50">
      <div className="flex flex-col items-center gap-4">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-blue-600 border-t-transparent"></div>
        <h1 className="text-lg font-medium text-slate-600">Loading data...</h1>
      </div>
    </div>
  );
};

export default Loading;
