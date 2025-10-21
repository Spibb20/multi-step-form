"use client";

import { useState } from "react";
import { Button } from "./Button";
import { Input } from "./Input";
import { Heading } from "./Heading";

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d).{8,}$/;

export const StepTwo = ({ clickHandler, clickHandlerBack, formData }) => {
  const [errors, setErrors] = useState({});

  const handleSubmit = (event) => {
    event.preventDefault();

    const data = new FormData(event.currentTarget);
    const email = String(data.get("email") || "").trim();
    const mobNumber = String(data.get("mobNumber") || "").trim();
    const passw = String(data.get("passw") || "");
    const confirmPassword = String(data.get("confirmPassword") || "");

    const newErrors = {};

    if (!emailRegex.test(email)) {
      newErrors.email = "Please enter a valid email address.";
    }

    if (!/^\d{8}$/.test(mobNumber)) {
      newErrors.mobNumber = "Phone number must contain exactly 8 digits.";
    }

    if (!passwordRegex.test(passw)) {
      newErrors.passw =
        "Password must be at least 8 characters and include a letter and a number.";
    }

    if (confirmPassword !== passw) {
      newErrors.confirmPassword = "Passwords do not match.";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      clickHandler({ email, mobNumber, passw, confirmPassword });
    }
  };

  return (
    <section className="w-full max-w-[480px] min-h-[655px] rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 text-slate-950 shadow-xl shadow-slate-200/80">
      <div className="flex h-full flex-col gap-7">
        <Heading />
        <form onSubmit={handleSubmit} className="flex flex-col gap-3">
          <Input
            name="email"
            type="email"
            placeholder="Таны email"
            defaultValue={formData.email}
          >
            Email
          </Input>
          {errors.email && (
            <p className="text-sm text-red-500">{errors.email}</p>
          )}

          <Input
            name="mobNumber"
            type="tel"
            placeholder="Таны утасны дугаар"
            defaultValue={formData.mobNumber}
          >
            Phone Number
          </Input>
          {errors.mobNumber && (
            <p className="text-sm text-red-500">{errors.mobNumber}</p>
          )}

          <Input
            name="passw"
            type="password"
            placeholder="Нууц үг"
            defaultValue={formData.passw}
          >
            Password
          </Input>
          {errors.passw && (
            <p className="text-sm text-red-500">{errors.passw}</p>
          )}

          <Input
            name="confirmPassword"
            type="password"
            placeholder="Нууц үг дахин оруулна уу"
            defaultValue={formData.confirmPassword}
          >
            Confirm Password
          </Input>
          {errors.confirmPassword && (
            <p className="text-sm text-red-500">{errors.confirmPassword}</p>
          )}

          <div className="mt-auto flex flex-col gap-3 pt-4 sm:flex-row sm:gap-[5%]">
            <Button clickHandler={clickHandlerBack} btnColor="back">
              ◀ Back
            </Button>
            <Button type="submit" btnColor="continueSide">
              Continue 2/3 ▶
            </Button>
          </div>
        </form>
      </div>
    </section>
  );
};
