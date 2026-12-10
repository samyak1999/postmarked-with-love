import StarField from "./StarField";

export default function AmbientBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 overflow-hidden"
    >
      {/* Main background */}
      <div className="absolute inset-0 bg-[#0B1020]" />

      {/* Moon glow */}
      <div
        className="
          absolute
          top-[-180px]
          right-[-120px]
          h-[420px]
          w-[420px]
          rounded-full
          bg-indigo-500/20
          blur-3xl
        "
      />

      {/* Lower ambient glow */}
      <div
        className="
          absolute
          bottom-[-200px]
          left-[-150px]
          h-[450px]
          w-[450px]
          rounded-full
          bg-purple-500/10
          blur-3xl
        "
      />

      {/* Stars */}
      <StarField />
    </div>
  );
}
