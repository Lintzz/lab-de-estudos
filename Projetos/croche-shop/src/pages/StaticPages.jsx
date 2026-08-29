// Componente genérico para páginas de texto
const PageLayout = ({ title, children }) => (
  <div className="max-w-4xl mx-auto px-4 py-12">
    <h1 className="text-3xl font-bold text-pink-700 mb-6">{title}</h1>
    <div className="prose text-gray-600 leading-relaxed space-y-4">
      {children}
    </div>
  </div>
);

export const Sobre = () => (
  <PageLayout title="Sobre Nós">
    <p>
      A <strong>CrochêShop</strong> nasceu do sonho de levar carinho em forma de
      arte para todo o Brasil.
    </p>
    <p>
      Nossos artesãos trabalham com fios 100% algodão e muito amor em cada
      ponto. Fundada em 2024, nossa missão é colorir o mundo, um bonequinho de
      cada vez.
    </p>
  </PageLayout>
);

export const Politica = () => (
  <PageLayout title="Política de Entrega">
    <p>
      <strong>Prazos:</strong> O prazo de produção é de 5 dias úteis, mais o
      tempo de transporte dos Correios.
    </p>
    <p>
      <strong>Rastreio:</strong> Assim que postado, você receberá um código de
      rastreio por e-mail.
    </p>
    <p>
      <strong>Embalagem:</strong> Todos os produtos vão em caixas reforçadas e
      cheirosas!
    </p>
  </PageLayout>
);

export const Termos = () => (
  <PageLayout title="Termos de Uso">
    <p>Ao comprar na CrochêShop, você concorda que:</p>
    <ul className="list-disc pl-5">
      <li>As cores podem variar levemente devido à tela do seu monitor.</li>
      <li>Trocas somente em caso de defeito de fabricação (até 7 dias).</li>
      <li>
        O uso indevido dos bonecos (ex: dar para pets destruírem) não é coberto
        pela garantia.
      </li>
    </ul>
  </PageLayout>
);
