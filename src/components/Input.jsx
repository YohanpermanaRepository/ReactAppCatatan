import React from "react";

const InputField = ({ type, name, value, onChange, placeholder }) => {
  const handleInputChange = (event) => {
    const newValue = event.target.value;

    if (name === "title") {
      // Limit the title length to 50 characters
      if (newValue.length <= 100) {
        onChange(newValue);
      }
    } else {
      onChange(newValue);
    }
  };

  const commonProps = {
    name,
    value,
    onChange: handleInputChange,
    spellCheck: false,
    placeholder,
  };

  return type === "textarea" ? (
    <textarea {...commonProps} className="note-input__body" rows={5} />
  ) : (
    <input {...commonProps} className="note-input__title" />
  );
};

export default InputField;
