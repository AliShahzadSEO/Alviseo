export default function ComingSoon({ module }: { module: string }) {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
      <h1 className="text-2xl font-bold text-gray-900 mb-2">{module}</h1>
      <p className="text-gray-500 text-sm">This module is coming soon.</p>
    </div>
  );
}
