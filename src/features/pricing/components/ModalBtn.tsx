type ModalBtnProps = {
  classes: string;
  title: string;
  handleClick?: () => void;
  disabled?: boolean;
  type?: "button" | "submit";
};

export function ModalBtn({
  classes,
  title,
  handleClick,
  disabled,
  type = "button",
}: ModalBtnProps) {
  return (
    <button
      type={type}
      className={`${classes} w-1/2 py-2 duration-300 rounded-lg cursor-pointer `}
      onClick={handleClick}
      disabled={disabled}
    >
      {title}
    </button>
  );
}
