
import axios from "axios";

export function getApiErrorMessage(error: unknown): string {
  if (axios.isAxiosError(error)) {
    if (!error.response) {
      return "Unable to connect to the server. Please check your internet connection.";
    }

    const status = error.response.status;
    const message = error.response.data?.message;

    switch (status) {
      case 400:
        return message || "Invalid request.";

      case 404:
        return message || "The requested resource was not found.";

      case 409:
        return message || "The requested tickets are no longer available.";

      case 500:
        return "Something went wrong on the server. Please try again.";

      default:
        return message || "An unexpected error occurred.";
    }
  }

  return "Something went wrong. Please try again.";
}
