export type Category =
  | '구독'
  | '통신'
  | '보험'
  | '운동'
  | '렌탈'
  | '교육'
  | '주거'
  | '기타';

export type BillingCycle = 'monthly' | 'yearly' | 'trial' | 'contract';

export type ReminderOffset = 0 | 1 | 3 | 7;

export type ServiceStatus =
  | 'active'
  | 'due'
  | 'review'
  | 'endingSoon'
  | 'ended';

export interface Service {
  id: string;
  name: string;
  category: Category;
  iconSlug?: string;
  hasLogo: boolean;
  fallbackColor?: string;
  price: number;
  billingCycle: BillingCycle;
  firstPaymentDate: string;
  trialEndDate?: string;
  autoChargeDate?: string;
  cancelableDate?: string;
  endDate?: string;
  memo?: string;
  reminder: ReminderOffset;
  /** ISO date of the specific upcoming charge the user already confirmed
   *  "계속 이용" for. Only suppresses that one occurrence — once the next
   *  billing cycle rolls the charge date forward, it no longer matches and
   *  the service naturally resurfaces in 오늘 확인해요. */
  keepConfirmedFor?: string;
  flaggedForReview?: boolean;
  createdAt: string;
}

export interface CatalogEntry {
  id: string;
  name: string;
  category: Category;
  hasLogo: boolean;
  iconSlug?: string;
  fallbackColor?: string;
  defaultPrice?: number;
  keywords?: string[];
}

export type ActionType = 'upcomingCharge' | 'trialEnding' | 'reviewFlagged' | 'endingSoon';

export interface ActionItem {
  id: string;
  service: Service;
  type: ActionType;
  dday: number;
  amount: number;
  title: string;
  description: string;
}

export interface CalendarEvent {
  date: string;
  service: Service;
  amount: number;
  kind: 'charge' | 'trialEnd' | 'end';
}

export interface Toast {
  id: string;
  message: string;
  variant: 'success' | 'error' | 'info';
  actionLabel?: string;
  onAction?: () => void;
}
