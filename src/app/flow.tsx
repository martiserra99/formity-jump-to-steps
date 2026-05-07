import type { UnionToIntersection } from "type-fest";
import type { s, Flow } from "@formity/react";

import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

import type { Steps, FormStep, ReviewStep } from "@/types/steps";
import type { FormStatus } from "@/types/status";

import { Form } from "@/components/form";
import { Review } from "@/components/review";

import * as constants from "@/constants";
import * as format from "@/utils/format";

type Values = UnionToIntersection<Fields[keyof Fields]>;

type Fields = {
  personal: {
    name: string;
    surname: string;
    gender: string;
    bio: string;
  };
  location: {
    streetAddress: string;
    apartment: string;
    city: string;
    state: string;
    postalCode: string;
    country: string;
  };
  security: {
    username: string;
    password: string;
    confirmPassword: string;
  };
  preferences: {
    language: string;
    timezone: string;
    emailNotifications: boolean;
    marketingEmails: boolean;
    weeklyNewsletter: boolean;
  };
};

const personal: FormStep<Fields["personal"]> = {
  id: "personal",
  label: "Personal",
  subtitle: "Basic information",
  zod: z.object({
    name: z.string().nonempty("Required"),
    surname: z.string().nonempty("Required"),
    gender: z.string().nonempty("Required"),
    bio: z.string(),
  }),
};

const location: FormStep<Fields["location"]> = {
  id: "location",
  label: "Location",
  subtitle: "Where you are",
  zod: z.object({
    streetAddress: z.string().nonempty("Required"),
    apartment: z.string(),
    city: z.string().nonempty("Required"),
    state: z.string().nonempty("Required"),
    postalCode: z.string().nonempty("Required"),
    country: z.string().nonempty("Required"),
  }),
};

const security: FormStep<Fields["security"]> = {
  id: "security",
  label: "Security",
  subtitle: "Login credentials",
  zod: z
    .object({
      username: z
        .string()
        .nonempty("Required")
        .regex(
          /^[a-zA-Z0-9_.]+$/,
          "Letters, numbers, underscores and dots only",
        ),
      password: z.string().nonempty("Required").min(8, "Min. 8 characters"),
      confirmPassword: z.string().nonempty("Required"),
    })
    .superRefine(({ password, confirmPassword }, ctx) => {
      if (confirmPassword !== password) {
        ctx.addIssue({
          code: "custom",
          message: "Passwords do not match",
          path: ["confirmPassword"],
        });
      }
    }),
};

const preferences: FormStep<Fields["preferences"]> = {
  id: "preferences",
  label: "Preferences",
  subtitle: "Customize your setup",
  zod: z.object({
    language: z.string().nonempty("Required"),
    timezone: z.string().nonempty("Required"),
    emailNotifications: z.boolean(),
    marketingEmails: z.boolean(),
    weeklyNewsletter: z.boolean(),
  }),
};

const review: ReviewStep = {
  id: "review",
  label: "Review",
  subtitle: "Confirm & submit",
};

export const steps: Steps = [personal, location, security, preferences, review];

export type Schema = {
  render: React.ReactNode;
  struct: [
    s.Form<Fields["personal"]>,
    s.Form<Fields["location"]>,
    s.Form<Fields["security"]>,
    s.Form<Fields["preferences"]>,
    s.Form<Record<never, never>>,
    s.Return<Values>,
  ];
  inputs: Record<never, never>;
  params: {
    status: FormStatus;
  };
};

export const flow: Flow<Schema> = [
  {
    form: {
      fields: () => ({
        name: ["", []],
        surname: ["", []],
        gender: ["", []],
        bio: ["", []],
      }),
      render: ({ fields, onNext }) => (
        <Form
          key={personal.id}
          defaultValues={fields}
          resolver={zodResolver(personal.zod)}
          position="01"
          heading="Personal Info"
          message="Let's start with the basics. Your information is kept private."
          content={[
            {
              type: "columns",
              columns: [
                {
                  type: "input",
                  name: "name",
                  label: "Name",
                  placeholder: "Jane",
                },
                {
                  type: "input",
                  name: "surname",
                  label: "Surname",
                  placeholder: "Smith",
                },
              ],
            },
            {
              type: "select",
              name: "gender",
              label: "Gender",
              placeholder: "Select your gender",
              options: constants.genders,
            },
            {
              type: "textarea",
              name: "bio",
              label: "Short Bio",
              placeholder: "Tell us a little about yourself...",
              optional: true,
            },
          ]}
          buttons={{ next: "Continue", back: null }}
          onNext={onNext}
        />
      ),
    },
  },
  {
    form: {
      fields: () => ({
        streetAddress: ["", []],
        apartment: ["", []],
        city: ["", []],
        state: ["", []],
        postalCode: ["", []],
        country: ["", []],
      }),
      render: ({ fields, onNext }) => (
        <Form
          key={location.id}
          defaultValues={fields}
          resolver={zodResolver(location.zod)}
          position="02"
          heading="Location"
          message="Where are you based? Used to personalise your experience."
          content={[
            {
              type: "input",
              name: "streetAddress",
              label: "Street Address",
              placeholder: "123 Main Street",
            },
            {
              type: "input",
              name: "apartment",
              label: "Apartment / Suite",
              placeholder: "Apt 4B",
              optional: true,
            },
            {
              type: "columns",
              columns: [
                {
                  type: "input",
                  name: "city",
                  label: "City",
                  placeholder: "New York",
                },
                {
                  type: "input",
                  name: "state",
                  label: "State / Province",
                  placeholder: "NY",
                },
              ],
            },
            {
              type: "columns",
              columns: [
                {
                  type: "input",
                  name: "postalCode",
                  label: "Postal Code",
                  placeholder: "10001",
                },
                {
                  type: "select",
                  name: "country",
                  label: "Country",
                  placeholder: "Select a country",
                  options: constants.countries,
                },
              ],
            },
          ]}
          buttons={{ next: "Continue", back: "Back" }}
          onNext={onNext}
        />
      ),
    },
  },
  {
    form: {
      fields: () => ({
        username: ["", []],
        password: ["", []],
        confirmPassword: ["", []],
      }),
      render: ({ fields, onNext }) => (
        <Form
          key={security.id}
          defaultValues={fields}
          resolver={zodResolver(security.zod)}
          position="03"
          heading="Security"
          message="Create your login credentials. Use a strong and unique password."
          content={[
            {
              type: "input",
              name: "username",
              label: "Username",
              placeholder: "jane_smith",
            },
            {
              type: "divider",
              text: "Credentials",
            },
            {
              type: "password",
              name: "password",
              label: "Password",
              placeholder: "Min. 8 characters",
            },
            {
              type: "password",
              name: "confirmPassword",
              label: "Confirm Password",
              placeholder: "Repeat your password",
            },
          ]}
          buttons={{ next: "Continue", back: "Back" }}
          onNext={onNext}
        />
      ),
    },
  },
  {
    form: {
      fields: () => ({
        language: ["", []],
        timezone: ["", []],
        emailNotifications: [false, []],
        marketingEmails: [false, []],
        weeklyNewsletter: [false, []],
      }),
      render: ({ fields, onNext }) => (
        <Form
          key={preferences.id}
          defaultValues={fields}
          resolver={zodResolver(preferences.zod)}
          position="04"
          heading="Preferences"
          message="Customise your experience. All of these can be changed later."
          content={[
            {
              type: "select",
              name: "language",
              label: "Language",
              placeholder: "Select language",
              options: constants.languages,
            },
            {
              type: "select",
              name: "timezone",
              label: "Timezone",
              placeholder: "Select timezone",
              options: constants.timezones,
            },
            {
              type: "switch",
              name: "emailNotifications",
              label: "Email Notifications",
              description: "Security alerts and account updates",
            },
            {
              type: "switch",
              name: "marketingEmails",
              label: "Marketing Emails",
              description: "Product announcements and special offers",
            },
            {
              type: "switch",
              name: "weeklyNewsletter",
              label: "Weekly Newsletter",
              description: "Tips, guides and community highlights",
            },
          ]}
          buttons={{ next: "Continue", back: "Back" }}
          onNext={onNext}
        />
      ),
    },
  },
  {
    form: {
      fields: () => ({}),
      render: ({ values, params, onNext }) => (
        <Review
          key={review.id}
          position="05"
          heading="Review"
          message="Almost there. Double-check your details before submitting."
          content={[
            {
              text: "Personal",
              rows: [
                {
                  label: "Full Name",
                  value: format.fullName(values.name, values.surname),
                },
                {
                  label: "Gender",
                  value: format.gender(values.gender),
                },
                {
                  label: "Bio",
                  value: format.bio(values.bio),
                },
              ],
            },
            {
              text: "Location",
              rows: [
                {
                  label: "Street",
                  value: format.street(values.streetAddress, values.apartment),
                },
                {
                  label: "City",
                  value: format.city(
                    values.city,
                    values.state,
                    values.postalCode,
                  ),
                },
                {
                  label: "Country",
                  value: format.country(values.country),
                },
              ],
            },
            {
              text: "Security",
              rows: [
                {
                  label: "Username",
                  value: format.username(values.username),
                },
                {
                  label: "Password",
                  value: format.password(values.password),
                },
              ],
            },
            {
              text: "Preferences",
              rows: [
                {
                  label: "Language",
                  value: format.language(values.language),
                },
                {
                  label: "Timezone",
                  value: format.timezone(values.timezone),
                },
                {
                  label: "Email Notifications",
                  value: format.toggle(values.emailNotifications),
                },
                {
                  label: "Marketing Emails",
                  value: format.toggle(values.marketingEmails),
                },
                {
                  label: "Newsletter",
                  value: format.toggle(values.weeklyNewsletter),
                },
              ],
            },
          ]}
          buttons={{
            next: "Submit",
            back: "Back",
          }}
          onNext={onNext}
          status={params.status}
        />
      ),
    },
  },
  {
    return: (values) => values,
  },
];
