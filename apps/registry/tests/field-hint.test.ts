import { expect, it } from "vitest";
import { fieldHint } from "@/lib/credential-form";

it("explains credentials that are sent without the usual prefix", () => {
  const field = {
    id: "token",
    label: "Token",
    in: "header" as const,
    name: "Authorization",
    prefix: "Bearer ",
    omitPrefixFor: ["lin_api_"],
  };
  expect(fieldHint(field, undefined)).toBe(
    "Sent in the Authorization header. Values starting with lin_api_ go as entered, and others as Bearer …."
  );
});
