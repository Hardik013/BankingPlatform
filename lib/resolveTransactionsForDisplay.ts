import { MOCK_RECENT_TRANSACTIONS } from "@/constants/mockTransactions";

/**
 * Returns live transactions when present; otherwise optionally uses mock data
 * so Recent Transactions / sidebar are not stuck on an empty state during
 * sandbox setup or when Plaid sync has not populated yet.
 *
 * NEXT_PUBLIC_USE_MOCK_TRANSACTIONS:
 * - "true"  → use mock when live list is empty (any environment)
 * - "false" → never use mock fallback
 * - unset   → in development only, use mock when live is empty
 */
export function resolveTransactionsForDisplay(
  live: Transaction[] | undefined | null
): Transaction[] {
  const list = Array.isArray(live) ? live : [];

  if (list.length > 0) {
    return list;
  }

  const env = process.env.NEXT_PUBLIC_USE_MOCK_TRANSACTIONS;
  const useMockExplicit = env === "true";
  const mockDisabled = env === "false";
  const useMockInDev =
    process.env.NODE_ENV === "development" && !mockDisabled;

  const shouldUseMock = useMockExplicit || useMockInDev;

  if (shouldUseMock) {
    if (process.env.NODE_ENV === "development") {
      // eslint-disable-next-line no-console -- intentional dev-only hint
      console.info(
        "[transactions] Using MOCK_RECENT_TRANSACTIONS (live list empty). Set NEXT_PUBLIC_USE_MOCK_TRANSACTIONS=false to hide."
      );
    }
    return MOCK_RECENT_TRANSACTIONS;
  }

  return [];
}
