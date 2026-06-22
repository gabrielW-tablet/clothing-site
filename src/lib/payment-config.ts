export type PaymentMethodType = "CARD" | "CRYPTO" | "BANK_TRANSFER";

export const PAYMENT_METHODS = [
  {
    id: "CARD" as const,
    label: "Credit / Debit Card",
    description: "Pay securely with Visa, Mastercard, or Amex",
  },
  {
    id: "CRYPTO" as const,
    label: "Cryptocurrency",
    description: "Bitcoin, Ethereum, or USDT",
  },
  {
    id: "BANK_TRANSFER" as const,
    label: "Bank Transfer",
    description: "Direct wire or bank deposit",
  },
];

export const CRYPTO_WALLETS = {
  btc: process.env.CRYPTO_BTC_WALLET || "bc1qcalisstusluxuryfashiondemo000000000",
  eth: process.env.CRYPTO_ETH_WALLET || "0xCalisstusLuxuryFashionDemo000000000",
  usdt: process.env.CRYPTO_USDT_WALLET || "0xCalisstusLuxuryFashionDemoUSDT0000",
};

export const BANK_DETAILS = {
  bankName: process.env.BANK_NAME || "Calisstus Luxury Fashion Bank",
  accountName: process.env.BANK_ACCOUNT_NAME || "Calisstus Luxury Fashion LLC",
  accountNumber: process.env.BANK_ACCOUNT_NUMBER || "**** **** **** 4829",
  routingNumber: process.env.BANK_ROUTING || "021000021",
  swift: process.env.BANK_SWIFT || "CALISSTUSXXX",
};

export function formatPaymentMethod(method: string): string {
  switch (method) {
    case "CARD":
      return "Credit / Debit Card";
    case "CRYPTO":
      return "Cryptocurrency";
    case "BANK_TRANSFER":
      return "Bank Transfer";
    default:
      return method;
  }
}
