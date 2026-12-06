import { ChevronDown } from "lucide-react";
import styles from "./studio.module.css";

export default function InlineDetails({ title, icon: Icon, children }) {
  return (
    <details className={styles.inlineDetails}>
      <summary>
        <span className={styles.detailsLabel}>
          {Icon && <Icon size={17} aria-hidden="true" />}
          {title}
        </span>
        <ChevronDown size={16} aria-hidden="true" />
      </summary>
      <div className={styles.inlineDetailsBody}>{children}</div>
    </details>
  );
}
