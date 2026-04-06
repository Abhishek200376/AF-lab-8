import './Button.css';

function Button({ text, onClick, type = "primary", size = "medium" }) {
  return (
    <button
      onClick={onClick}
      className={`button ${type} ${size}`}
    >
      {text}
    </button>
  );
}

export default Button;