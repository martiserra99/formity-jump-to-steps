import * as constants from "@/constants";

const genders = Object.fromEntries(
  constants.genders.map(({ value, label }) => [value, label]),
);

const countries = Object.fromEntries(
  constants.countries.map(({ value, label }) => [value, label]),
);

const languages = Object.fromEntries(
  constants.languages.map(({ value, label }) => [value, label]),
);

const timezones = Object.fromEntries(
  constants.timezones.map(({ value, label }) => [value, label]),
);

export function fullName(name: string, surname: string): string {
  return `${name} ${surname}`;
}

export function gender(gender: string): string {
  return genders[gender];
}

export function bio(bio: string): string {
  return bio ? bio : "-";
}

export function street(streetAddress: string, apartment: string): string {
  return apartment ? `${streetAddress}, ${apartment}` : streetAddress;
}

export function city(city: string, state: string, postalCode: string): string {
  return `${city}, ${state}  ${postalCode}`;
}

export function country(country: string): string {
  return countries[country];
}

export function username(username: string): string {
  return username;
}

export function password(password: string): string {
  return password ? "••••••••••••" : "-";
}

export function language(language: string): string {
  return languages[language];
}

export function timezone(timezone: string): string {
  return timezones[timezone];
}

export function toggle(boolean: boolean): string {
  return boolean ? "Enabled" : "Disabled";
}
