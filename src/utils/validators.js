// This function checks our form inputs before we send them to the server.
// If it finds any problems (like an empty name or a bad email), it spits back 
// an object full of error messages so our UI can highlight the red boxes.
export const validateForm = (formData) => {
  const errors = {};
  if (!formData.firstName.trim()) {
    errors.firstName = "First Name is required";
  }
  if (!formData.lastName.trim()) {
    errors.lastName = "Last Name is required";
  }
  if (!formData.email.trim()) {
    errors.email = "Email is required";
  } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
    errors.email = "Invalid Email format";
  }
  return errors;
};
