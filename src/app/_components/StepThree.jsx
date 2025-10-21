"use client";

import { useState } from "react";
import { Button } from "./Button";
import { Input } from "./Input";
import { Heading } from "./Heading";

const maxImageSize = 5 * 1024 * 1024;

export const StepThree = ({ clickHandler, clickHandlerBack, formData }) => {
  const [errors, setErrors] = useState({});

  const handleSubmit = (event) => {
    event.preventDefault();

    const data = new FormData(event.currentTarget);
    const dateOfBirth = String(data.get("dateOfBirth") || "");
    const profileImage = data.get("profileImage");
    const today = new Date().toISOString().split("T")[0];

    const newErrors = {};

    if (!dateOfBirth) {
      newErrors.dateOfBirth = "Date of birth is required.";
    } else if (dateOfBirth > today) {
      newErrors.dateOfBirth = "Date of birth cannot be in the future.";
    }

    if (profileImage?.name) {
      if (!profileImage.type.startsWith("image/")) {
        newErrors.profileImage = "Please upload an image file.";
      } else if (profileImage.size > maxImageSize) {
        newErrors.profileImage = "Image size must be 5MB or less.";
      }
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      clickHandler({
        dateOfBirth,
        profileImageName: profileImage?.name || formData.profileImageName || "",
      });
    }
  };

  return (
    <section className="w-full max-w-[480px] min-h-[655px] rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 text-slate-950 shadow-xl shadow-slate-200/80">
      <div className="flex h-full flex-col gap-7">
        <Heading />
        <form onSubmit={handleSubmit} className="flex flex-col gap-3">
          <Input
            name="dateOfBirth"
            type="date"
            placeholder="--/--/--"
            defaultValue={formData.dateOfBirth}
          >
            Date of Birth
          </Input>
          {errors.dateOfBirth && (
            <p className="text-sm text-red-500">{errors.dateOfBirth}</p>
          )}

          <Input
            name="profileImage"
            required={false}
            type="file"
            accept="image/*"
            placeholder="Add image"
          >
            Profile Image
          </Input>
          {formData.profileImageName && (
            <p className="text-sm text-slate-500">
              Current image: {formData.profileImageName}
            </p>
          )}
          {errors.profileImage && (
            <p className="text-sm text-red-500">{errors.profileImage}</p>
          )}

          <div className="mt-auto flex flex-col gap-3 pt-4 sm:flex-row sm:gap-[5%]">
            <Button clickHandler={clickHandlerBack} btnColor="back">
              ◀ Back
            </Button>
            <Button type="submit" btnColor="continueSide">
              Submit ▶
            </Button>
          </div>
        </form>
      </div>
    </section>
  );
};
