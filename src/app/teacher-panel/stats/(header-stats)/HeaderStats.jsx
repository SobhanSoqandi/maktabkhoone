import { FiDollarSign } from "react-icons/fi";
import HeaderStatsCard from "./HeaderStatsCard";
import { toman } from "@/app/Utils/toPersianNumbers";

export default function HeaderStats({ total }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      <HeaderStatsCard icon={FiDollarSign} label="مجموع درآمد" value={toman(total)} unit="تومان" />
    </div>
  );
}
