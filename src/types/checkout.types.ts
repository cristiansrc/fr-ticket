// === PURCHASE / CHECKOUT ===

export interface CheckoutRequest {
  event_id: string;
  location_id: string;
  mp_token: string; // Token de Mercado Pago
  payer_email: string;
}

export interface CheckoutResponse {
  transaction_id: string; // UUID
  status: string; // "SUCCESS"
  nft_tx_hash: string;
}
