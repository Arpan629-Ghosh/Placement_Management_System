/** Props for the empty-state message shown in dashboard sections. */
type EmptyStateProps = {
  title: string;
  subtitle?: string;
  description?: string;
};

const EmptyState = ({ title, subtitle }: EmptyStateProps) => {
  return (
    <div
      className="
      bg-white
      rounded-2xl
      border
      p-8
      text-center
    "
    >
      <h3 className="font-semibold">{title}</h3>

      <p className="text-sm text-gray-500 mt-2">{subtitle}</p>
    </div>
  );
};

export default EmptyState;
