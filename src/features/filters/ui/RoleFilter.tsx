import type { FC } from "react";
import { Radiogroup } from "../../../shared/ui/radiogroup/radiogroup.tsx";
import { roleFilterOptions } from "../../../shared/lib/constants/constants.ts";

interface RoleFilterProps {
  selected: string;
  onChange: (value: string) => void;
}

export const RoleFilter: FC<RoleFilterProps> = ({
  selected = "Всё",
  onChange,
}) => {
  return (
    <Radiogroup
      name={"role-filter"}
      options={roleFilterOptions}
      selected={selected}
      onChange={onChange}
    />
  );
};
