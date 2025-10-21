export const Button = ({
  clickHandler,
  children,
  btnColor = "continue",
  type = "button",
  disabled = false,
}) => {
  const colors = {
    continue:
      "w-full bg-slate-950 text-white hover:bg-slate-700 disabled:bg-slate-400",
    continueSide:
      "w-full sm:w-[60%] bg-slate-950 text-white hover:bg-slate-700 disabled:bg-slate-400",
    back: "w-full sm:w-[35%] bg-white border border-slate-300 text-slate-900 hover:bg-slate-100",
  };

  return (
    <button
      type={type}
      onClick={clickHandler}
      disabled={disabled}
      className={`rounded-lg px-4 py-2.5 font-semibold transition cursor-pointer disabled:cursor-not-allowed ${
        colors[btnColor] ?? colors.continue
      }`}
    >
      {children}
    </button>
  );
};
