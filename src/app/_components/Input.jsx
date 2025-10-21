export const Input = ({
  children,
  placeholder,
  type = "text",
  required = true,
  name,
  defaultValue,
  accept,
  onChange,
}) => {
  return (
    <label
      htmlFor={name}
      className="text-slate-900 text-[14px] font-bold flex flex-col gap-2"
    >
      <span>
        {children}
        {required ? <span className="text-red-500"> *</span> : null}
      </span>
      <input
        className="rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-slate-900 focus:ring-2 focus:ring-slate-200"
        name={name}
        type={type}
        placeholder={placeholder}
        id={name}
        defaultValue={type === "file" ? undefined : defaultValue}
        accept={accept}
        onChange={onChange}
      />
    </label>
  );
};
