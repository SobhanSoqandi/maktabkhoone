"use client";

import useGet from "@/app/(hooks)/useGet";

const normalize = (res) =>
  (Array.isArray(res) ? res : (res?.items ?? res?.data ?? [])).map((p) => ({
    ...p,
    date: String(p.date).slice(0, 10),
  }));

export default function usePayments() {
  return useGet("payments", ["payments"], { select: normalize });
}
