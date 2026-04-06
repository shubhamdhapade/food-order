import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
/**
 * Common toast trigger function
 * @param {string} message - The dynamic text to show
 * @param {string} type - success, error, warn, info
 */
export const showToasterMessage = (message, type = "success") => {
  const config = {
    position: "top-right",
    autoClose: 1000,
    hideProgressBar: false,
    closeOnClick: true,
    pauseOnHover: true,
    draggable: true,
    progress: undefined,
    theme: "colored", // Use "light" or "dark" if preferred
  };

  if (toast[type]) {
    toast[type](message, config);
  } else {
    toast.info(message, config);
  }
};

const Toaster = () => {
  return <ToastContainer />;
};

export default Toaster;