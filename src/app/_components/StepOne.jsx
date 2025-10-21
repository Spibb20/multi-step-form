"use client";

import { useState } from "react";
import { Button } from "./Button";
import { Input } from "./Input";
import { Heading } from "./Heading";

export const StepOne = ({ clickHandler, formData }) => {
  const [errors, setErrors] = useState({});

  const handleSubmit = (event) => {
    event.preventDefault();

    const data = new FormData(event.currentTarget);
    const firstname = String(data.get("firstname") || "").trim();
    const lastname = String(data.get("lastname") || "").trim();
    const username = String(data.get("username") || "").trim();

    const newErrors = {};

    if (firstname.length < 2) {
      newErrors.firstname = "First name must be at least 2 characters.";
    }

    if (lastname.length < 2) {
      newErrors.lastname = "Last name must be at least 2 characters.";
    }

    if (username.length < 4) {
      newErrors.username = "Username must be at least 4 characters.";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      clickHandler({ firstname, lastname, username });
    }
  };

  return (
    <section className="w-full max-w-[480px] min-h-[655px] rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 text-slate-950 shadow-xl shadow-slate-200/80">
      <div className="flex h-full flex-col gap-7">
        <Heading />
        <form onSubmit={handleSubmit} className="flex flex-col gap-3">
          <Input
            name="firstname"
            placeholder="Таны нэр"
            defaultValue={formData.firstname}
          >
            First Name
          </Input>
          {errors.firstname && (
            <p className="text-sm text-red-500">{errors.firstname}</p>
          )}

          <Input
            name="lastname"
            placeholder="Таны овог"
            defaultValue={formData.lastname}
          >
            Last Name
          </Input>
          {errors.lastname && (
            <p className="text-sm text-red-500">{errors.lastname}</p>
          )}

          <Input
            name="username"
            placeholder="Хэрэглэгчийн нэр"
            defaultValue={formData.username}
          >
            Username
          </Input>
          {errors.username && (
            <p className="text-sm text-red-500">{errors.username}</p>
          )}

          <div className="mt-auto pt-4">
            <Button type="submit" btnColor="continue">
              Continue 1/3 ▶
            </Button>
          </div>
        </form>
      </div>
    </section>
  );
};
