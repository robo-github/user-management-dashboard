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
