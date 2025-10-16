import "../ui/Button.css";

type ButtonProps = {
  text: string;
  onClick?: () => void;
  color?: "primary" | "secondary";
  variant?: "outlined" | "contained" | "registration";
  className?: string;
};

export default function Button({
  text,
  onClick,
  color = "primary",
  variant = "outlined",
  className = "",
}: ButtonProps) {
  const variantClass = `button--${variant}`;
  const colorClass = `button--${color}`;

  return (
    <button
      className={`button ${variantClass} ${colorClass} ${className}`}
      onClick={onClick}
    >
      {text}
    </button>
  );
}
