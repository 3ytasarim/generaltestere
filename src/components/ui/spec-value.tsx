/** Teknik değer. Arapçada "42 V، ثلاثي الطور، 50 Hz" gibi karışık yönlü metinlerin sırası bozulmasın diye parçalar ayrı yalıtılır. */
export function SpecValue({ value }: { value: string }) {
  if (!/[\u0600-\u06FF]/.test(value)) return <bdi>{value}</bdi>;
  const parts = value.split("،").map((s) => s.trim());
  return (
    <span dir="rtl">
      {parts.map((s, i) => (
        <span key={i}>
          {i > 0 && "، "}
          <bdi>{s}</bdi>
        </span>
      ))}
    </span>
  );
}
