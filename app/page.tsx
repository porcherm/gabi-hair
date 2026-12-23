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
      <section className="section gabi-signature">
        <div className="wrap split-story">
          <div>
            <p className="eyebrow">Seu estilo começa aqui</p>
            <h2>Converse sobre o corte que combina com você.</h2>
            <p>
              Escolha entre cabelo, barba e atendimento infantil e explique à
              equipe o acabamento que você quer levar para casa.
            </p>
          </div>
          <div className="info-stack">
            <div><h3>Referência</h3><p>Traga a ideia ou a foto do resultado desejado.</p></div>
            <div><h3>Conversa</h3><p>Alinhe o estilo e os detalhes do atendimento.</p></div>
            <div><h3>Agendamento</h3><p>Confirme o melhor horário pelo canal disponível.</p></div>
          </div>
        </div>
      </section>
      <Features title="Escolha o seu atendimento" />
      <Steps title="Combine seu horário" />
      <FAQ />
      <ContactPanel />
    </>
  );
}
