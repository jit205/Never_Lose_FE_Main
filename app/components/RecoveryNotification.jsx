import { useEffect, useState } from "react";
import { Banner } from "@shopify/polaris";

export default function RecoveryNotification({ 
  status, 
  message, 
  onDismiss, 
  autoDismiss = true, 
  duration = 5000 
}) {
  const [isVisible, setIsVisible] = useState(true);

  // Ensure the banner re-appears when a new status arrives
  useEffect(() => {
    if (status) {
      setIsVisible(true);
    }
  }, [status]);

  useEffect(() => {
    if (!autoDismiss || !status) return;

    const timer = setTimeout(() => {
      setIsVisible(false);
      onDismiss();
    }, duration);

    return () => clearTimeout(timer);
  }, [status, autoDismiss, duration, onDismiss]);

  if (!status || !isVisible) return null;

  const isSuccess = status.success;

  return (
    <Banner
      tone={isSuccess ? "success" : "critical"}
      onDismiss={() => {
        setIsVisible(false);
        onDismiss();
      }}
    >
      {message}
    </Banner>
  );
}