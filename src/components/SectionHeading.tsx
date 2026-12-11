import type { ReactNode } from "react";

type Props = {
  label: string;
  title: string;
  id?: string;
  /** Optional link or control shown on the right on wide screens. */
  action?: ReactNode;
};

const SectionHeading = ({ label, title, id, action }: Props) => (
  <div className="mb-5 mt-14 flex flex-wrap items-end justify-between gap-4">
    <div className="flex flex-col gap-2.5">
      <span className="bp-label">{label}</span>
      <h2 id={id} className="m-0 text-[28px] font-bold leading-tight md:text-[40px]">
        {title}
      </h2>
    </div>
    {action}
  </div>
);

export default SectionHeading;
