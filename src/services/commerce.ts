export type ShippingQuote = { id: string; label: string; days: number; amount: number; isMock: true };
export type PaymentIntent = { orderId: string; amount: number; currency: "BRL"; provider: "not-configured"; status: "pending_configuration" };

export const shippingService = {
  async quote(cep: string): Promise<ShippingQuote[]> {
    if (cep.replace(/\D/g, "").length !== 8) throw new Error("Informe um CEP válido.");
    await new Promise((resolve) => setTimeout(resolve, 450));
    return [
      { id: "standard", label: "Envio padrão (estimativa demo)", days: 7, amount: 1990, isMock: true },
      { id: "express", label: "Envio expresso (estimativa demo)", days: 3, amount: 3490, isMock: true },
    ];
  },
};

export interface PaymentProvider { createIntent(input: { orderId: string; amount: number; customerId: string }): Promise<PaymentIntent>; }
export const unconfiguredPaymentProvider: PaymentProvider = {
  async createIntent({ orderId, amount }) { return { orderId, amount, currency: "BRL", provider: "not-configured", status: "pending_configuration" }; },
};
