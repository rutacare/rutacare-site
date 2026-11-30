import { services } from "@/lib/services";
import Appointment from "../sections/Appointment";
import ServiceHero from "./ServiceHero";
import ServiceBody from "./ServiceBody";
import ServiceList from "./ServiceList";

/* Подстраница услуги — открывается кнопкой «Подробнее» на слайде. Шапка и подвал — общие. */
export default function ServicePage({ index }: { index: number }) {
  const service = services[index];
  return (
    <>
      <ServiceHero service={service} />
      <ServiceBody />
      <ServiceList />
      <Appointment />
    </>
  );
}
