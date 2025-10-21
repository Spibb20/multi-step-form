export const Heading = ({ title = "Join Us!", description }) => {
  return (
    <div className="w-full flex flex-col gap-2">
      <img src="/images/logo.png" alt="Form logo" width={60} height={60} />
      <h1 className="font-bold text-[26px] text-slate-950">{title}</h1>
      <p className="text-slate-500 font-medium text-[16px] leading-6">
        {description ?? "Please provide all current information accurately."}
      </p>
    </div>
  );
};
