import type { PaseoUsageActions } from "@getpaseo/client";
import type { Allowances } from "../shared/allowance";

/**
 * Subscription allowances as Paseo reports them, one entry per account. Paseo's usage sources query
 * the accounts and cache the result; this plugin never contacts a provider.
 */
export async function readAllowances(usage: PaseoUsageActions, refresh: boolean): Promise<Allowances> {
  try {
    const { reports } = await usage.list({ forceRefresh: refresh });
    let fetchedAt: string | null = null;
    const accounts = reports.flatMap((entry) => {
      if (entry.report.status !== "available") return [];
      if (fetchedAt === null || entry.fetchedAt < fetchedAt) fetchedAt = entry.fetchedAt;
      return [{
        id: entry.id,
        providerIds: entry.providerInstances?.length ? entry.providerInstances.map((instance) => instance.id) : [entry.sourceId],
        displayName: entry.sourceLabel,
        accountLabel: entry.account.label,
        planLabel: entry.report.planLabel,
        windows: entry.report.windows,
      }];
    });
    return { fetchedAt, accounts, error: null };
  } catch (error) {
    return { fetchedAt: null, accounts: [], error: `Paseo could not report subscription allowances: ${error instanceof Error ? error.message : String(error)}` };
  }
}
