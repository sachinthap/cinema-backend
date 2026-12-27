export function calculateTotal({ movie, hall, seats, promo }) {
  let subtotal = 0;
  for (const seat of seats) {
    const row = seat[0];
    let price = movie.price * hall.priceMultiplier;
    if (hall.vipRows.includes(row)) price += 3;
    subtotal += price;
  }
  let discount = 0;
  if (promo) discount = subtotal * (promo.discountPercent / 100);
  const total = +(subtotal - discount).toFixed(2);
  return { subtotal: +subtotal.toFixed(2), discount: +discount.toFixed(2), total };
}
