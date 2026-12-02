export function Mark({ className }: { className?: string }) {
  return (
    <img
      src="/logo.png"
      alt="Logo"
      className={className}
      width={200}
      height={100}
      decoding="async"
    />
  );
}
