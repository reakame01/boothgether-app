export interface User {
  id: string;
  email: string;
  username: string;
  displayName?: string;
  role: 'OWNER_PARTY' | 'ARTIST' | 'CLIENT';
  createdAt: string;
}

export interface Booth {
  id: string;
  name: string;
  eventName: string;
  ownerId: string;
  status: 'PENDING' | 'ACTIVE' | 'PAUSED' | 'CLOSED';
  inviteToken: string;
  createdAt: string;
}

export interface Product {
  id: string;
  artistId: string;
  boothId: string;
  name: string;
  unitPrice: number;
  stock: number;
  lowStockThreshold: number;
  imageUrl?: string;
  status: 'PENDING' | 'APPROVED' | 'HIDDEN';
  createdAt: string;
}

export interface Promotion {
  id: string;
  boothId: string;
  artistId: string;
  name: string;
  type: 'BUNDLE' | 'CROSS_ARTIST';
  status: 'PENDING' | 'APPROVED' | 'AWAITING_COSIGN' | 'REJECTED';
  items: PromotionItem[];
  createdAt: string;
}

export interface PromotionItem {
  id: string;
  promotionId: string;
  productId: string;
  discountPercent: number;
}

export interface Transaction {
  id: string;
  boothId: string;
  sellerId: string;
  type: 'SALE' | 'GIVEAWAY';
  paymentType: 'CASH' | 'TRANSFER';
  grossTotal: number;
  discountTotal: number;
  netTotal: number;
  hotDiscount?: number;
  hotDiscountRemark?: string;
  mediaUrl?: string;
  status: 'AWAITING_ARTIST_REVIEW' | 'COMPLETED';
  createdAt: string;
}
