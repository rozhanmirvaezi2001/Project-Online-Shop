import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

const schema = z
  .object({
    firstName: z
      .string()
      .min(2, "نام باید حداقل ۲ حرف باشد")
      .min(1, "پرکردن این فیلد الزامیست"),
    lastName: z
      .string()
      .min(2, "نام خانوادگی باید حداقل ۲ حرف باشد")
      .min(1, "پرکردن این فیلد الزامیست"),
    email: z.string().email("ایمیل معتبر نیست"),
    password: z
      .string()
      .min(8, "رمز باید حداقل ۸ کاراکتر باشد")
      .min(1, "پرکردن این فیلد الزامیست"),
    confirmPassword: z.string().min(1, "تکرار رمز را وارد کنید"),
    gender: z.enum(["male", "female"], {
      errorMap: () => ({ message: "جنسیت را انتخاب کنید" }),
    }),
  })

  .refine((data) => data.password === data.confirmPassword, {
    message: "رمز عبور یکسان نیست",
    path: ["confirmPassword"],
  });

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

function RegisterForm() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (data) => {
    await sleep(2000);
    console.log(data);
  };

  const inputClass =
    "w-full bg-lime-100 rounded-lg border border-lime-800 px-3 py-2 outline-none focus:border-blue-500";
  const errorClass = "mt-1 text-sm text-red-600";

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="login ">
      <h2 className="text-[40px] font-[JosefinSans] text-[#682c34] text-shadow-lg border-b-2 font-bold mb-10 ">
        Log In
      </h2>

      <fieldset disabled={isSubmitting} className="space-y-4">
        <div>
          <label className="text-[18px] font-bold mb-8 text-[#484a2c] font-[Playfair]">
            First name
          </label>
          <input className={inputClass} {...register("firstName")} />
          {errors.firstName && (
            <p className={errorClass}>{errors.firstName.message}</p>
          )}
        </div>

        <div>
          <label className="text-[18px] font-bold mb-8 text-[#484a2c] font-[Playfair] ">
            Last name
          </label>
          <input className={inputClass} {...register("lastName")} />
          {errors.lastName && (
            <p className={errorClass}>{errors.lastName.message}</p>
          )}
        </div>

        <div>
          <label className="text-[18px] font-bold mb-8 text-[#484a2c] font-[Playfair] ">
            Email
          </label>
          <input
            type="email"
            dir="ltr"
            className={inputClass}
            {...register("email")}
          />
          {errors.email && <p className={errorClass}>{errors.email.message}</p>}
        </div>

        <div>
          <label className="text-[18px] font-bold mb-8  text-[#484a2c] font-[Playfair]">
           Password
          </label>
          <input
            type="password"
            dir="ltr"
            className={inputClass}
            {...register("password")}
          />
          {errors.password && (
            <p className={errorClass}>{errors.password.message}</p>
          )}
        </div>

        <div>
          <label className="text-[18px] font-bold mb-8  text-[#484a2c] font-[Playfair]">
            Confirm Password
          </label>
          <input
            type="password"
            dir="ltr"
            className={inputClass}
            {...register("confirmPassword")}
          />
          {errors.confirmPassword && (
            <p className={errorClass}>{errors.confirmPassword.message}</p>
          )}
        </div>

        <div className="border-b-2 border-b-[#4f1a21]">
          <label className="block font-bold text-[#484a2c] text-[18px] font-[Playfair]">
            Gender
          </label>
          <div className="mt-1 flex gap-6">
            <label className="flex items-center gap-2 text-[14px] font-bold mb-8 text-[#6d7044] font-[Playfair] ">
              <input type="radio" value="female" {...register("gender")} />
              Female
            </label>
            <label className="flex items-center gap-2 text-[14px] font-bold mb-8 text-[#6d7044] font-[Playfair] ">
              <input type="radio" value="male" {...register("gender")} />
              male
            </label>
          </div>
          {errors.gender && (
            <p className={errorClass}>{errors.gender.message}</p>
          )}
        </div>

        <button
          type="submit"
          className="w-50 h-10 mt-6 text-2xl mb-10 rounded-lg font-[JosefinSans] font-bold leading-10 bg-[#4f1a21] hover:bg-[#484a2c] mx-25 text-[#d9cdb4] disabled:opacity-50"
        >
          {isSubmitting ? " Submitting..." : "Submit "}
        </button>
      </fieldset>
    </form>
  );
}

export default RegisterForm;
