"use client";

import { useState } from "react";
import { StepOne } from "./_components/StepOne";
import { StepTwo } from "./_components/StepTwo";
import { StepThree } from "./_components/StepThree";
import { StepFinished } from "./_components/StepFinished";

const steps = [StepOne, StepTwo, StepThree, StepFinished];

const initialFormData = {
  firstname: "",
  lastname: "",
  username: "",
  email: "",
  mobNumber: "",
  passw: "",
  confirmPassword: "",
  dateOfBirth: "",
  profileImageName: "",
};

export default function Home() {
  const [formStep, setFormStep] = useState(0);
  const [formData, setFormData] = useState(initialFormData);

  const CurrentForm = steps[formStep];

  const goNext = (values = {}) => {
    setFormData((previousData) => ({ ...previousData, ...values }));
    setFormStep((previousStep) => Math.min(previousStep + 1, steps.length - 1));
  };

  const goBack = () => {
    setFormStep((previousStep) => Math.max(previousStep - 1, 0));
  };

  const restartForm = () => {
    setFormData(initialFormData);
    setFormStep(0);
  };

  return (
    <main className="min-h-screen w-full bg-slate-100 px-4 py-8 flex items-center justify-center">
      <CurrentForm
        formData={formData}
        clickHandler={goNext}
        clickHandlerBack={goBack}
        restartForm={restartForm}
      />
    </main>
  );
}
