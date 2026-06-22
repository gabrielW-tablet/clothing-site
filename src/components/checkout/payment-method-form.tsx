"use client";

import { CreditCard, Bitcoin, Building2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { Input } from "@/components/ui/input";
import { PAYMENT_METHODS, CRYPTO_WALLETS, BANK_DETAILS, type PaymentMethodType } from "@/lib/payment-config";

type PaymentFormFields = {
  paymentMethod: PaymentMethodType;
  cardName: string;
  cardNumber: string;
  cardExpiry: string;
  cardCvv: string;
  cryptoCoin: "BTC" | "ETH" | "USDT";
  paymentReference: string;
};

type PaymentMethodFormProps = {
  values: PaymentFormFields;
  onChange: (patch: Partial<PaymentFormFields>) => void;
  orderTotal: number;
};

const icons = {
  CARD: CreditCard,
  CRYPTO: Bitcoin,
  BANK_TRANSFER: Building2,
};

export function PaymentMethodForm({ values, onChange, orderTotal }: PaymentMethodFormProps) {
  return (
    <div className="space-y-5">
      <h2 className="text-sm uppercase tracking-widest font-medium">Payment Method</h2>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {PAYMENT_METHODS.map((method) => {
          const Icon = icons[method.id];
          const selected = values.paymentMethod === method.id;
          return (
            <button
              key={method.id}
              type="button"
              onClick={() => onChange({ paymentMethod: method.id })}
              className={cn(
                "text-left border p-4 transition-colors",
                selected
                  ? "border-gold bg-gold/5 ring-1 ring-gold"
                  : "border-page-dark/40 hover:border-gold/60"
              )}
            >
              <Icon size={20} className={cn("mb-2", selected ? "text-gold" : "text-luxury-muted")} />
              <p className="text-xs uppercase tracking-wider font-medium">{method.label}</p>
              <p className="text-[10px] text-luxury-muted mt-1 leading-relaxed">{method.description}</p>
            </button>
          );
        })}
      </div>

      {values.paymentMethod === "CARD" && (
        <div className="space-y-4 border border-page-dark/30 p-5 bg-surface-elevated">
          <Input
            label="Name on Card"
            value={values.cardName}
            onChange={(e) => onChange({ cardName: e.target.value })}
            placeholder="As shown on card"
            required
          />
          <Input
            label="Card Number"
            value={values.cardNumber}
            onChange={(e) => onChange({ cardNumber: e.target.value })}
            placeholder="1234 5678 9012 3456"
            inputMode="numeric"
            required
          />
          <div className="grid grid-cols-2 gap-4">
            <Input
              label="Expiry (MM/YY)"
              value={values.cardExpiry}
              onChange={(e) => onChange({ cardExpiry: e.target.value })}
              placeholder="MM/YY"
              required
            />
            <Input
              label="CVV"
              value={values.cardCvv}
              onChange={(e) => onChange({ cardCvv: e.target.value })}
              placeholder="123"
              inputMode="numeric"
              required
            />
          </div>
          <p className="text-[10px] text-luxury-muted">
            Card details are encrypted. Only the last 4 digits are stored for your receipt.
          </p>
        </div>
      )}

      {values.paymentMethod === "CRYPTO" && (
        <div className="space-y-4 border border-page-dark/30 p-5 bg-surface-elevated">
          <p className="text-sm text-luxury-muted">
            Send <strong className="text-luxury-black">${orderTotal.toFixed(2)}</strong> to one of our wallets:
          </p>
          <div className="flex flex-wrap gap-2">
            {(["BTC", "ETH", "USDT"] as const).map((coin) => (
              <button
                key={coin}
                type="button"
                onClick={() => onChange({ cryptoCoin: coin })}
                className={cn(
                  "px-4 py-2 text-xs uppercase tracking-widest border transition-colors",
                  values.cryptoCoin === coin
                    ? "border-gold bg-gold text-luxury-black"
                    : "border-page-dark/40 hover:border-gold"
                )}
              >
                {coin}
              </button>
            ))}
          </div>
          {values.cryptoCoin && (
            <div className="bg-page p-3 text-xs break-all font-mono border border-page-dark/30">
              {values.cryptoCoin === "BTC" && CRYPTO_WALLETS.btc}
              {values.cryptoCoin === "ETH" && CRYPTO_WALLETS.eth}
              {values.cryptoCoin === "USDT" && CRYPTO_WALLETS.usdt}
            </div>
          )}
          <Input
            label="Transaction ID (optional)"
            value={values.paymentReference}
            onChange={(e) => onChange({ paymentReference: e.target.value })}
            placeholder="Paste your crypto transaction hash"
          />
        </div>
      )}

      {values.paymentMethod === "BANK_TRANSFER" && (
        <div className="space-y-4 border border-page-dark/30 p-5 bg-surface-elevated text-sm">
          <p className="text-luxury-muted">
            Transfer <strong className="text-luxury-black">${orderTotal.toFixed(2)}</strong> using these details:
          </p>
          <dl className="space-y-2 text-xs">
            <div className="flex justify-between gap-4 border-b border-page-dark/20 pb-2">
              <dt className="text-luxury-muted uppercase tracking-wider">Bank</dt>
              <dd className="font-medium text-right">{BANK_DETAILS.bankName}</dd>
            </div>
            <div className="flex justify-between gap-4 border-b border-page-dark/20 pb-2">
              <dt className="text-luxury-muted uppercase tracking-wider">Account Name</dt>
              <dd className="font-medium text-right">{BANK_DETAILS.accountName}</dd>
            </div>
            <div className="flex justify-between gap-4 border-b border-page-dark/20 pb-2">
              <dt className="text-luxury-muted uppercase tracking-wider">Account No.</dt>
              <dd className="font-medium text-right font-mono">{BANK_DETAILS.accountNumber}</dd>
            </div>
            <div className="flex justify-between gap-4 border-b border-page-dark/20 pb-2">
              <dt className="text-luxury-muted uppercase tracking-wider">Routing</dt>
              <dd className="font-medium text-right font-mono">{BANK_DETAILS.routingNumber}</dd>
            </div>
            <div className="flex justify-between gap-4 pb-2">
              <dt className="text-luxury-muted uppercase tracking-wider">SWIFT</dt>
              <dd className="font-medium text-right font-mono">{BANK_DETAILS.swift}</dd>
            </div>
          </dl>
          <Input
            label="Payment Reference (optional)"
            value={values.paymentReference}
            onChange={(e) => onChange({ paymentReference: e.target.value })}
            placeholder="Your bank transfer reference"
          />
        </div>
      )}
    </div>
  );
}

export type { PaymentFormFields };
