import { Button } from "./Button";
import { Heading } from "./Heading";

export const StepFinished = ({ restartForm }) => {
  return (
    <section className="w-full max-w-[480px] rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 text-slate-950 shadow-xl shadow-slate-200/80">
      <div className="flex flex-col gap-8">
        <Heading
          title="You're All Set"
          description="We have received your submission. Thank you!"
        />
        <Button clickHandler={restartForm} btnColor="continue">
          Fill Again
        </Button>
      </div>
    </section>
  );
};
