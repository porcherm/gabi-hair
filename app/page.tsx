import { business } from "../config/business";
import { seo } from "../lib/seo";
import {
  HeroCopy,
  Photo,
  Features,
  OfferGrid,
  Steps,
  FAQ,
  ContactPanel,
} from "../components/Common";

export const metadata = seo(
  "/",
  business.label + " em Cachoeirinha",
  business.subtitle,
);

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="wrap hero-inner">
          <HeroCopy eyebrow="Barbearia · Vila Bom Princípio" />
          <Photo />
        </div>
      </section>
      <OfferGrid title="Um corte para cada estilo" />
      <Features title="Escolha o seu atendimento" />
      <Steps title="Combine seu horário" />
      <FAQ />
      <ContactPanel />
    </>
  );
}
