// src/components/ui/Brand.tsx
import styles from "@/styles/Brand.module.css";

interface BrandProps {
  size?: "sm" | "md" | "lg";
  className?: string;
  /** Hide the wordmark on very narrow screens, keeping only the mark */
  collapsible?: boolean;
}

/** The SkribbleX wordmark — a scribble mark plus "Skribble" + accent "X". */
export default function Brand({ size = "md", className = "", collapsible = false }: BrandProps) {
  return (
    <span className={`${styles.brand} ${styles[size]} ${collapsible ? styles.collapsible : ""} ${className}`}>
      <span className={styles.mark} aria-hidden>
        <svg viewBox="0 0 24 24" fill="none">
          <path
            d="M5 15.5c2.2-4.8 4.4-7.6 6.2-7.6 2.3 0-2.4 8.6.3 8.6 1.9 0 3.3-5.4 5.4-5.4 1.3 0 .9 2.6 2.1 2.6"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      <span className={styles.word}>
        Skribble<span className={styles.x}>X</span>
      </span>
    </span>
  );
}
