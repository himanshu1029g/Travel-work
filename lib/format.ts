const inr = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

/** ₹1,250 */
export const formatINR = (n: number) => inr.format(Math.round(n));

/** 12,000 */
export const formatNumber = (n: number) => new Intl.NumberFormat("en-IN").format(n);
