// === TICKETS ===

export type BlockchainStatus = 'PENDING' | 'CONFIRMED' | 'FAILED';

export interface UserTicket {
  ticket_id: string;
  order_id: string; // UUID
  event_name: string;
  venue_name: string;
  location_name: string;
  is_upcoming: boolean;
  event_date: string; // ISO date-time
  nft_token_id: string;
  blockchain_status: BlockchainStatus;
}

export interface QRResponse {
  order_id: string;
  qr_data: string;
  qr_base64: string;
}
