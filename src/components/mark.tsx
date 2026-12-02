import logo from "@/assets/logo.png";

export function Mark({ className }: { className?: string }) {
  return (
    <img
      src="/public/logo.png"
      alt=""
      className={className}
      width={200}
      height={100}
      decoding="async"
    />
  );
}
