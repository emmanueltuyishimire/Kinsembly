import { useState } from "react";
import { FileText } from "lucide-react";

interface SafeImageProps {
  src: string;
  alt: string;
  fallbackLabel: string;
  className?: string;
  loading?: "eager" | "lazy";
}

export function SafeImage({
  src,
  alt,
  fallbackLabel,
  className = "",
  loading = "lazy",
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-3 bg-[var(--color-surface-sage)] p-6 text-center text-[var(--color-ink-secondary)] ${className}`}
      >
        <FileText className="h-8 w-8 stroke-[1.5]" aria-hidden="true" />
        <span className="max-w-[22ch] text-sm font-medium">{fallbackLabel}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
