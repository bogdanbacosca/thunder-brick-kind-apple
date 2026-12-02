export function Mark({ className }: { className?: string }) {
  return (
    <img
      src="/public/logo.png"
      alt=""
      className={className}
      width={160}
      height={60}
      decoding="async"
    />
  );
}
