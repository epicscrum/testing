import { describe, expect, it } from "vitest";
import {
  ADVERSARIAL_FIXTURES,
  BASELINE_SA_FIXTURE,
  createFakeFirestore,
} from "../src/index";

describe("@epicscrum/testing", () => {
  it("records writes and queries in fake-firestore", async () => {
    const { db, writes } = createFakeFirestore();
    await db.collection("clients").doc("c1").set({ business_id: "b1", name: "Acme" });
    const snap = await db.collection("clients").where("business_id", "==", "b1").limit(5).get();
    expect(snap.docs).toHaveLength(1);
    expect(writes).toHaveLength(1);
  });

  it("provides baseline and adversarial SA fixtures", () => {
    expect(BASELINE_SA_FIXTURE.vatNumber).toMatch(/^4\d{9}$/);
    expect(ADVERSARIAL_FIXTURES.SYMBOLS_AND_ESCAPE.organisationName).toContain("<script>");
    expect(ADVERSARIAL_FIXTURES.MATH_BOUNDARY.zeroAmount).toBe(0);
  });
});
