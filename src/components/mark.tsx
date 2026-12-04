export function Mark({ className, src = "/logo.png" }: { className?: string; src?: string }) {
  return (
    <img
      src={src}
      alt="Logo"
      className={className}
      width={200}
      height={100}
      decoding="async"
    />
  );
}
