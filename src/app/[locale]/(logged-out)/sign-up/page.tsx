"use client";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { CalendarIcon, PersonStandingIcon } from "lucide-react";
import Link from "next/link";
import * as z from "zod";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Field,
  FieldLabel,
  FieldGroup,
  FieldError,
  FieldContent,
  FieldDescription,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { JalaliCalendar } from "@/components/ui/calendar-jalali";
import { PasswordInput } from "@/components/ui/password-input";
import { Checkbox } from "@/components/ui/checkbox";
import { useRouter } from "next/navigation";
import { format as formatGregorian } from "date-fns";
import { format as formatJalali } from "date-fns-jalali";

import { useTranslations, useLocale } from "next-intl";
export default function SignupPage() {
  const locale = useLocale();
  const t = useTranslations("signup");
  const router = useRouter();

  const accountTypeSchema = z
    .object({
      accountType: z.enum(["personal", "company"]),
      companyName: z.string().optional(),
      numberOfEmployees: z
        .union([z.string(), z.number()])
        .optional()
        .transform((val) => {
          if (val === "" || val == null) return undefined;
          return Number(val);
        }),
    })
    .superRefine((data, ctx) => {
      if (data.accountType === "company" && !data.companyName) {
        ctx.addIssue({
          code: "custom",
          path: ["companyName"],
          message: t("formValidation.companyName"),
        });
      }
      if (
        data.accountType === "company" &&
        (!data.numberOfEmployees || data.numberOfEmployees < 1)
      ) {
        ctx.addIssue({
          code: "custom",
          path: ["numberOfEmployees"],
          message: t("formValidation.numberOfEmployees"),
        });
      }
    });

  const passwordSchema = z
    .object({
      password: z
        .string()
        .min(8, t("formValidation.password.shortChar"))
        .refine((data) => {
          return /^(?=.*[A-Z])(?=.*[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]).*$/.test(
            data,
          );
        }, t("formValidation.password.specialChar")),
      passwordConfirm: z.string(),
    })
    .superRefine((data, ctx) => {
      if (data.password !== data.passwordConfirm) {
        ctx.addIssue({
          code: "custom",
          path: ["passwordConfirm"],
          message: t("formValidation.passwordConfirm"),
        });
      }
    });

  const baseSchema = z.object({
    email: z.email(t("formValidation.email")),
    dob: z.date().refine((data) => {
      const today = new Date();
      const eighteenYearsAgo = new Date(
        today.getFullYear() - 18,
        today.getMonth(),
        today.getDate(),
      );
      return data <= eighteenYearsAgo;
    }, t("formValidation.dob")),
    acceptTerms: z.boolean().refine((val) => val === true, {
      message: t("formValidation.acceptTerms"),
    }),
  });

  const formSchema = baseSchema.and(accountTypeSchema).and(passwordSchema);

  type FormInput = z.input<typeof formSchema>;

  const form = useForm<FormInput>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
      password: "",
      passwordConfirm: "",
      companyName: "",
      acceptTerms: false,
    },
  });

  const onSubmit = (data: FormInput) => {
    const parsed = formSchema.parse(data);
    console.log("login validation passed");
    console.log(parsed);
    router.push("/dashboard");
  };

  const accountType = form.watch("accountType");
  return (
    <>
      <Link href="/">
        <PersonStandingIcon size={50} />
      </Link>
      <Card className="w-full max-w-sm" size="sm">
        <CardHeader>
          <CardTitle>{t("title")}</CardTitle>
          <CardDescription>{t("description")}</CardDescription>
        </CardHeader>
        <CardContent>
          <form
            onSubmit={form.handleSubmit(onSubmit)}
            className="flex flex-col gap-4"
          >
            <FieldGroup>
              <Controller
                name="email"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor={field.name}>
                      {t("formData.emailLabel")}
                    </FieldLabel>
                    <Input
                      {...field}
                      id={field.name}
                      aria-invalid={fieldState.invalid}
                      placeholder="name@example.com"
                      type="email"
                      autoComplete="email"
                      dir="ltr"
                    />
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />
              <Controller
                name="accountType"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor={field.name}>
                      {t("formData.accountType.label")}
                    </FieldLabel>
                    <Select
                      name={field.name}
                      value={field.value || ""}
                      onValueChange={field.onChange}
                    >
                      <SelectTrigger
                        id={field.name}
                        aria-invalid={fieldState.invalid}
                      >
                        <SelectValue
                          placeholder={
                            locale === "en"
                              ? "Select an account type"
                              : "انتخاب نوع حساب"
                          }
                        />
                      </SelectTrigger>
                      <SelectContent position="item-aligned">
                        <SelectItem value="personal">
                          {t("formData.accountType.selectItem1")}
                        </SelectItem>
                        <SelectItem value="company">
                          {t("formData.accountType.selectItem2")}
                        </SelectItem>
                      </SelectContent>
                    </Select>
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />
              {accountType === "company" && (
                <>
                  <Controller
                    name="companyName"
                    control={form.control}
                    render={({ field, fieldState }) => (
                      <Field data-invalid={fieldState.invalid}>
                        <FieldLabel htmlFor={field.name}>
                          {t("formData.companyNameLabel")}
                        </FieldLabel>
                        <Input
                          {...field}
                          id={field.name}
                          aria-invalid={fieldState.invalid}
                          placeholder={
                            locale === "en" ? "Company name" : "نام شرکت"
                          }
                          autoComplete="off"
                          value={field.value}
                        />
                        {fieldState.invalid && (
                          <FieldError errors={[fieldState.error]} />
                        )}
                      </Field>
                    )}
                  />{" "}
                  <Controller
                    name="numberOfEmployees"
                    control={form.control}
                    render={({ field, fieldState }) => (
                      <Field data-invalid={fieldState.invalid}>
                        <FieldLabel htmlFor={field.name}>
                          {t("formData.numberOfEmployeesLabel")}
                        </FieldLabel>
                        <Input
                          {...field}
                          id={field.name}
                          aria-invalid={fieldState.invalid}
                          type="number"
                          min={0}
                          placeholder={
                            locale === "en" ? "Employees" : "کارمندان"
                          }
                          autoComplete="off"
                          value={field.value ?? ""}
                        />
                        {fieldState.invalid && (
                          <FieldError errors={[fieldState.error]} />
                        )}
                      </Field>
                    )}
                  />
                </>
              )}
              <Controller
                name="dob"
                control={form.control}
                render={({ field, fieldState }) => {
                  const dobFromDate = new Date();
                  dobFromDate.setFullYear(dobFromDate.getFullYear() - 120);
                  return (
                    <Field data-invalid={fieldState.invalid}>
                      <FieldLabel htmlFor={field.name}>
                        {t("formData.dob.label")}
                      </FieldLabel>
                      <Popover>
                        <PopoverTrigger asChild>
                          <FieldContent>
                            <Button
                              type="button"
                              variant="outline"
                              className="normal-case flex justify-between"
                            >
                              {!!field.value ? (
                                locale === "en" ? (
                                  formatGregorian(field.value, "PPP")
                                ) : (
                                  formatJalali(field.value, "PPP")
                                )
                              ) : (
                                <span>{t("formData.dob.content")}</span>
                              )}

                              <CalendarIcon />
                            </Button>
                          </FieldContent>
                        </PopoverTrigger>
                        <PopoverContent align="start">
                          {locale === "en" ? (
                            <Calendar
                              mode="single"
                              defaultMonth={field.value}
                              selected={field.value}
                              onSelect={field.onChange}
                              fixedWeeks
                              weekStartsOn={1}
                              startMonth={dobFromDate}
                              captionLayout="dropdown"
                              disabled={{
                                after: new Date(),
                                before: dobFromDate,
                              }}
                            />
                          ) : (
                            <JalaliCalendar
                              mode="single"
                              defaultMonth={field.value}
                              selected={field.value}
                              onSelect={field.onChange}
                              fixedWeeks
                              weekStartsOn={6}
                              startMonth={dobFromDate}
                              captionLayout="dropdown"
                              disabled={{
                                after: new Date(),
                                before: dobFromDate,
                              }}
                            />
                          )}
                        </PopoverContent>
                      </Popover>
                      {fieldState.invalid && (
                        <FieldError errors={[fieldState.error]} />
                      )}
                    </Field>
                  );
                }}
              />
              <Controller
                name="password"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor={field.name}>
                      {t("formData.passwordLabel")}
                    </FieldLabel>
                    <PasswordInput
                      {...field}
                      id={field.name}
                      aria-invalid={fieldState.invalid}
                      placeholder="••••••••"
                      dir="ltr"
                    />
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />{" "}
              <Controller
                name="passwordConfirm"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor={field.name}>
                      {t("formData.passwordConfirmLabel")}
                    </FieldLabel>
                    <PasswordInput
                      {...field}
                      id={field.name}
                      aria-invalid={fieldState.invalid}
                      placeholder="••••••••"
                      dir="ltr"
                    />
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />
              <Controller
                name="acceptTerms"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field
                    data-invalid={fieldState.invalid}
                    orientation="horizontal"
                  >
                    <Checkbox
                      id={field.name}
                      name={field.name}
                      aria-invalid={fieldState.invalid}
                      checked={field.value}
                      onCheckedChange={field.onChange}
                    />
                    <FieldContent>
                      <FieldLabel htmlFor={field.name} className="font-normal">
                        {t("formData.acceptTerms.label")}
                      </FieldLabel>
                      <FieldDescription>
                        {t("formData.acceptTerms.description.outOfLinkStart")}
                        &nbsp;
                        <Link href="/" className="text-primary">
                          {t("formData.acceptTerms.description.inLink")}
                        </Link>
                        &nbsp;
                        {t("formData.acceptTerms.description.outOfLinkEnd")}
                      </FieldDescription>
                      {fieldState.invalid && (
                        <FieldError errors={[fieldState.error]} />
                      )}
                    </FieldContent>
                  </Field>
                )}
              />
            </FieldGroup>
            <Button type="submit" disabled={form.formState.isSubmitting}>
              {t("button")}
            </Button>
          </form>
        </CardContent>
        <CardFooter className="justify-between">
          <small>{t("footer.content")}</small>
          <Button asChild variant="outline" size="sm">
            <Link href="/login">{t("footer.button")}</Link>
          </Button>
        </CardFooter>
      </Card>
    </>
  );
}
