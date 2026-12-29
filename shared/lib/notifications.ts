import { toast } from "sonner";

const SUCCESS_STYLE = {
  backgroundColor: "#ECFDF5",
  color: "#065F46",
  border: "1px solid #34D399",
};

const ERROR_STYLE = {
  backgroundColor: "#ffe6e6",
  color: "#991B1B",
  border: "1px solid #EF4444",
};

export function showSuccess(message: string) {
  toast.success(message, {
    duration: 5000,
    position: "bottom-right",
    closeButton: true,
    style: SUCCESS_STYLE,
  });
}

export function showError(message: string) {
  toast.error(message, {
    duration: 5000,
    position: "bottom-right",
    closeButton: true,
    style: ERROR_STYLE,
  });
}
