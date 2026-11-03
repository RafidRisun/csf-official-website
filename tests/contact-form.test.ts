import assert from "node:assert/strict";
import test, { type TestContext } from "node:test";
import { SanityClient } from "@sanity/client";
import { Schema } from "@sanity/schema";
import type { ObjectSchemaType } from "sanity";
import { submitContactMessage } from "../app/stay-connected/actions";
import { schemaTypes } from "../sanity/schemaTypes";
import sanityConfig from "../sanity.config";

const idle = { status: "idle" as const, message: "" };
function writeToken(t: TestContext, value: string) {
  const previous = process.env.SANITY_API_WRITE_TOKEN;
  process.env.SANITY_API_WRITE_TOKEN = value;
  t.after(() => {
    if (previous === undefined) delete process.env.SANITY_API_WRITE_TOKEN;
    else process.env.SANITY_API_WRITE_TOKEN = previous;
  });
}
function form(overrides: Record<string, string> = {}) {
  const data = new FormData();
  for (const [key, value] of Object.entries({
    fullName: "  Test Visitor  ",
    email: "  visitor@example.org  ",
    phone: "  +880 1700 000000  ",
    subject: "  Website inquiry  ",
    message: "  First line.\nSecond line.  ",
    website: "",
    ...overrides,
  }))
    data.set(key, value);
  return data;
}

test("valid submissions save only allowed fields under a private document ID", async (t) => {
  writeToken(t, "test-write-token");
  const saved: Record<string, unknown>[] = [];
  t.mock.method(
    SanityClient.prototype,
    "create",
    async function (document: Record<string, unknown>) {
      saved.push(document);
      return document;
    },
  );
  const data = form();
  data.set("_id", "public-document");
  data.set("_type", "csf_seo");
  const result = await submitContactMessage(idle, data);
  assert.equal(result.status, "success");
  assert.equal(saved.length, 1);
  assert.match(String(saved[0]._id), /^contactSubmissions\.[0-9a-f-]{36}$/);
  assert.equal(saved[0]._type, "contactSubmission");
  assert.deepEqual(
    Object.keys(saved[0]).sort(),
    [
      "_id",
      "_type",
      "email",
      "fullName",
      "message",
      "phone",
      "subject",
      "submittedAt",
    ].sort(),
  );
  assert.equal(saved[0].fullName, "Test Visitor");
  assert.equal(saved[0].email, "visitor@example.org");
  assert.equal(saved[0].phone, "+880 1700 000000");
  assert.equal(saved[0].subject, "Website inquiry");
  assert.equal(saved[0].message, "First line.\nSecond line.");
  assert.ok(Number.isFinite(Date.parse(String(saved[0].submittedAt))));
  assert.equal(result.values, undefined);
  assert.doesNotMatch(
    JSON.stringify(result),
    /test-write-token|contactSubmissions|visitor@example/,
  );
});

test("invalid fields are rejected before Sanity is called and values are retained", async (t) => {
  writeToken(t, "test-write-token");
  const create = t.mock.method(SanityClient.prototype, "create", async () => {
    throw new Error("must not write");
  });
  for (const [field, value] of [
    ["fullName", "   "],
    ["subject", ""],
    ["message", "\n\t"],
    ["email", "invalid-email"],
    ["email", "a@b.com\nBcc: other@example.org"],
    ["fullName", "a".repeat(121)],
    ["email", `${"a".repeat(250)}@example.org`],
    ["phone", "1".repeat(51)],
    ["subject", "s".repeat(201)],
    ["message", "m".repeat(10001)],
  ]) {
    const result = await submitContactMessage(idle, form({ [field]: value }));
    assert.equal(result.status, "error", field);
    assert.ok(
      result.errors?.[field as keyof NonNullable<typeof result.errors>],
      field,
    );
    assert.equal(
      result.values?.message,
      field === "message" ? value : "  First line.\nSecond line.  ",
    );
  }
  assert.equal(create.mock.callCount(), 0);
});

test("file uploads and duplicate values cannot bypass field validation", async (t) => {
  writeToken(t, "test-write-token");
  const create = t.mock.method(SanityClient.prototype, "create", async () => {
    throw new Error("must not write");
  });
  const file = form();
  file.set("message", new Blob(["not a text field"]), "message.txt");
  assert.equal((await submitContactMessage(idle, file)).status, "error");
  const duplicate = form();
  duplicate.append("email", "second@example.org");
  assert.equal((await submitContactMessage(idle, duplicate)).status, "error");
  assert.equal(create.mock.callCount(), 0);
});

test("optional phone can be omitted", async (t) => {
  writeToken(t, "test-write-token");
  const create = t.mock.method(
    SanityClient.prototype,
    "create",
    async (document: unknown) => document,
  );
  const data = form();
  data.delete("phone");
  assert.equal((await submitContactMessage(idle, data)).status, "success");
  assert.equal(create.mock.callCount(), 1);
});

test("honeypot submissions receive no write", async (t) => {
  writeToken(t, "test-write-token");
  const create = t.mock.method(SanityClient.prototype, "create", async () => {
    throw new Error("must not write");
  });
  assert.equal(
    (
      await submitContactMessage(
        idle,
        form({ website: "https://spam.example" }),
      )
    ).status,
    "success",
  );
  assert.equal(create.mock.callCount(), 0);
});

test("missing write credentials return an error without claiming success", async (t) => {
  writeToken(t, "");
  const result = await submitContactMessage(idle, form());
  assert.equal(result.status, "error");
  assert.ok(result.message);
  assert.equal(result.values?.subject, "  Website inquiry  ");
});

test("Sanity failures retain the message without exposing internal errors", async (t) => {
  writeToken(t, "secret-token");
  t.mock.method(SanityClient.prototype, "create", async () => {
    throw new Error("secret-token sensitive response");
  });
  const result = await submitContactMessage(idle, form());
  assert.equal(result.status, "error");
  assert.equal(result.values?.message, "  First line.\nSecond line.  ");
  assert.doesNotMatch(
    JSON.stringify(result),
    /secret-token|sensitive response/,
  );
});

test("Studio preserves submission records and cannot publish public copies", () => {
  const schema = Schema.compile({ name: "contact-test", types: schemaTypes });
  const submission = schema.get("contactSubmission") as ObjectSchemaType;
  assert.ok(submission, "contact submissions must be registered in Studio");
  for (const name of [
    "fullName",
    "email",
    "phone",
    "subject",
    "message",
    "submittedAt",
  ]) {
    const field = submission.fields.find((field) => field.name === name);
    assert.ok(field, name);
    assert.equal(field.type.readOnly, true, name);
  }
  const actionNames = ["publish", "duplicate", "unpublish", "delete"] as const;
  const actions = actionNames.map((action) =>
    Object.assign(() => null, { action }),
  );
  const context = { schemaType: "contactSubmission" } as Parameters<
    typeof sanityConfig.document.actions
  >[1];
  assert.deepEqual(
    sanityConfig.document
      .actions(actions, context)
      .map((action) => action.action),
    ["delete"],
  );
  assert.deepEqual(
    sanityConfig.schema.templates([
      {
        id: "contactSubmission",
        title: "Contact submission",
        schemaType: "contactSubmission",
        value: {},
      },
    ]),
    [],
  );
});
