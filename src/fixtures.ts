export const BASELINE_SA_FIXTURE = {
  organisationName: "Karoo Precision Engineering (Pty) Ltd",
  vatNumber: "4123456789",
  email: "accounts@karooprecision.co.za",
  phone: "021 555 0142",
  amountCents: 115_000,
} as const;

export const ADVERSARIAL_FIXTURES = {
  LONG_OVERFLOW: {
    organisationName:
      "The Consolidated Southern African Industrial Fabrication & Logistics Holdings Corporation (Pty) Ltd — Western Cape Division",
    contactName: "Bartholomew-Maximilian Van Der Merwe-Smit",
    lineItem:
      "Custom CNC-machined marine-grade 316L stainless steel flange assembly with multi-stage pressure certification and freight surcharge",
  },
  SYMBOLS_AND_ESCAPE: {
    organisationName: 'Müller & Sons "Café" <script>test</script>',
    note: "Quoted @ R 1,250.00 — 15% VAT (€ / £ / © / ™)",
  },
  MATH_BOUNDARY: {
    zeroAmount: 0,
    maxDisplayAmount: 9_999_999.99,
    fractionalQuantity: 0.333,
    halfCentVatBase: 100.03,
  },
} as const;
