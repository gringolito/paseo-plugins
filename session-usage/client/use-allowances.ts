import { useRpc } from "@getpaseo/plugin/client";
import { useQuery } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { listAllowances } from "../shared/contracts";

export function useAllowances(hostId: string) {
  const readAllowances = useRpc(listAllowances);
  const allowanceKey = ["session-usage-allowances", hostId];
  // Paseo caches provider allowances for five minutes.
  const allowances = useQuery({ queryKey: allowanceKey, queryFn: () => readAllowances({ refresh: false }), refetchInterval: 5 * 60_000, staleTime: 60_000 });
  return { allowanceKey, allowances, readAllowances };
}

export function useMinuteClock() {
  const [now, setNow] = useState(Date.now);
  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 60_000);
    return () => clearInterval(timer);
  }, []);
  return now;
}
