import { PAYMENT_BY_CARD_MENTION, PAYMENT_BY_CARD_MENTION_EN } from "./payment-card";
import {
  PAYMENT_INSTALLMENTS_MENTION,
  PAYMENT_INSTALLMENTS_MENTION_EN,
} from "./payment-installments";

function usesEnglishPaymentCopy(countryCode?: string | null): boolean {
  const code = (countryCode ?? "").trim().toUpperCase();
  return code === "GB" || code === "UK";
}

export interface InvoicePaymentTemplateData {
  iban?: string;
  bic?: string;
  installmentsEnabled?: boolean;
  installmentsMention?: string;
  cardPaymentEnabled?: boolean;
  cardPaymentMention?: string;
}

export function buildInvoicePayment(options: {
  paymentByCard: boolean;
  paymentInInstallments: boolean;
  iban?: string | null;
  bic?: string | null;
  countryCode?: string | null;
}): InvoicePaymentTemplateData | undefined {
  const english = usesEnglishPaymentCopy(options.countryCode);
  if (options.paymentByCard) {
    return {
      cardPaymentEnabled: true,
      cardPaymentMention: english
        ? PAYMENT_BY_CARD_MENTION_EN
        : PAYMENT_BY_CARD_MENTION,
    };
  }
  if (!options.iban) return undefined;
  const iban = options.iban.replace(/(.{4})/g, "$1 ").trim();
  return {
    iban,
    bic: options.bic || undefined,
    installmentsEnabled: options.paymentInInstallments,
    installmentsMention: english
      ? PAYMENT_INSTALLMENTS_MENTION_EN
      : PAYMENT_INSTALLMENTS_MENTION,
  };
}
