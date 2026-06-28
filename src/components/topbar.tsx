interface TopbarProps {
  userEmail: string;
}

export default function Topbar({ userEmail }: TopbarProps) {
  return (
    <header className="h-14 bg-white border-b border-gray-200 flex items-center justify-end px-6">
      <span className="text-sm text-gray-500">{userEmail}</span>
    </header>
  );
}
