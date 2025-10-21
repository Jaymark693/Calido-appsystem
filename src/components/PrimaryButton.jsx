import React from "react";

const PrimaryButton = ({ label, onClick, variant = "primary", type, htmlType = "button" }) => {
  // Backwards compatibility: if caller used `type` to mean variant, allow it.
  const chosenVariant = variant || type || "primary";

  const baseStyle =
    "font-semibold px-6 py-3 rounded-xl transition-all duration-300 shadow-md hover:shadow-lg hover:scale-105";

  const styles = {
    primary: `${baseStyle} bg-gradient-to-r from-indigo-600 to-purple-600 text-white hover:opacity-90`,
    secondary: `${baseStyle} bg-gray-200 text-gray-800 hover:bg-gray-300`,
    outline: `${baseStyle} border-2 border-indigo-600 text-indigo-600 hover:bg-indigo-600 hover:text-white`,
  };

  const className = styles[chosenVariant] || styles.primary;

  return (
    <button type={htmlType} onClick={onClick} className={className}>
      {label}
    </button>
  );
};

export default PrimaryButton;