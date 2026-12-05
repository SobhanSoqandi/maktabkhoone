import { req } from "@/app/(function)/request";
import SliderClient from "./SliderClient";

export default async function Slider() {
  const response = await req("/heroes/", { params: { active_only: true } });

  return <SliderClient sliders={response} />;
}
