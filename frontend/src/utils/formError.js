// Text for the visitor when a form could not be sent. Server errors (5xx) carry
// technical details, so only the server's own "please correct this" replies are shown.
export const formErrorText = (err) => {
  if (err.code === "ECONNABORTED") {
    return "This is taking too long. Please check your connection and try again.";
  }
  if (!err.response) return "Network error. Please check your internet connection.";
  if (err.response.status < 500 && err.response.data?.message) return err.response.data.message;
  return "Sorry, we could not send your details. Please try again in a minute.";
};
