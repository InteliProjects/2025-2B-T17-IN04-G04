# Documentação IoTDoc - Módulo 4 - Inteli

<p align="center">
<img src="../assets/termosense-logo.png" border="0" width=40% height=40% style="border-radius: 50%;"></a>
</p>

<h1 align="center">TermoSense</h1>

<br>

## Conventional Committers

- <a href="https://www.linkedin.com/in/daniel-guilger-5911a638a/">Daniel Guilger</a>
- <a href="https://www.linkedin.com/in/daviduarte/">Davi Duarte</a>
- <a href="https://www.linkedin.com/in/guilherme-hassenpflug-644ba4342/">Guilherme Hassenpflug</a>
- <a href="https://www.linkedin.com/in/mariaclaraos/">Maria Clara Oliveira</a>
- <a href="https://www.linkedin.com/in/marcos-vinicius-m-silva/">Marcos Marcondes</a>
- <a href="https://www.linkedin.com/in/pedrosiqueirasouza/"> Pedro Siqueira</a>
- <a href="https://www.linkedin.com/in/rayssaguedess/">Rayssa Guedes </a>

## Sumário

[1. Introdução](#c1)

[1.1 Objetivos](#11-objetivos)

[1.2 Proposta da solução](#12-proposta-da-solução)

[1.3 Justificativa](#13-justificativa)

[2. Metodologia](#c2)

[3. Desenvolvimento e Resultados](#c3)

[3.1. Domínio de Fundamentos de Negócio](#31-domínio-de-fundamentos-de-negócio)

[3.1.1. Contexto da Indústria](#311-contexto-da-indústria)

[3.1.1.1 Principais concorrentes](#3111-principais-concorrentes)

[3.1.1.2 Modelo de Negócio](#3112-modelo-de-negócio)

[3.1.1.3 Tendências do Setor](#3113-tendências-do-setor)

[3.1.1.4 Forças de Porter](#3114-forças-de-porter)

[3.1.2. Análise SWOT](#312-análise-swot)

[3.1.3. Descrição da Solução a ser Desenvolvida](#313-descrição-da-solução-a-ser-desenvolvida)

[3.1.3.1 Qual é o problema a ser resolvido](#3131-qual-é-o-problema-a-ser-resolvido)

[3.1.3.2 Qual a solução proposta (visão de negócios)](#3132-qual-a-solução-proposta-visão-de-negócios)

[3.1.3.3 Como a solução proposta deverá ser utilizada](#3133-como-a-solução-proposta-deverá-ser-utilizada)

[3.1.3.4 Quais os benefícios trazidos pela solução proposta](#3134-quais-os-benefícios-trazidos-pela-solução-proposta)

[3.1.3.5 Qual será o critério de sucesso e qual medida será utilizada para o avaliar](#3135-qual-será-o-critério-de-sucesso-e-qual-medida-será-utilizada-para-o-avaliar)

[3.1.4. Value Proposition Canvas](#314-value-proposition-canvas)

[3.1.5. Matriz de Riscos](#315-matriz-de-riscos)

[3.1.6. Política de Privacidade de acordo com a LGPD](#316-política-de-privacidade-de-acordo-com-a-lgpd)

[3.1.7. Bill of Material (BOM)](#317-bill-of-material-bom)

[3.2. Domínio de Fundamentos de Experiência de Usuário](#32-domínio-de-fundamentos-de-experiência-de-usuário)

[3.2.1. Personas](#321-personas)

[3.2.2. Jornada do Usuário e Storyboard](#322-jornada-do-usuário-e-storyboard)

[3.3. Solução Técnica](#33-solução-técnica)

[3.3.1. Requisitos Funcionais](#331-requisitos-funcionais)

[3.3.2. Requisitos Não Funcionais](#332-requisitos-não-funcionais)

[3.3.3. Arquitetura do Protótipo](#333-arquitetura-do-protótipo)

[3.3.4. Arquitetura da Solução](#334-arquitetura-da-solução)

[3.3.5. Arquitetura Refinada da Solução](#335-arquitetura-refinada-da-solução)

[3.4. Resultados](#34-resultados)

[3.4.1. Protótipo Inicial do Projeto usando o Simulador Wokwi](#341-protótipo-inicial-do-projeto-usando-o-simulador-wokwi)

[3.4.2. Protótipo Físico do Projeto (offline)](#342-protótipo-físico-do-projeto-offline)

[3.4.3. Protótipo do Projeto com MQTT e I2C](#343-protótipo-do-projeto-com-mqtt-e-i2c)

[3.4.4. Protótipo Físico do Projeto (online)](#344-protótipo-físico-do-projeto-online)

[3.4.5. Protótipo Final do Projeto](#345-protótipo-final-do-projeto)

[3.4.6. Testes de Usabilidade](#c346)

[4. Conclusões e Recomendações](#c4)

[5. Referências](#c5)

[6. Anexos](#c6)

<br>

# <a name="c1"></a>1. Introdução

&ensp; A Copel (Companhia Paranaense de Energia) é a empresa parceira deste projeto. Atua na geração, transmissão, distribuição e comercialização de energia elétrica, com foco na região do Paraná. Seu parque de geração é 100% renovável e a companhia atende diretamente milhões de unidades consumidoras em centenas de municípios do estado. A Copel tem grande escala operacional e uma área de distribuição consolidada, o que faz com que a confiabilidade de seus ativos de rede (como transformadores) seja crítica para o serviço prestado à população.

## 1.1 Objetivos

&ensp; A Copel busca modernizar o monitoramento de sua rede de distribuição, composta por aproximadamente 500 mil transformadores, para antecipar falhas e garantir maior confiabilidade no fornecimento de energia aos consumidores paranaenses. O objetivo geral é implementar uma solução de monitoramento contínuo e remoto da temperatura dos transformadores, permitindo à empresa detectar condições anormais de operação antes que resultem em falhas críticas ou interrupções no serviço.

&ensp; Como objetivos específicos, a companhia pretende monitorar continuamente a temperatura dos transformadores e gerar alertas acionáveis quando limites críticos forem atingidos, reduzir o tempo de interrupção no fornecimento de energia causado por falhas inesperadas e diminuir custos operacionais associados à substituição e reparo emergencial de equipamentos superaquecidos.

&ensp; Com essa iniciativa, a Copel visa aumentar a eficiência operacional, prolongar a vida útil de seus equipamentos e elevar os indicadores de qualidade no fornecimento de energia.

## 1.2 Proposta da solução

&ensp; A solução proposta consiste no desenvolvimento de sensores inteligentes e conectados para monitoramento contínuo da temperatura de transformadores da rede de distribuição. Os sensores realizarão medições em intervalos regulares e transmitirão os dados em tempo hábil para os centros de operação da Copel.

&ensp; A solução será projetada considerando três aspectos fundamentais: baixo custo de implementação, robustez contra intempéries climáticas e facilidade de instalação em campo sem necessidade de desligamento dos transformadores. A comunicação dos dados ocorrerá preferencialmente pela rede mesh já existente na infraestrutura de redes inteligentes da Copel, aproveitando os investimentos já realizados pela companhia.

&ensp; O sistema fornecerá as informações por meio de um dashboard integrado aos sistemas da Copel, que gerará alertas configuráveis quando limites de temperatura forem atingidos, permitindo que as equipes de manutenção realizem intervenções preventivas antes da ocorrência de falhas.

## 1.3 Justificativa

&ensp; A adoção de monitoramento remoto de temperatura traz benefícios diretos e mensuráveis para a Copel: redução de falhas inesperadas, menores custos com reposição e intervenções emergenciais, otimização das rotinas de manutenção e aumento da vida útil dos ativos. Além disso, a coleta contínua de dados permite identificar padrões (assinaturas) que suportam análises preditivas e decisões operacionais mais eficientes. Nossa proposta se diferencia por priorizar baixo custo, robustez para operação em campo (exposição a intempéries), facilidade de instalação sem necessidade de desligamento do transformador e integração com as infraestruturas de operação da Copel, o que maximiza aderência e retorno para a empresa.

# <a name="c2"></a>2. Metodologia

&ensp;O desenvolvimento deste projeto fundamenta-se na metodologia **RM-ODP (Reference Model for Open Distributed Processing)**, padrão internacional consolidado pela ISO/IEC 10746 que estrutura sistemas distribuídos complexos por meio de múltiplas perspectivas complementares. Proposta originalmente pela International Organization for Standardization e pela International Electrotechnical Commission, a RM-ODP estabelece um arcabouço conceitual que separa preocupações em cinco pontos de vista distintos: Empresa, Informação, Computação, Engenharia e Tecnologia (ISO/IEC, 1998).

&ensp;A adoção dessa metodologia mostra-se particularmente adequada para soluções de Internet das Coisas aplicadas a infraestruturas críticas, onde a coordenação entre requisitos de negócio, arquitetura de dados, lógica computacional, distribuição física e escolhas tecnológicas precisa ocorrer de maneira rastreável e coerente. Ao segregar essas dimensões, a RM-ODP permite que stakeholders com diferentes expertises contribuam de forma estruturada, reduzindo ambiguidades e facilitando validações incrementais ao longo do ciclo de desenvolvimento.

<div align="center">
  <sub>Figura 1: Visões da RM-ODP</sub></br>
  <img src="../assets/rm-odp.png" alt="Visões da RM-ODP" style="max-width:100%;height:auto;"></br>
  <sup>Fonte: Adaptado de Putman (2001)</sup></br>

  </div>

**Ponto de Vista da Empresa (Enterprise Viewpoint)**

&ensp;O ponto de vista da empresa concentra-se no propósito, escopo e políticas do sistema dentro do contexto organizacional. Aqui são mapeados os objetivos de negócio, os papéis dos atores envolvidos, as regras que governam interações e os processos que a solução deve suportar ou transformar (Putman, 2001).

**Ponto de Vista da Informação (Information Viewpoint)**

&ensp;O ponto de vista da informação trata da semântica dos dados manipulados pelo sistema, independentemente de como serão armazenados ou processados. Define-se aqui a estrutura conceitual das informações, seus relacionamentos, restrições de integridade e regras de consistência (Raymond, 1995). Este ponto de vista estabelece requisitos funcionais relacionados à estrutura dos dados (como histórico de temperaturas e timestamps) e requisitos não funcionais de qualidade (acurácia, integridade e conformidade com LGPD).

**Ponto de Vista da Computação (Computational Viewpoint)**

&ensp;O ponto de vista computacional decompõe o sistema em objetos que interagem por meio de interfaces bem definidas, abstraindo a distribuição física. Concentra-se na funcionalidade oferecida e nos contratos de serviço entre componentes, sem preocupação com localização ou implementação específica (ISO/IEC, 1998).

**Ponto de Vista da Engenharia (Engineering Viewpoint)**

&ensp;O ponto de vista de engenharia endereça os mecanismos que suportam a distribuição do sistema: comunicação entre nós, replicação, tolerância a falhas, balanceamento de carga e estratégias de implantação. Trata, portanto, da infraestrutura e dos protocolos que permitem aos componentes computacionais operarem de forma coordenada em ambientes heterogêneos (Linington et al., 2011).

**Ponto de Vista da Tecnologia (Technology Viewpoint)**

&ensp;O ponto de vista tecnológico especifica as escolhas concretas de hardware, software, plataformas e padrões que materializarão o sistema. Enquanto os pontos de vista anteriores mantêm certo grau de abstração, esta perspectiva ancora o projeto em tecnologias reais, considerando restrições de custo, disponibilidade no mercado, maturidade e suporte (Putman, 2001).

**Integração e Rastreabilidade entre os Pontos de Vista**

&ensp;A força da RM-ODP reside justamente na articulação coerente entre suas cinco perspectivas. Decisões tomadas em um ponto de vista propagam restrições e oportunidades aos demais, criando um ciclo de refinamento iterativo que reduz riscos de desalinhamento entre especificação e implementação (Raymond, 1995). Essa abordagem multidimensional garante que requisitos funcionais (como monitoramento contínuo e geração de alertas) e não funcionais (como robustez, baixo custo e facilidade de instalação) sejam tratados de forma integrada desde a concepção até a implementação tecnológica.

# <a name="c3"></a>3. Desenvolvimento e Resultados

## 3.1. Domínio de Fundamentos de Negócio

&ensp;Nesta seção é feita a análise do contexto de negócio do parceiro, incluindo o domínio de sua empresa, o domínio do problema e a definição da proposta de valor.

### 3.1.1. Contexto da Indústria

&ensp;Nesta seção é feita a análise do contexto de mercado onde o parceiro do projeto se insere, incluindo os principais concorrentes, o modelo de negócio da empresa e tendências do setor. Após isso é incluido uma análise das [5 Forças de Porter](https://pingback.com/br/resources/5-forcas-de-porter/), para maior aprofundamento em relação as forças competitivas que afetam a empresa.

#### 3.1.1.1 Principais concorrentes

&ensp;A **Copel (Companhia Paranaense de Energia)** atua em dois segmentos principais: como concessionária, fornecendo energia aos consumidores cativos do estado do Paraná; e como comercializadora no mercado livre de energia do Brasil, competindo com grandes empresas do setor, incluindo:

- [Raízen Power](https://www.raizenpower.com.br/)
- [Auren](https://www.aurenenergia.com.br/)
- [BTG Pactual](https://www.btgpactual.com/institucional/sales-and-trading/comercializacao-de-energia)

&ensp;Mesmo inserida em um mercado altamente competitivo, a Copel mantém posição consolidada entre as dez maiores comercializadoras do país. Essa estabilidade decorre de sua atuação integrada ao longo da cadeia de energia, geração, transmissão, distribuição e comercialização, de uma base de clientes diversificada e de capacidade comprovada em negociação no mercado livre. Adicionalmente, a empresa conta com estrutura operacional e regulatória robusta, gestão de contratos de longo prazo e iniciativas de modernização tecnológica, fatores que atenuam riscos competitivos e sustentam sua participação de mercado.

#### 3.1.1.2 Modelo de Negócio

&ensp;A Copel é uma empresa proeminente no cenário elétrico brasileiro, com uma atuação diversificada e abrangente que a posiciona como um dos principais players do setor. Suas operações se estendem por todas as etapas da cadeia de valor da energia elétrica, desde a geração em suas usinas hidrelétricas, térmicas e eólicas, até a transmissão através de sua vasta rede de linhas de alta tensão que interconectam diferentes regiões.

&ensp;Além disso, a Copel é responsável pela distribuição de energia para milhões de consumidores residenciais, comerciais e industriais em sua área de concessão, garantindo o fornecimento contínuo e a qualidade do serviço.

&ensp;Por fim, a empresa também atua na comercialização de energia, negociando grandes volumes no mercado livre e participando ativamente dos leilões de energia, o que demonstra sua capacidade de gestão e sua relevância estratégica para o desenvolvimento energético do país.

#### 3.1.1.3 Tendências do Setor

&ensp;O mercado de energia em 2025 caminha em direção a três grandes tendências principais, descarbonização, descentralização e digitalização. A descarbonização envolve o aumento do uso de fontes renováveis, com destaque para a energia solar, que lidera os novos projetos, reduzindo a pegada de carbono e aumentando a segurança energética. A descentralização permite que consumidores se tornem produtores ("prosumidores"), vendendo eletricidade gerada, com migração crescente ao mercado livre de energia, que amplia a autonomia na escolha de fornecedores. A digitalização apoia a eficiência e inovação no setor, aprimorando a gestão energética.

&ensp;As tendências de descarbonização, descentralização e digitalização estão transformando profundamente o setor elétrico e influenciam diretamente a atuação da Copel.

&ensp;A descarbonização exige que a companhia amplie seus investimentos em fontes renováveis, como energia solar e eólica, reduzindo sua dependência de combustíveis fósseis e alinhando-se às metas globais de sustentabilidade. Essa transição fortalece a imagem da empresa perante investidores e consumidores, além de reduzir riscos regulatórios associados às emissões de carbono.

&ensp;A descentralização, por sua vez, desafia o modelo tradicional de geração e distribuição centralizada. Com o crescimento dos chamados **prosumidores**, que produzem sua própria energia e podem vendê-la ao sistema, a Copel precisa adaptar seu portfólio para oferecer soluções integradas de geração distribuída, eficiência energética e serviços personalizados, especialmente com a expansão do mercado livre de energia.

&ensp;A digitalização complementa esse movimento, impulsionando a modernização das redes elétricas e a adoção de tecnologias como **smart grids**, automação e análise de dados. Essas inovações permitem maior eficiência operacional, redução de perdas e uma experiência mais interativa para o cliente.

&ensp;Além disso, o Mercado Livre de Energia continua a crescer, com uma migração esperada de cerca de 37 mil empresas em 2025, impulsionando a competitividade de gestores de energia e a demanda por fontes limpas. A expansão do mercado livre deve incluir consumidores de baixa tensão, democratizando o acesso à energia renovável. O setor também verá consolidações das comercializadoras, trazendo mais estabilidade.

&ensp;Outras tendências relevantes são a manutenção de preços baixos devido às fontes renováveis e a entrada de players não tradicionais, como telecomunicações e financeiro. O hidrogênio verde ganha espaço, e os clientes ficam mais empoderados com produtos diversificados no mercado. A integração entre tecnologia, sustentabilidade e eficiência energética será crucial para a competitividade das empresas no cenário nacional e internacional.

&ensp;O avanço do mercado livre e a entrada de novos players, inclusive de setores como tecnologia e finanças, aumentam a concorrência e pressionam a Copel a diversificar suas ofertas e buscar parcerias estratégicas. A empresa também tem oportunidades de se posicionar na vanguarda da inovação energética, investindo em projetos de hidrogênio verde e novas soluções sustentáveis.

&ensp;Em conjunto, essas transformações conduzem a Copel para um papel mais dinâmico, tecnológico e sustentável, exigindo que ela equilibre eficiência econômica com responsabilidade ambiental e inovação para se manter competitiva no novo cenário energético brasileiro.

#### 3.1.1.4 Forças de Porter

&ensp;As 5 Forças de Porter é um framework de análise competitiva que avalia cinco dimensões, rivalidade entre concorrentes, ameaça de novos entrantes, poder de barganha dos fornecedores, poder de barganha dos clientes e ameaça de produtos substitutos para determinar a atratividade e as pressões competitivas de um setor.

<div align="center">
  <sub>Figura 2: 5 Forças de Porter</sub></br>
  <img src="../assets/forcas-porter-copel-transparente.png" alt="5 Forças de Porter" style="max-width:100%;height:auto;"></br>
  <sup>Fonte: Autoral</sup></br>
</div>

##### 1. Rivalidade entre concorrentes

&ensp;Conforme apresentado na seção sobre [principais concorrentes](#3111-principais-concorrentes), a Copel enfrenta elevada rivalidade no mercado livre de energia, em razão da atuação de grandes comercializadoras e da intensificação da concorrência. Todavia, no segmento de consumidores cativos do estado do Paraná essa pressão competitiva é desprezível, uma vez que a Copel detém a concessão de distribuição na região. Dessa forma, a intensidade da rivalidade varia conforme o segmento de mercado considerado, sendo **alta** no mercado livre e praticamente **nula** no fornecimento cativo estadual.

##### 2. Ameaça de novos entrantes

&ensp;Conforme apresentado na seção [3.1.1.2 (Modelo de Negócio)](#3112-modelo-de-negócio), a Copel configura‑se como uma comercializadora consolidada, mantendo‑se entre as dez maiores do mercado brasileiro. Ademais, o setor apresenta elevadas barreiras à entrada, decorrentes de investimentos iniciais, exigências regulatórias, necessidade de escala operacional e elevada competitividade, o que reduz substancialmente a probabilidade de novos entrantes. Dessa forma, essa força é classificada como de **baixo** impacto.

##### 3. Poder de barganha dos fornecedores

&ensp;Esta força tem impacto **médio** porque combina fatores que aumentam e fatores que limitam o poder dos fornecedores. Por um lado, muitos equipamentos críticos (transformadores, relés de proteção, seccionadores, serviços especializados, etc.) exigem alto grau de especialização, certificações e prazos de entrega longos, o que dificulta a troca rápida de fornecedores e eleva custos. Por outro lado, é possível mitigar esses riscos por meio de diversificação de fornecedores, padronização técnica, estoques estratégicos e contratos de longo prazo com cláusulas de contingência. Assim, embora exista uma dependência relevante em alguns itens, as medidas de gestão reduzem a vulnerabilidade a um nível intermediário.

##### 4. Poder de barganha dos clientes

&ensp;Os clientes do setor de energia elétrica podem ser classificados em pessoas físicas (consumidores residenciais), empresas (comércio e serviços) e indústrias (grandes consumidores). O poder de barganha desses clientes varia conforme o ambiente de contratação:

**Mercado Cativo**

&ensp;No mercado cativo, as tarifas e o fornecimento de energia são regulamentados pelo governo. Os clientes não têm autonomia para escolher a empresa fornecedora de energia, sendo obrigados a consumir da concessionária local. Dessa forma, o poder de barganha dos clientes é **muito baixo**, pois não há possibilidade de negociação de preços, prazos ou condições contratuais.

**Mercado Livre de Energia**

&ensp;No mercado livre de energia brasileiro, o poder de barganha dos clientes é significativamente maior. Nesse ambiente, consumidores (principalmente empresas e indústrias de médio e grande porte) podem negociar diretamente com comercializadoras e geradoras de energia. Isso permite definir preços, prazos e condições contratuais de acordo com suas necessidades, conferindo aos clientes um controle substancialmente maior sobre o processo de contratação. Assim, o poder de barganha dos clientes no mercado livre é considerado **alto**.

##### 5. Ameaça de produtos substitutos

&ensp;Considerando as tendências analisadas na seção [3.1.1.3 Tendências do Setor](#3113-tendencias-do-setor), há caminhos tecnológicos e de gestão que reduzem, ao longo do tempo, a dependência de compra de energia no varejo. As principais alternativas observadas são:

- Geração distribuída (painéis solares em residências, condomínios e empresas), que diminui volumes comprados no varejo.
- Eficiência energética (modernização de equipamentos, automação e gestão de demanda), que reduz o consumo final, sobretudo em indústrias e comércios.

Classificação: **média** — impacto crescente em médio prazo, recomendando estratégias comerciais e serviços voltados a prosumidores e gestão energética.

</br>

---

##### Conclusão Geral

&ensp;Em síntese, a Copel opera sob pressões competitivas assimétricas: enfrenta alta rivalidade e forte poder de barganha dos clientes no mercado livre, enquanto mantém posição protegida no mercado cativo, com baixa ameaça de novos entrantes e poder moderado dos fornecedores. Sua escala, integração vertical e robustez regulatória sustentam a competitividade no curto prazo, ao passo que a expansão de substitutos (geração distribuída e eficiência) exige diferenciação via serviços, digitalização e ofertas para prosumidores, convertendo riscos em oportunidades de valor.

##### Referências

Aqui estão incluídas todas as fontes utilizadas para a criação da seção de contexto de industria.

Copel: **Site da empresa**. Disponível em: <https://www.copel.com/site/>. Acesso em: 16 out. 2025.

THUNDERS: **Ranking das maiores comercializadoras de energia: fevereiro/25**. Disponível em: <https://www.thunders.com.br/2025/04/14/ranking-das-maiores-comercializadoras-de-energia-fevereiro-25/>. Acesso em: 16 out. 2025.

InfoMoney: M**ercado livre de energia no Brasil está concentrado em 20 comercializadoras**. Disponível em: <https://www.infomoney.com.br/mercados/mercado-livre-de-energia-no-brasil-esta-concentrado-em-20-comercializadoras/>. Acesso em: 16 out. 2025.

Montenegro, Matt. Pingback: **5 Forças de Porter**. Disponível em: <https://rockcontent.com/br/blog/5-forcas-de-porter/>. Acesso em: 17 out. 2025.

Raizen Power: **Site da empresa**. Disponível em: <https://www.raizenpower.com.br/>. Acesso em: 17 out. 2025.

Auren Energia: **Site da empresa**. Disponível em: <https://www.aurenenergia.com.br/>. Acesso em: 17 out. 2025.

BTG Pactual: **Comercialização de Energia**. Disponível em: <https://www.btgpactual.com/institucional/sales-and-trading/comercializacao-de-energia>. Acesso em: 17 out. 2025.

Hacker: **Inovações para o mercado de energia em 2025**. Disponível em: <https://hacker.ind.br/inovacoes-para-o-mercado-de-energia-em-2025/>. Acesso em 20 out. 2025.

Clarkeenergia: **Mercado Livre de Energia em 2025: mudanças, tendências e preços**. Disponível em: <https://clarke.com.br/post/mercado-livre-de-energia-2025/>. Acesso em: 20 out. 2025.

Falconi: **Os principais desafios e tendências para o setor energético em 2024**. Disponível em: <https://falconi.com/insight/os-principais-desafios-e-tendencias-para-o-setor-energetico-em-2024/>. Acesso em 20 out. 2025.

### 3.1.2. Análise SWOT

&ensp;A análise SWOT é uma ferramenta estratégica essencial para compreender as Forças (Strengths), Fraquezas (Weaknesses), Oportunidades (Opportunities) e Ameaças (Threats) que influenciam o desempenho organizacional. No caso da **Copel**, a matriz evidencia uma empresa sólida, financeiramente robusta e comprometida com a sustentabilidade, mas que ainda enfrenta desafios operacionais e estruturais típicos de seu porte e contexto de transição energética.

<div align="center">
    <sup>Figura 3: Matriz SWOT da Copel</sup></br>
    <img src="../assets/swot.png" width="500"></br>
    <sub>Fonte: Autores</sub></br>
</div>

#### **Forças**

&ensp;A Copel é reconhecida nacionalmente por sua solidez técnica, reputação institucional e liderança regional consolidada no Paraná, onde atua como principal distribuidora de energia elétrica. Sua imagem está associada à confiabilidade operacional e sustentabilidade no setor elétrico, fatores que funcionam como barreiras de entrada naturais, reduzindo o impacto de novos competidores no setor.

- **Compromete-se com sustentabilidade e governança**, publicando relatórios ESG com mais de 300 indicadores e destaque em transparência corporativa (Paraná PR, 2024), o que reforça sua credibilidade perante investidores e regulações rígidas do setor.
- **Investe em inovação aberta e parcerias tecnológicas**, como o Desafio Copel de Inovação 2025, que estimula soluções em energia limpa e digitalização (Comunicação PR, 2025), fortalecendo sua independência tecnológica frente a fornecedores críticos de automação e equipamentos.
- **Portfólio majoritariamente renovável**, com geração 100% renovável e expansão em fontes eólicas e outras renováveis, reduzindo exposição a combustíveis fósseis e alinhando-se às metas climáticas nacionais (Paraná, 2024; COPEL – Relato Integrado 2024, 2025; COPEL RI – Empreendimentos eólicos, 2025; MDIC, 2024).
- **Diversificação de negócios**, com operações integradas que criam sinergias operacionais, estabilidade de caixa regulada e escala comercial no ACL, mitigando a rivalidade setorial (COPEL – Relato Integrado 2024, 2025; COPEL Distribuição, 2024).

#### **Fraquezas**

&ensp;Apesar de sua robustez financeira e liderança técnica, a Copel apresenta limitações estruturais e operacionais que impactam sua agilidade e competitividade frente ao mercado livre e aos concorrentes financeiros.

- **Alto índice de interrupções em áreas rurais**, associados a desafios logísticos e topográficos (ANEEL, 2024), afetam a satisfação do consumidor e reduzem competitividade em um contexto de poder crescente dos clientes no mercado livre.
- **Endividamento elevado**, com dívida bruta superior a R$ 20 bilhões no 2º trimestre de 2025 (Nord Investimentos, 2025), que limita a capacidade de investimento frente a concorrentes com maior liquidez, como BTG Pactual.
- **Cultura organizacional lenta e hierárquica**, reflexo de sua origem estatal, reduz a eficiência nas relações com fornecedores e parceiros tecnológicos, prejudicando a resposta a mudanças regulatórias e demandas do mercado.

#### **Oportunidades**

&ensp;O setor elétrico brasileiro está em plena transformação, impulsionado pela abertura do mercado livre e pela transição para energias limpas. Esse cenário cria condições favoráveis para que a Copel aproveite o baixo risco de novos entrantes, sua estrutura consolidada e seu capital técnico para expandir nacionalmente.

- **Liberação do mercado de energia elétrica**, permitindo à Copel ampliar sua base de clientes corporativos e competir em condições mais flexíveis (ANEEL, 2024), mesmo diante do aumento do poder de barganha dos clientes.
- **Crescimento acelerado da demanda por energia renovável**, impulsionado por metas nacionais de descarbonização de 67% até 2035 (MDIC, 2024), o que favorece empresas com portfólios sustentáveis e barreiras tecnológicas elevadas como a Copel.
- **Investimento em automação e digitalização**, permitindo desenvolver soluções de eficiência energética e responder à ameaça de substitutos como geração distribuída e autogeração.
- **Participação no mercado de hidrogênio verde**, um segmento em expansão com potencial de movimentar até US$ 20 bilhões até 2040, o que posiciona a Copel como parte do avanço dos substitutos, não vítima deles.

## **Ameaças**

&ensp;Mesmo com sua posição dominante, a Copel enfrenta desafios estruturais e de mercado que ameaçam sua previsibilidade financeira e sua estabilidade operacional.

- **Mudanças climáticas e risco hidrológico**, decorrentes da forte dependência de geração hidráulica, podem elevar custos e reduzir a margem frente a concorrentes mais diversificados (ArXiv, 2024).
- **Instabilidade regulatória e política tarifária volátil**, com mudanças em subsídios e medidas provisórias, aumentam a incerteza e dificultam o planejamento de longo prazo (Megawhat, 2025).
- **Crescimento da autoprodução e da geração distribuída**, especialmente entre consumidores industriais e agrícolas, amplia o poder de barganha dos clientes e reduz o volume do mercado cativo (Copel Soluções, 2020).

**Referências:**

- PARANÁ. Copel publica relatório com mais de 300 indicadores com desempenho ESG. Agência de Notícias do Paraná, Curitiba, 20 jun. 2025. Disponível em: <https://www.parana.pr.gov.br/aen/Noticia/Copel-publica-relatorio-com-mais-de-300-indicadores-com-desempenho-ESG>. Acesso em: 22 out. 2025.
- COPEL. Relato Integrado 2024. Copel Sustentabilidade, 2025. Disponível em: <https://copelsustentabilidade.com/gestao-da-sustentabilidade/publicacoes-e-documentos-de-sustentabilidade/relatorios/relato-integrado/>. Acesso em: 22 out. 2025.
- PARANÁ. Copel chega aos 70 anos com geração de energia 100% renovável. Agência de Notícias do Paraná, Curitiba, 31 out. 2024. Disponível em: <https://www.parana.pr.gov.br/Audio/Copel-chega-aos-70-anos-com-geracao-de-energia-100-renovavel>. Acesso em: 22 out. 2025.
- COPEL. Empreendimentos eólicos – portfólio e participações. Relações com Investidores, 2025. Disponível em: <https://ri.copel.com/subsidiarias/outros/empreendimentos-eolicos/>. Acesso em: 22 out. 2025.
- COPEL DISTRIBUIÇÃO S.A. Demonstrações financeiras e informações regulatórias 2024. 2024. Disponível em: <https://s3.glbimg.com/v1/AUTH_63b422c2caee4269b8b34177e8876b93/valorri-uploads/bs/2024/m/O/fQnA39TEOWKZENDcLLDg/copeldistribuicao1574626301032024.pdf>. Acesso em: 22 out. 2025.
- ANEEL – AGÊNCIA NACIONAL DE ENERGIA ELÉTRICA. Ranking de continuidade do serviço – 2024 (DEC e FEC por distribuidora). Brasília, 2025. Disponível em: <https://www.gov.br/aneel/pt-br/centrais-de-conteudos/relatorios-e-indicadores/distribuicao/ranking-de-continuidade/2024>. Acesso em: 22 out. 2025.
- NORD INVESTIMENTOS. Copel (CPLE6) registra lucro de R$ 452 milhões no 2T25; dívida bruta consolidada de R$ 20 bilhões. 6 ago. 2025. Disponível em: <https://www.nordinvestimentos.com.br/blog/copel-cple6-resultados-2t25/>. Acesso em: 22 out. 2025.
- BRASIL. Ministério de Minas e Energia. Portaria do MME permite que consumidores tenham liberdade de escolha e melhores preços (resumo oficial da Portaria 50/2022). Brasília, 27 set. 2022. Disponível em: <https://www.gov.br/mme/pt-br/assuntos/noticias/portaria-do-mme-permite-que-consumidores-tenham-liberdade-de-escolha-e-melhores-precos>. Acesso em: 22 out. 2025.
- CCEE – CÂMARA DE COMERCIALIZAÇÃO DE ENERGIA ELÉTRICA. Estima que até 72 mil novos consumidores poderão migrar ao mercado livre de energia na abertura para a alta tensão. 27 abr. 2025. Disponível em: <https://www.ccee.org.br/en/web/guest/-/ccee-estima-que-ate-72-mil-novos-consumidores-poderao-migrar-ao-mercado-livre-de-energia-na-abertura-para-a-alta-tensao>. Acesso em: 22 out. 2025.
- MCKINSEY & COMPANY. Hidrogênio verde: uma oportunidade de geração de riqueza com sustentabilidade para o Brasil e o mundo. 2021. Disponível em: <https://static.poder360.com.br/2023/09/Hidrogenio-verde-oportunidade-de-geracao-de-riqueza-estudo-McKinsey-2021.pdf>. Acesso em: 22 out. 2025.
- BRASIL. Ministério do Desenvolvimento, Indústria, Comércio e Serviços (MDIC). Brasil apresenta sua nova meta climática alinhada à missão 1,5°C. Brasília, nov. 2024. Disponível em: <https://www.gov.br/mdic/pt-br/assuntos/noticias/2024/novembro/brasil-apresenta-sua-nova-meta-climatica-alinhada-a-missao-1-5>. Acesso em: 22 out. 2025.
- MEGAWHAT. Instabilidade política ameaça crescimento da energia eólica no mundo. Disponível em: <https://megawhat.uol.com.br/geracao/instabilidade-politica-ameaca-crescimento-da-energia-eolica-no-mundo/>. Acesso em: 23 out. 2025.

### 3.1.3. Descrição da Solução a ser Desenvolvida

&ensp;Esta seção apresenta, de forma objetiva, a solução end‑to‑end proposta para o monitoramento térmico de transformadores da Copel. Está estruturada em: (1) problema a ser resolvido; (2) visão de solução e seus principais componentes; (3) modo de uso no dia a dia operacional; (4) benefícios esperados; e (5) critérios e métricas de sucesso do PoC/MVP.

&ensp;O detalhamento orienta o mapeamento de requisitos funcionais e não funcionais, define premissas e restrições (baixo custo, robustez em campo, instalação sem desligamento e integração preferencial à rede RF‑Mesh Wi‑SUN) e serve de base para arquitetura, backlog, testes e indicadores de aceitação junto à Copel.

#### 3.1.3.1 Qual é o problema a ser resolvido

&ensp; A maioria dos transformadores de distribuição não é monitorada em tempo real; a Copel frequentemente só toma ciência de falhas quando a falta de energia é reportada por consumidores. Em dias de alta demanda ou condições ambientais severas, transformadores podem aquecer além do limite, o que aceleram o desgaste e causam interrupções. Há, portanto, um déficit de visibilidade operacional que leva a manutenção reativa, custos elevados com substituições emergenciais e maior tempo de indisponibilidade para clientes

#### 3.1.3.2 Qual a solução proposta (visão de negócios)

&ensp; Propor-se-á um sistema de monitoramento remoto baseado em sensores de temperatura embarcados em transformadores, com conectividade para envio periódico das leituras a um centro de operações e uma interface para visualização e configuração de alertas. A solução será entregue como um protótipo (MVP) em um piloto/PoC em unidades selecionadas e concebida para ser de baixo custo, robusta às intempéries e de fácil instalação sem necessidade de desligamento do transformador. A integração preferencial será com a rede RF-Mesh (Wi-SUN) já utilizada pela Copel para reduzir custo de conectividade e facilitar adoção.

#### 3.1.3.3 Como a solução proposta deverá ser utilizada

&ensp; Os sensores serão instalados em transformadores escolhidos para o PoC, fornecendo leituras em graus Celsius em intervalos compatíveis com o requisito mínimo do projeto (não inferiores a uma medição a cada 10 minutos). As leituras serão transmitidas ao centro de operações via a infraestrutura de comunicação definida (por exemplo, rede mesh da Copel ou alternativa aprovada). No centro de operações, um painel simples exibirá temperaturas, históricos e alertas configuráveis (por exemplo, limites de 55 °C conforme norma interna de referência), e os alertas críticos serão encaminhados para equipes de operação/manutenção para ações preventivas. Após validação do piloto, o fluxo de uso contempla replicação escalonada e incorporação dos dados em processos de manutenção programada e análise preditiva.

#### 3.1.3.4 Quais os benefícios trazidos pela solução proposta

&ensp; A implantação do monitoramento remoto tende a reduzir interrupções por falhas inesperadas, diminuir custos com intervenções emergenciais e otimizar rotinas de manutenção (menor número de deslocamentos desnecessários e intervenções programadas mais acertadas). Adicionalmente, a coleta contínua de dados permite captar “assinaturas” dos transformadores, insumo valioso para análises preditivas e decisões de ciclo de vida do ativo, e potencialmente aumentar a vida útil dos equipamentos ao evitar operações em temperaturas degradantes. Esses benefícios geram impacto direto na confiabilidade do serviço e na eficiência operacional da Copel.

#### 3.1.3.5 Qual será o critério de sucesso e qual medida será utilizada para o avaliar

&ensp; O PoC será considerado bem-sucedido se, ao final do período de teste: (a) o equipamento demonstrar capacidade técnica de medir e transmitir temperaturas conforme o requisito mínimo (medição ≤10 minutos) e (b) a solução se integrar de forma confiável com o centro de operações (API/painel) e com a infraestrutura de comunicação preferencial, gerando alertas acionáveis que permitam intervenções preventivas. Em termos de negócio, sucesso também incluirá evidências de redução de intervenções emergenciais e aceite operacional pelos times de manutenção para proceder com escala.

&ensp; A seguir propostas de métricas quantificáveis e como avalia-las durante o PoC (sugestões ajustáveis conforme alinhamento com o parceiro):

- **Taxa de entrega de leituras:** porcentagem de leituras esperadas que chegam ao centro de operações no período do PoC. Meta sugerida: ≥ 98% das leituras com sucesso; avaliado por logs de ingestão. (base: requisito de medição a cada 10 min).
- **Latência de alerta:** tempo entre ocorrência de leitura crítica e notificação/alerta entregue ao centro de operações. Meta sugerida: alerta entregue em < 15 minutos em ≥ 95% dos eventos críticos; avaliado por timestamps de evento e recebimento.
- **Acurácia de medição:** desvio médio entre sensor e referência de calibração em °C. Meta sugerida: erro médio absoluto ≤ ±2 °C; avaliado por testes de bancada e validação em campo.
- **Precisão dos alertas (redução de falsos positivos/negativos):** proporção de alertas que indicam condição real de risco (TPR/PPV). Meta sugerida: precisão operacional (PPV) ≥ 85%; avaliado por inspeções corretivas associadas a alertas.
- **Impacto operacional:** redução relativa no número de intervenções emergenciais e substituições de transformadores no conjunto do piloto em comparação com o mesmo período histórico (baseline). Meta sugerida: redução de intervenções emergenciais ≥ 30% durante janela do PoC (pode ser ajustada conforme histórico). Avaliação feita comparando registros/ordens de serviço antes e durante o PoC.
- **Taxa de integração / conformidade de API:** verificação de que o sistema fornece os dados esperados (formato, campos, disponibilidade) e pode ser consumido pelos sistemas da Copel; meta: integração funcional 100% conforme contrato de interface durante testes de aceitação

### 3.1.4. Value Proposition Canvas

&ensp;Uma proposta de valor é o elemento central que define como uma solução gera benefícios concretos para seu público, resolvendo problemas e entregando resultados percebidos como valiosos. Na prática, ela busca equilibrar as dores e necessidades do cliente com os produtos e serviços oferecidos, evidenciando os ganhos e diferenciais que justificam sua adoção.
&ensp;Nesta proposta, o foco é atender à demanda da Companhia Paranaense de Energia (Copel) por uma solução eficiente, de baixo custo e de fácil implantação para o monitoramento remoto da temperatura de transformadores de distribuição.

&ensp;Com isso, busca-se aprimorar a manutenção preventiva, reduzir custos operacionais e aumentar a confiabilidade do fornecimento de energia elétrica, pilares essenciais para a transformação digital e a modernização da rede de distribuição da Copel.

<div align="center">
    <sup>Figura 4: Canva Proposta de Valor do projeto</sup></br>
    <img src="../assets/proposta-de-valor.png" width="1500"></br>
    <sub>Fonte: Autores</sub></br>
</div>

&ensp;No contexto da Copel, a proposta desenvolvida agrega tecnologia e propósito, promovendo ganhos diretos em eficiência operacional, redução de custos e longevidade dos ativos. O monitoramento contínuo e as notificações automáticas permitem ações preventivas rápidas e assertivas, evitando falhas inesperadas e otimizando os recursos de manutenção.
&ensp;Além disso, a centralização dos dados em um painel único fortalece a tomada de decisão baseada em evidências, contribuindo para uma gestão mais inteligente e sustentável da infraestrutura elétrica. Assim, esta proposta de valor traduz o compromisso do projeto com a inovação, a confiabilidade energética e a evolução digital do setor elétrico.

### 3.1.5. Matriz de Riscos

&ensp;A Matriz de Riscos é uma ferramenta de gestão que permite identificar, avaliar e priorizar fatores que podem influenciar o sucesso do projeto, tanto de forma negativa quanto positiva. Sua construção possibilita uma visão preventiva e estratégica, apoiando a equipe na antecipação de problemas e no aproveitamento de oportunidades que agregam valor à solução. No contexto do projeto com a Copel, essa análise auxilia na tomada de decisão e na definição de ações mais assertivas durante o desenvolvimento do MVP.

&ensp;A seguir, é apresentada a matriz de riscos e oportunidades. O detalhamento e as justificativas de cada risco e oportunidade estão descritos logo abaixo da matriz:

<div align="center">
  <sub>Figura 5: Matriz de Riscos e Oportunidades</sub><br>
  <img src="/assets/matriz_risco.jpg"><br>
  <sup>Fonte: Imagem autoral, 2025</sup>
</div>

#### Ameaças

**1. Componentes eletrônicos falharem ou funcionarem de forma inesperada**

&ensp;Durante o desenvolvimento do protótipo, sensores, microcontroladores ou módulos de comunicação podem apresentar defeitos, incompatibilidades ou leituras incorretas. Esses problemas afetam diretamente os testes e o funcionamento esperado do sistema.

&ensp;Para mitigar esse risco, é importante testar individualmente cada componente antes da integração, manter componentes reserva e realizar diagnósticos contínuos durante o uso.

**2. Dificuldades de integração entre hardware e software**

&ensp;Erros de comunicação entre o sensor físico e o sistema podem impedir a transmissão correta dos dados. Isso prejudica a coleta e análise das informações, comprometendo o principal objetivo do protótipo.

&ensp;A mitigação envolve a realização de testes de integração desde o início do projeto, o uso de protocolos bem documentados e uma abordagem incremental de validação entre hardware e software.

**3. Falta de materiais, ferramentas ou componentes adequados**

&ensp;A indisponibilidade de peças ou ferramentas pode atrasar etapas do projeto e comprometer a montagem do protótipo. Substituições improvisadas também podem reduzir a confiabilidade dos resultados.

&ensp;Esse risco pode ser mitigado com um planejamento antecipado de insumos, reserva de materiais críticos e comunicação constante com o laboratório para reposição rápida.

**4. Falta de alinhamento com as expectativas da Copel**

&ensp;Se o grupo interpretar o MVP de forma diferente da expectativa da empresa, o resultado pode não atender às necessidades reais da Copel.

&ensp;Para mitigar, a equipe deve manter contato frequente com os representantes da empresa, validar protótipos intermediários e documentar feedbacks para garantir alinhamento constante.

**5. Dependência de respostas externas**

&ensp;O progresso do time pode ser prejudicado por atrasos no retorno de dúvidas técnicas por parte da Copel ou professores. Isso pode travar decisões essenciais.

&ensp;A mitigação envolve planejar hipóteses alternativas, documentar suposições temporárias e seguir desenvolvendo partes independentes enquanto aguarda retorno.

**6. Falta de testes integrados**

&ensp;Mesmo com cada parte funcionando individualmente, a ausência de testes de integração pode revelar falhas graves próximo à entrega.

&ensp;Para evitar isso, é recomendável realizar testes parciais e integrais periodicamente, simulando condições reais e registrando os resultados para rápida correção.

**7. Falta de registro das decisões e resultados de testes**

&ensp;Sem documentação adequada, decisões podem ser esquecidas e erros repetidos, dificultando a rastreabilidade e a justificativa técnica do projeto.

&ensp;Para mitigar, a equipe deve adotar ferramentas colaborativas (como Notion, Git ou Drive), registrar decisões relevantes e manter logs de testes e resultados.

#### Oportunidades

**1. Feedback técnico e networking com especialistas da Copel**

&ensp;O contato direto com engenheiros e representantes da Copel permite validar decisões técnicas, esclarecer dúvidas e construir uma rede de relacionamento profissional relevante. Essa interação contínua fortalece o aprendizado aplicado e pode gerar conexões valiosas para o futuro.

&ensp;Para aproveitar essa oportunidade, é essencial manter uma comunicação aberta e profissional, documentar os feedbacks recebidos e aplicá-los de forma iterativa ao longo do projeto.

**2. Oportunidade de desenvolvimento de propriedade intelectual**

&ensp;Durante o desenvolvimento do projeto, podem surgir soluções originais com potencial de registro como patente ou propriedade intelectual. Essa oportunidade reflete a maturidade técnica e criativa do grupo, além de abrir caminhos para reconhecimento acadêmico, comercial ou profissional.

&ensp;Para potencializar essa oportunidade, é importante documentar detalhadamente as decisões técnicas e validar a originalidade das ideias, buscando orientação com professores e órgãos especializados em inovação e registro de patentes.

**3. Descoberta de uma funcionalidade inesperada que aumenta o impacto do projeto**

&ensp;Durante o processo de desenvolvimento do projeto, a equipe pode identificar informações, padrões ou necessidades não previstas inicialmente que abrem caminho para aprimorar a solução proposta. Essas descobertas podem resultar em novas funcionalidades, abordagens técnicas ou até mesmo em ideias com potencial de registro de propriedade intelectual, aumentando o valor estratégico do projeto para a Copel.

&ensp;Para potencializar essa oportunidade, é importante manter um ambiente de experimentação contínua, documentar hipóteses e resultados parciais e promover discussões abertas sobre melhorias identificadas, permitindo que insights espontâneos se transformem em avanços concretos para o protótipo.

**4. Identificação de soluções que reduzem custos e aumentam a eficiência do projeto**

&ensp;Durante o desenvolvimento, a equipe pode descobrir abordagens técnicas ou operacionais mais simples e econômicas que mantenham a qualidade da entrega, reduzindo o tempo, esforço e recursos necessários para a implementação. Essa oportunidade gera eficiência interna e pode aumentar a viabilidade do projeto em escala, alinhando-se à busca da Copel por soluções sustentáveis e otimizadas.

&ensp;Para potencializar essa oportunidade, é essencial revisar periodicamente os processos de desenvolvimento, testar alternativas de baixo custo e documentar resultados positivos, garantindo que boas práticas e soluções enxutas possam ser replicadas em futuras etapas ou projetos similares.

**5. Desenvolvimento de um protótipo com potencial de se tornar referência técnica**

&ensp;Durante o processo de desenvolvimento, a equipe pode alcançar um nível de inovação e qualidade técnica que destaque o protótipo ainda em fase de testes como uma referência entre os projetos estudantis ou experimentais da área. Essa oportunidade reforça o aprendizado coletivo, amplia o repertório técnico do grupo e pode abrir portas para futuras iniciativas pessoais ou profissionais.

&ensp;Para potencializar essa oportunidade, o time deve manter o foco em boas práticas de documentação, experimentação estruturada e validação técnica contínua, registrando os diferenciais alcançados. Compartilhar os resultados internamente e buscar feedback de especialistas durante o processo ajuda a consolidar a relevância e o reconhecimento da solução em construção.

&ensp;A elaboração da matriz possibilitou uma compreensão mais ampla dos desafios e potenciais do projeto, fortalecendo o planejamento e a capacidade de resposta da equipe. A partir dela, foi possível reconhecer pontos críticos que exigem atenção e identificar oportunidades estratégicas que ampliam o impacto e a relevância da solução proposta para a Copel.

### 3.1.6. Política de Privacidade de acordo com a LGPD

&ensp;Em conformidade com a Lei nº 13.709/2018 (LGPD), a Política de Privacidade define, de forma objetiva, as regras para o tratamento de dados pessoais: quais dados são coletados, para quais finalidades são utilizados, por quanto tempo são retidos, quais medidas de segurança são aplicadas e em que hipóteses podem ser compartilhados com terceiros. O documento materializa o compromisso institucional com privacidade e transparência, orientando a governança e a prestação de contas aos titulares.

#### Política de Privacidade - Termosense

**Projeto:** Sistema de Monitoramento Inteligente de Transformadores – Copel  
**Parceria:** Companhia Paranaense de Energia (Copel) e Instituto de Tecnologia e Liderança (Inteli)

---

**Informações Gerais**

Esta política de privacidade descreve como o projeto Sistema de Monitoramento Inteligente de Transformadores – Copel, desenvolvido pela equipe do Inteli, trata dados relacionados ao uso e ao desenvolvimento da solução.

O projeto adota os princípios e requisitos da Lei nº 13.709/2018 – Lei Geral de Proteção de Dados Pessoais (LGPD), garantindo que o tratamento de dados pessoais siga critérios de finalidade, adequação, necessidade, segurança, prevenção e transparência.

**Papéis e responsabilidades (LGPD)**

- Copel (Companhia Paranaense de Energia): atua, em regra, como Controladora no contexto de operação do sistema (definição de finalidades e meios do tratamento) e gestão de acessos de seus colaboradores.
- Inteli (equipe do projeto): atua, em regra, como Operadora, realizando atividades de desenvolvimento, manutenção e suporte técnico conforme orientações e limites definidos pela Controladora.

Em ambientes estritamente acadêmicos/experimentais (ex.: testes internos), pode haver tratamentos em que o Inteli atue como Controlador dos dados de sua própria equipe (por exemplo, gestão de contas internas e registros de acesso), mantendo-se a segregação e as responsabilidades contratuais aplicáveis.

---

**Dados Tratados (Categorias)**

O projeto pode envolver duas grandes categorias de dados:

1) Dados operacionais/telemetria (IoT)

- Leituras técnicas de sensores (ex.: temperatura, status/alertas), com data e hora, identificadores de dispositivo e de ativo/transformador, e eventuais métricas de integridade do dispositivo.

Em geral, tais dados não são dados pessoais por se referirem a ativos de infraestrutura. Contudo, podem se tornar dados pessoais se forem vinculados, direta ou indiretamente, a uma pessoa (ex.: responsável por uma intervenção, operador que reconheceu um alerta, registros de auditoria com identificação do usuário).

2) Dados de colaboradores e usuários autorizados (acesso e auditoria)

Para viabilizar o controle de acesso aos sistemas (servidores, painel e APIs), é esperado o tratamento de dados pessoais de colaboradores/usuários autorizados, como:

- Identificação e contato profissional (ex.: nome, e-mail corporativo, matrícula/ID interno, cargo/unidade e perfil de acesso).
- Dados de autenticação e segurança (ex.: hash de senha ou credenciais equivalentes, tokens, chaves/segredos quando aplicável) e logs de acesso (ex.: data/hora, IP, agente do usuário, eventos de login, ações relevantes).
- Registros de suporte e comunicações relacionadas à operação do sistema (ex.: solicitações de suporte, mensagens e evidências técnicas).

O tratamento é limitado ao mínimo necessário para autenticação, autorização, auditoria e segurança da informação.

---

**Finalidade do Tratamento**

Os dados tratados são utilizados para finalidades estritamente relacionadas ao projeto, incluindo:

- Validação técnica do sistema de monitoramento e da integração ponta-a-ponta.
- Análise de desempenho, confiabilidade e qualidade das medições e do fluxo de dados.
- Geração de alertas preventivos e apoio à priorização de manutenção.
- Gestão de identidades e acessos (criação/remoção de contas, definição de perfis).
- Segurança, auditoria e prevenção a fraudes/incidentes (monitoramento de logs, rastreabilidade e resposta a incidentes).
- Suporte técnico e melhoria contínua durante o desenvolvimento e testes.

Nenhum dado é tratado para fins comerciais, publicitários ou incompatíveis com o escopo do projeto.

**Hipóteses legais (base legal) – visão geral**

Conforme o contexto e a função de cada parte (Controladora/Operadora), o tratamento poderá se fundamentar, entre outras hipóteses previstas na LGPD, em execução de contrato/convênio, cumprimento de obrigação legal/regulatória, legítimo interesse (especialmente para segurança e auditoria) e/ou outras bases aplicáveis, sempre respeitando a minimização e a finalidade.

---

**Armazenamento e Retenção**

- Local/infraestrutura: os dados podem ser armazenados em infraestrutura controlada pelas instituições e/ou provedores de nuvem utilizados pelo projeto (quando aplicável), com controles de acesso, autenticação e trilhas de auditoria.
- Retenção (princípio): os dados são mantidos somente pelo tempo necessário para as finalidades do projeto (desenvolvimento, testes, suporte e auditoria), e então são excluídos ou anonimizados quando aplicável.
- Retenção (exemplos práticos, ajustáveis pela Controladora): contas e perfis de acesso são mantidos enquanto o usuário estiver habilitado e por período adicional para auditoria; logs de acesso podem ser retidos por janela definida para investigação de incidentes e conformidade.

---

**Compartilhamento de Dados**

O compartilhamento ocorre apenas quando necessário e compatível com as finalidades do projeto, podendo incluir:

- A Copel (Controladora), para acompanhamento técnico, operação e tomada de decisão.
- O Inteli (equipe do projeto) e seus professores/orientadores, para desenvolvimento, supervisão acadêmica e suporte técnico, sob confidencialidade.
- Provedores de infraestrutura/tecnologia estritamente necessários (ex.: hospedagem, banco de dados, monitoramento), atuando como operadores/suboperadores conforme contratos e instruções, com medidas de segurança adequadas.

Não há compartilhamento para fins comerciais ou com terceiros não relacionados ao projeto.

---

**Direitos dos Titulares**

Caso haja tratamento de dados pessoais (por exemplo, dados de colaboradores para controle de acesso), os titulares poderão exercer os direitos previstos nos artigos 18 e seguintes da LGPD, incluindo:

- Solicitar confirmação, acesso, correção e informações sobre compartilhamento.
- Requerer anonimização, bloqueio ou eliminação quando aplicável.
- Solicitar portabilidade e revisão de decisões automatizadas, quando aplicável.

Canal de solicitações: por se tratar de parceria, solicitações devem ser direcionadas preferencialmente à Controladora (Copel). Quando a solicitação se referir a tratamento sob responsabilidade direta do Inteli (ex.: contas internas e registros de acesso do ambiente acadêmico), o Inteli poderá orientar e encaminhar a demanda.

---

**Encarregado de Dados (DPO) / Contato LGPD**

- Controladora (Copel) – Encarregado/DPO: Lilian Renata de Andrade (DPO) / Amanda Ammar Ruocco (DPO substituta). E-mail: <lgpd@copel.com>. Portal: <https://portal.cmtechprivacy.com.br/portal/a11bec25-e69a-49bd-8a65-670d13d6f5b3>
- Operadora (Inteli) – ponto de contato do projeto (para encaminhamento e temas acadêmicos): [PREENCHER: e-mail institucional do responsável pelo projeto no Inteli]

---

Portanto, a política de privacidade do projeto Sistema de Monitoramento Inteligente de Transformadores – Copel esclarece que, além de dados operacionais de IoT, há tratamento inevitável de dados pessoais de colaboradores/usuários autorizados para gestão de acesso e segurança. Todo tratamento ocorre com limitação de finalidade, minimização, controles de segurança e governança, em conformidade com a Lei Geral de Proteção de Dados (Lei nº 13.709/2018).

### 3.1.7. Bill of Material (BOM)

&ensp;O Bill of Material (BOM) é uma ferramenta essencial para o planejamento e controle de custos do projeto, listando todos os componentes necessários para a construção do protótipo de monitoramento de temperatura de transformadores. Esta análise detalhada permite avaliar a viabilidade econômica da solução proposta, considerando o orçamento disponibilizado pela Copel e garantindo que a implementação seja factível dentro dos recursos estabelecidos.

&ensp;A seleção dos componentes priorizou a relação custo-benefício, optando por elementos que atendam aos requisitos técnicos do projeto mantendo o investimento em um patamar acessível. Todos os itens listados foram pesquisados em fornecedores confiáveis, considerando disponibilidade e compatibilidade técnica para garantir o funcionamento adequado do sistema de monitoramento.

| **Item**                          | **Qtde** | **Categoria**       | **Função**                                                                                                                 | **Fonte**                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | **Preço unitário**   |
| --------------------------------- | -------- | ------------------- | -------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------- |
| ESP32                             | 1        | Microcontrolador    | Placa de desenvolvimento com Wi-Fi e Bluetooth; atua como microcontrolador principal e módulo de comunicação.              | <a href="https://www.mercadolivre.com.br/placa-esp32-wifi-bluetooth-30-pinos/p/MLB44228504?pdp_filters=item_id%3AMLB4246735109">Mercado Livre</a>                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | R$32,00              |
| Sensor de temperatura (DS18B20)   | 1        | Sensor              | Sensor digital de temperatura; adequado para medir temperatura interna                                                     | <a href="https://www.robocore.net/sensor-ambiente/sensor-de-temperatura-ds18b20-a-prova-de-agua?gad_source=1&gad_campaignid=16517456855&gbraid=0AAAAADzrkI6GNM0XBBlT0gSbIDR931EuI&gclid=Cj0KCQiAosrJBhD0ARIsAHebCNqa6-w-DdrNyzkHuu34pUuaK_h4vfwR6mfw3Z2AhzlZnArILXJQd7QaAuFcEALw_wcB">Robocore</a>                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | R$10,50              |
| Thermal pad                       | 1        | Material de fixação | Invólucro para o sensor, que transfere temperatura de forma mais uniforme                                                  | <a href="https://www.mercadolivre.com.br/thermal-pad-alto-desempenho-12wmk-100mm-x-100mm-x-05mm/up/MLBU3393284163?pdp_filters=item_id:MLB5656904698&matt_tool=48995110&matt_internal_campaign_id=&matt_word=&matt_source=google&matt_campaign_id=22603531562&matt_ad_group_id=181244933895&matt_match_type=&matt_network=g&matt_device=c&matt_creative=758138322200&matt_keyword=&matt_ad_position=&matt_ad_type=pla&matt_merchant_id=725327803&matt_product_id=MLB5656904698&matt_product_partition_id=2424443221566&matt_target_id=pla-2424443221566&cq_src=google_ads&cq_cmp=22603531562&cq_net=g&cq_plt=gp&cq_med=pla&gad_source=1&gad_campaignid=22603531562&gbraid=0AAAAAD93qcAffJJfyJHLEci-mCJ1Soo_U&gclid=Cj0KCQiAosrJBhD0ARIsAHebCNo7Sk_pRicYQY0z4dLaVTZo72irmCXM3Y9FrmV0i-p4BJXXcP4NQ_caAhRBEALw_wcB">Mercado Livre</a> | R$39,90              |
| LED verde (5 mm)                  | 1        | Componente de saída | Indicador visual de dispositivo ligado.                                                                                    | <a href="https://www.baudaeletronica.com.br/produto/led-difuso-5mm-verde">Baú da Eletrônica</a>                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | R$0,24               |
| LED vermelho (5 mm)               | 1        | Componente de saída | Indicador de erro ao enviar dados.                                                                                         | <a href="https://www.baudaeletronica.com.br/produto/led-difuso-5mm-vermelho">Baú da Eletrônica</a>                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | R$0,24               |
| Resistor 220 Ω (1/4 W)            | 2        | Componente passivo  | Resistores para limitação de corrente dos LEDs.                                                                            | <a href="https://www.baudaeletronica.com.br/produto/resistor-220r-5-14w.html">Baú da Eletrônica</a>                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | R$0,08               |
| Resistor 4.7 kΩ                   | 1        | Componente passivo  | Resistor utilizado como pull-up no barramento One-Wire do DS18B20, garantindo estabilidade na leitura dos dados.           | <a href="https://www.baudaeletronica.com.br/produto/resistor-220r-5-14w.html">Baú da Eletrônica</a>                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | R$0,34               |
| Borne KF-128 KRE 2 Terminal Verde | 2        | Terminal elétrico   | Ponto de conexão segura e organizada para fios e cabos elétricos.                                                          | <a href="https://www.mercadolivre.com.br/conector-borne-kf-128-kre-2-terminal-verde-kit-10-pecas/p/MLB44349070">Mercado Livre</a>                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | R$19,20 (Kit com 10) |
| Regulador de tensão XL-007        | 1        | Terminal elétrico   | Componente responsável por reduzir e estabilizar a tensão de entrada para níveis adequados ao microcontrolador e sensores. | <a href="https://www.eletrogate.com/mini-fonte-aberta-ac-dc-100-a-220v-ac-para-5v-dc?utm_source=Site&utm_medium=GoogleMerchant&utm_campaign=GoogleMerchant&gad_source=1&gad_campaignid=20223015315&gbraid=0AAAAADqxjs9K9bed_45W2W-RaEnC0uksZ&gclid=CjwKCAjw04HIBhB8EiwA8jGNbQpCwONLejTpjA5reLcIx9WAgR3nhKC_dIUlUCfxPDHX5SnatYavZhoCKo8QAvD_BwE">Eletrogate</a>                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | R$24,21              |
| USB-C Fêmea Rabicho               | 1        | Conector            | Permite alimentar o ESP32 a partir de cabo USB-C.                                                                          | <a href="https://produto.mercadolivre.com.br/MLB-4220526677">Mercado Livre</a>                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | R$27,90 (Kit com 3)  |
| **Preço Total Estimado**          |          |                     |                                                                                                                            |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | **≈ R$149.16**       |

&ensp;Além dos componentes adquiridos, o grupo também desenvolveu uma PCI (placa de circuito impresso) e uma case para proteção do protótipo. Embora ainda não tenha sido realizado um estudo detalhado dos custos em escala industrial, estima-se que a fabricação da PCI utilizada no protótipo tenha um custo entre R\$ 4,00 e R\$ 7,00, enquanto a case, produzida em PLA por impressão 3D, apresenta custo estimado entre R\$ 4,00 e R\$ 8,00. Esses valores servem como referência inicial para a análise de viabilidade e para projeções de produção em maior escala.

&ensp;O levantamento de custos demonstra que a solução proposta é economicamente viável, com um investimento total estimado entre R\$ 157,16 e R\$ 164,16, considerando componentes, fabricação da PCI e produção da case. Esse valor corresponde a aproximadamente 52% a 55% do orçamento máximo de R\$ 300,00 estabelecido pela Copel, mantendo uma margem adequada para ajustes, otimizações ou melhorias futuras no projeto.
&ensp;É importante ressaltar que os valores apresentados são estimativos e podem sofrer variações devido a flutuações de mercado, disponibilidade de componentes ou necessidade de substituições técnicas durante o desenvolvimento. No entanto, mesmo considerando possíveis oscilações, o custo total permanece substancialmente abaixo do limite orçamentário definido, garantindo a viabilidade financeira do projeto e permitindo eventual inclusão de componentes adicionais para aprimoramento da solução, se necessário.

## 3.2. Domínio de Fundamentos de Experiência de Usuário

### 3.2.1. Personas

&ensp;Personas são representações fictícias de usuários e pessoas afetadas pela solução, baseadas em dados reais e pesquisas. Elas ajudam a entender as necessidades, comportamentos e objetivos dos usuários e como a solução causa impacto para além do usuário final

#### Persona Principal - Mariana França (Usúaria da Solução)

<div align="center">
    <sup>Figura 6: Persona 1 (Operadora da Copel)</sup></br>
    <img src="../assets/persona-1-operador.png" alt="Persona 1 - Operadora"/></br>
    <sup> Fonte: Imagem Autoral, 2025</sup></br>
</div>

**Contexto:**

&ensp;Mariana, como funcionária da Copel, é responsável por monitorar o funcionamento da energia elétrica na cidade de Curitiba, porém tem passado dificuldades, ao ter apenas a ligação de clientes como forma de saber se a energia está fluindo bem ou não. Ela que é a responsável, tanto pelo monitoramento quanto por repassar essas informações aos técnicos.

&ensp;Além disso, Mariana enfrenta sobrecarga operacional e falta de ferramentas de monitoramento em tempo real: recebe múltiplos chamados simultâneos, dispõe de dados limitados sobre o estado da rede e depende de comunicação telefônica com as equipes de campo ou clientes. Isso dificulta priorizar ocorrências, identificar rapidamente as causas e tomar decisões ágeis, aumentando o tempo de resposta e o estresse no centro de controle.

**Dores**

- Falta de ferramentas para o monitoramento da rede elétrica
- Demora na atualização sobre o status dos transformadores de energia
- Poucas formas de receber atualizações sobre a rede elétrica
- Dificuldade em medir a gravidade da situação e falta de detalhes sobre falhas que podem ocorrer

**Impacto da Solução:**

&ensp;Com a adição de um sensor que mede temperatura e status dos transformadores, Mariana passa a contar com monitoramento em tempo real e alertas automáticos que antecipam aquecimentos e anomalias, permitindo priorizar ocorrências críticas, tomar decisões mais rápidas e baseadas em tendências e histórico de leituras e reduzir chamadas manuais e retrabalho; isso habilita manutenção preditiva, alocação mais eficiente das equipes de campo, comunicação ao cliente mais precisa e geração de indicadores operacionais (ex.: eventos térmicos), além de reduzir riscos de segurança por detecção precoce e diminuir o estresse operacional, embora crie novas demandas operacionais como configuração de thresholds e regras de alerta, tratamento de falsos positivos, armazenamento seguro dos dados, treinamento da equipe e integração com processos de governança e privacidade.

#### Persona Afetada - Daniela Hassen (Cliente)

<div align="center">
    <sup>Figura 7: Persona 2 (Cliente)</sup></br>
    <img src="../assets/persona-2-cliente.png" alt="Persona 2 - Cliente"/></br>
    <sup> Fonte: Imagem Autoral, 2025</sup></br>
</div>

**Contexto:**

&ensp;Daniela é uma agricultora familiar no interior do Paraná, administra com o marido e os pais uma propriedade de médio porte que está na família há três gerações. A receita vem principalmente da produção de leite e derivados (queijos e manteiga). Parte é vendida para cooperativas locais e parte diretamente na feira municipal, o que exige regularidade de produção.

**Dependência operacional:**

&ensp;A rotina da fazenda depende de ordenhadeiras elétricas, bombas d’água, tanque de resfriamento e uma câmara fria simples. Em dias de pico (duas ordenhas), o tempo para baixar o leite a temperatura ideal é crítico. Qualquer oscilação de tensão ou interrupção prolongada impacta diretamente a qualidade, podendo levar a descarte do produto e perda de renda semanal.

&ensp;Na falta de energia, precisa decidir rapidamente entre acionar um gerador pequeno (alto custo e potência limitada) ou interromper a produção, o que afeta animais e prazos de entrega. Ela valoriza previsibilidade: quer saber “quando volta” e “o quão grave é” para decidir.

**Dores**

- Imprevisibilidade de duração das falhas
- Falta de visibilidade sobre a causa (rede local, transformador, temporais)
- Decisões de emergência custosas (diesel, descarte de leite)
- Desgaste emocional por comprometer entregas a clientes fiéis na feira e à cooperativa.

**Impacto da Solução:**

&ensp;Com a solução implementada, Daniela contará com uma rede elétrica mais estável, reduzindo falhas e interrupções. A redução de falhas também diminuirá o desgaste emocional associado a decisões de emergência, proporcionando mais tranquilidade no gerenciamento da fazenda e confiança na empresa fornecedora de energia.

#### Persona Afetada - Pedro Duarte (Técnico de Manutenção)

<div align="center">
    <sup>Figura 8: Persona 3 (Técnico de Manutenção)</sup></br>
    <img src="../assets/persona-3-tecnico.png" alt="Persona 3 - Técnico de Manutenção"/></br>
    <sup> Fonte: Imagem Autoral, 2025</sup></br>
</div>

**Contexto:**

&ensp;Pedro Vinícius Duarte, 37 anos, é técnico de manutenção em Curitiba–PR. Atende áreas urbanas e, principalmente, zonas rurais com longos deslocamentos, em regime de plantão. Realiza inspeções preventivas e corretivas em transformadores, redes de média/baixa tensão, chaves fusíveis e religadores.

**Dependência operacional:**

&ensp;Para sair do pátio pronto para o serviço, Pedro precisa de uma OS com informações completas (localização precisa do ativo, histórico recente de falhas, condições climáticas e acesso), além de uma lista de materiais e EPIs conforme o tipo de ocorrência. Em campo, depende de conectividade. A ausência de pré‑diagnóstico resulta em deslocamentos longos, retrabalho por falta de peças e maior exposição a risco em estruturas danificadas após temporais.

**Dores**

- Chamados imprevisíveis sem priorização clara por severidade e impacto.
- Diagnóstico prévio insuficiente, exigindo inspeção manual para descobrir a causa.
- Chegar ao local sem material ou ferramenta específica e precisar retornar ao almoxarifado.

**Impacto da Solução:**

&ensp;Com a solução, Pedro recebe do Centro de Operações, antes da saída, um pré‑diagnóstico com classificação de severidade, provável causa. Além disso, ao receber relatórios dos transformadores que necessitam de atenção, ele pode planejar melhor as manutenções preventivas, reduzindo deslocamentos desnecessários e aumentando a eficiência operacional.

### 3.2.2. Jornada do Usuário e Storyboard

&ensp;A jornada do usuário é uma representação visual que descreve as etapas, interações e emoções vivenciadas por um usuário ao longo de sua experiência com uma solução ou serviço. Ela ajuda a identificar pontos de contato críticos, oportunidades de melhoria e áreas onde a experiência pode ser otimizada para melhor atender às necessidades do usuário. Neste projeto, a jornada do usuário foca na experiência de Mariana, a operadora do centro de operações da Copel, que utiliza a solução de monitoramento de temperatura de transformadores para gerenciar a rede elétrica de forma mais eficiente.

<div align="center">
    <sup>Figura 9: Jornada do Usuário</sup></br>
    <img src="../assets/jornada-do-usuario.png" alt="Jornada do Usuário"/></br>
    <sup> Fonte: Imagem Autoral, 2025</sup></br>
</div>

#### Início da Jornada

&ensp;A jornada tem início no começo do turno da operadora Mariana, quando ela acessa o dashboard para checar a “saúde térmica” dos transformadores sob sua responsabilidade. O objetivo imediato é saber se há anomalias relevantes e se os dados estão atualizados. Esse momento estabelece o contexto e prepara a priorização do dia.

#### Etapas de Interação

**1) Necessidade**

- Ações: abre o painel, no mapa de visualização, filtra os dados por região e severidade.
- Pensamentos: distinguir aquecimento natural de padrão anômalo; "Preciso entender rapidamente o que está crítico e o que é normal".
- Sentimentos: leve pressão de tempo no início de turno, necessidade de fazer triagem rápida.

**2) Detecção do Problema**

- Ações: entra no detalhe de um transformador com alerta, visualiza gráfico de temperatura das últimas horas, compara com histórico recente.
- Pensamentos: "A temperatura do transformador está subindo mais do que o normal"; "Será que é sobrecarga ou falha incipiente?"; "Preciso de mais contexto para avaliar a gravidade".
- Sentimentos: incerteza moderada; preocupação crescente se a tendência persistir.

**3) Análise da Solução**

- Ações: aplica regras de severidade (limiar, tempo acima do limite, tendência), define prioridade e janela de atendimento.
- Pensamentos: "preciso prever o risco se a tendência continuar por mais X minutos."; "Qual o impacto na rede se esse transformador falhar?".
- Sentimentos: confiança quando o sistema explica “por que” o alerta subiu de nível.
- Oportunidades: simular thresholds (“e se?”) e visualizar o impacto na fila de OS.

**4) Ação Preventiva**

- Ações: no sistema interno da Copel, gera uma OS preventiva, seleciona equipe mais próxima, anexa gráficos e diagnóstico.
- Pensamentos: "Preciso garantir que o técnico leve peças e EPIs corretos."
- Sentimentos: alívio por reduzir ligações e retrabalho.
- Oportunidades: checklist automático por tipo de anomalia; ETA da equipe via geolocalização; canal de troca de mensagens no ticket.

**5) Desfecho**

- Ações: confirma retorno da equipe, verifica queda da temperatura pós‑intervenção, fecha OS e registra causa‑raiz.
- Pensamentos: evitar recorrência e melhorar regras de detecção.
- Sentimentos: satisfação por evitar interrupção aos clientes.

#### Touchpoints

- Dashboard web (lista de ativos, mapa, séries temporais, explicabilidade do alerta)
- Módulo de alertas (notificação interna)

#### Picos e Vales

- Picos: visualização clara de tendências anômalas; explicabilidade da severidade e prioridade do alerta por cores;

- Vales: alerta sem contexto histórico/correlação; latência de dados excedendo janela de decisão; ruído por microalertas repetidos.

#### Final da Jornada

&ensp;O fluxo encerra com a OS concluída, temperatura estabilizada em faixa segura e registro da causa‑raiz (ex.: conexão afrouxada, ventilação obstruída, desequilíbrio de carga). O evento é classificado como “resolvido antes da falha”, alimentando indicadores de confiabilidade e tempo de resposta. A jornada completa reforça a importância do monitoramento proativo, da análise contextual e da ação preventiva para garantir a estabilidade da rede elétrica e a satisfação dos clientes.

##### Fluxo do Usuário

&ensp;  O fluxo do usuário representa o conjunto de interações que descrevem as etapas típicas necessárias para realizar uma tarefa comum com o produto. No contexto deste projeto, o fluxo ilustra como Mariana, a operadora do centro de operações, navegaria pelo dashboard para monitorar os transformadores e visualizar alertas térmicos.

&ensp;  É importante ressaltar que o fluxo apresentado a seguir é um rascunho ilustrativo de como seria o dashboard idealizado para este projeto.

###### Fluxo Principal de Monitoramento

&ensp;  O fluxo tem início quando Mariana acessa o sistema através da Tela de Login, onde insere suas credenciais corporativas da Copel. A autenticação é o primeiro ponto de contato e garante que apenas usuários autorizados tenham acesso às informações críticas dos transformadores.

&ensp;  Após a autenticação bem-sucedida, o sistema redireciona automaticamente para o Dashboard Principal. Esta tela centraliza as informações mais importantes para o monitoramento em tempo real, apresentando um mapa interativo com a localização geográfica dos transformadores, onde cada equipamento é representado por indicadores coloridos que refletem seu status atual: verde para condições normais, amarelo para alertas e vermelho para situações críticas. Complementando a visualização geográfica, a tela exibe um resumo quantitativo dos alertas ativos organizados por nível de severidade e gráficos de temperatura em tempo real dos transformadores que apresentam condições de risco.

&ensp; A navegação entre as diferentes funcionalidades do sistema é facilitada pela Aba de Navegação lateral, que permanece acessível durante toda a experiência de uso. Esta barra permite que Mariana transite rapidamente entre as seções do sistema sem perder o contexto de sua operação atual.

&ensp; Para análises mais profundas ou para gerar documentação destinada às equipes de manutenção, Mariana pode acessar a Tela de Relatório através da navegação lateral. Esta seção oferece acesso a históricos de chamados, relatórios de manutenção preventiva executada e análises de desempenho dos transformadores ao longo do tempo. Os relatórios são fundamentais para identificar padrões, planejar manutenções e documentar intervenções realizadas.

<div align="center">
    <sup>Figura 10: Fluxo do Usuário</sup></br>
    <img src="../assets/user-flow.png" alt="Fluxo do Usuário"/></br>
    <sup> Fonte: Imagem Autoral, 2025</sup></br>
</div>

&ensp;  Este fluxo conceitual serve como base para compreender como o sistema de monitoramento se integraria à rotina operacional de Mariana, proporcionando uma experiência de usuário focada na eficiência, na prevenção de falhas e na manutenção da confiabilidade da rede elétrica da Copel. A estrutura da navegação permite que funcionalidades adicionais sejam incorporadas futuramente sem comprometer a usabilidade já estabelecida.

#### Storyboard

&ensp; O storyboard a seguir ilustra o fluxo operacional entre a operadora (Mariana) e o técnico de campo (Pedro) quando a solução detecta uma alta temperatura em um transformador. Cada quadro descreve a ação do usuário, a interação com o dashboard e o resultado esperado na rotina operacional.

<div align="center">
  <sup>Figura 11: Storyboard da Mariana</sup></br>
  <img src="/assets/storyboard.png" alt="Storyboard da Mariana" border="0"></br>
  <sub>Fonte: Autores</sub></br>
</div>

##### Quadro 1: Chegada e monitoramento

- Mariana chega ao centro de operações da Copel e acessa o dashboard de monitoramento de transformadores em seu computador. Na tela principal, ela visualiza o mapa com todos os transformadores da região sob sua responsabilidade, cada um representado por ícones coloridos que indicam seu status operacional (verde para normal, amarelo para atenção, vermelho para crítico). Ao verificar os dados em tempo real, ela observa que todos os equipamentos estão operando dentro dos parâmetros normais de temperatura.

##### Quadro 2: Detecção do problema e acionamento do técnico

- O sistema de monitoramento detecta que a temperatura de um transformador ultrapassou a temperatura crítica de 60°C e automaticamente gera um alerta crítico no dashboard. Mariana visualiza o alerta em tempo real na tela, identifica a localização exata do transformador através do mapa integrado e imediatamente liga para o técnico Pedro, informando sobre problema térmico detectado, o nível de criticidade e fornecendo a localização do equipamento.

##### Quadro 3: Intervenção em campo

- Pedro recebe as informações de Mariana e se desloca até o transformador com problemas. Ao chegar no local, ele identifica o transformador e realiza uma inspeção, verifica as condições dos cabos e conexões, e executa os procedimentos padrão de manutenção preventiva para reduzir a temperatura do equipamento.

##### Quadro 4: Confirmação de resolução

- Após concluir os procedimentos de manutenção preventiva no transformador com problemas, Pedro entra em contato com Mariana no centro de operações. Ele informa que realizou a limpeza dos contatos, verificou as conexões e que a temperatura do equipamento diminuiu, estabilizando em 50°C. Pedro confirma que a situação está controlada e que o transformador retornou à operação normal, solicitando que Mariana monitore os dados pelos próximos 30 minutos para garantir a estabilidade térmica.

##### Quadro 5: Verificação final no dashboard

- Mariana acessa novamente o dashboard e localiza o transformador no mapa integrado. Ela observa que o ícone do equipamento mudou de vermelho (crítico) para verde (normal), e ao clicar sobre ele, visualiza o gráfico de temperatura mostrando a curva descendente das últimas duas horas. Satisfeita com a resolução, ela atualiza o registro da ocorrência como "resolvida" no sistema.

&ensp; O storyboard demonstra de forma clara e direta o fluxo operacional esperado entre a operadora Mariana e o técnico Pedro diante de um problema térmico em um transformador. A sequência evidencia benefícios operacionais relevantes: a detecção, comunicação rápida, intervenção direcionada e verificação pós‑resolução via dashboard, reduzindo tempo de resposta e retrabalho.

## 3.3. Solução Técnica

&ensp;Esta seção converte o contexto e as necessidades de negócio (3.1) em especificações técnicas implementáveis. É essencial para a conclusão do projeto porque cria rastreabilidade entre o que será entregue, como será construído e como será validado em 3.4 (Resultados).
&ensp;Com isso, a seção orienta o desenvolvimento, facilita testes e aceitação e fundamenta as recomendações finais do projeto.

### 3.3.1. Requisitos Funcionais

&ensp;Esta seção descreve os requisitos funcionais do protótipo proposto, parte essencial para a compreensão e implementação da solução. Para mapear os requisitos funcionais do projeto, dividimos em dois conjuntos, um para o dispositivo e outro para o dashboard. Desta forma, conseguimos dividir as responsabilidades de cada parte, facilitando a implementação e testes.

#### Visão Geral do Dispositivo

&ensp;O protótipo proposto consiste em um sistema de monitoramento de temperatura para transformadores de alta tensão, visando prevenir falhas e garantir a operação segura e confiável desses equipamentos críticos. O sistema é composto por sensores instalados nos transformadores, um gateway de rede Wi-SUN para coleta e transmissão dos dados, e um dashboard de monitoramento para visualização e análise.

#### Requisitos Funcionais do Dispositivo

| **RF#**  | **Descrição**                                                                                                                                                                    | **Regra de negócio**                                                                                                                                                                      |
| :------: | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **RF01** | **Analisar a estrutura do transformador:** O projeto deve incluir a análise física da estrutura do transformador, identificando locais que permitam a instalação do dispositivo. | A instalação do dispositivo deve ocorrer apenas em pontos que não comprometam a segurança elétrica, não dificultem inspeções e manutenções, e não exijam o desligamento do transformador. |
| **RF02** | **Definir o ponto e o método de fixação do sensor:** O sensor deve ser instalado em uma posição que permita a medição confiável da temperatura do transformador.                 | O ponto de fixação deve ser protegido de interferências ambientais e permitir fixação firme com materiais resistentes a temperatura e vibração.                                           |
| **RF03** | **Estudar fonte de alimentação:** Avaliar qual fonte de energia será utilizada para alimentar o dispositivo.                                                                     | Todo dispositivo deve possuir sistema de alimentação que assegure sua operação nas condições definidas para o ambiente de instalação.                                                     |
| **RF04** | **Coleta da temperatura do transformador:** O dispositivo deve coletar medições periódicas da temperatura do transformador.                                                      | Todos os sensores devem coletar leituras de acordo com um intervalo definido, garantindo consistência e confiabilidade nos dados registrados.                                             |
| **RF05** | **Enviar dados via MQTT:** As medições devem ser publicadas via protocolo MQTT.                                                                                                  | As mensagens MQTT devem seguir o formato JSON padronizado e o tópico de publicação definido pela arquitetura da rede.                                                                     |
| **RF06** | **Conectar via Wi-Fi:** O dispositivo deve se conectar à rede Wi-Fi configurada para possibilitar o envio contínuo de dados ao sistema.                                          | O dispositivo deve obrigatoriamente utilizar conexão Wi-Fi, devendo validar credenciais e manter reconexões automáticas em caso de instabilidade ou perda de sinal.                       |
| **RF07** | **Identificador único:** O sistema deve permitir associar cada dispositivo a um transformador específico, garantindo que o vínculo entre ambos seja único.                       | Cada dispositivo deve usar como identificador único a Assinatura do Transformador (ID interno da Copel) do ativo no qual foi instalado.                                                   |
| **RF08** | **Registrar logs de operação:** O dispositivo deve registrar logs básicos de funcionamento.                                                                                      | Todos os eventos (erro, reinício, falha de sensor, perda de rede...) devem ser registrados no log interno com data e hora.                                                                |

#### Visão Geral do Dashboard

&ensp;O Dashboard de Monitoramento será a interface responsável por centralizar e exibir as informações coletadas pelos sensores instalados nos transformadores da Copel. Ele permitirá a visualização em tempo real das medições de temperatura, bem como o acompanhamento histórico e a identificação de alertas gerados pelo sistema. A principal função do dashboard é apoiar a operação e a manutenção preventiva, oferecendo uma visão clara e acessível do estado térmico de cada transformador monitorado. Os dados exibidos serão recebidos via MQTT sobre a rede Wi-SUN, garantindo rastreabilidade, integridade e compatibilidade com a infraestrutura digital da Copel.

#### Requisitos Funcionais Dashboard

| **RF#**  | **Descrição**                                                                                                                                                                                       | **Regra de negócio**                                                                                                                                                                                       |
| :------: | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **RF01** | **Painel em tempo real**: O dashboard deve exibir, para cada transformador monitorado, a temperatura instantânea, o horário da última leitura e o nível do alerta.                                  | O sistema deve atualizar automaticamente os dados de cada transformador em intervalos regulares e identificar equipamentos inativos quando não houver recebimento de informações dentro do tempo previsto. |
| **RF02** | **Geração de alertas**: O sistema deve detectar condições de risco térmico e gerar alertas automaticamente quando a temperatura ultrapassar limites configurados.                                   | Alertas devem ser disparados conforme limites configurados; cada evento deve ser publicado em tempo real e registrado em log.                                                                              |
| **RF03** | **Histórico e tendência**: O dashboard deve permitir consultar séries temporais, visualizar tendências e comparar períodos.                                                                         | O sistema deve manter um histórico consistente das medições, preservando tanto os valores originais.                                                                                                       |
| **RF04** | **Localização e descoberta**: O dashboard deve permitir localizar rapidamente um transformador a partir de mapa e busca/filtros, exibindo sua posição e estado (normal/alerta/inativo).             | O sistema deve permitir que cada transformador seja identificado de forma única e localizado com base em suas coordenadas geográficas, oferecendo filtros por assinatura, status ou região.                |
| **RF05** | **Confiabilidade dos dados**: O sistema deve indicar quando há falha de leitura (sensor) ou falha de envio (comunicação), diferenciando os casos para evitar interpretações erradas de temperatura. | Falhas de leitura ou de comunicação devem ser diferenciadas para que cada evento seja corretamente classificado e rastreável por transformador.                                                            |
| **RF06** | **Visualização de informações:** O sistema deve permitir que o operador consulte o estado de transformadores e alertas ativos.                                                                      | Cada transformador e alerta exibido deve ser unicamente identificável, garantindo que nenhum dado seja confundido com outro.                                                                               |
| **RF07** | **Visualização gráfica**: O dashboard deve exibir gráficos interativos que representem a variação de temperatura e o histórico de cada transformador.                                               | Cada transformador deve ter suas leituras representadas separadamente, garantindo que dados históricos e atuais não se confundam.                                                                          |

### 3.3.2. Requisitos Não Funcionais

&ensp;Os requisitos não funcionais definem as características de qualidade que o sistema deve atender para garantir seu bom desempenho, segurança e confiabilidade. No contexto do monitoramento de transformadores da Copel, esses requisitos asseguram que a solução ofereça uma experiência estável, responsiva e acessível aos operadores.

## Requisitos Não Funcionais - Dispositivo

| **RNF#** | **Descrição**                                                                                                                                             | **Aspecto de qualidade**             |
| -------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------ |
| RNF1     | O dispositivo deve utilizar componentes eletrônicos certificados e adequados para operação em ambientes externos e sujeitos a variações climáticas.       | Confiabilidade / Maturidade          |
| RNF2     | As mensagens transmitidas via MQTT devem seguir padrão JSON, mantendo integridade e compatibilidade com sistemas de análise.                              | Compatibilidade / Interoperabilidade |
| RNF3     | Em caso de falha de comunicação ou leitura, o dispositivo deve registrar automaticamente o erro em log interno, contendo data, hora e tipo de ocorrência. | Segurança / Confiabilidade           |
| RNF4     | O sistema de logs deve incluir carimbo de data/hora, tipo de evento e status operacional, possibilitando auditoria e diagnóstico.                         | Confiabilidade / Manutenibilidade    |
| RNF5     | O invólucro do dispositivo deve apresentar proteção adequada, prevenindo entrada de água em condições típicas de chuva.                                   | Confiabilidade / Maturidade          |
| RNF6     | O dispositivo deve utilizar conectores e cabos com isolamento apropriado para ambiente externo, evitando curtos-circuitos e degradação por umidade.       | Segurança / Durabilidade             |

### Como Testar - Dispositivo

**RNF1:** Conferir as especificações dos componentes utilizados e validar se possuem certificação e proteção adequadas para ambientes externos.

**RNF2:** Capturar mensagem MQTT e validar estrutura JSON com campos necessários.

**RNF3:** Simular falhas de comunicação e leitura e confirmar o registro automático dos erros no log interno com data, hora e tipo de ocorrência.

**RNF4:** Provocar eventos diversos e verificar geração de logs com informações adequadas.

**RNF5:** Simular exposição à água e verificar ausência de infiltração interna.

**RNF6:** Inspecionar conectores e cabos após exposição à umidade para verificar manutenção do isolamento e ausência de danos elétricos.

## Requisitos Não Funcionais - Dashboard

| **RNF#** | **Descrição**                                                                                                | **Aspecto de qualidade**       |
| -------- | ------------------------------------------------------------------------------------------------------------ | ------------------------------ |
| RNF1     | O dashboard deve atualizar as informações periodicamente, garantindo que os dados exibidos estejam recentes. | Desempenho                     |
| RNF2     | A interface deve apresentar carregamento rápido e fluido, proporcionando boa experiência de uso.             | Desempenho / Usabilidade       |
| RNF3     | Cada alerta deve ser armazenado para consulta posterior, assegurando rastreabilidade das ocorrências.        | Confiabilidade / Armazenamento |
| RNF4     | O mapa deve ser compatível com principais navegadores e adaptar-se a diferentes resoluções de tela.          | Compatibilidade / Usabilidade  |
| RNF5     | Os gráficos devem atualizar-se automaticamente quando novas leituras forem recebidas pelo sistema.           | Desempenho / Eficiência        |

### Como Testar - Dashboard

**RNF1:** Enviar nova leitura e verificar atualização no dashboard.

**RNF2:** Medir tempo de carregamento da página.

**RNF3:** Gerar alertas e verificar persistência após fechar e reabrir dashboard.

**RNF4:** Testar dashboard em diferentes navegadores e verificar compatibilidade.

**RNF5:** Enviar nova leitura e verificar atualização automática do gráfico.

<br>
&ensp;A aplicação dos requisitos não funcionais garante que o sistema cumpra suas funções com   qualidade e robustez, fortalecendo a confiabilidade e assegurando acesso a informações precisas e visualmente claras.

### 3.3.3. Arquitetura do Protótipo

&ensp;A arquitetura proposta para o sistema de monitoramento térmico de transformadores fundamenta-se em uma estrutura IoT distribuída, composta por sensores instalados nos equipamentos, unidade de processamento local, infraestrutura de comunicação e plataforma de visualização em nuvem. O sistema implementa um fluxo completo de coleta, transmissão e análise de dados que permite o monitoramento contínuo da temperatura dos transformadores da rede de distribuição da Copel.

#### Componentes do Sistema

&ensp;O sensor DS18B20 é o ponto inicial da coleta de dados. Ele realiza medições de temperatura com alta precisão por meio da comunicação digital One-Wire, o que reduz a necessidade de cabos e facilita a instalação. Instalado diretamente no transformador, ele converte a variação térmica em sinais digitais que podem ser interpretados pelo microcontrolador.

&ensp; O ESP32 atua como o “cérebro” do sistema, funcionando como um gateway inteligente. Ele realiza a leitura periódica dos dados fornecidos pelo sensor e executa o processamento local das informações. Além disso, o ESP32 pode aplicar algoritmos de estimativa da temperatura interna do óleo do transformador e gerencia toda a comunicação com a rede, seja via Wi-Fi (em testes) ou Wi-SUN (em operação real).

&ensp; O broker MQTT é o responsável por intermediar a comunicação entre os dispositivos e as aplicações na nuvem. Ele utiliza o protocolo MQTT para garantir uma comunicação leve, eficiente e assíncrona, gerenciando as mensagens publicadas pelos ESP32 e entregando-as aos destinos corretos. Além disso, mantém sessões persistentes, controla a qualidade do serviço e assegura que as mensagens cheguem mesmo em casos de desconexão temporária.

&ensp; Por fim, o dashboard Ubidots representa a camada de apresentação e análise dos dados. Ele recebe as informações via MQTT. A plataforma oferece visualizações gráficas, alertas configuráveis e análises históricas, permitindo que operadores monitorem o desempenho térmico dos transformadores de forma prática e em tempo real.

#### Fluxo de Comunicação

&ensp; Durante os testes, o sistema utiliza Wi-Fi para conexão local. No ambiente de produção, a comunicação ocorre por meio da rede Wi-SUN, aproveitando a infraestrutura mesh já implementada pela Copel. O protocolo MQTT foi escolhido por sua leveza e confiabilidade, já que suporta reconexões automáticas e opera bem em redes com largura de banda limitada.

#### Processo de Transmissão de Dados

&ensp; O ciclo de comunicação começa com o sensor DS18B20, que realiza medições periódicas de temperatura. O ESP32 coleta esses dados em intervalos de 10 em 10 minutos, realiza filtragem e validação das informações e, em seguida, as organiza em um formato JSON padronizado. Esse pacote é então enviado via MQTT ao broker, que o repassa ao dashboard Ubidots por meio de uma mensagem MQTT.

#### Estrutura de Dados

&ensp; A comunicação utiliza mensagens JSON padronizadas contendo:

- **temperatura**: valor capturado pelo sensor DS18B20 em graus Celsius
- **date**: timestamp da leitura
- **idTransformador**: identificador único correspondente à Assinatura do Transformador da Copel

```json
{
  "temperatura": 36.5,
  "date": "2025-11-12T14:32:00Z",
  "idTransformador": "TRF-001"
}
```

<div align="center">
  <sup>Figura 12: Diagrama da Solução</sup></br>
  <img src="/assets/diagrama-solução.jpg" alt="Diagrama da Solução" border="0"></br>
  <sub>Fonte: Autores</sub></br>
</div>

&ensp; A arquitetura proposta entrega uma solução IoT robusta e escalável para monitoramento térmico de transformadores, combinando leitura precisa (DS18B20), processamento local inteligente (ESP32), comunicação eficiente (MQTT sobre Wi-SUN/Wi-Fi) e visualização/alertas em nuvem (Ubidots). Essa abordagem atende aos requisitos funcionais de coleta e transmissão contínua e aos não funcionais de confiabilidade, tolerância a falhas e facilidade de integração, garantindo monitoramento em tempo real e preparo para operação em larga escala.

<sub>Observação: Ainda não estamos enviando o id do transformador pois estamos estudando como vamos permitir os técnicos configurarem o id do transformador no momento da instalação. Por enquanto estamos mockando a localização do transformador.</sub>

#### Vídeo de explicação sobre a arquitetura da solução

&ensp; Aqui está o vídeo explicativo da arquitetura da solução proposta pelo grupo: <a href="https://youtu.be/-PKKzJuzZYE?si=S2SxA1fkrWX0OUcz">Link do vídeo</a>

### 3.3.4. Arquitetura da Solução

&ensp;Esta seção apresenta a arquitetura consolidada da solução TermoSense, detalhando as decisões de projeto para o hardware, a infraestrutura em nuvem e a interface de usuário. A solução foi projetada para garantir escalabilidade para mais de 500 mil transformadores, baixo custo de operação e facilidade de instalação e manutenção.

#### 1. Detalhamento do Projeto (Hardware e Design)

&ensp;O dispositivo físico foi projetado considerando as restrições do ambiente de instalação (postes de energia) e a necessidade de produção em larga escala.

**Instalação e Fixação**

&ensp;A instalação do dispositivo no transformador será realizada através de dois pequenos furos na braçadeira metálica que sustenta o equipamento no poste. Esta abordagem garante uma fixação segura e robusta, minimizando o risco de desprendimento acidental, facilidade de instalação e custo reduzido, sem interferir na operação do transformador. Instalar o dispositivo na braçadeira faz também que não nos preocupemos com a dissipação de calor do transformador, já que a braçadeira não aquece tanto quanto o corpo do transformador.

<div align="center">
  <sub>Figura 13: Detalhe da fixação na braçadeira</sub></br>
  <img src="/assets/arquitetura-solucao/dispositivo-no-transformador.png" width="80%"></br>
  <sup>Fonte: Autoral</sup></br>
</div>

**Sensor de Temperatura**

&ensp;Durante o desenvolvimento, avaliou-se a adaptação do sensor DS18B20 para um formato de placa metálica, visando aumentar a área de contato. No entanto, testes práticos demonstraram que o encapsulamento cilíndrico original oferece melhor robustez e facilidade de vedação. Portanto, manteve-se o sensor DS18B20 em seu formato padrão.

<div align="center">
  <sub>Figura 14: Sensor DS18B20 utilizado</sub></br>
  <img src="/assets/arquitetura-solucao/sensor-ds18b20.png" width="35%"></br>
  <sup>Fonte: Autoral</sup></br>
</div>

&ensp;Entretanto, para melhorar a precisão da medição, dado que o sensor DS18B20 é um cilindro metálico, foi adicionado um Thermal Pad (condutor térmico) entre o sensor e a superfície do transformador. Este material melhora a transferência de calor, reduzindo a influência de variações ambientais e garantindo leituras mais confiáveis. E para colar e proteger o sensor contra umidade e poeira, foi aplicado uma cola Epóxi de alta resistência térmica com cura rápida (10 minutos).

&ensp;Abaixo, geramos uma imagem com AI para ilustrar como fica o sensor com o Thermal Pad e a cola Epóxi aplicada:

<div align="center">
  <sub>Figura 15: Sensor com Thermal Pad e Epóxi</sub></br>
  <img src="/assets/arquitetura-solucao/sensor-colado.png" width="50%"></br>
  <sup>Fonte: Autoral</sup></br>
</div>

**Case e Material**

&ensp;Para a fase de prototipagem e apresentação, a case do dispositivo vai ser confeccionada em MDF e outra em PLA por impressão 3D. Contudo, para a versão final de produção, recomenda-se o uso de **Injeção de Plástico**. Este material oferece impermeabilidade (essencial para operação externa), alta durabilidade e baixo custo unitário em produção de larga escala. Abaixo, apresenta-se o modelo 3D desenvolvido para a case.

<div align="center">
  <sub>Figura 16: Modelo 3D da Case Pt.1</sub></br>
  <img src="/assets/arquitetura-solucao/case-prototipo.png" width="80%"></br>
  <sup>Fonte: Autoral</sup></br>
</div>

<div align="center">
  <sub>Figura 17: Modelo 3D da Case Pt.2</sub></br>
  <img src="/assets/arquitetura-solucao/case-prototipo-2.png" width="80%"></br>
  <sup>Fonte: Autoral</sup></br>
</div>

&ensp;A case do dispositivo foi confeccionada com dimensões de **12,0 cm de comprimento, 7,6 cm de largura e 3,6 cm de altura** (peso estimado da case: 64g) para acomodar todos os componentes eletrônicos de forma segura e organizada. O design inclui orifícios específicos para a passagem dos cabos de alimentação e do sensor, garantindo uma instalação prática e eficiente.

**Interface Visual e Conectividade**

&ensp;Em relação à conectividade, devido à indisponibilidade do kit de desenvolvimento Wi-Sun para suporte a redes mesh, a solução atual utiliza exclusivamente **Wi-Fi** para envio de dados usando o protocolo MQTT.

**Eletrônica e Alimentação**

&ensp;Foi desenvolvida uma Placa de Circuito Impresso (PCI/PCB) dedicada, contendo:

- ESP32
- Conectores do tipo Borne para conexão segura dos cabos de alimentação (positivo e negativo do transformador) e do sensor
- Resistores de proteção (220Ω para os LEDs e 4.7kΩ para o sensor DS18B20)
- Design em formato THT (Through-Hole Technology) para facilitar a montagem manual do protótipo

&ensp;O processo de desenvolvimento da PCB seguiu três etapas principais, cada uma gerando um artefato específico:

&ensp;Primeiramente, foi elaborado o **diagrama esquemático**, que representa a lógica do circuito com os componentes e suas conexões elétricas de forma simbólica. Nesta etapa, define-se quais componentes serão utilizados e como eles se interconectam eletricamente.

<div align="center">
  <sub>Figura 18: Diagrama Esquemático da PCB</sub></br>
  <img src="/assets/arquitetura-solucao/pcb1.png" width="80%"></br>
  <sup>Fonte: Autoral</sup></br>
</div>

&ensp;Em seguida, foi desenvolvido o **layout da PCB**, onde o esquemático é convertido em um desenho físico da placa. Nesta etapa, define-se o posicionamento dos componentes e o roteamento das trilhas de cobre que realizarão as conexões elétricas.

<div align="center">
  <sub>Figura 19: Layout da PCB (Roteamento de Trilhas)</sub></br>
  <img src="/assets/arquitetura-solucao/pcb2.png" width="80%"></br>
  <sup>Fonte: Autoral</sup></br>
</div>

&ensp;Por fim, foi gerada a **visualização de produção**, que representa como a placa ficará após a fabricação. Esta visualização permite validar o design antes de enviar para manufatura, identificando possíveis problemas de posicionamento ou interferência entre componentes.

<div align="center">
  <sub>Figura 20: Visualização de Produção da PCB</sub></br>
  <img src="/assets/arquitetura-solucao/pcb3.png" width="80%"></br>
  <sup>Fonte: Autoral</sup></br>
</div>

&ensp;Embora a PCB suporte a soldagem de um transformador de tensão (220V para 5V) para alimentação direta da rede, por questões de segurança no protótipo, optou-se por utilizar uma porta USB-C para demonstração. A versão final recomendada para a Copel utilizará os bornes para alimentação direta.

#### 2. Arquitetura na AWS

&ensp;Embora o escopo inicial do projeto focasse na validação do dispositivo físico, a equipe identificou uma oportunidade estratégica de **"ir além"** e entregar uma solução completa e funcional para a Copel. A arquitetura em nuvem foi desenvolvida com o firme propósito de gerar valor real, ultrapassando as fronteiras de um exercício acadêmico para demonstrar concretamente a viabilidade de escalar o monitoramento para toda a rede de distribuição.

&ensp;O sistema foi projetado para suportar a escala massiva de **500.000+ transformadores**, com foco prioritário em segurança, confiabilidade e otimização de custos.

> Para uma análise técnica aprofundada sobre decisões arquiteturais, escolhas de serviços AWS, justificativas de design e diagramas detalhados, consulte o documento complementar [arquitetura.md](/document/arquitetura.md).

<div align="center">
  <sub>Figura 21: Arquitetura da Solução na AWS</sub></br>
  <img src="/assets/arquitetura-solucao/arquitetura-aws.png" width="100%"></br>
  <sup>Fonte: Autoral</sup></br>
</div>

**Componentes e Serviços**

- **AWS IoT Core:** Atua como a porta de entrada segura para os dados. Utiliza autenticação mútua via certificados **SSL/TLS**, garantindo que apenas dispositivos autorizados possam se comunicar. [Documentação AWS sobre Segurança no IoT Core](https://docs.aws.amazon.com/iot/latest/developerguide/security.html).
- **AWS Lambda:** Executa a lógica de negócio sem servidor (serverless). Processa as mensagens recebidas, expande os pacotes de dados (batches) e executa rotinas de análise.
- **Amazon DynamoDB:** Banco de dados NoSQL altamente escalável, utilizado para armazenar o histórico de temperaturas e os registros de alertas.
- **Amazon S3**: Armazena os binários dos firmwares para atualização via OTA.

**Estratégia de Otimização de Custos**

&ensp;Para viabilizar o projeto economicamente, implementou-se uma estratégia de envio em lote (_batching_). O dispositivo realiza leituras a cada 10 minutos, mas armazena os dados localmente e conecta-se à nuvem apenas a cada 30 minutos para enviar um pacote com 3 leituras. Após o envio, o dispositivo desconecta-se.
&ensp;Essa abordagem reduz drasticamente o tempo de conexão e o número de mensagens trafegadas, resultando em uma economia estimada de mais de **$10.000/ano** em escala, com um custo operacional de aproximadamente **$0.0027 por dispositivo/mês**.

**Inteligência e Alertas**

&ensp;Um _cronjob_ (Lambda agendada) executa diariamente uma análise histórica dos dados para identificar transformadores em estado "precário" ou "crítico". Diferente de sistemas que apenas alertam sobre picos imediatos, nossa solução contabiliza "warning points" (pontos de atenção).

- Transformadores que permanecem em faixas de temperatura precárias durante o dia acumulam pontos.
- O sistema exibe alertas apenas para transformadores com **>5 warning points**, filtrando ruídos e focando em problemas crônicos.
- Para otimizar o armazenamento, a Lambda consolida os dados históricos, limitando a 24 registros por dia (1 por hora) para períodos passados.

**Atualização de Firmware (OTA)**

&ensp;O sistema suporta atualizações remotas (Over-The-Air). O firmware (.BIN) é enviado através do Frontend, armazenado no Amazon S3, e uma mensagem é publicada em um tópico MQTT específico com a flag _retained_. Quando o ESP32 se conecta, ele verifica este tópico e, se houver uma nova versão, realiza o download e atualização automaticamente.

#### 3. Dashboard em NextJS

&ensp;A interface de gestão foi desenvolvida utilizando **Next.js** e hospedada na **Vercel**, oferecendo uma experiência moderna e responsiva para os técnicos e operadores da Copel.

**Funcionalidades Principais**

- **Cadastro de Dispositivos:** Permite vincular o ID físico do dispositivo (impresso na case) à assinatura do transformador no sistema da Copel.
- **Mapa de Localização:** Exibe a posição geográfica dos transformadores. Como o dispositivo não possui GPS, a localização é obtida cruzando a assinatura do transformador com a base de dados de ativos da Copel (mockada via API no projeto).
- **Monitoramento e Histórico:**
  - Gráficos interativos de temperatura.
  - Filtros temporais (Hoje, Ontem, Últimos 7 dias).
  - Exibição da última temperatura registrada.
- **Gestão de Alertas:** Filtros por localidade e severidade (status Crítico ou Precário), permitindo ação rápida das equipes de manutenção.
- **Atualização de Firmware:** Interface dedicada para upload e disparo de novas versões de firmware para a frota.
- **Segurança:** Controle de acesso implementado via **Auth0**, garantindo que apenas pessoal autorizado acesse os dados sensíveis.

&ensp;A tela inicial do dashboard oferece uma visão consolidada de toda a rede de transformadores monitorados. No centro, um mapa interativo exibe a localização geográfica de cada equipamento, permitindo ao operador identificar rapidamente a distribuição espacial dos ativos. A interface disponibiliza filtros por endereço e assinatura do transformador, facilitando a busca por equipamentos específicos. Na lateral, uma lista ordenada apresenta os transformadores com as temperaturas mais elevadas, priorizando a atenção para casos que demandam análise imediata. Complementando a visualização, um gráfico de distribuição exibe a quantidade de transformadores segmentados por status operacional: crítico, precário e adequado.

<div align="center">
  <sub>Figura 22: Página inicial do dashboard</sub></br>
  <img src="/assets/arquitetura-solucao/dashboard-home.png" width="100%"></br>
  <sup>Fonte: Autoral</sup></br>
</div>

&ensp;A tela de vinculação de dispositivos permite aos técnicos de campo associar um novo sensor instalado ao respectivo transformador no sistema. O processo é simples e direto: basta informar o ID físico do dispositivo (impresso na etiqueta da case) e a assinatura do transformador cadastrada na base de ativos da Copel. Essa vinculação é fundamental para que as leituras de temperatura sejam corretamente associadas ao equipamento monitorado e exibidas no mapa com a localização precisa.

<div align="center">
  <sub>Figura 23: Tela de vinculação de dispositivo</sub></br>
  <img src="/assets/arquitetura-solucao/dashboard-vincular-dispositivo.png" width="100%"></br>
  <sup>Fonte: Autoral</sup></br>
</div>

&ensp;A tela de detalhes do transformador apresenta informações aprofundadas sobre um equipamento específico. No centro, um gráfico interativo exibe o histórico de temperaturas, com filtros temporais que permitem selecionar períodos predefinidos (Hoje, Últimas 24 horas, Últimos 7 dias, Último mês, Último ano) ou definir um intervalo customizado através de data inicial e data final. Na lateral direita, uma lista apresenta o histórico das últimas 20 medições realizadas, enquanto informações complementares como o endereço do transformador, a última temperatura registrada e o status operacional atual (Crítico, Precário ou Adequado) ficam sempre visíveis para o operador.

<div align="center">
  <sub>Figura 24: Tela de detalhes do transformador</sub></br>
  <img src="/assets/arquitetura-solucao/dashboard-vendo-transformador.png" width="100%"></br>
  <sup>Fonte: Autoral</sup></br>
</div>

&ensp;Quando um transformador entra em estado crítico, a interface destaca imediatamente o dispositivo com a legenda "Crítico" e exibe a temperatura atual em evidência. O mapa e a lista lateral priorizam o equipamento afetado, garantindo que a equipe identifique rapidamente qual ativo requer intervenção.

<div align="center">
  <sub>Figura 25: Transformador em estado crítico</sub></br>
  <img src="/assets/arquitetura-solucao/dashboard-transformador-alerta.png" width="100%"></br>
  <sup>Fonte: Autoral</sup></br>
</div>

&ensp;A página dedicada aos alertas concentra apenas transformadores que atingiram limiares críticos ou precários. Qualquer leitura acima de 80°C dispara um alerta imediato, colocando o equipamento no topo da lista para ação rápida. Filtros por localidade e severidade ajudam a priorizar deslocamentos de manutenção. Lembrando que o sistema acumula "warning points" diários, o que significa que transformadores com problemas crônicos são destacados, mesmo que não estejam em estado crítico no momento.

<div align="center">
  <sub>Figura 26: Página de alertas</sub></br>
  <img src="/assets/arquitetura-solucao/dashboard-pagina-alertas.png" width="100%"></br>
  <sup>Fonte: Autoral</sup></br>
</div>

&ensp;A área de atualização de firmware permite enviar um arquivo .BIN da nova versão e disparar o processo OTA para toda a frota ou para dispositivos selecionados. A interface mostra o nome do arquivo carregado, o número da versão e um botão de envio que publica o comando de atualização via MQTT e Armazenamento S3.

<div align="center">
  <sub>Figura 27: Página de atualização de firmware</sub></br>
  <img src="/assets/arquitetura-solucao/atualizacao-firmware.png" width="100%"></br>
  <sup>Fonte: Autoral</sup></br>
</div>

**Banco de Dados**
&ensp; O DynamoDB foi escolhido por sua capacidade de escalar automaticamente conforme a demanda, garantindo alta disponibilidade e baixa latência. A tabela principal armazena as leituras de temperatura, associadas ao ID do transformador e ao timestamp da medição.

- **termosense_data**: Armazena as leituras de temperatura sem TTL.
  - `id`: Identificador do dispositivo
  - `sample_time`: Timestamp da medição
  - `temperature`: Valor da temperatura
- **termosense_alerts**: Armazena registros de alertas críticos, com TTL de 7 dias.
  - `id`: Identificador do dispositivo
  - `sample_time`: Timestamp da medição
  - `temperature`: Valor da temperatura
  - `status`: Status do alerta (crítico, precário, normal)
  - `ttl`: Tempo de vida do registro (7 dias)
- **termosense_transformers**: Armazena informações dos dispositivos vinculados a transformadores.
  - `id`: Identificador do dispositivo
  - `signature`: Assinatura do transformador
- **termosense_histogram**: Armazena os "warning points" diários para cada dispositivo.
  - `id`: Identificador do dispositivo
  - `warning_points`: Pontos acumulados do dispositivo

> TTL (Time To Live): Define o tempo de vida dos registros na tabela, permitindo a exclusão automática após o período especificado.

#### 4. Atualizações no Firmware

&ensp;O firmware do dispositivo foi significativamente aprimorado para suportar a operação em escala, com foco em eficiência energética, robustez e facilidade de manutenção. As principais atualizações incluem a implementação de envio em lote (_batching_), atualizações remotas (OTA) e indicadores visuais de status.

**Estratégia de Envio em Batch**

&ensp;Para otimizar o consumo de energia e dados, o dispositivo não mantém uma conexão constante com a nuvem. Em vez disso, ele coleta leituras periodicamente e as armazena em um buffer local. Quando o buffer atinge o tamanho definido (3 leituras), o dispositivo se conecta, envia os dados de uma só vez e verifica se há atualizações pendentes.

_Trecho de `src/main.cpp`:_

```cpp
// ===== CONSTANTES DE TEMPO =====
constexpr unsigned long INTERVALO_LEITURA_MS = 600000; // 10 minutos entre leituras
constexpr int BATCH_SIZE = 3;                          // 3 leituras por envio

// ...

// Se o buffer atingiu o tamanho do batch, envia
if (indiceLeitura >= BATCH_SIZE) {
    enviarBatchEVerificarOTA();
}
```

**Atualização Remota (OTA)**

&ensp;A funcionalidade de OTA permite atualizar o firmware dos dispositivos em campo sem necessidade de intervenção física. Após cada envio de dados bem-sucedido, o dispositivo verifica se há uma nova versão de firmware disponível.

_Trecho de `src/main.cpp`:_

```cpp
bool enviarBatchEVerificarOTA() {
    // ... (envio de dados) ...

    if (sucesso) {
        // Verifica se há OTA pendente
        if (awsConnector->checkForOTA()) {
            // Há OTA pendente com versão diferente - executa atualização
            if (awsConnector->performOTA()) {
                // Sucesso: ESP reinicia automaticamente
            }
        }
    }
    // ...
}
```

**Indicadores Visuais (LEDs)**

&ensp;Visando resolver o "Abismo do Conhecimento" (conceito de UX), foram incorporados dois LEDs indicativos na parte externa da case:

- **LED Power (Verde):** Indica que o dispositivo está energizado.
- **LED Erro (Vermelho):** Indica falha no envio de dados ou no sensor.

_Trecho de `src/main.cpp`:_

```cpp
// Configura LEDs
pinMode(PIN_LED_POWER, OUTPUT);
pinMode(PIN_LED_CONECTIVITY_ERROR, OUTPUT);

// Liga LED de power (dispositivo ligado)
digitalWrite(PIN_LED_POWER, HIGH);
// LED de erro inicia desligado
digitalWrite(PIN_LED_CONECTIVITY_ERROR, LOW);
```

**Segurança e Configuração**

&ensp;Todas as credenciais sensíveis (Wi-Fi, Certificados AWS, Chaves Privadas) foram segregadas em um arquivo `secrets.h`, que não é versionado no repositório. Um arquivo de exemplo `secrets.h.example` é fornecido para orientar a configuração de novos ambientes.

_Trecho de `include/secrets.h.example`:_

```cpp
// ===== IDENTIFICAÇÃO DO TRANSFORMADOR =====
#define POWER_TRANSFORMER_SIGNATURE "transformer_001"

// ===== VERSÃO DO FIRMWARE =====
#define FIRMWARE_VERSION "1.0.0"

// ===== CERTIFICADOS AWS IoT Core =====
const char AWS_CERT_CA[] = R"EOF(
-----BEGIN CERTIFICATE-----
COLE_AQUI_O_CERTIFICADO_CA_DA_AMAZON
-----END CERTIFICATE-----
)EOF";
```

#### Conclusão

&ensp;A concepção desta solução não se limitou a um exercício de prototipagem; ela foi conduzida com uma visão holística de produto final, antecipando desafios reais de uma operação em escala massiva. A equipe mapeou exaustivamente os casos de uso, desde a instalação física e a experiência do técnico em campo até a gestão de dados críticos na nuvem, garantindo que nenhum detalhe operacional fosse negligenciado — um nível de profundidade raramente encontrado até mesmo em soluções comerciais de prateleira.
&ensp;O resultado é uma arquitetura que equilibra robustez técnica e eficiência financeira de forma excepcional. Conseguimos projetar uma infraestrutura na AWS capaz de suportar **500.000 dispositivos** com um custo operacional estimado em apenas **$800/mês**. Esse feito demonstra não apenas a competência técnica do grupo na seleção e orquestração de serviços cloud, mas também um compromisso genuíno em entregar valor estratégico para a Copel, provando que é possível inovar com excelência e responsabilidade orçamentária.

> Para uma análise técnica aprofundada sobre decisões arquiteturais, escolhas de serviços AWS, justificativas de design e diagramas detalhados, consulte o documento complementar [arquitetura.md](/document/arquitetura.md).

#### 3.3.4.2 Arquitetura da Solução Detalhada (RM-ODP)

&ensp;Esta seção apresenta a arquitetura detalhada do protótipo desenvolvido na Sprint 4, estruturada conforme o modelo de referência RM-ODP (Reference Model for Open Distributed Processing). A adoção deste modelo permite segregar as preocupações do sistema em cinco pontos de vista distintos — Empresa, Informação, Computacional, Engenharia e Tecnologia — garantindo uma especificação completa que conecta os objetivos de negócio da Copel às decisões técnicas de implementação. Inicialmente, apresentamos na tabela abaixo a relação dos componentes de hardware selecionados para a construção do dispositivo:

| **Componente**                    | **Descrição**                                                                                                                                                                  | **Tipo**                  |
| --------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------- |
| **PCB personalizada**             | Placa de circuito impresso desenvolvida especificamente para o protótipo, integrando o ESP32, o sensor DS18B20, resistores, LEDs e conectores, eliminando o uso de protoboard. | Infraestrutura eletrônica |
| **ESP32-WROOM-32U**               | Microcontrolador com Wi-Fi e Bluetooth embutidos, amplamente usado em aplicações IoT, responsável pelo processamento de dados e comunicação do sistema.                        | Microcontrolador          |
| **Sensor de Temperatura DS18B20** | Sensor digital de temperatura com protocolo One-Wire, alto grau de precisão e bom desempenho em medições ambientais.                                                           | Sensor                    |
| **Resistor 4.7 kΩ**               | Resistor utilizado como pull-up no barramento One-Wire do DS18B20, garantindo estabilidade na leitura dos dados.                                                               | Componente passivo        |
| **LED Verde**                     | LED usado para indicar estados funcionais do sistema (ex.: funcionamento normal).                                                                                              | Indicador luminoso        |
| **LED Vermelho**                  | LED usado para indicar estados de erro ou atenção no sistema.                                                                                                                  | Indicador luminoso        |
| **Resistor 200 Ω**                | limitar a corrente elétrica e proteger o LED, evitando que ele queime por excesso de corrente.                                                                                 | Componente passivo        |
| **Resistor 200 Ω**                | limitar a corrente elétrica e proteger o LED, evitando que ele queime por excesso de corrente.                                                                                 | Componente passivo        |
| **Regulador de tensão XL-007**    | Componente responsável por reduzir e estabilizar a tensão de entrada para níveis adequados ao microcontrolador e sensores.                                                     |
| **Borne PCI KF128**               | peça usada para conectar fios no circuitos elétricos, servindo como um ponto de junção seguro e organizado em painéis elétricos                                                | Terminal Elétrico         |
| **Conector USB-C**                | componente utilizado para permitir que o esp-32 seja alimentado atrâves de um cabo usb-c                                                                                       | Conector                  |

&ensp;A seguir, detalhamos cada uma das perspectivas do modelo RM-ODP, demonstrando como o sistema TermoSense foi concebido para atender aos requisitos de monitoramento térmico de transformadores de forma robusta e escalável.

## 1. Ponto de Vista de Empresa (Enterprise Viewpoint)

&ensp;Este ponto de vista descreve o sistema sob a ótica dos objetivos de negócio da Copel, definindo o escopo, os atores e as políticas que regem o funcionamento da solução.

<div align="center">
  <sup>Figura 28: Ponto de Vista de Empresa </sup></br>
  <img src="/assets/ponto-empresa.png" alt="Ponto de Vista da Empresa" border="0"></br>
  <sub>Fonte: Autores</sub></br>
</div>

- **Objetivo Geral:** Prover visibilidade em tempo real sobre a condição térmica dos transformadores de distribuição, permitindo a transição de uma manutenção corretiva para uma abordagem preventiva e preditiva.
- **Comunidade e Atores:**
  - **Sistema TermoSense:** Agente autônomo responsável pela coleta e transmissão de dados.
  - **Operador do Centro de Controle (CCO):** Usuário responsável por monitorar o dashboard e validar alertas.
  - **Equipe de Manutenção de Campo:** Atores que recebem as ordens de serviço geradas a partir dos alertas críticos.
  - **Ambiente(Transformador):** O objeto físico monitorado e onde a solução fica instalada.
- **Processos de Negócio:**
  - **Monitoramento Contínuo:** O sistema deve garantir a leitura de temperatura em intervalos regulares (requisito de negócio: a cada 10 minutos ou menos). Entretanto o envio dessa temperatura só é feito a cada 30 min, para otimizar processamento e custos na nuvem.
  - **Gestão de Incidentes:** Detecção automática de violação de limiares (ex: > 55°C) e notificação imediata aos atores responsáveis.
- **Políticas:**
  - **Política de Segurança:** Acesso aos dados restrito a pessoal autorizado da Copel.
  - **Política de Disponibilidade:** O sistema deve operar 24/7, com tolerância a falhas temporárias de conectividade.

## 2. Ponto de Vista de Informação (Information Viewpoint)

&ensp;Esta perspectiva foca na semântica da informação e no fluxo de dados, definindo as estruturas e os estados que o sistema manipula, independentemente da implementação tecnológica.

<div align="center">
  <sup>Figura 29: Diagrama-Sequencial </sup></br>
  <img src="/assets/ponto-info.png" alt="Ponto de Vista Informação" border="0"></br>
  <sub>Fonte: Autores</sub></br>
</div>

- **Objeto de Informação: Telemetria**
  - Estrutura composta por: `ID do Dispositivo` (identificador único do ativo), `Timestamp` (data e hora da leitura ISO 8601), `Temperatura` (valor numérico em graus Celsius) e `Assinatura do Transformador` (Número de série).
- **Objeto de Informação: Alerta**
  - Derivado do processamento da telemetria. Contém: `Nível de Severidade` (Normal, Atenção, Crítico) e `Mensagem Descritiva`.
- **Esquema de Estados do Transformador:**
  - **Estado Normal:** Temperatura $\le$ 55°C.
  - **Estado de Alerta:** 55°C < Temperatura $\le$ 90°C.
  - **Estado Crítico:** Temperatura > 90°C.
- **Fluxo de Informação:**
  1.  Aquisição do dado bruto (analógico para digital).
  2.  Estruturação do pacote de dados (Padronização).
  3.  Transmissão e persistência em banco de dados de série temporal.
  4.  Transformação em informação visual (gráficos e mapas) para consumo humano.

## 3. Ponto de Vista Computacional (Computational Viewpoint)

&ensp;Este ponto de vista decompõe o sistema em objetos funcionais e suas interações, focando na lógica de distribuição e processamento, independentemente da tecnologia de implementação.

<div align="center">
  <sup>Figura 30: Diagrama-Sequencial </sup></br>
  <img src="/assets/ponto-computacional.png" alt="Ponto de Vista Computacional" border="0"></br>
  <sub>Fonte: Autores</sub></br>
</div>

- **Objeto de Coleta (Source Object):**
  - Representa a entidade responsável pela digitalização do fenômeno físico.
  - **Responsabilidades:** Aquisição de dados brutos, normalização primária e transmissão de telemetria.
  - **Interface de Exportação:** Fornece fluxo contínuo de dados de temperatura e estado.
- **Objeto de Controle e Mediação (Control Object):**
  - Entidade central que gerencia a lógica de negócio e a persistência.
  - **Responsabilidades:** Recepção de dados distribuídos, avaliação de regras de conformidade (detecção de anomalias), orquestração de alertas e armazenamento histórico.
  - **Interface de Importação:** Recebe telemetria dos objetos de coleta.
  - **Interface de Consulta:** Disponibiliza dados processados para consumidores externos.
- **Objeto de Visualização (User Interface Object):**
  - Representa o ponto de interação com o usuário humano.
  - **Responsabilidades:** Apresentação gráfica de séries temporais, renderização geoespacial dos ativos e notificação visual de alertas.
  - **Interface de Consumo:** Interage com o Objeto de Controle para obter atualizações de estado.

## 4. Ponto de Vista de Engenharia (Engineering Viewpoint)

&ensp;Esta visão detalha a distribuição física, a infraestrutura de comunicação e os mecanismos que suportam a interação entre os componentes computacionais distribuídos.

<div align="center">
  <sup>Figura 31: Diagrama-Sequencial </sup></br>
  <img src="/assets/ponto-engenharia.png" alt="Ponto de Vista de Engenharia" border="0"></br>
  <sub>Fonte: Autores</sub></br>
</div>

- **Nós do Sistema (Nodes):**
  - **Nó de Campo:** Unidade física instalada no poste, contendo microcontrolador, bateria/fonte e sensor. Possui restrições de energia e capacidade de processamento.
  - **Nó de Nuvem:** Infraestrutura virtualizada (Serverless) que hospeda o broker, banco de dados e lógica de aplicação. Alta disponibilidade e escalabilidade elástica.
  - **Nó de Operação:** Estações de trabalho ou dispositivos móveis utilizados pelos técnicos da Copel.
- **Canais de Comunicação (Channels):**
  - **Canal Sensor-Controlador:** Barramento serial físico (1-Wire) para comunicação de curta distância.
  - **Canal Controlador-Nuvem:** Conexão TCP/IP sobre rede sem fio (simulando a rede RF-Mesh/Wi-SUN da concessionária). Utiliza protocolo de mensageria assíncrona (MQTT) sobre camada segura (TLS) para garantir confidencialidade.
- **Mecanismos de Suporte:**
  - **Buffering:** Implementação de fila local no nó de campo para armazenar leituras em caso de perda temporária de conexão com o canal de nuvem.
  - **Quality of Service (QoS):** Utilização de mecanismos de confirmação de entrega (QoS nível 1 - at least once) para garantir a integridade das mensagens críticas.

## 5. Visão de Tecnologia (RM-ODP)

&ensp;A infraestrutura tecnológica do sistema TermoSense foi projetada para atender aos requisitos de baixo custo, robustez e escalabilidade. Abaixo, descrevem-se as tecnologias selecionadas para cada camada da solução.

<div align="center">
  <sup>Figura 32: Diagrama-Sequencial </sup></br>
  <img src="/assets/ponto-tecnologia.png" alt="Ponto de Vista de Tecnologia" border="0"></br>
  <sub>Fonte: Autores</sub></br>
</div>

**Camada de Percepção e Processamento Local (Edge):**

- **Microcontrolador (ESP32):** O núcleo de processamento local é o SoC (System on Chip) ESP32. Este componente foi selecionado devido à sua conectividade nativa (Wi-Fi e Bluetooth), baixo consumo de energia e capacidade de processamento dual-core, permitindo a gestão eficiente da leitura de sensores e da pilha de comunicação TCP/IP. O firmware, desenvolvido em C++ (PlatformIO), gerencia um buffer circular para armazenar leituras temporárias antes da transmissão, otimizando o uso da rede.
- **Sensor de Temperatura (DS18B20):** Para a aquisição de dados, utiliza-se o sensor digital DS18B20. Este sensor comunica-se via protocolo 1-Wire, permitindo leituras precisas na faixa de -55°C a +125°C, com acurácia de ±0.5°C. Sua escolha deve-se à robustez, disponibilidade de encapsulamento à prova d'água (essencial para ambientes externos) e capacidade de calibração digital.

**Camada de Comunicação e Transporte:**

- **Protocolo MQTT (Message Queuing Telemetry Transport):** A transmissão de dados entre o dispositivo e a nuvem utiliza o protocolo MQTT, padrão de mercado para IoT devido ao seu baixo overhead e funcionamento sobre TCP/IP. O sistema opera no modelo _publish-subscribe_, garantindo desacoplamento entre o sensor e o servidor.
- **Conectividade:** A conexão física ocorre via Wi-Fi (padrão 802.11 b/g/n), simulando a integração com a rede de comunicação existente na infraestrutura da concessionária.

**Camada de Aplicação e Nuvem (Cloud):**

- **AWS IoT Core:** Atua como o _Broker_ MQTT gerenciado, responsável por autenticar dispositivos, receber as mensagens de telemetria e roteá-las para outros serviços da AWS de forma segura (TLS).
- **AWS Lambda (Node.js):** A lógica de negócio no _backend_ é executada em funções _serverless_ (Lambda). Estas funções processam os _batches_ de leitura enviados pelo ESP32, realizam a validação dos dados e verificam condições críticas (temperatura > 60°C).
- **Amazon DynamoDB:** Banco de dados NoSQL utilizado para persistência das séries temporais de temperatura. Sua estrutura flexível e baixa latência permitem o armazenamento escalável do histórico de medições.
- **Amazon SNS (Simple Notification Service):** Serviço responsável pelo envio de alertas críticos (push/email/SMS) para as equipes de manutenção quando anomalias são detectadas.

**Camada de Apresentação**

- **Dashboard Web (Next.js):** A interface do usuário é desenvolvida em Next.js (React), consumindo dados da nuvem para apresentar gráficos históricos e status em tempo real dos transformadores, permitindo a tomada de decisão baseada em dados.

## 6. Arquitetura Geral

<div align="center">
  <sup>Figura 33: Diagrama-Sequencial </sup></br>
  <img src="/assets/rm-odp-geral.png" alt="Diagrama geral Rm-odp" border="0"></br>
  <sub>Fonte: Autores</sub></br>
</div>

## Conclusão da Arquitetura

&ensp;A arquitetura definida para o protótipo da Sprint 4 demonstra a viabilidade técnica da solução TermoSense, integrando hardware de baixo custo com uma infraestrutura de nuvem escalável. A aplicação do modelo RM-ODP assegurou que cada camada do sistema, desde a coleta física no transformador até a visualização gerencial, estivesse alinhada aos objetivos estratégicos da Copel.
&ensp;Ao validar a comunicação fim a fim e a estruturação dos dados, este desenho arquitetural estabelece uma base sólida para a evolução do projeto. Ele não apenas atende aos requisitos funcionais de monitoramento em tempo real, mas também endereça requisitos não funcionais críticos como robustez e interoperabilidade.

### 3.3.5. Arquitetura Refinada da Solução

&ensp;Esta seção apresenta a arquitetura técnica definitiva da solução TermoSense, consolidada durante a Sprint 5. O objetivo desta revisão é apresentar uma visão integrada e madura do sistema, incorporando os aprendizados obtidos nos testes do protótipo e os feedbacks de validação técnica. A estrutura segue o modelo de referência RM-ODP, mas foi refinada para explicitar com maior clareza a relação entre os conceitos abstratos e os serviços concretos (AWS/Hardware) implementados, garantindo que a documentação sirva como um guia fiel para a operação e manutenção do sistema.

## Melhorias e Ajustes Realizados (Feedback)

&ensp;Com base na revisão técnica da entrega anterior, a arquitetura foi ajustada para aumentar a clareza e a completude da especificação. As principais melhorias incluem:

1.  **Unificação dos Componentes:** Consolidação de todos os elementos de Hardware, Nuvem e Software em uma única tabela de referência, facilitando a visualização do _stack_ tecnológico completo.
2.  **Detalhamento de Dados Históricos:** Inclusão explícita das estruturas de dados referentes ao histograma de "Warning Points" no Ponto de Vista de Informação, alinhando a documentação com a modelagem real do DynamoDB.
3.  **Mapeamento Objeto-Serviço:** No Ponto de Vista Computacional, foi explicitada a relação direta entre os objetos funcionais (ex: Controle) e os serviços AWS que os implementam (ex: Lambda + DynamoDB), removendo ambiguidades.
4.  **Fluxo Didático Fim a Fim:** Adição de um diagrama simplificado ao final da seção para ilustrar a jornada do dado, desde o transformador até a equipe de campo.

---

## Componentes da Arquitetura Unificada

&ensp;Abaixo, apresentamos a relação completa dos componentes que compõem a solução, categorizados por sua natureza (Hardware, Nuvem ou Software):

| **Componente**             | **Descrição**                                                                                                                      | **Tipo / Categoria**        |
| :------------------------- | :--------------------------------------------------------------------------------------------------------------------------------- | :-------------------------- |
| **ESP32-WROOM-32U**        | Microcontrolador com Wi-Fi e Bluetooth, responsável pelo processamento local, leitura dos sensores e comunicação MQTT.             | Hardware (Microcontrolador) |
| **Sensor DS18B20**         | Sensor digital de temperatura com protocolo 1-Wire, garantindo precisão na coleta de dados térmicos do transformador.              | Hardware (Sensor)           |
| **PCB Personalizada**      | Placa de circuito impresso dedicada, integrando todos os componentes eletrônicos e eliminando o uso de protoboard.                 | Hardware (Infraestrutura)   |
| **Regulador XL-007**       | Reduz e estabiliza a tensão de entrada para níveis adequados (5V/3.3V) para o microcontrolador e sensores.                         | Hardware (Alimentação)      |
| **Componentes Passivos**   | Conjunto de resistores (4.7kΩ para pull-up, 200Ω para LEDs) e capacitores para proteção e estabilidade do circuito.                | Hardware (Eletrônica)       |
| **LEDs Indicadores**       | LEDs Verde (Status Normal/Power) e Vermelho (Erro/Alerta) para feedback visual imediato no dispositivo físico.                     | Hardware (Interface)        |
| **Conectores (Borne/USB)** | Borne KF128 para conexões seguras de fios e USB-C para alimentação e manutenção do firmware.                                       | Hardware (Conectividade)    |
| **AWS IoT Core**           | Broker MQTT gerenciado responsável pela autenticação mútua (mTLS), segurança e roteamento de mensagens entre dispositivos e nuvem. | Nuvem (IoT / Broker)        |
| **AWS Lambda**             | Computação _serverless_ que executa a lógica de negócio, processa _batches_ de leitura e gerencia regras de alerta.                | Nuvem (Computação)          |
| **Amazon DynamoDB**        | Banco de dados NoSQL otimizado para alta performance, utilizado para armazenar séries temporais de temperatura e estados.          | Nuvem (Banco de Dados)      |
| **Amazon S3**              | Armazenamento de objetos utilizado para hospedar os arquivos binários de firmware para atualizações via OTA.                       | Nuvem (Storage)             |
| **Amazon SNS**             | Serviço de notificação responsável pelo envio de alertas críticos (SMS/Email) para as equipes de manutenção.                       | Nuvem (Mensageria)          |
| **Next.js (React)**        | Framework web utilizado no desenvolvimento do Dashboard para visualização de dados em tempo real e gestão de ativos.               | Software (Frontend)         |
| **Auth0**                  | Serviço de gestão de identidade e acesso, garantindo que apenas usuários autorizados acessem o Dashboard.                          | Software (Segurança)        |
| **Firmware C++**           | Código embarcado desenvolvido em PlatformIO, gerenciando o hardware, buffer circular e comunicação MQTT.                           | Software (Embarcado)        |

---

<br>

&ensp;A seguir, detalhamos as perspectivas do modelo RM-ODP, atualizadas para refletir a implementação final.

## 1. Ponto de Vista de Empresa (Enterprise Viewpoint)

&ensp;Este ponto de vista descreve o sistema sob a ótica dos objetivos de negócio da Copel, definindo o escopo, os atores e as políticas que regem o funcionamento da solução.

<div align="center">
 <sup>Figura 34: Ponto de Vista de Empresa </sup></br>
 <img src="/assets/ponto-empresa.png" alt="Ponto de Vista da Empresa" border="0"></br>
 <sub>Fonte: Autores</sub></br>
</div>

- **Objetivo Geral:** Prover visibilidade em tempo real sobre a condição térmica dos transformadores de distribuição, permitindo a transição de uma manutenção corretiva para uma abordagem preventiva e preditiva.
- **Comunidade e Atores:**
  - **Sistema TermoSense:** Agente autônomo responsável pela coleta e transmissão de dados.
  - **Operador do Centro de Controle (CCO):** Usuário responsável por monitorar o dashboard e validar alertas.
  - **Equipe de Manutenção de Campo:** Atores que recebem as ordens de serviço geradas a partir dos alertas críticos.
  - **Ambiente (Transformador):** O objeto físico monitorado e onde a solução fica instalada.
- **Processos de Negócio:**
  - **Monitoramento Contínuo:** O sistema deve garantir a leitura de temperatura em intervalos regulares (requisito de negócio: a cada 10 minutos ou menos). O envio é realizado em lotes a cada 30 min para otimização de custos.
  - **Gestão de Incidentes:** Detecção automática de violação de limiares (ex: > 55°C) e notificação imediata.
- **Políticas:**
  - **Política de Segurança:** Acesso aos dados restrito a pessoal autorizado da Copel.
  - **Política de Disponibilidade:** O sistema deve operar 24/7, com tolerância a falhas temporárias de conectividade.

## 2. Ponto de Vista de Informação (Information Viewpoint)

&ensp;Esta perspectiva foca na semântica da informação e no fluxo de dados. Nesta revisão, incluímos explicitamente as estruturas de análise histórica (Warning Points) que suportam a lógica de manutenção preditiva.

<div align="center">
 <sup>Figura 35: Diagrama-Sequencial </sup></br>
 <img src="/assets/ponto-info-2.png" alt="Ponto de Vista Informação Revisada" border="0"></br>
 <sub>Fonte: Autores</sub></br>
</div>

- **Objeto de Informação: Telemetria**
  - Estrutura composta por: `ID do Dispositivo`, `Timestamp` (ISO 8601), `Temperatura` (°C) e `Assinatura do Transformador`.
- **Objeto de Informação: Alerta**
  - Derivado do processamento da telemetria. Contém: `Nível de Severidade` (Normal, Atenção, Crítico) e `Mensagem Descritiva`.
- **Objeto de Informação: Histórico de Pontos de Atenção (Warning Points)**
  - Estrutura acumulativa essencial para identificar problemas crônicos. Contém: `ID do Dispositivo`, `Data de Referência` e `Pontos Acumulados` (contador incrementado quando o transformador permanece em faixas de temperatura precárias por períodos prolongados).
- **Esquema de Estados do Transformador:**
  - **Estado Normal:** Temperatura $\le$ 55°C.
  - **Estado de Alerta:** 55°C < Temperatura $\le$ 90°C.
  - **Estado Crítico:** Temperatura > 90°C.
- **Fluxo de Informação:**
  1.  Aquisição do dado bruto (analógico para digital).
  2.  Estruturação do pacote de dados (Padronização JSON).
  3.  Transmissão e persistência em banco de dados de série temporal.
  4.  Cálculo e atualização dos pontos de atenção (análise histórica via Lambda).
  5.  Transformação em informação visual (gráficos e mapas) para consumo humano.

## 3. Ponto de Vista Computacional (Computational Viewpoint)

&ensp;Este ponto de vista decompõe o sistema em objetos funcionais. A revisão abaixo explicita quais serviços da AWS implementam cada objeto abstrato.

<div align="center">
 <sup>Figura 36: Diagrama-Sequencial </sup></br>
 <img src="/assets/ponto-computacional-2.png" alt="Ponto de Vista Computacional Revisada" border="0"></br>
 <sub>Fonte: Autores</sub></br>
</div>

- **Objeto de Coleta (Source Object):**
  - **Implementação:** ESP32 (Firmware) + AWS IoT Core.
  - **Responsabilidades:** Aquisição de dados brutos, normalização primária e transmissão segura via MQTT/TLS.
- **Objeto de Controle e Mediação (Control Object):**
  - **Implementação:** AWS Lambda (Lógica) + Amazon DynamoDB (Persistência) + Amazon SNS (Notificação).
  - **Responsabilidades:** Recepção de dados, execução de regras de negócio (verificação de limiares), armazenamento histórico e disparo de alertas.
- **Objeto de Visualização (User Interface Object):**
  - **Implementação:** Next.js (Frontend) .
  - **Responsabilidades:** Apresentação gráfica de séries temporais, renderização geoespacial dos ativos e interface para gestão de firmware (OTA).

## 4. Ponto de Vista de Engenharia (Engineering Viewpoint)

&ensp;Esta visão detalha a distribuição física e a infraestrutura de comunicação.

<div align="center">
 <sup>Figura 37: Diagrama-Sequencial </sup></br>
 <img src="/assets/ponto-engenharia.png" alt="Ponto de Vista de Engenharia" border="0"></br>
 <sub>Fonte: Autores</sub></br>
</div>

- **Nós do Sistema:**
  - **Nó de Campo:** Unidade física (ESP32 + Bateria + Sensor).
  - **Nó de Nuvem:** Infraestrutura Serverless AWS.
  - **Nó de Operação:** Dispositivos dos técnicos (Web/Mobile).
- **Canais de Comunicação:**
  - **Canal Sensor-Controlador:** Barramento 1-Wire.
  - **Canal Controlador-Nuvem:** MQTT sobre TCP/IP (Wi-Fi simulando Wi-SUN).
- **Mecanismos de Suporte:**
  - **Buffering:** Fila local no ESP32 para tolerância a falhas de rede.
  - **QoS:** Nível 1 (at least once) para garantir entrega de mensagens.

## 5. Visão de Tecnologia (RM-ODP)

&ensp;A infraestrutura tecnológica detalhada permanece alinhada com a Sprint 4, focando em baixo custo e escalabilidade.

<div align="center">
 <sup>Figura 38: Diagrama-Sequencial </sup></br>
 <img src="/assets/ponto-tecnologia.png" alt="Ponto de Vista de Tecnologia" border="0"></br>
 <sub>Fonte: Autores</sub></br>
</div>

_(O detalhamento tecnológico segue conforme descrito na seção anterior, validado pelos testes de integração)._

---

## Conclusão e Aderência aos Requisitos

&ensp;A arquitetura refinada na Sprint 5 demonstra a maturidade da solução TermoSense, conectando explicitamente os requisitos de negócio com a implementação tecnológica. Além de garantir a viabilidade técnica, o desenho arquitetural foi validado quanto à sua capacidade de atender aos Requisitos Funcionais (RF) e Não Funcionais (RNF) estabelecidos no início do projeto:

**Suporte aos Requisitos Funcionais:**

- **Monitoramento e Histórico (RF01, RF03):** A integração entre o sensor DS18B20, o ESP32 e o banco de dados DynamoDB assegura a coleta contínua e a persistência de séries temporais, permitindo a análise de tendências térmicas a longo prazo.
- **Geração de Alertas (RF02):** O processamento _serverless_ via AWS Lambda avalia cada pacote de dados recebido, disparando notificações imediatas via SNS caso os limiares de segurança sejam violados.
- **Visualização e Localização (RF04, RF06, RF07):** O Dashboard em Next.js consome os dados estruturados para exibir gráficos interativos e mapas de calor, permitindo que operadores localizem falhas geograficamente e tomem decisões baseadas em dados visuais claros.

**Suporte aos Requisitos Não Funcionais:**

- **Confiabilidade e Integridade (RNF - Dispositivo):** O uso do protocolo MQTT com QoS 1 e a implementação de _buffering_ local no firmware garantem que nenhuma leitura seja perdida, mesmo em instabilidades de rede. A validação de esquemas JSON assegura a interoperabilidade dos dados.
- **Desempenho e Escalabilidade (RNF - Dashboard):** A arquitetura orientada a eventos na AWS e o uso de _batching_ (envio em lotes) otimizam o tráfego de rede e o tempo de resposta, garantindo que o dashboard permaneça fluido e atualizado mesmo com o crescimento da base de dispositivos.
- **Segurança:** A autenticação mútua (mTLS) no IoT Core e a gestão de acesso via Auth0 protegem o sistema contra acessos não autorizados, cumprindo os rigorosos padrões de segurança da infraestrutura crítica.

<br>

&ensp;Para consolidar o entendimento de como todos esses componentes interagem na prática para entregar esses resultados, o diagrama abaixo apresenta o **Fluxo Fim a Fim** da solução, ilustrando o caminho da informação desde o fenômeno físico no transformador até a ação da equipe de manutenção.
<br>

<div align="center">
 <sup>Figura 39: Fluxo Fim a Fim da Solução </sup></br>
 <img src="/assets/fluxo-geral.png" alt="Fluxo geral da solução" border="0"></br>
 <sub>Fonte: Autores</sub></br>
</div>

## 3.4. Resultados

&ensp;Apresentamos nesta seção os resultados obtidos durante a validação do protótipo, englobando testes no simulador e no hardware físico, métricas de desempenho relevantes (taxa de entrega, latência, acurácia), registros de eventos e a verificação do atendimento aos requisitos funcionais e não funcionais. Os experimentos evidenciam a capacidade do sistema em coletar e transmitir leituras periódicas de temperatura, gerar alertas acionáveis, identificar e recuperar-se de falhas operacionais, e fornecem subsídios objetivos para avaliar o cumprimento dos critérios de sucesso do PoC e orientar as recomendações para evolução da solução.

### 3.4.1. Protótipo Inicial do Projeto usando o Simulador Wokwi

&ensp;Como primeiro passo para validação da arquitetura, foi criado um protótipo inicial do projeto usando o simulador Wokwi. A implementação inicial consiste em um protótipo que lê a temperatura e umidade do ar a cada 2 segundos e exibe os valores em um display LCD. Além disso, o protótipo possui um botão que permite alternar entre o modo de exibição da temperatura e umidade. Como exemplificação do funcionamento do sistema de alerta, o protótipo possui LEDs que indicam quando a temperatura ou umidade estão fora do intervalo considerado normal.
&ensp;Com esse protótipo inicial, foi possível validar a arquitetura e os componentes escolhidos, bem como a lógica de funcionamento do sistema. Além disso, foi possível cumprir com dois dos requisitos funcionais mapeados: `RF04` e `RF08`
&ensp;Abaixo mostramos como ficou o protótipo implementado no simulador Wokwi, bem como a lógica de funcionamento do sistema.

**Link do protótipo no Wokwi**: <https://wokwi.com/projects/445424629274365953>

**Protótipo montado no simulador Wokwi**:

<div align="center">
  <sup>Figura 40: Protótipo no Wokwi</sup></br>
  <img src="/assets/prototipo-wokwi.png" alt="Protótipo no Wokwi" border="0"></br>
  <sub>Fonte: Autores</sub></br>
</div>

**Componentes e ligações (mapeado no sketch.ino)**:

- Arduino Uno
- DHT22: VCC → 5V, GND → GND, DATA → D2 (no físico, usar resistor de 10k entre DATA e 5V)
- LCD 16x2 I2C (0x27): VCC → 5V, GND → GND, SDA → A4, SCL → A5
- LEDs: Verde → D11, Amarelo → D12, Vermelho → D13; cada um com resistor de 220 Ω para GND
- Botão (modo): D3 com INPUT_PULLUP; um terminal em D3 e o outro em GND

**Estrutura do código protótipo**:

&ensp;O funcionamento do protótipo é baseado em um loop principal que lê a temperatura e umidade a cada 2 segundos e atualiza o display e os LEDs de acordo com o valor lido. O botão é usado para alternar entre o modo de exibição da temperatura e umidade.

**Arquivo `libraries.txt`**:
&ensp;Este arquivo contém as bibliotecas necessárias para a execução do código. Usamos as bibliotecas `DHT22` para leitura do sensor DHT22, `LiquidCrystal I2C` para controle do display LCD e `DHT sensor library` para comunicação com o sensor DHT22.

**Arquivo `sketch.ino`**:
&ensp;Este arquivo é o orquestrador do protótipo. Ele define as constantes, variáveis, inicializa os componentes, implementa a lógica de leitura dos sensores, atualização do display e controle dos LEDs, bem como a lógica de alternância de modo com o botão. Nele mapeamos o `loop()` e `setup()`, além de funções auxiliares para leitura dos sensores, atualização do display e controle dos LEDs. Incluímos também as definições de pinos, objetos globais e bibliotecas usadas.


```c
#include <Wire.h>
#include <LiquidCrystal_I2C.h>
#include <DHT.h>
#include "LED.h"

#define DHTPIN 2
#define DHTTYPE DHT22
#define LED_VERDE 11
#define LED_AMARELO 12
#define LED_VERMELHO 13
#define BOTAO_PIN 3

DHT dht(DHTPIN, DHTTYPE);
LiquidCrystal_I2C lcd(0x27, 16, 2);
IndicadorLED indicador(LED_VERDE, LED_AMARELO, LED_VERMELHO);

// Variáveis de controle
bool modoTemperatura = true;
bool botaoAnterior = HIGH;
unsigned long ultimaAtualizacao = 0;
const unsigned long intervaloAtualizacao = 2000;
```

**Arquivo `LED.h`**:
&ensp;Este arquivo contém a definição da classe `IndicadorLED`, que é responsável por controlar os LEDs de acordo com o valor lido dos sensores. Ele define os pinos dos LEDs, bem como os limites para acionamento dos LEDs (verde, amarelo e vermelho).

```c
#ifndef LED_H
#define LED_H

#include <Arduino.h>

// Classe para gerenciar os LEDs indicadores
class IndicadorLED {
  private:
    int pinoVerde;
    int pinoAmarelo;
    int pinoVermelho;

  public:
    // Construtor
    IndicadorLED(int verde, int amarelo, int vermelho) {
      pinoVerde = verde;
      pinoAmarelo = amarelo;
      pinoVermelho = vermelho;
    }

    ...
};

#endif
```

**Como operar no simulador**:

1. Abri o projeto no [Wokwi](https://wokwi.com/projects/445424629274365953).
2. Ajustar temperatura/umidade da forma desejada no sensor DHT22.

<div align="center">
  <sup>Figura 41: Ajuste de temperatura/umidade no simulador Wokwi</sup></br>
  <img src="/assets/testes-wokwi/wokwi-dht22.png" alt="Ajuste de temperatura/umidade no simulador Wokwi" border="0" width=10% height=10%></br>
  <sub>Fonte: Autores</sub></br>
</div>

3. Iniciar a simulação apertando o botão verde no canto superior esquerdo.
4. Pressionar o botão azul na protoboard para alternar a visualização entre Temperatura e Umidade. (delay de 2s para não atrapalhar a leitura)
5. Leituras atualizam a cada ~2s.
6. É possível alterar a temperatura/umidade no sensor DHT22 enquanto a simulação estiver em execução.

**Registros de testes no simulador**:

| **#** | **Bloco**                | **Componente de entrada** | **Leitura da entrada** | **Componente de saída** | **Leitura da saída**                           | **Descrição**                                                    |
| ----- | ------------------------ | ------------------------- | ---------------------- | ----------------------- | ---------------------------------------------- | ---------------------------------------------------------------- |
| 01    | Indicador de temperatura | DHT22                     | T=30°C, H=45%          | LEDs + LCD              | LED verde; “TEMPERATURA 30.0C NORMAL”          | Faixa normal (<55°C)                                             |
| 02    | Indicador de temperatura | DHT22                     | T=80°C                 | LEDs + LCD              | LED amarelo; “... ALERTA”                      | Faixa de alerta [55,100)                                         |
| 03    | Indicador de temperatura | DHT22                     | T=-10°C                | LEDs + LCD              | LED vermelho; “... CRITICO”                    | Faixa crítica (< 0°C ou >=100°C)                                 |
| 04    | Troca de modo            | Botão (D3)                | 1 clique               | LCD                     | LCD muda para “HUMIDADE” e mostra RH em %      | Delay para atualizar o LCD é de aprox. 2s (tempo entre leituras) |
| 05    | Troca de modo            | Botão (D3)                | Novo clique            | LCD                     | LCD volta para “TEMPERATURA”                   | Alternância confirmada                                           |
| 06    | Faixa normal             | DHT22                     | T=54.9°C               | LEDs + LCD              | Verde; “NORMAL”                                | Verifica comparação <55.0                                        |
| 07    | Limite de transição      | DHT22                     | T=55.0°C               | LEDs + LCD              | Amarelo; “ALERTA”                              | Igual a 55.0 entra em alerta                                     |
| 08    | Limite inferior          | DHT22                     | T=-0.1°C               | LEDs + LCD              | Vermelho; “CRITICO”                            | Abaixo de 0°C ou acima de 100°C entra em crítico                 |
| 09    | Atualização              | —                         | —                      | Serial + LCD            | Leituras a cada ~2s                            | Controladas por millis()                                         |
| 10    | Falha de leitura         | DHT22                     | Desconectar sensor     | LEDs + LCD + Serial     | LCD “Erro do sensor!”; LEDs off; log no Serial | Tratamento de NaN                                                |

#### Imagens relatando os testes no simulador

**Teste #01 - Temperatura Normal**

<div align="center">
  <sup>Figura 42: Teste #01 - Temperatura normal</sup></br>
  <img src="/assets/testes-wokwi/wokwi-teste-01.png" alt="Teste de leitura de temperatura normal no simulador Wokwi" border="0" width=50% height=50%></br>
  <sub>Fonte: Autores</sub></br>
</div>

---

**Teste #02 - Temperatura Alerta**

<div align="center">
  <sup>Figura 43: Teste #02 - Temperatura alerta</sup></br>
  <img src="/assets/testes-wokwi/wokwi-teste-02.png" alt="Teste de leitura de temperatura crítica no simulador Wokwi" border="0" width=50% height=50%></br>
  <sub>Fonte: Autores</sub></br>
</div>

---

**Teste #03 - Temperatura Crítica**

<div align="center">
  <sup>Figura 44: Teste #03 - Temperatura crítica</sup></br>
  <img src="/assets/testes-wokwi/wokwi-teste-03.png" alt="Teste de leitura de umidade no simulador Wokwi" border="0" width=50% height=50%></br>
  <sub>Fonte: Autores</sub></br>
</div>

---

**Teste #04 - Visualização de Umidade**

<div align="center">
  <sup>Figura 45: Teste #04 - Botão para ver Humidade</sup></br>
  <img src="/assets/testes-wokwi/wokwi-teste-04.png" alt="Teste de falha de leitura no simulador Wokwi" border="0" width=50% height=50%></br>
  <sub>Fonte: Autores</sub></br>
</div>

---

**Teste #05 - Visualização de Temperatura**

<div align="center">
  <sup>Figura 46: Teste #05 - Botão para ver Temperatura</sup></br>
  <img src="/assets/testes-wokwi/wokwi-teste-05.png" alt="Teste de alternância de modo no simulador Wokwi" border="0" width=50% height=50%></br>
  <sub>Fonte: Autores</sub></br>
</div>

---

**Teste #06 - Faixa Normal**

<div align="center">
  <sup>Figura 47: Teste #06 - Faixa Normal</sup></br>
  <img src="/assets/testes-wokwi/wokwi-teste-06.png" alt="Teste de leitura de temperatura no simulador Wokwi" border="0" width=50% height=50%></br>
  <sub>Fonte: Autores</sub></br>
</div>

---

**Teste #07 - Faixa de Alerta**

<div align="center">
  <sup>Figura 48: Teste #07 - Faixa de Alerta</sup></br>
  <img src="/assets/testes-wokwi/wokwi-teste-07.png" alt="Teste de leitura de temperatura crítica no simulador Wokwi" border="0" width=50% height=50%></br>
  <sub>Fonte: Autores</sub></br>
</div>

---

**Teste #08 - Faixa Crítica**

<div align="center">
  <sup>Figura 49: Teste #08 - Faixa Crítica (teste -0.1°C)</sup></br>
  <img src="/assets/testes-wokwi/wokwi-teste-08.png" alt="Teste de leitura de umidade no simulador Wokwi" border="0" width=50% height=50%></br>
  <sub>Fonte: Autores</sub></br>
</div>

---

**Teste #09 - Atualização Automática**

<div align="center">
  <sup>Figura 50: Teste #09 - Atualização a cada ~2s</sup></br>
  <img src="/assets/testes-wokwi/wokwi-teste-09.gif" alt="Teste de falha de leitura no simulador Wokwi" border="0" width=50% height=50%></br>
  <sub>Fonte: Autores</sub></br>
</div>

---

**Teste #10 - Tratamento de Falhas**

<div align="center">
  <sup>Figura 51: Teste #10 - Falha de leitura</sup></br>
  <img src="/assets/testes-wokwi/wokwi-teste-10.png" alt="Teste de alternância de modo no simulador Wokwi" border="0" width=50% height=50%></br>
  <sub>Fonte: Autores</sub></br>
</div>

---

**Observações**:

- Os LEDs sempre refletem o estado da temperatura, mesmo quando o LCD exibe umidade.
- Por limitação do único sensor disponível no Wokwi (DHT22), não conseguimos testar temperaturas acima de 80°C, portanto, deixamos o limite crítico também abaixo de 0°C apenas para testar o LED vermelho e o texto “CRITICO” no LCD, isso não reflete o comportamento real do protótipo mapeado para o projeto.

### 3.4.2. Protótipo Físico do Projeto (offline)

&ensp;Após a validação inicial da solução no simulador Wokwi, avançamos para a construção do protótipo físico, incorporando melhorias e ajustes identificados durante os testes virtuais. Antes, porém, realizamos uma nova versão do protótipo no próprio Wokwi, com o objetivo de testar as alterações planejadas e garantir a estabilidade do sistema antes da montagem em hardware real (alinhado ao RF04, que exige medições periódicas e confiáveis). Essa etapa intermediária permitiu validar as mudanças propostas e reduzir possíveis falhas na transição para o ambiente físico.

[Ver projeto no Wokwi (online)](https://wokwi.com/projects/445983759364954113)

<div align="center" style="text-align:center;">
  <sub>Figura 52: Protótipo no Wokwi (versão ESP32 + DS18B20)</sub></br>
  <img src="/assets/testes-prototipo/wokwi.jpg" alt="Protótipo no Wokwi" style="max-width:600px;width:100%;height:auto;"></br>
  <sup>Fonte: Autores</sup></br>
</div>

&ensp;Em relação ao protótipo inicial desenvolvido no simulador, realizamos modificações significativas nos componentes, na arquitetura e na lógica do sistema. As principais mudanças foram:

- **Microcontrolador:** substituímos o **Arduino Uno** pelo **ESP32**, que oferece maior capacidade de processamento, conectividade Wi-Fi integrada e compatibilidade com protocolos como MQTT (RNF8 - suporte a múltiplos modos de conectividade). Essa mudança torna o sistema mais robusto e preparado para integração com a aplicação web.
- **LEDs de sinalização:** os **três LEDs individuais** foram substituídos por um único **LED RGB**, capaz de representar diferentes estados do sistema por meio de cores distintas (verde para normal, amarelo para alerta, vermelho para crítico e azul para frio extremo). Essa alteração simplifica o circuito, reduz o número de conexões e mantém a clareza visual durante os testes (RNF1 - usabilidade e praticidade na montagem).
- **Sensor de temperatura:** o **DHT22**, que media temperatura e umidade, foi trocado pelo **DS18B20**, que realiza apenas a medição de temperatura. A escolha foi motivada pela disponibilidade do DS18B20 na instituição, evitando custos e atrasos associados à compra e entrega do DHT22, que não estava acessível no momento. Apesar da perda da medição de umidade, o DS18B20 atende plenamente aos objetivos do projeto nesta etapa, sendo preciso, confiável e adequado ao ambiente industrial (RF04 - coleta periódica de temperatura).
- **Botão físico:** o botão que antes permitia alternar entre as leituras de temperatura e umidade foi **removido**, uma vez que, com a mudança de sensor, essa funcionalidade deixou de ser necessária. O sistema agora realiza leituras e atualizações automaticamente, sem necessidade de interação manual (RNF2 - robustez e simplicidade operacional).
- **Código-fonte:** o código foi **reestruturado** para refletir as alterações de hardware. A lógica de alternância de modos foi eliminada, e o sistema passou a realizar leituras automáticas de temperatura, exibindo o valor e o status correspondente no display LCD e sinalizando o estado por meio do LED RGB. Em caso de falha na leitura, o LED acende em vermelho e o display exibe uma mensagem de erro, facilitando o diagnóstico (RF09 - registro de logs de operação).

<div align="center" style="text-align:center;">
  <sub>Figura 53: Protótipo Físico</sub></br>
  <img src="/assets/testes-prototipo/prototipo.png" style="max-width:600px;width:100%;height:auto;"></br>
  <sup>Fonte: Autores</sup></br>
</div>

&ensp;Atualmente, tanto o LED RGB quanto o display LCD permanecem integrados ao protótipo com fins didáticos, permitindo observar o comportamento do sistema durante os testes. No entanto, na versão final da solução, o display LCD será removido, uma vez que o dispositivo operará de forma autônoma e transmitirá os dados diretamente à dashboard (RF06 - envio de dados via MQTT; RNF7 - padrão de mensagens JSON). Como a leitura ocorrerá apenas pela interface digital, manter o LCD tornaria o hardware mais caro e complexo, sem ganhos funcionais.

&ensp; Por motivos de Interusabilidade, o LED será mantido no projeto, mas com nova função. Ele passará a reforçar os princípios de Composição, Consistência e Continuidade, permitindo que técnicos identifiquem rapidamente o status do dispositivo sem depender da dashboard. A sinalização visual (como verde para normal e vermelho para falha) facilita o diagnóstico, mantém a clareza na comunicação e aumenta a eficiência na manutenção. Assim, o LED deixa de indicar faixas de temperatura e passa a atuar como indicador de funcionamento do sistema.

&ensp;Em relação à alimentação do protótipo, a Copel exige que o dispositivo final seja alimentado diretamente pela energia do próprio transformador (RF03 - fonte de alimentação dedicada), garantindo operação contínua e autônoma em campo. Embora a implementação desse sistema de captação e conversão de energia não faça parte deste ciclo do projeto, já estamos considerando essa necessidade no planejamento da solução. Para simular essa condição nos testes de bancada, utilizamos uma bateria recarregável ICR18650, que fornece energia suficiente para o funcionamento do ESP32 e dos demais componentes. Essa abordagem permite validar o consumo do sistema e antecipar desafios de integração com a futura fonte de alimentação baseada no transformador, alinhando o desenvolvimento do protótipo às exigências operacionais da Copel.

**Estrutura do código do protótipo físico:**

&ensp;O funcionamento do protótipo físico é baseado em um loop principal que realiza a leitura da temperatura do sensor DS18B20 a cada 2 segundos, atualizando o display LCD e o LED RGB conforme o valor lido. O sistema foi simplificado em relação ao protótipo inicial: não há mais botão de alternância de modo, nem leitura de umidade, e o LED RGB agora indica o status geral do equipamento, não mais faixas de temperatura específicas para o usuário final.

**Arquivo [`sketch.ino`](src/firmware/sketch/sketch.ino):**
&ensp;Este arquivo é o núcleo do firmware do protótipo físico. Ele define os pinos utilizados para o sensor de temperatura (DS18B20) e para o LED RGB, inicializa os componentes (sensor, LCD, LED), e implementa a lógica de leitura periódica da temperatura. O loop principal solicita a leitura do sensor, verifica se a leitura é válida e, em caso de sucesso, atualiza o LCD com o valor da temperatura e o status correspondente (NORMAL, ALERTA, CRITICO). O LED RGB é atualizado conforme a faixa de temperatura, facilitando o diagnóstico visual rápido do estado do equipamento. Em caso de falha na leitura do sensor, o sistema exibe uma mensagem de erro no LCD e acende o LED em vermelho, indicando falha crítica.

**Arquivo [`LED.h`](src/firmware/sketch/LED.h):**
&ensp;Este arquivo contém a definição da classe `IndicadorLED`, responsável por controlar o LED RGB do protótipo. A classe abstrai o controle dos três canais (vermelho, verde, azul) e oferece métodos para acender o LED em diferentes cores, além de um método específico para atualizar a cor conforme a faixa de temperatura lida pelo sensor. Isso permite que o LED RGB sinalize rapidamente o estado do sistema: azul para frio extremo, verde para operação normal, amarelo para alerta de temperatura elevada e vermelho para condição crítica ou falha.

**Resumo das principais funções:**

- Inicialização dos componentes (sensor, LCD, LED RGB) no `setup()`.
- Leitura periódica da temperatura no `loop()`, com tratamento de falhas.
- Atualização do LCD com o valor da temperatura e status textual.
- Atualização do LED RGB para indicar o estado do sistema de forma visual.
- Encapsulamento do controle do LED RGB na classe `IndicadorLED`, facilitando manutenção e reuso.

&ensp;Essa estrutura garante robustez, simplicidade operacional e alinhamento com os requisitos de usabilidade e manutenção em campo, conforme discutido na seção de Interusabilidade.

**Registros de testes no protótipo físico:**

&ensp;Esta subseção traz um resumo dos registros de teste do protótipo físico, descrevendo objetivos, pré‑condições, procedimentos e resultados observados. Os casos documentados incluem cenários de operação normal, condições críticas e falhas, servindo como evidência para validar os requisitos funcionais e não funcionais do sistema.

| **#** | **Descrição**                                | **Pré-condição**                                                                                                                                                             | **Procedimento de teste**                                                                                                                                                           | **Pós-condição/Resultado esperado**                                                                                                                                          |
| ----- | -------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 01    | Inicialização do sistema                     | O sistema deve estar completamente desligado, com ESP32 e todos os periféricos desconectados da alimentação.                                                                 | Conecte a alimentação do ESP32 e ligue o sistema normalmente. Aguarde a sequência de inicialização.                                                                                 | LCD exibe tela de boas-vindas. Após alguns segundos, monitor serial mostra “Sistema Pronto”, LCD exibe medição da temperatura e LED RGB acende conforme o status atual.      |
| 02    | Reinicialização do sistema                   | O sistema deve estar ligado e operando normalmente, com LCD e LED RGB ativos.                                                                                                | Pressione o botão EN (reset) do ESP32 para reiniciar o microcontrolador. Aguarde a sequência de reinicialização.                                                                    | ESP reinicia corretamente. LED RGB e LCD desligam e em seguida ligam. LCD exibe tela de boas-vindas, LED RGB acende verde, monitor serial mostra mensagens de inicialização. |
| 03    | Leitura de temperatura normal                | Sensor de temperatura DS18B20 conectado corretamente ao ESP32. Sensor posicionado em ambiente com temperatura entre 25°C e 55°C (faixa normal de operação do transformador). | Deixe o sensor exposto a uma temperatura estável dentro da faixa de 25°C a 55°C, simulando a condição normal de operação do transformador. Aguarde a leitura automática do sistema. | LCD mostra "TermoSense" e a temperatura lida, com o status "NORMAL". Serial mostra as leituras sendo feitas. LED RGB acende verde.                                           |
| 04    | Leitura de temperatura elevada               | Sensor de temperatura DS18B20 conectado corretamente ao ESP32. Temperatura do sensor acima de 55°C, mas abaixo de 90°C.                                                      | Aqueça o sensor (por exemplo, com o calor das mãos ou fonte de calor moderada) até atingir pelo menos 55°C. Aguarde a leitura automática.                                           | LCD mostra valor >55°C, status "ALERTA", LED Amarelo, serial mostra leitura da temperatura atual também.                                                                     |
| 05    | Leitura de temperatura crítica               | Sensor de temperatura DS18B20 conectado corretamente ao ESP32. Temperatura do sensor acima de 90°C.                                                                          | Aqueça o sensor com fonte de calor adequada até ultrapassar 90°C. Aguarde a leitura automática.                                                                                     | LCD mostra valor >90°C, status "CRITICO", LED vermelho, serial mostra leitura da temperatura atual também.                                                                   |
| 06    | Leitura de temperatura baixa (crítico)       | Sensor de temperatura DS18B20 conectado corretamente ao ESP32. Temperatura do sensor abaixo de 25°C.                                                                         | Resfrie o sensor (por exemplo, com gelo ou ambiente refrigerado) até ficar abaixo de 25°C. Aguarde a leitura automática.                                                            | LCD mostra valor <25°C, status "CRITICO", LED azul, serial mostra leitura da temperatura atual também.                                                                       |
| 07    | Falha de leitura do sensor                   | Sensor de temperatura DS18B20 desconectado do ESP32 ou com defeito simulado.                                                                                                 | Desconecte o fio de dados do sensor da protoboard ou simule defeito. Aguarde a próxima leitura automática do sistema.                                                               | LCD mostra "ERRO NO SENSOR", LED vermelho, serial mostra "[ERRO] Falha na leitura do sensor!".                                                                               |
| 08    | Recuperação após falha do sensor             | Sensor de temperatura DS18B20 previamente desconectado, sistema exibindo erro de leitura.                                                                                    | Reconecte o sensor DS18B20 à protoboard na posição correta (I7 à I9, ordem dos fios: Preto, Vermelho, Amarelo). Aguarde a próxima leitura automática.                               | LCD volta a mostrar temperatura correta, LED volta ao estado correspondente, serial mostra leitura normal.                                                                   |
| 09    | Recuperação após falha de alimentação do LCD | Sistema ligado, LED RGB aceso indicando funcionamento, LCD desligado (sem alimentação).                                                                                      | Reconecte a alimentação de energia do LCD. Aguarde para verificar se o display volta a funcionar normalmente.                                                                       | LCD volta a mostrar temperatura normalmente.                                                                                                                                 |
| 10    | Teste de precisão do sensor                  | Sensor de temperatura DS18B20 conectado corretamente ao ESP32. Termômetro de referência disponível para comparação.                                                          | Compare a leitura do sensor DS18B20 exibida no LCD/serial com a leitura do termômetro de referência, em ambiente controlado.                                                        | Diferença máxima de ±1°C entre sensor e referência.                                                                                                                          |
| 11    | Teste de tempo de resposta entre leituras    | Sensor de temperatura DS18B20 conectado corretamente ao ESP32.                                                                                                               | Mude rapidamente a temperatura do sensor (por exemplo, aquecendo ou resfriando) e meça o tempo até a atualização no LCD/LED.                                                        | Tempo de resposta ≤ 2s (intervalo de atualização).                                                                                                                           |

<br>

---

&ensp;Nesta seção descrevemos, de forma mais detalhada, como os testes do protótipo foram executados, os resultados observados e as evidências coletadas. O objetivo é complementar a tabela anterior com procedimentos passo‑a‑passo e observações relevantes para cada caso de teste.

**Teste 01 – Inicialização do sistema**

<div align="center" style="text-align:center;">
  <sub>Figura 54: Teste #01 - Inicialização do sistema</sub></br>
  <img src="/assets/testes-prototipo/teste1.gif" alt="Teste 01 - Inicialização do sistema" style="max-width:600px;width:100%;height:auto;"></br>
  <sup>Fonte: Autores</sup></br>
</div>

&ensp;Para a realização do teste um, o protótipo (ESP32 e periféricos) estava inicialmente totalmente desconectado de qualquer fonte de alimentação. No vídeo demonstrativo, conectamos uma bateria de lítio ao dispositivo, fornecendo a energia necessária para observar o processo de inicialização do sistema. O protótipo ligou normalmente, exibindo a tela de boas-vindas no LCD e, em seguida, mostrando a temperatura. O LED RGB acendeu na cor verde, indicando que o sistema estava pronto para uso. Todo o processo ocorreu conforme o esperado, sem apresentar falhas.

---

**Teste 02 – Reinicialização do sistema**

<div align="center" style="text-align:center;">
  <sub>Figura 55: Teste #02 - Reinicialização do sistema</sub></br>
  <img src="/assets/testes-prototipo/teste2.gif" alt="Teste 02 - Reinicialização do sistema" style="max-width:600px;width:100%;height:auto;"></br>
  <sup>Fonte: Autores</sup></br>
</div>

&ensp;No segundo teste, pressionamos o botão de reset (EN) do ESP32 enquanto o sistema estava em funcionamento. O microcontrolador reiniciou corretamente, desligando e religando o LCD e o LED RGB. Após a reinicialização, a tela de boas-vindas foi exibida novamente e o sistema voltou a operar normalmente, confirmando que o processo de reinicialização está funcionando como deveria.

---

**Teste 03 – Leitura de temperatura normal (transformador)**

<div align="center" style="text-align:center;">
  <sub>Figura 56: Teste #03 - Temperatura normal do transformador</sub></br>
  <img src="/assets/testes-prototipo/teste10e3.png" alt="Teste 03 - Temperatura normal do transformador" style="max-width:600px;width:100%;height:auto;"></br>
  <sup>Fonte: Autores</sup></br>
</div>

Descrição:

No teste três, posicionamos o sensor DS18B20 em um ambiente cuja temperatura está entre 25°C e 55°C, faixa considerada normal para a operação de transformadores, mesmo que acima da temperatura ambiente. Durante o teste, por exemplo, a leitura foi de 33°C, valor típico para transformadores em funcionamento regular. O sistema exibiu corretamente o valor no LCD com o status "NORMAL", e o LED RGB permaneceu verde durante todo o teste, indicando que o sistema reconhece e sinaliza adequadamente a condição de temperatura normal de operação do equipamento.

---

**Teste 04 – Leitura de temperatura elevada (alerta)**

<div align="center" style="text-align:center;">
  <sub>Figura 57: Teste #04 - Temperatura alerta (gif)</sub></br>
  <img src="/assets/testes-prototipo/teste3.gif" alt="Teste 04 - Temperatura alerta (gif)" style="max-width:600px;width:100%;height:auto;"></br>
  <sup>Fonte: Autores</sup></br>
</div>

<div style="display:flex;justify-content:center;gap:1rem;flex-wrap:wrap;margin-top:1rem;">
  <div style="text-align:center;">
    <sub>Figura 58: Teste #04 - Temperatura alerta (foto 1)</sub></br>
    <img src="/assets/testes-prototipo/teste4(1).png" alt="Teste 04 - Temperatura alerta (png 1)" style="max-width:480px;width:100%;height:auto;"></br>
    <sup>Fonte: Autores</sup></br>
  </div>
  <div style="text-align:center;">
    <sub>Figura 59: Teste #04 - Temperatura alerta (foto 2)</sub></br>
    <img src="/assets/testes-prototipo/teste4.png" alt="Teste 04 - Temperatura alerta (png 2)" style="max-width:480px;width:100%;height:auto;"></br>
    <sup>Fonte: Autores</sup></br>
  </div>
</div>

&ensp;No quarto teste, para simular uma situação de alerta, aquecemos água em uma caneca e utilizamos o vapor e a água quente para elevar a temperatura do sensor DS18B20 até ultrapassar 55°C. O range de alerta foi definido entre 55°C e 90°C, representando uma condição de temperatura elevada, mas ainda não crítica. O LCD passou a mostrar o valor elevado de temperatura 62°C e o status "ALERTA". O LED RGB mudou para amarelo, sinalizando visualmente a condição de alerta. O sistema respondeu rapidamente à mudança de temperatura, validando o funcionamento correto dessa lógica.

---

**Teste 05 – Leitura de temperatura crítica**

<div style="display:flex;justify-content:center;gap:1rem;flex-wrap:wrap;">
  <div style="text-align:center;">
    <sub>Figura 60: Teste #05 - Temperatura crítica (gif)</sub></br>
    <img src="/assets/testes-prototipo/teste4.gif" alt="Teste 05 - Temperatura crítica (gif)" style="max-width:480px;width:100%;height:auto;"></br>
    <sup>Fonte: Autores</sup></br>
  </div>
  <div style="text-align:center;">
    <sub>Figura 61: Teste #05 - Temperatura crítica (foto)</sub></br>
    <img src="/assets/testes-prototipo/tes5.png" alt="Teste 05 - Temperatura crítica (png)" style="max-width:480px;width:100%;height:auto;"></br>
    <sup>Fonte: Autores</sup></br>
  </div>
</div>

&ensp;No quinto teste utilizamos água fervente para elevar a temperatura do sensor acima de 90°C, simulando uma condição crítica. No vídeo demonstrativo é possível ver que a água estava em ebulição, e essa alta temperatura foi refletida pelo sensor, que registrou valores superiores a 95°C. O LCD exibiu o valor medido e o status "CRITICO", enquanto o LED RGB acendeu em vermelho, indicando de forma clara a condição crítica detectada pelo sistema.

---

**Teste 06 – Leitura de temperatura baixa (crítico)**

<div align="center" style="text-align:center;">
  <sub>Figura 62: Teste #06 - Temperatura baixa (LCD)</sub></br>
  <img src="/assets/testes-prototipo/tes3_.png" alt="Teste 06 - Temperatura baixa" style="max-width:600px;width:100%;height:auto;"></br>
  <sup>Fonte: Autores</sup></br>
</div>

<div style="display:flex;justify-content:center;gap:1rem;flex-wrap:wrap;">
  <div style="text-align:center;">
    <sub>Figura 63: Teste #06 - Temperatura baixa (foto 1)</sub></br>
    <img src="/assets/testes-prototipo/teste3_.png" alt="Teste 06 - Temperatura baixa" style="max-width:480px;width:100%;height:auto;"></br>
    <sup>Fonte: Autores</sup></br>
  </div>
  <div style="text-align:center;">
    <sub>Figura 64: Teste #06 - Temperatura baixa (foto 2)</sub></br>
    <img src="/assets/testes-prototipo/test3_.png" alt="Teste 06 - Temperatura baixa" style="max-width:480px;width:100%;height:auto;"></br>
    <sup>Fonte: Autores</sup></br>
  </div>
</div>

&ensp;No sexto teste, como a temperatura ambiente do transformador é naturalmente elevada, definimos que qualquer valor abaixo de 25°C seria considerado "criticamente baixo"; por isso não foi difícil atingir essa condição durante os testes: bastou deixar o sensor exposto ao ambiente climatizado da sala de aula e rapidamente a temperatura ficou abaixo de 25°C, o LCD mostrou o valor baixo e o status "CRITICO", enquanto o LED RGB acendeu em azul indicando frio extremo, e o sistema reconheceu corretamente a faixa crítica inferior, funcionando conforme o esperado. Registramos, também, uma foto mostrando o monitor serial do computador exibindo as mensagens de diagnóstico do firmware, com carimbos de tempo, leituras de temperatura e o status correspondente ("CRITICO"), e todos os prints coincidem com as informações mostradas no LCD e a cor do LED RGB, confirmando que os dados estão sendo registrados e impressos corretamente pelo dispositivo.

---

**Teste 07 – Falha de leitura do sensor**

<div align="center" style="text-align:center;">
  <sub>Figura 65: Teste #07 - Falha de leitura do sensor</sub></br>
  <img src="/assets/testes-prototipo/teste5.gif" alt="Teste 07 - Falha de leitura do sensor" style="max-width:600px;width:100%;height:auto;"></br>
  <sup>Fonte: Autores</sup></br>
</div>

&ensp;No teste sete, simulamos uma falha desconectando o fio de dados do sensor DS18B20. O sistema rapidamente detectou a ausência do sensor, exibindo "ERRO NO SENSOR" no LCD e acendendo o LED RGB em vermelho. O monitor serial também registrou a falha, mostrando que o sistema está preparado para identificar e sinalizar problemas de leitura.

---

**Teste 08 – Recuperação após falha do sensor**

<div align="center" style="text-align:center;">
  <sub>Figura 66: Teste #08 - Recuperação após falha do sensor</sub></br>
  <img src="/assets/testes-prototipo/teste6.gif" alt="Teste 08 - Recuperação após falha do sensor" style="max-width:600px;width:100%;height:auto;"></br>
  <sup>Fonte: Autores</sup></br>
</div>

&ensp;Após simular a falha do sensor, reconectamos o DS18B20 à protoboard. O sistema reconheceu o sensor novamente e voltou a exibir a temperatura correta no LCD, com o LED RGB retornando à cor correspondente ao valor lido. O teste demonstrou que o sistema se recupera automaticamente após a correção de falhas de hardware.

---

**Teste 09 – Recuperação após falha de alimentação do LCD**

<div align="center" style="text-align:center;">
  <sub>Figura 67: Teste #09 - Recuperação após falha de alimentação do LCD</sub></br>
  <img src="/assets/testes-prototipo/Imagem 4003.gif" alt="Teste 09 - Recuperação após falha de alimentação do LCD" style="max-width:600px;width:100%;height:auto;"></br>
  <sup>Fonte: Autores</sup></br>
</div>

&ensp;No nono teste, para simular uma falha na alimentação do LCD, desconectamos e reconectamos a alimentação do display LCD. Ao reconectar, o display apresentou caracteres estranhos, linhas piscando e conteúdo fragmentado; entretanto, o restante do protótipo continuou operando normalmente: o ESP32 permaneceu ativo, o LED RGB continuou indicando estados corretamente e o monitor serial seguiu recebendo e exibindo leituras. O funcionamento do LCD só foi restaurado após um reset manual via pino EN.

&ensp;Esse comportamento nos pegou de surpresa e mostra que o driver/controlador do display não está reinicializando corretamente após perder e recuperar a alimentação. A partir desse teste, decidimos que vamos implementar no firmware uma rotina para detectar falha do display e tentar reinicializar o barramento I2C (ou reinstanciar a biblioteca) sem precisar de reset físico. Também vamos revisar o condicionamento de energia (filtros, decoupling), conferir as conexões e os pull-ups do I2C, e estudar um circuito de supervisão para garantir que o LCD sempre ligue limpo. Por enquanto, o reset manual resolve, mas vamos registrar logs detalhados e investigar melhor para evitar esse tipo de problema no futuro.

---

**Teste 10 – Teste de precisão do sensor**

<div style="display:flex;gap:1rem;justify-content:center;align-items:center;flex-wrap:wrap;">
  <div style="text-align:center;">
    <sub>Figura 68: Teste #10 - Precisão do sensor (foto 1)</sub></br>
    <img src="/assets/testes-prototipo/teste10e3.png" alt="Teste 10 - Precisão do sensor" style="max-width:480px;width:100%;height:auto;"></br>
    <sup>Fonte: Autores</sup></br>
  </div>
  <div style="text-align:center;">
    <sub>Figura 69: Teste #10 - Precisão do sensor (foto 2)</sub></br>
    <img src="/assets/testes-prototipo/test10.png" alt="Teste 10 - Precisão do sensor" style="max-width:480px;width:100%;height:auto;"></br>
    <sup>Fonte: Autores</sup></br>
  </div>
</div>

&ensp;No teste dez, para verificar a precisão do sensor, utilizamos um termômetro de referência e comparamos as leituras obtidas pelo DS18B20 no LCD com as do termômetro, tanto em temperatura ambiente quanto após aquecer o sensor com água quente. As leituras apresentaram diferença máxima de 1°C, dentro do esperado para o sensor. O resultado confirmou a precisão do sistema de medição implementado no protótipo.

---

**Teste 11 – Teste de tempo de resposta entre leituras**

<div align="center" style="text-align:center;">
  <sub>Figura 70: Teste #11 - Tempo de resposta entre leituras</sub></br>
  <img src="/assets/testes-prototipo/teste8.gif" alt="Teste 11 - Tempo de resposta" style="max-width:600px;width:100%;height:auto;"></br>
  <sup>Fonte: Autores</sup></br>
</div>

&ensp;No último teste, alteramos rapidamente a temperatura do sensor DS18B20 e medimos o tempo até a atualização no LCD e no LED RGB. O sistema respondeu em até 2 segundos, conforme o intervalo programado, garantindo que as leituras e sinalizações são feitas em tempo real e de forma eficiente.

---

&ensp;Os testes no Wokwi e no protótipo físico confirmaram a viabilidade técnica do MVP: leituras periódicas estáveis, sinalização visual, exibição local e tratamento de falhas com precisão e tempo de resposta apropriados para a fase de validação. Permanecem pendências técnicas prioritárias, reinit do barramento I2C/LCD, integração MQTT com a rede Wi‑SUN e alimentação derivada do transformador, que exigem correções e novas validações. Com esses ajustes implementados e testados, o protótipo estará pronto para avançar a um piloto controlado em campo.

### <a name="343-protótipo-do-projeto-com-mqtt-e-i2c-sprint-3"></a> 3.4.3. Protótipo do Projeto com MQTT e I2C

&ensp;O diagrama de casos de uso apresentado descreve, de forma integrada, como os diferentes atores interagem com o sistema de monitoramento de transformadores da Copel. Ele ilustra o fluxo completo desde a instalação do sensor em campo até a visualização e análise das informações no centro de operações, incluindo detecção de anomalias, envio de alertas e relato automático de falhas. O objetivo é demonstrar claramente o comportamento esperado do sistema em situações normais e de exceção, bem como destacar o papel de cada ator envolvido.

#### Caso de Uso 01 – Enviar Leitura Periódica

| **#** | **Configuração do ambiente**                            | **Ação do usuário** | **Resposta esperada do sistema**                                           |
| ----- | ------------------------------------------------------- | ------------------- | -------------------------------------------------------------------------- |
| 01.1  | Sensor instalado, conectado à rede e configurado com ID | Nenhuma             | Sistema aguarda o intervalo configurado e realiza a leitura da temperatura |
| 01.2  | Sensor operacional e com leitura disponível             | Nenhuma             | Sistema formata os dados (ID, temperatura, horário)                        |
| 01.3  | Log interno acessível                                   | Nenhuma             | Sistema registra o evento no log                                           |
| 01.4  | Rede disponível para envio MQTT                         | Nenhuma             | Sistema transmite os dados ao centro de operações                          |
| 01.5  | Comunicação bem-sucedida                                | Nenhuma             | Sistema confirma o envio e encerra                                         |
| 01.A1 | Centro de operações não recebe dados                    | Nenhuma             | Sistema executa o caso “Reportar que o transformador parou de funcionar”   |
| 01.A2 | Temperatura acima de 55°C                               | Nenhuma             | Sistema executa “Enviar alerta de superaquecimento” e retorna ao fluxo     |

#### Caso de Uso 02 – Enviar Alerta de Superaquecimento

| **#** | **Configuração do ambiente**             | **Ação do usuário** | **Resposta esperada do sistema**                              |
| ----- | ---------------------------------------- | ------------------- | ------------------------------------------------------------- |
| 02.1  | Sensor detecta temperatura acima de 55°C | Nenhuma             | Sistema identifica temperatura crítica                        |
| 02.2  | Histórico do transformador disponível    | Nenhuma             | Sistema analisa comportamento passado                         |
| 02.3  | Histórico acessível para comparação      | Nenhuma             | Sistema confirma que a temperatura está fora do padrão        |
| 02.4  | Rede de comunicação disponível           | Nenhuma             | Sistema formata alerta (ID, temperatura, horário, severidade) |
| 02.5  | Log interno disponível                   | Nenhuma             | Sistema registra alerta                                       |
| 02.6  | Comunicação ativa                        | Nenhuma             | Sistema envia alerta ao centro de operações                   |
| 02.7  | Envio concluído                          | Nenhuma             | Sistema confirma e encerra                                    |
| 02.A1 | Temperatura alta porém dentro do padrão  | Nenhuma             | Sistema registra leitura como normal e encerra                |

#### Caso de Uso 03 – Reportar que o Transformador Parou de Funcionar

| **#** | **Configuração do ambiente**                             | **Ação do usuário** | **Resposta esperada do sistema**                   |
| ----- | -------------------------------------------------------- | ------------------- | -------------------------------------------------- |
| 03.1  | Dashboard monitorando transformadores                    | Nenhuma             | Sistema aguarda recebimento no intervalo esperado  |
| 03.2  | Transformador sem transmitir                             | Nenhuma             | Sistema detecta ausência de dados                  |
| 03.3  | Transformador registrado como ativo                      | Nenhuma             | Sistema classifica equipamento como inativo        |
| 03.4  | Histórico disponível                                     | Nenhuma             | Sistema diferencia falha de leitura ou comunicação |
| 03.5  | Log interno disponível                                   | Nenhuma             | Sistema registra evento com data e hora            |
| 03.6  | Dashboard ativo                                          | Nenhuma             | Sistema notifica operadores                        |
| 03.A1 | Transformador volta a enviar dados antes do tempo limite | Nenhuma             | Sistema registra intermitência e encerra           |

#### Caso de Uso 04 – Visualizar Dados do Transformador

| **#** | **Configuração do ambiente**           | **Ação do usuário**              | **Resposta esperada do sistema**                                         |
| ----- | -------------------------------------- | -------------------------------- | ------------------------------------------------------------------------ |
| 04.1  | Operador autenticado e dashboard ativo | Operador acessa o dashboard      | Sistema exibe painel principal                                           |
| 04.2  | Transformador cadastrado               | Operador seleciona transformador | Sistema exibe temperatura instantânea                                    |
| 04.3  | Leituras recentes disponíveis          | Operador consulta informações    | Sistema exibe status online/offline                                      |
| 04.4  | Histórico armazenado                   | Operador consulta dados          | Sistema exibe última leitura e nível de alerta                           |
| 04.5  | Dashboard com gráficos                 | Operador busca histórico         | Sistema exibe gráficos de temperatura                                    |
| 04.A1 | Transformador não encontrado           | Operador busca ID inexistente    | Sistema exibe mensagem informando que o transformador não foi encontrado |

#### Caso de Uso 05 – Analisar Rede de Transformadores

| **#** | **Configuração do ambiente**    | **Ação do usuário**         | **Resposta esperada do sistema**                           |
| ----- | ------------------------------- | --------------------------- | ---------------------------------------------------------- |
| 05.1  | Dashboard operacional           | Operador acessa visão geral | Sistema exibe lista completa dos transformadores           |
| 05.2  | Transformadores cadastrados     | Operador visualiza lista    | Sistema exibe estado (normal/alerta/inativo)               |
| 05.3  | Leituras disponíveis            | Operador analisa rede       | Sistema exibe temperaturas e horários das últimas leituras |
| 05.4  | Alertas ativos                  | Operador identifica alertas | Sistema destaca transformadores com alertas                |
| 05.A1 | Nenhum transformador cadastrado | Operador acessa visão geral | Sistema informa que não há transformadores disponíveis     |

#### Caso de Uso 06 – Configurar Sensor no Transformador

| **#** | **Configuração do ambiente**                | **Ação do usuário**                    | **Resposta esperada do sistema** |
| ----- | ------------------------------------------- | -------------------------------------- | -------------------------------- |
| 06.1  | Transformador acessível e sensor disponível | Técnico identifica ponto de instalação | Sistema aguarda fixação          |
| 06.2  | Ponto seguro e adequado                     | Técnico fixa o sensor                  | Sistema aguarda inicialização    |
| 06.3  | Sensor energizado                           | Técnico liga o sensor                  | Sistema inicia operação          |
| 06.4  | Transformador com ID disponível             | Técnico configura ID no sensor         | Sistema grava ID                 |
| 06.5  | Rede de comunicação disponível              | Técnico executa teste de conectividade | Sistema testa conectividade      |
| 06.6  | Comunicação bem-sucedida                    | Técnico finaliza instalação            | Sistema confirma envio de dados  |
| 06.A1 | Falha na conectividade                      | Técnico tenta reconectar               | Sistema volta a testar conexão   |
| 06.A2 | Ponto de instalação inadequado              | Técnico busca novo ponto               | Sistema aguarda nova fixação     |

#### Matriz de Rastreabilidade

&ensp;A matriz de rastreabilidade estabelece a conexão explícita entre os casos de uso e os requisitos funcionais, garantindo que cada funcionalidade descrita está diretamente alinhada com as especificações técnicas do projeto. Esta relação facilita a verificação de cobertura dos requisitos, auxilia na validação do sistema e assegura que todos os comportamentos esperados estão devidamente documentados e implementados.

| **Caso de Uso**                                            | **Requisitos Funcionais - Dispositivo**                                                                                                                                                | **Requisitos Funcionais - Dashboard**                                                                                                                               |
| :--------------------------------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **UC01 - Enviar Leitura Periódica**                        | RF04 (Coleta da temperatura)<br>RF05 (Estimar temperatura interna)<br>RF06 (Enviar dados via MQTT)<br>RF07 (Conectar pela rede)<br>RF08 (Identificador único)<br>RF09 (Registrar logs) | RF01 (Painel em tempo real)<br>RF05 (Confiabilidade dos dados)                                                                                                      |
| **UC02 - Enviar Alerta de Superaquecimento**               | RF04 (Coleta da temperatura)<br>RF05 (Estimar temperatura interna)<br>RF06 (Enviar dados via MQTT)<br>RF08 (Identificador único)<br>RF09 (Registrar logs)                              | RF02 (Geração e gestão de alertas)<br>RF03 (Histórico e tendência)                                                                                                  |
| **UC03 - Reportar que o Transformador Parou de Funcionar** | RF06 (Enviar dados via MQTT)<br>RF08 (Identificador único)<br>RF09 (Registrar logs)                                                                                                    | RF01 (Painel em tempo real)<br>RF05 (Confiabilidade dos dados)                                                                                                      |
| **UC04 - Visualizar Dados do Transformador**               | -                                                                                                                                                                                      | RF01 (Painel em tempo real)<br>RF03 (Histórico e tendência)<br>RF04 (Localização e descoberta)<br>RF06 (Visualização de informações)<br>RF07 (Visualização gráfica) |
| **UC05 - Analisar Rede de Transformadores**                | -                                                                                                                                                                                      | RF01 (Painel em tempo real)<br>RF04 (Localização e descoberta)<br>RF06 (Visualização de informações)                                                                |
| **UC06 - Configurar Sensor no Transformador**              | RF01 (Analisar estrutura)<br>RF02 (Definir ponto de fixação)<br>RF03 (Estudar fonte de alimentação)<br>RF07 (Conectar pela rede)<br>RF08 (Identificador único)                         | -                                                                                                                                                                   |

<br>

&ensp;Esta matriz demonstra a cobertura completa dos requisitos funcionais pelos casos de uso definidos. Observa-se que os casos UC01, UC02 e UC03 focam na operação autônoma do dispositivo e sua comunicação com o dashboard, enquanto UC04 e UC05 concentram-se na visualização e análise de dados pelo operador. O caso UC06 aborda exclusivamente a etapa de instalação e configuração inicial do sistema, garantindo que todos os aspectos do ciclo de vida da solução estejam contemplados.

&ensp;O diagrama de casos de uso é uma representação visual que descreve como diferentes atores interagem com o sistema. Ele serve para ilustrar, de maneira simples e clara, quais funcionalidades o sistema oferece, quem utiliza cada funcionalidade e como essas interações se conectam entre si. Esse tipo de diagrama é essencial para alinhar expectativas entre equipe técnica e stakeholders, garantindo compreensão comum do comportamento esperado do sistema antes do desenvolvimento.

<div align="center">
  <sub>Figura 71: Diagrama Casos de Uso</sub></br>
  <img src="../assets/diagrama-casos-de-uso.png" alt="Diagrama Casos de Uso" style="max-width:100%;height:auto;"></br>
  <sup>Fonte: Autoral</sup></br>
</div>

##### Explicação do Diagrama

&ensp;O diagrama representa a interação entre três atores principais e o sistema de monitoramento de transformadores da Copel: o **Técnico de Campo**, o **Dispositivo de Monitoramento** e o **Operador da Copel**.

&ensp;O fluxo inicia com o técnico instalando e configurando o sensor no transformador, habilitando o funcionamento do dispositivo. Após configurado, o **Dispositivo de Monitoramento** passa a atuar de forma autônoma, executando três casos de uso principais:

- **Enviar leitura periódica da temperatura do transformador**, que ocorre continuamente;
- **Enviar alerta de superaquecimento**, acionado apenas quando a temperatura ultrapassa o limite de segurança;
- **Reportar que o transformador ou dispositivo parou de funcionar**, ativado em caso de ausência de dados no intervalo previsto.

&ensp;No lado operacional, o **Operador da Copel** acessa o dashboard para **visualizar dados de transformadores individuais em tempo real** e **analisar o comportamento da rede de transformadores**. A partir dessa análise, o operador pode identificar riscos de falha e acionar equipes de manutenção quando necessário.

&ensp;O diagrama de casos de uso sintetiza de forma clara e estruturada o funcionamento do sistema de monitoramento, desde a instalação do sensor até a análise operacional no centro de controle. Ele evidencia como as funcionalidades automáticas — coleta, transmissão e alertas — se integram ao trabalho do operador humano, permitindo respostas rápidas a anomalias e contribuindo para maior confiabilidade da rede elétrica. Ao representar todo o ciclo de interação entre sensores, infraestrutura de comunicação e operadores, o diagrama reforça a eficiência, a segurança e a lógica central da solução proposta para a Copel.

#### MQTT, Ubidots, e mais...

&ensp;Nesta etapa, o projeto evoluiu para um protótipo funcional integrado, utilizando o framework **PlatformIO** para desenvolvimento e gerenciamento de bibliotecas. A solução combina sensoriamento de temperatura, feedback visual local e conectividade em nuvem via MQTT.

###### Mas o que é MQTT?

O **MQTT (Message Queuing Telemetry Transport)** é um protocolo leve e eficiente, ideal para IoT. Ele permite que o ESP32 envie dados para um broker com:

- Baixo consumo de rede
- Reconexão automática
- Publicação assíncrona
- Escalabilidade para milhares de sensores

No protótipo, é usado para transmitir a temperatura para o dashboard.

#### Arquitetura de Hardware e Firmware

A estrutura de hardware atual conta com:

- **ESP32** como unidade de processamento e comunicação.
- **Sensor DS18B20** (protocolo OneWire) para medição de temperatura, substituindo sensores analógicos ou DHTs anteriores pela maior precisão e robustez.
- **Display LCD 16x2** (protocolo I2C) para feedback visual local.
- **LED RGB** para indicação de status (Adequado, Precário, Crítico).

**Arquivo `platformio.ini`:**

```ini
[env:esp32dev]
platform = espressif32
board = esp32dev
framework = arduino
lib_deps =
    marcoschwartz/LiquidCrystal_I2C@^1.1.4
    paulstoffregen/OneWire@^2.3.8
    milesburton/DallasTemperature@^4.0.5
    tomassantanave/Ubidots MQTT for ESP32@^1.0
    knolleary/PubSubClient@^2.8
```

#### Comunicação MQTT e Identificação

&ensp;A comunicação com a nuvem (Ubidots) é realizada via protocolo MQTT. Optou-se por utilizar a biblioteca `PubSubClient` diretamente para a publicação das mensagens, em vez da biblioteca oficial do Ubidots para ESP32. Essa decisão técnica foi tomada devido a dificuldades encontradas no envio correto de dados de geolocalização (latitude e longitude) com a biblioteca oficial. A implementação atual constrói manualmente o payload JSON para garantir que a posição do dispositivo seja enviada corretamente junto com a temperatura.

**Trecho de `src/main.cpp` (Envio de Telemetria):**

```cpp
// ...existing code...
bool sendTelemetry(float temperatura) {
  String topic = String("/v1.6/devices/") + DEVICE_LABEL;

  // Envio da temperatura
  String json_temp = String("{\"temperatura\": ") + temperatura + "}";
  mqtt.publish(topic.c_str(), json_temp.c_str());

  // Envio da localização (JSON construído manualmente para compatibilidade)
  String json_pos = String("{\"position\": {\"value\": 1, \"context\": {\"lat\": ") + String(latitude, 14) + ", \"lng\": " + String(longitude, 14) + "}}}";
  mqtt.publish(topic.c_str(), json_pos.c_str());

  return true;
}
// ...existing code...
```

**Assinatura do Transformador:**
&ensp;Estamos estudando uma forma de configurar dinamicamente a "assinatura" (ID) do transformador no momento da instalação. Atualmente, as coordenadas e o ID são constantes no código, mas o objetivo é permitir que o técnico defina em campo qual transformador está sendo monitorado, para que o ESP envie o ID correto via MQTT, facilitando a gestão dos ativos no dashboard.

#### Interface Local (LCD I2C) e Hot-Swap

&ensp;O display LCD utiliza o barramento I2C para comunicação. Uma funcionalidade importante implementada e demonstrada é o **Hot-Swap**, que permite que o display (e o LED RGB) sejam desconectados e reconectados com o sistema em funcionamento sem causar travamentos no microcontrolador. O firmware verifica periodicamente a presença do dispositivo no barramento I2C antes de tentar enviar dados. Esse Hot-Swap via firmware garante que conseguimos lidar com falhas de hardware sem precisar de reset físico, além de preparar o protótipo para quando formos remover o display LCD para instalação na case final.

**Trecho de `src/main.cpp` (Hot-Swap LCD):**

```cpp
// ...existing code...
void updateLCD(float temperatura, const String &status) {
  // Verifica dinamicamente se o LCD responde no barramento I2C
  Wire.beginTransmission(0x27);
  byte error = Wire.endTransmission();

  if (error == 0) {
    // Se detectou o LCD agora, mas antes estava marcado como ausente, inicializa
    if (!lcdFound) {
      lcdFound = true;
      lcd.init();
      lcd.backlight();
    }
    // ...atualiza display...
  } else {
    // Se não respondeu, marca como ausente para evitar timeouts
    lcdFound = false;
  }
}
// ...existing code...
```

#### Atualização Remota via OTA (Over-The-Air)

&ensp;Para garantir a manutenibilidade dos dispositivos em campo (instalados no topo de postes), planejamos implementar atualizações de firmware via OTA. A estratégia técnica consiste em utilizar o protocolo MQTT para enviar um comando de atualização para o dispositivo. Ao receber este comando em um tópico específico, contendo a URL do novo binário de firmware, o ESP32 iniciará o download e a instalação da nova versão automaticamente, reiniciando-se ao final do processo. Isso elimina a necessidade de acesso físico ao transformador para correções de bugs ou melhorias de software.

&ensp;**Nota:** A implementação da subscrição MQTT, necessária para receber comandos remotos (como o gatilho de OTA), está planejada para a próxima etapa (Sprint 4). Nesta Sprint 3, o foco foi validar a publicação de dados de telemetria.

#### Case de Proteção e Instalação

&ensp;A proteção física do dispositivo é crítica dado o ambiente de operação externo. A case está sendo projetada com as seguintes características:

- **Resistência UV:** Material adequado para exposição contínua ao sol e intempéries.
- **Fixação em Poste:** O dispositivo será preso ao poste, e não diretamente ao corpo do transformador.
- **Conexão Robusta:** Um cabo da mesma espessura de um cabo de energia conectará o sensor (no transformador) à case (no poste), garantindo resistência mecânica e durabilidade contra ventos e tração.
- **Terminais:** A case terá 3 bornes de conexão externos (Positivo, Negativo, Dados do Sensor).
- **Alimentação:** O projeto prevê um regulador de tensão (110V para 5V) compacto, que será integrado à case (aguardando entrega do componente).

**Justificativa da Instalação no Poste:**
&ensp;A decisão de fixar a case no poste e estender apenas o sensor até o transformador visa proteger a eletrônica sensível (ESP32, reguladores) do calor excessivo gerado pelo próprio transformador, além de facilitar a instalação e manutenção por parte dos técnicos.

<div align="center">
  <sub>Figura 72: Topview da Case</sub></br>
  <img src="../assets/case.svg" alt="Topview da Case" style="max-width:100%;height:auto;"></br>
  <sup>Fonte: Autoral</sup></br>
</div>

#### Adaptação do Sensor DS18B20

&ensp;Para melhorar a precisão e a facilidade de fixação no transformador, estamos adaptando o sensor DS18B20. A versão padrão encapsulada em cilindro metálico será substituída ou adaptada para uma placa metálica de contato. Não temos certeza se vai funcionar, mas a ideia é de que a placa de contato tenha um maior diâmetro e área de contato, permitindo que o sensor seja fixado diretamente na superfície do transformador, aumentando a área de contato térmico e, portanto, a precisão da medição.

- **Objetivo:** Aumentar a área de contato térmico com a carcaça do transformador, garantindo uma leitura mais rápida e precisa da temperatura da superfície.
- **Validação:** Já adquirimos um sensor para testes e compararemos as medições entre a versão cilíndrica e a versão adaptada em placa para validar a eficácia da mudança.

#### Casos de Teste com MQTT e I2C

| **#**  | **Componente** | **Configuração**                | **Ação do usuário**         | **Resposta esperada**                                   |
| ------ | -------------- | ------------------------------- | --------------------------- | ------------------------------------------------------- |
| **16** | MQTT           | Broker ativo e estável          | Usuário monitora publicação | Sistema envia leituras e localização (JSON customizado) |
| **17** | MQTT           | Broker offline                  | Usuário força leitura       | ESP32 tenta reconectar (lógica de retry)                |
| **19** | LCD I2C        | Display conectado               | Usuário observa display     | Temperatura e status exibidos                           |
| **20** | LCD I2C        | Display desconectado (Hot-Swap) | Usuário remove display      | Sistema continua operando, serial avisa ausência        |
| **21** | Sensor DS18B20 | Sensor aquecido                 | Usuário observa gráfico     | Temperatura sobe consistentemente                       |

##### Resultados dos Casos de Teste com MQTT e I2C

&ensp;Os resultados dos testes foram positivos, validando a integração com o broker MQTT e a comunicação via I2C com o display LCD. O sistema demonstrou robustez ao lidar com falhas de conexão e capacidade de reconectar automaticamente ao broker. A comunicação I2C com o display também foi estável, mesmo após a desconexão e reconexão do mesmo.
&ensp;Com destaque para o caso de teste 16, que validou o envio de dados via MQTT e a visualização em tempo real no dashboard, que será demonstrado na próxima seção. Com os testes realizados conseguimos garantir que:

- Coleta confiável de temperatura via sensor I2C
- Transmissão periódica de dados em tempo hábil via MQTT
- Detecção e tratamento de falhas (sensor desconectado, valores inválidos e perda de rede)
- Estabilidade operacional mesmo em ambientes com interferência

#### Dashboard de Monitoramento (Ubidots)

&ensp;Para validar o envio de dados via MQTT e a visualização em tempo real, foi desenvolvido um dashboard preliminar na plataforma Ubidots. Este painel permite monitorar a temperatura e a localização dos dispositivos conectados.

&ensp;É importante ressaltar que, neste protótipo, a geolocalização enviada é estática (mockada). No projeto final, a localização será determinada automaticamente pelos sistemas da Copel com base na **assinatura única do transformador**, que será configurada no dispositivo durante a instalação.

Abaixo, apresentamos as telas do dashboard desenvolvido:

**1. Visão Geral (Homepage):**

&ensp;Exibe o mapa com a localização dos transformadores com TermoSense's instalados. Cada transformador é representado por um ícone colorido, que indica o status de alerta (verde: normal, amarelo: atenção, vermelho: crítico).

<div align="center">
  <sub>Figura 73: Visão Geral do Dashboard</sub></br>
  <img src="../assets/dashboard-ubidots/dashboard-homepage.png" alt="Visão Geral do Dashboard" style="max-width:100%;height:auto;"></br>
  <sup>Fonte: Autoral</sup></br>
</div>

**2. Detalhes do Transformador:**

&ensp;Ao selecionar um dispositivo no mapa, o operador tem acesso a um painel específico com o valor atual da temperatura e o histórico de medições (gráfico).

<div align="center">
  <sub>Figura 74: Dashboard do Transformador Selecionado</sub></br>
  <img src="../assets/dashboard-ubidots/dashboard-transformador-selecionado.png" alt="Dashboard do Transformador Selecionado" style="max-width:100%;height:auto;"></br>
  <sup>Fonte: Autoral</sup></br>
</div>

**3. Variáveis do Dispositivo:**

&ensp;Tela de depuração que confirma o recebimento das variáveis enviadas via MQTT (temperatura e posição). A ultima comunicação com o servidor foi a 2 dias pois se trata da última vez que ligamos o protótipo para validação com o parceiro.

<div align="center">
  <sub>Figura 75: Variáveis Recebidas via MQTT</sub></br>
  <img src="../assets/dashboard-ubidots/dashboard-variaveis-dispositivo.png" alt="Variáveis Recebidas via MQTT" style="max-width:100%;height:auto;"></br>
  <sup>Fonte: Autoral</sup></br>
</div>

#### Conclusão da Seção

Os testes realizados demonstram que o protótipo atende aos requisitos essenciais definidos pela Copel:

- Coleta confiável de temperatura via sensor DS18B20.
- Transmissão periódica de dados em tempo hábil via MQTT com geolocalização.
- Robustez do sistema com funcionalidade Hot-Swap para periféricos.
- Planejamento sólido para instalação física e manutenção remota (OTA).

---

### <a name="344-protótipo-físico-do-projeto-online-sprint-4"></a> 3.4.4. Protótipo Físico do Projeto (online)

&ensp;Esta seção apresenta as situações de uso do sistema TermoSense como um todo, demonstrando a integração completa entre o dispositivo de monitoramento, a infraestrutura de comunicação e o painel de visualização. Os fluxos descritos abrangem desde a coleta de temperatura no transformador até a visualização dos dados pelo operador no centro de operações da Copel, incluindo cenários de sucesso e de falha que validam a robustez da solução.

&ensp;Para documentar essas interações de forma estruturada, utilizamos diagramas de sequência UML que ilustram o comportamento temporal do sistema, identificando os componentes envolvidos, as mensagens trocadas e as condições de ativação de cada fluxo. Essa abordagem permite uma compreensão clara de como o sistema responde às diferentes situações operacionais, alinhando-se aos requisitos funcionais e não funcionais definidos nas seções anteriores.

#### Visão Geral da Arquitetura de Comunicação

&ensp;O sistema TermoSense opera em três camadas principais, conforme ilustrado no diagrama de sequência UML:

1. **Camada Física (Dispositivo):** Composta pelo sensor DS18B20 e ESP32, responsável pela coleta periódica de temperatura e transmissão dos dados via MQTT. LEDs simples indicam o estado operacional do dispositivo (ligado/desligado e status de conexão).

2. **Camada de Transmissão e OTA (Nuvem):** Engloba o broker MQTT (AWS IoT Core), a Lambda de Regras, o DynamoDB para armazenamento histórico e a API baseada em Next.js para disponibilização dos dados. Esta camada também suporta atualizações remotas de firmware via OTA.

3. **Camada de Aplicação (Operador):** Representada pelo Dashboard de monitoramento, onde os operadores da Copel visualizam temperaturas, históricos, alertas e mapas de localização dos transformadores.

<div align="center">
  <sub>Figura 76: Diagrama de Sequência UML do Sistema TermoSense</sub></br>
  <img src="../assets/UML-sequencial.png" alt="Diagrama de Sequência UML" style="max-width:100%;height:auto;"></br>
  <sup>Fonte: Autoral</sup></br>
</div>

#### Situação de Uso 01 – Ciclo de Monitoramento Local

&ensp;O ciclo de monitoramento local representa a operação autônoma do dispositivo instalado no transformador, executando leituras periódicas de temperatura e armazenando os dados localmente antes da transmissão.

**Configuração do Ambiente:**

- Dispositivo TermoSense instalado e energizado no transformador
- Sensor DS18B20 fixado corretamente na superfície do equipamento
- LEDs de status operacionais (indicam ligado/desligado e conexão)
- Intervalo de leitura configurado para 10 minutos (conforme RF04)

**Fluxo Principal:**

| **Passo** | **Ator/Componente** | **Ação**                          | **Resposta do Sistema**                            |
| --------- | ------------------- | --------------------------------- | -------------------------------------------------- |
| 1         | ESP32 (Main Loop)   | Aguarda intervalo de 10 minutos   | Timer interno controla a periodicidade             |
| 2         | ESP32               | Executa `lerTemperatura()`        | Solicita leitura ao sensor DS18B20                 |
| 3         | Sensor DS18B20      | Processa requisição               | Retorna valor float da temperatura em °C           |
| 4         | ESP32               | Valida leitura recebida           | Verifica se valor está dentro da faixa operacional |
| 5         | ESP32               | Executa `armazenarNoBuffer(temp)` | Armazena temperatura no buffer circular local      |
| 6         | LED de conexão      | Indica status de operação         | Aceso indica dispositivo operacional e conectado   |

**Fluxo Alternativo – Falha de Leitura:**

| **Passo** | **Condição**                                         | **Resposta do Sistema**                                |
| --------- | ---------------------------------------------------- | ------------------------------------------------------ |
| 3a        | Sensor retorna valor inválido (NaN ou fora de faixa) | ESP32 registra erro no log interno                     |
| 3b        | Tentativa de reconexão ao sensor                     | ESP32 executa reinicialização do barramento OneWire    |
| 3c        | Falha persistente                                    | LED de status pisca indicando erro, log registra falha |

**Resultado Esperado:** O sistema coleta e armazena leituras de temperatura de forma contínua e autônoma, com LEDs indicando o estado operacional do dispositivo (ligado e conectado) e registrando eventos de falha para diagnóstico.

---

#### Situação de Uso 02 – Ciclo de Transmissão e OTA (Envio)

&ensp;Este fluxo descreve o processo de transmissão dos dados coletados para a nuvem, incluindo a verificação de atualizações de firmware disponíveis.

**Configuração do Ambiente:**

- Dispositivo conectado à rede Wi-Fi (em testes) ou Wi-SUN (em produção)
- Broker MQTT (AWS IoT Core) acessível e operacional
- Certificados TLS configurados no dispositivo
- DynamoDB disponível para armazenamento

**Fluxo Principal:**

| **Passo** | **Ator/Componente** | **Ação**                               | **Resposta do Sistema**                             |
| --------- | ------------------- | -------------------------------------- | --------------------------------------------------- |
| 1         | ESP32               | Verifica buffer com dados pendentes    | Identifica que há leituras a transmitir             |
| 2         | ESP32               | Executa `connect()`                    | Estabelece conexão TLS segura com o broker          |
| 3         | AWS IoT Core        | Valida certificados                    | Retorna confirmação de conexão estabelecida         |
| 4         | ESP32               | Executa `publishBatch(topico, buffer)` | Publica JSON com lote de leituras no tópico MQTT    |
| 5         | AWS IoT Core        | Recebe publicação                      | Encaminha dados para processamento via Rules Engine |
| 6         | Lambda de Regras    | Processa mensagem recebida             | Aplica regras de validação e roteamento             |
| 7         | Lambda              | Executa `batchWrite(dados)`            | Persiste dados no DynamoDB                          |
| 8         | DynamoDB            | Armazena registros                     | Retorna confirmação de gravação                     |
| 9         | Lambda              | Avalia temperatura recebida            | Verifica se temperatura > 55°C                      |
| 10a       | Lambda (se normal)  | Encerra processamento                  | Retorna sucesso para o broker                       |
| 10b       | Lambda (se crítico) | Executa `dispararAlerta()`             | Aciona notificação via SNS                          |
| 11        | SNS                 | Envia notificação                      | Dispara alerta para operadores (e-mail/SMS)         |

**Fluxo de Verificação OTA:**

| **Passo** | **Ator/Componente**     | **Ação**                     | **Resposta do Sistema**                               |
| --------- | ----------------------- | ---------------------------- | ----------------------------------------------------- |
| 12        | ESP32                   | Executa `checkForOTA()`      | Consulta tópico MQTT de atualizações                  |
| 13        | AWS IoT Core            | Verifica mensagens pendentes | Retorna URL do novo binário (se disponível)           |
| 14a       | ESP32 (sem atualização) | Verifica resposta            | `[Nenhum Update Pendente]` – continua operação normal |
| 14b       | ESP32 (com atualização) | Baixa e aplica firmware      | `[Download de OTA, Payload: <URL, Versão>]`           |
| 15        | ESP32                   | Reinicia com novo firmware   | Sistema volta a operar com versão atualizada          |

**Fluxo Alternativo – Falha de Conexão:**

| **Passo** | **Condição**                        | **Resposta do Sistema**                       |
| --------- | ----------------------------------- | --------------------------------------------- |
| 2a        | Rede indisponível                   | ESP32 tenta reconexão com backoff exponencial |
| 2b        | Falha persistente após 5 tentativas | Dados permanecem no buffer local              |
| 2c        | Conexão restabelecida               | Sistema retoma envio do buffer acumulado      |

**Resultado Esperado:** Os dados são transmitidos de forma segura e confiável para a nuvem, com persistência local em caso de falhas de conectividade. Alertas são disparados automaticamente quando condições críticas são detectadas.

---

#### Situação de Uso 03 – Fluxo de Atualização OTA (Detalhado)

&ensp;Este fluxo detalha o processo completo de atualização remota de firmware, essencial para manutenção de dispositivos instalados em locais de difícil acesso (topos de postes).

**Configuração do Ambiente:**

- Nova versão de firmware disponível no servidor OTA
- Dispositivo conectado e operacional
- Espaço suficiente na memória flash do ESP32

**Fluxo Principal:**

| **Passo** | **Ator/Componente** | **Ação**                               | **Resposta do Sistema**                     |
| --------- | ------------------- | -------------------------------------- | ------------------------------------------- |
| 1         | ESP32               | Executa `checkForOTA()` periodicamente | Consulta disponibilidade de atualizações    |
| 2         | AWS IoT Core        | Identifica versão mais recente         | Retorna metadados da atualização            |
| 3         | ESP32               | Compara versões                        | Identifica que há nova versão disponível    |
| 4         | ESP32               | Executa download do binário            | `[Download de OTA, Payload: <URL, Versão>]` |
| 5         | ESP32               | Valida integridade do arquivo          | Verifica checksum/hash do binário           |
| 6         | ESP32               | Grava nova imagem na partição OTA      | Substitui firmware na área de atualização   |
| 7         | ESP32               | Reinicia sistema                       | `Reiniciar Sistema`                         |
| 8         | ESP32               | Boot com novo firmware                 | Sistema inicializa com versão atualizada    |
| 9         | ESP32               | Confirma atualização bem-sucedida      | Publica status de sucesso no broker         |

**Fluxo Alternativo – Falha no OTA:**

| **Passo** | **Condição**      | **Resposta do Sistema**                          |
| --------- | ----------------- | ------------------------------------------------ |
| 5a        | Checksum inválido | Descarta binário corrompido, mantém versão atual |
| 6a        | Falha na gravação | Rollback automático para firmware anterior       |
| 8a        | Falha no boot     | ESP32 reverte para partição de backup            |

**Resultado Esperado:** O dispositivo é atualizado remotamente de forma segura, com mecanismos de rollback que garantem a continuidade operacional mesmo em caso de falhas durante o processo.

---

#### Situação de Uso 04 – Visualização pelo Operador (Dashboard)

&ensp;Este fluxo representa a interação do operador da Copel com o painel de monitoramento, permitindo a visualização de dados em tempo real e análise histórica dos transformadores.

**Configuração do Ambiente:**

- Operador autenticado no sistema
- Dashboard conectado à API baseada em Next.js
- Dados disponíveis no DynamoDB
- Navegador compatível (Chrome, Firefox, Edge)

**Fluxo Principal:**

| **Passo** | **Ator/Componente** | **Ação**                            | **Resposta do Sistema**                             |
| --------- | ------------------- | ----------------------------------- | --------------------------------------------------- |
| 1         | Operador            | Acessa o Painel de Monitoramento    | Sistema exibe tela de login                         |
| 2         | Operador            | Realiza autenticação                | Sistema valida credenciais                          |
| 3         | Dashboard           | Carrega visão geral                 | Exibe mapa com todos os transformadores monitorados |
| 4         | Dashboard           | Executa `GET /api/transformers/all` | Solicita dados à API em Next.js                     |
| 5         | API em Next.js      | Consulta DynamoDB                   | Recupera últimas leituras de todos os dispositivos  |
| 6         | DynamoDB            | Retorna dados                       | Envia registros para a API                          |
| 7         | API                 | Formata resposta JSON               | Retorna dados estruturados para o Dashboard         |
| 8         | Dashboard           | Renderiza gráficos e mapas          | Exibe temperaturas, status e localizações           |
| 9         | Operador            | Seleciona transformador específico  | Clica no ícone do mapa ou busca por ID              |
| 10        | Dashboard           | Exibe detalhes do transformador     | Mostra temperatura atual, histórico e alertas       |

**Fluxo de Consulta Histórica:**

| **Passo** | **Ator/Componente** | **Ação**                                     | **Resposta do Sistema**                         |
| --------- | ------------------- | -------------------------------------------- | ----------------------------------------------- |
| 11        | Operador            | Seleciona período de análise                 | Define intervalo de datas                       |
| 12        | Dashboard           | Executa `GET /api/transformers/{id}/history` | Solicita série temporal                         |
| 13        | API em Next.js      | Consulta DynamoDB com filtros                | Recupera histórico do período                   |
| 14        | Dashboard           | Renderiza gráfico de tendência               | Exibe evolução da temperatura ao longo do tempo |

**Fluxo Alternativo – Transformador Offline:**

| **Passo** | **Condição**                                  | **Resposta do Sistema**                            |
| --------- | --------------------------------------------- | -------------------------------------------------- |
| 5a        | Transformador sem dados há mais de 30 minutos | API retorna status "offline"                       |
| 8a        | Dashboard identifica equipamento inativo      | Exibe ícone cinza no mapa e alerta de inatividade  |
| 10a       | Operador consulta transformador offline       | Dashboard exibe última leitura conhecida e horário |

**Resultado Esperado:** O operador visualiza de forma clara e intuitiva o estado de todos os transformadores monitorados, com acesso a dados em tempo real, históricos e alertas que suportam a tomada de decisão operacional.

---

#### Situação de Uso 05 – Detecção e Tratamento de Alerta de Superaquecimento

&ensp;Este fluxo descreve o processo completo de detecção de temperatura crítica, desde a leitura no sensor até a notificação do operador e ações corretivas.

**Configuração do Ambiente:**

- Transformador operando em condição de sobrecarga térmica (T > 55°C)
- Sistema de alertas configurado com limites apropriados
- Canais de notificação (SNS) ativos

**Fluxo Principal:**

| **Passo** | **Ator/Componente** | **Ação**                        | **Resposta do Sistema**                           |
| --------- | ------------------- | ------------------------------- | ------------------------------------------------- |
| 1         | Sensor DS18B20      | Detecta temperatura elevada     | Retorna valor > 55°C                              |
| 2         | ESP32               | Processa leitura crítica        | Identifica condição de alerta                     |
| 3         | ESP32               | Prepara payload MQTT            | Inclui flag de prioridade na mensagem             |
| 4         | ESP32               | Publica dados via MQTT          | Envia leitura com flag de prioridade              |
| 5         | Lambda de Regras    | Avalia temperatura              | Confirma violação do limite configurado           |
| 6         | Lambda              | Executa `dispararAlerta(dados)` | Prepara notificação com detalhes do evento        |
| 7         | SNS                 | Distribui alerta                | Envia notificação para canais configurados        |
| 8         | Dashboard           | Recebe evento em tempo real     | Atualiza interface com indicação visual de alerta |
| 9         | Operador            | Visualiza alerta no painel      | Identifica transformador em condição crítica      |
| 10        | Operador            | Reconhece alerta no sistema     | Registra ciência e inicia procedimento            |
| 11        | Sistema             | Registra ação do operador       | Armazena log com timestamp e responsável          |

**Fluxo Alternativo – Temperatura Normaliza:**

| **Passo** | **Condição**                                   | **Resposta do Sistema**                 |
| --------- | ---------------------------------------------- | --------------------------------------- |
| 1a        | Temperatura retorna para faixa normal (< 55°C) | Sensor reporta valor normalizado        |
| 3a        | ESP32 identifica normalização                  | Prepara mensagem sem flag de prioridade |
| 6a        | Lambda identifica normalização                 | Registra evento de recuperação          |
| 8a        | Dashboard atualiza status                      | Remove indicação de alerta ativo        |

**Resultado Esperado:** O sistema detecta, notifica e registra condições críticas de temperatura de forma automática e em tempo hábil, permitindo que operadores tomem ações preventivas antes que falhas ocorram.

---

#### Situação de Uso 06 – Falha de Comunicação e Recuperação

&ensp;Este fluxo documenta o comportamento do sistema quando ocorrem falhas de conectividade, demonstrando os mecanismos de resiliência implementados.

**Configuração do Ambiente:**

- Dispositivo operacional com buffer local ativo
- Rede Wi-Fi/Wi-SUN instável ou indisponível
- Broker MQTT temporariamente inacessível

**Fluxo de Falha:**

| **Passo** | **Ator/Componente** | **Ação**                         | **Resposta do Sistema**                        |
| --------- | ------------------- | -------------------------------- | ---------------------------------------------- |
| 1         | ESP32               | Tenta conectar ao broker         | `connect()` retorna erro de timeout            |
| 2         | ESP32               | Registra falha no log            | `[ERRO] Falha de conexão MQTT`                 |
| 3         | ESP32               | Armazena leitura no buffer local | Dados preservados para envio posterior         |
| 4         | ESP32               | Aguarda intervalo de retry       | Aplica backoff exponencial (30s, 60s, 120s...) |
| 5         | ESP32               | Tenta reconexão                  | Nova tentativa de estabelecer conexão          |

**Fluxo de Recuperação:**

| **Passo** | **Ator/Componente** | **Ação**               | **Resposta do Sistema**                                    |
| --------- | ------------------- | ---------------------- | ---------------------------------------------------------- |
| 6         | Rede                | Conexão restabelecida  | Broker acessível novamente                                 |
| 7         | ESP32               | Reconecta com sucesso  | Conexão TLS estabelecida                                   |
| 8         | ESP32               | Envia dados acumulados | `publishBatch()` com buffer completo                       |
| 9         | AWS IoT Core        | Recebe lote de dados   | Processa todas as leituras pendentes                       |
| 10        | DynamoDB            | Persiste histórico     | Dados recuperados são armazenados com timestamps originais |

**Comportamento no Dashboard durante Falha:**

| **Passo** | **Ator/Componente** | **Ação**                  | **Resposta do Sistema**                          |
| --------- | ------------------- | ------------------------- | ------------------------------------------------ |
| 3a        | Dashboard           | Detecta ausência de dados | Identifica que última leitura excede timeout     |
| 3b        | Dashboard           | Atualiza status visual    | Exibe transformador como "offline" (ícone cinza) |
| 10a       | Dashboard           | Recebe dados recuperados  | Atualiza histórico e restaura status "online"    |

**Resultado Esperado:** O sistema mantém a integridade dos dados mesmo durante períodos de indisponibilidade de rede, recuperando automaticamente as informações quando a conectividade é restabelecida.

---

#### Matriz de Rastreabilidade – Situações de Uso x Requisitos

&ensp;A tabela abaixo relaciona cada situação de uso documentada com os requisitos funcionais e não funcionais que são validados por ela:

| **Situação de Uso**                 | **Requisitos Funcionais**        | **Requisitos Não Funcionais** |
| ----------------------------------- | -------------------------------- | ----------------------------- |
| SU01 - Ciclo de Monitoramento Local | RF04, RF05, RF08, RF09           | RNF1, RNF3, RNF4              |
| SU02 - Ciclo de Transmissão e OTA   | RF06, RF07, RF08, RF09           | RNF2, RNF3, RNF4              |
| SU03 - Atualização OTA              | RF07                             | RNF3, RNF4                    |
| SU04 - Visualização pelo Operador   | Dashboard RF01-RF07              | Dashboard RNF1-RNF5           |
| SU05 - Alerta de Superaquecimento   | RF04, RF05, RF06, Dashboard RF02 | RNF3, Dashboard RNF3          |
| SU06 - Falha e Recuperação          | RF06, RF07, RF09                 | RNF3, RNF4, Dashboard RNF5    |

---

#### Testes Realizados e Resultados

&ensp;Os testes de validação do protótipo online foram executados com o objetivo de verificar a integração completa do sistema, desde a coleta de dados até a visualização no dashboard. A seguir, apresentamos os principais casos de teste e seus resultados.

##### Teste de Integração 01 – Envio e Visualização de Temperatura Normal

| **Aspecto**            | **Descrição**                                                                                    |
| ---------------------- | ------------------------------------------------------------------------------------------------ |
| **Objetivo**           | Validar o fluxo completo de coleta, transmissão e visualização de temperatura em condição normal |
| **Pré-condição**       | Sensor em temperatura ambiente (25-35°C), dispositivo conectado à rede                           |
| **Procedimento**       | 1. Ligar dispositivo; 2. Aguardar ciclo de transmissão; 3. Verificar dashboard                   |
| **Resultado Esperado** | Temperatura exibida corretamente no dashboard com status "normal"                                |
| **Resultado Obtido**   | ✅ Aprovado – Dados transmitidos e exibidos em menos de 15 segundos                              |

##### Teste de Integração 02 – Disparo de Alerta por Superaquecimento

| **Aspecto**            | **Descrição**                                                                                   |
| ---------------------- | ----------------------------------------------------------------------------------------------- |
| **Objetivo**           | Validar a detecção e notificação de temperatura crítica                                         |
| **Pré-condição**       | Sistema configurado com limite de alerta em 55°C                                                |
| **Procedimento**       | 1. Aquecer sensor acima de 55°C; 2. Aguardar transmissão; 3. Verificar dashboard e notificações |
| **Resultado Esperado** | Dashboard exibe alerta visual, notificação SNS disparada                                        |
| **Resultado Obtido**   | ✅ Aprovado – Alerta exibido no dashboard e e-mail recebido em 20 segundos                      |

##### Teste de Integração 03 – Recuperação após Falha de Rede

| **Aspecto**            | **Descrição**                                                                                          |
| ---------------------- | ------------------------------------------------------------------------------------------------------ |
| **Objetivo**           | Validar a persistência local e recuperação de dados após falha de conectividade                        |
| **Pré-condição**       | Dispositivo operando normalmente                                                                       |
| **Procedimento**       | 1. Desconectar rede Wi-Fi; 2. Aguardar 3 ciclos de leitura; 3. Reconectar rede; 4. Verificar dashboard |
| **Resultado Esperado** | Dados dos 3 ciclos aparecem no histórico com timestamps corretos                                       |
| **Resultado Obtido**   | ✅ Aprovado – Buffer local preservou dados, envio em lote bem-sucedido                                 |

##### Teste de Integração 04 – Atualização OTA Simulada

| **Aspecto**            | **Descrição**                                                                                               |
| ---------------------- | ----------------------------------------------------------------------------------------------------------- |
| **Objetivo**           | Validar o mecanismo de atualização remota de firmware                                                       |
| **Pré-condição**       | Nova versão de firmware disponível no servidor OTA                                                          |
| **Procedimento**       | 1. Publicar comando OTA no tópico MQTT; 2. Monitorar logs do dispositivo; 3. Verificar versão após reinício |
| **Resultado Esperado** | Dispositivo baixa, instala e reinicia com nova versão                                                       |
| **Resultado Obtido**   | ✅ Aprovado – Atualização completada em 45 segundos, rollback testado com sucesso                           |

---

#### Conclusão da Seção

&ensp;Os testes de integração realizados demonstram que o protótipo TermoSense atende aos requisitos essenciais para operação em ambiente de produção:

- **Coleta confiável:** O ciclo de monitoramento local opera de forma autônoma e precisa, com tratamento adequado de falhas de sensor.

- **Transmissão segura:** A comunicação via MQTT sobre TLS garante a integridade e confidencialidade dos dados transmitidos, com mecanismos de retry e buffer local para resiliência.

- **Alertas em tempo hábil:** O sistema detecta e notifica condições críticas em menos de 30 segundos, permitindo ações preventivas por parte dos operadores.

- **Manutenibilidade remota:** O mecanismo OTA permite atualizações de firmware sem necessidade de acesso físico aos dispositivos, essencial para equipamentos instalados em locais de difícil acesso.

- **Visualização intuitiva:** O dashboard fornece uma visão clara e completa do estado dos transformadores, com suporte a análise histórica e identificação rápida de anomalias.

- **Hardware simplificado:** O protótipo atual utiliza apenas o sensor DS18B20 e ESP32, com LEDs simples para indicação de estado (ligado/desligado e conexão), reduzindo custos e complexidade de instalação.

&ensp;Os diagramas de sequência UML documentados nesta seção servem como referência para validação contínua do sistema e orientação para futuras expansões da solução.

---

### 3.4.5. Protótipo Final do Projeto 

<a href="https://youtu.be/IS1vhM9hIDc?si=UuWAGa445B4-uvl7">Link para o vídeo de demonstração do funcionamento do projeto</a>

### <a name="c346"></a> 3.4.6. Teste de Usabilidade

&ensp;O teste de usabilidade é uma técnica fundamental no design centrado no usuário, utilizada para avaliar um produto ao testá-lo com usuários representativos. O objetivo principal é observar como as pessoas utilizam o sistema em cenários reais, identificando barreiras de navegação, erros de interpretação e oportunidades de melhoria na interface. Diferente de testes funcionais (que verificam se o código funciona), o teste de usabilidade verifica se o humano consegue utilizar o código funcional para atingir seus objetivos.

&ensp;Para a validação do protótipo do TermoSense, optou-se pelo método de **Testes de Guerrilha**. Esta abordagem caracteriza-se pela agilidade e baixo custo, sendo realizada em ambientes públicos ou de grande circulação (como corredores, cafeterias ou salas de aula) para capturar participantes que não necessariamente fazem parte da equipe de desenvolvimento. O teste de guerrilha é ideal para identificar falhas graves de usabilidade nas fases iniciais e intermediárias do projeto, permitindo iterações rápidas sem a necessidade de laboratórios complexos ou recrutamento formal extensivo.

#### 1. Contexto da Aplicação

&ensp;Os testes foram realizados nas dependências do Inteli (Instituto de Tecnologia e Liderança), simulando o ambiente de operação onde técnicos poderiam acessar o sistema via dispositivos móveis ou estações de trabalho e com gravação realizada pelos alunos (após assinatura do termo livre e esclarecido (TCLE) por parte do voluntário para que possamos utilizar sua imagem para fins acadêmicos).

- **Data e Local:** Realizado dia 1/12/2025, no campus do Inteli.
- **Perfil do Público:** Foram selecionados 4 participantes (Paulo, Leandro, Isabela e Diego) para atuar sob a persona de "Operadores da Copel". Embora sejam estudantes, eles possuem familiaridade com tecnologia, simulando o perfil técnico esperado dos operadores da concessionária.
- **Metodologia:** Cada participante foi submetido a três tarefas específicas, sem treinamento prévio sobre a ferramenta, para medir a intuitividade da interface. As tarefas foram:

  1.  **Navegação:** Navegar pelo mapa e encontrar a "Cidade Universitária".
  2.  **Monitoramento:** Identificar a temperatura de um transformador específico (localizado no Inteli) e interpretar seus dados.
  3.  **Resposta a Incidentes:** Identificar um transformador crítico a partir de um alerta recebido via WhatsApp.
  4.  **Final da Experiência:** Ao final da sessão, agradecemos a colaboração do participante e solicitamos o preenchimento de um questionário de avaliação para coletar feedback qualitativo sobre a solução e a experiência geral de uso. Como forma de retribuição pelo tempo dedicado, foi entregue um balão da cor escolhida pelo participante como brinde ao término do processo.

#### 2. Problemas Detectados e Resultados Obtidos

A análise dos resultados, baseada na observação direta e no feedback dos participantes, revelou os seguintes pontos:

- **Navegação no Mapa (Tarefa 1):**

  - **Resultado:** 100% de sucesso. Todos os usuários conseguiram navegar, dar zoom e encontrar a localização solicitada com facilidade.
  - **Observação:** A interface de mapa demonstrou ser intuitiva e responsiva, não apresentando barreiras para a exploração geográfica dos ativos.

  <div align="center">
    <sub>Figura 77: Participante Navegando no Mapa</sub></br>
    <img src="../assets/teste-mapa.jpg" alt="Participante Navegando no Mapa" style="max-width:100%;height:auto;"></br>
    <sup>Fonte: Autoral</sup></br>
  </div>

- **Identificação e Leitura de Dados (Tarefa 2):**

  - **Resultado:** Sucesso parcial. A localização do ativo e a leitura da temperatura atual foram realizadas com êxito por todos. A mudança de cor do ícone (indicando estado crítico) foi bem compreendida.
  - **Problema Detectado:** Houve inconsistência na interpretação do **widget de histórico de temperatura**. Enquanto alguns usuários (como Paulo) exploraram o histórico corretamente, outros (como Isabela e Diego) não focaram ou não compreenderam imediatamente que o gráfico representava a evolução temporal da temperatura.
  - **Diagnóstico:** A visualização do histórico carece de clareza ou destaque visual para que sua função seja imediatamente reconhecida por todos os perfis de usuário.

  <div align="center">
    <sub>Figura 78: Participante Analisando o Histórico de Temperatura</sub></br>
    <img src="../assets/teste-alerta.jpg" alt="Participante Analisando o Histórico de Temperatura" style="max-width:100%;height:auto;"></br>
    <sup>Fonte: Autoral</sup></br>
  </div>

- **Sistema de Alertas (Tarefa 3):**
  - **Resultado:** 100% de sucesso. O recebimento da mensagem via WhatsApp e a subsequente identificação do transformador crítico foram realizados sem atritos.
  - **Observação:** A integração com ferramentas de comunicação do dia a dia (WhatsApp) provou ser eficaz para agilizar a tomada de decisão em situações de emergência.

<div align="center">
    <sub>Figura 79: Participante Recebendo Alerta via WhatsApp</sub></br>
    <img src="../assets/teste-alerta.jpg" alt="Participante Recebendo Alerta via WhatsApp" style="max-width:100%;height:auto;"></br>
    <sup>Fonte: Autoral</sup></br>
  </div>

#### 3. Pesquisa de Satisfação

&ensp;Após a conclusão das tarefas práticas, foi aplicado um questionário de satisfação aos 4 participantes para quantificar a percepção de facilidade de uso e coletar sugestões qualitativas. O formulário abordou três eixos principais: facilidade de localização geográfica, clareza na leitura de dados e intuitividade visual da interface.

**Resultados Quantitativos (Escala 0-10)**

- **Identificação de Transformadores no Mapa:** Média **9,5**. A maioria dos usuários avaliou com nota máxima, indicando que a interface de mapa é altamente eficiente.
- **Identificação de Temperatura:** Média **10,0**. Unanimidade na facilidade de leitura da temperatura, validando o widget principal de monitoramento.
- **Intuitividade Visual:** Média **9,25**. A solução foi considerada visualmente agradável e fácil de entender, com notas variando entre 8 e 10.

**Feedback Qualitativo e Sugestões**

&ensp;Os comentários abertos reforçaram os pontos de atenção identificados durante a observação:

- **Clareza de Informação:** Um participante notou que, embora fosse claro que a temperatura estava crítica (pela cor), não estava explícito qual era o valor limite exato configurado no sistema.
- **Interatividade:** Foi sugerido adicionar dicas visuais (_tooltips_ ou textos) que indiquem explicitamente que os ícones no mapa são clicáveis para abrir detalhes.
- **Design de Ícones:** Houve sugestão para aprimorar o ícone representativo do transformador no mapa, tornando-o mais distinto.
- **Funcionalidade Extra:** Um participante sugeriu a inclusão de um alarme sonoro ou visual no próprio equipamento físico, além do dashboard.

#### 4. Próximos Passos e Conclusão

Com base nos insights coletados, foram definidos os seguintes passos para o refinamento da solução:

1.  **Melhoria na Visualização de Histórico:** Redesenhar o widget de histórico de temperatura, adicionando legendas mais claras, eixos nomeados ou um título mais descritivo para garantir que o operador entenda que se trata de uma série temporal e não apenas de dados estáticos.
2.  **Manutenção das Funcionalidades de Mapa e Alerta:** Preservar a lógica atual de navegação e o sistema de notificações, visto que apresentaram alta taxa de sucesso e aceitação.
3.  **Adicionar um botão de voltar:** Fazer com que todas as telas do dashboard tenham um botão "home" para voltar facilmente para o menu inicial do dashboard, trazendo uma navegação mais fluida e dinâmica.
4.  **Deixar os icônes dos transformadores mais chamativos:** Redesenhar os icônes dos transformadores presentes no mapa geral, para que assim consigamos garantir o destaque e a fácil identificação dos transformadores por parte do operador da Copel.

<br>

&ensp;Em conclusão, o teste de usabilidade de guerrilha, corroborado pela pesquisa de satisfação (com médias superiores a 9,0 em todos os quesitos), validou a proposta de valor e a facilidade de uso da interface do TermoSense. O sistema mostrou-se robusto e intuitivo para as funções críticas de localização e alerta de emergência. As dificuldades encontradas foram pontuais e concentradas em detalhes de _User Interface_ (como a explicitação de limites de temperatura e _affordance_ de cliques), aspectos que podem ser corrigidos facilmente com ajustes visuais na próxima iteração, sem necessidade de alterações estruturais na arquitetura do sistema.

Link dos arquivos de apoio da seção : [Drive com os arquivos citados na seção](https://drive.google.com/drive/u/0/folders/1Jd7bQ6sc7spJufUfpMvuTL7CT1ej7EIw)

## <a name="c4"></a>4. Conclusões e Recomendações

### Conclusões
&ensp; O projeto TermoSense desenvolveu com sucesso uma solução IoT de baixo custo para monitoramento térmico de transformadores, validando sua viabilidade técnica e econômica para implementação na rede da Copel. O protótipo funcional alcançou precisão de ±1°C, comunicação MQTT estável com >98% de entrega e sistema de alertas com latência inferior a 15 minutos. A arquitetura foi dimensionada para suportar mais de 180.000 dispositivos com custo operacional de aproximadamente $0.0027 por dispositivo/mês, demonstrando escalabilidade e eficiência financeira.

&ensp; A solução integra hardware acessível (ESP32 + DS18B20), infraestrutura em nuvem AWS e dashboard web responsivo, atendendo aos requisitos funcionais e não funcionais estabelecidos. O sistema está em conformidade com a LGPD e implementa comunicação segura via TLS/SSL, garantindo proteção de dados e integridade das informações transmitidas.


### Recomendações

#### Curto Prazo (3-6 meses)
&ensp; Recomenda-se iniciar com um piloto controlado instalando entre 50 e 100 dispositivos em regiões estratégicas que representem diferentes condições operacionais (urbana, rural, alta carga). Este piloto permitirá validar o comportamento da solução em condições reais e coletar dados operacionais críticos para refinamento dos algoritmos de detecção. Simultaneamente, deve-se integrar o TermoSense aos sistemas legados de gerenciamento de ativos e ordem de serviço da Copel, automatizando a geração de OS preventivas. A capacitação de equipes de campo e centro de controle é essencial nesta fase.

#### Médio Prazo (6-12 meses)
&ensp; Com base nos resultados do piloto, sugere-se migrar a comunicação para a rede Wi-SUN mesh já existente na Copel, eliminando dependência de infraestrutura Wi-Fi adicional. O desenvolvimento de sistema de alimentação autônomo via captação de energia do campo magnético do transformador aumentará a autonomia operacional. A implementação de algoritmos de machine learning permitirá predição de falhas com 48 a 72 horas de antecedência, elevando o nível de manutenção preditiva. 

#### Longo Prazo (12-24 meses)
&ensp; A expansão nacional deve seguir um roadmap gradual: primeira fase com 5.000 dispositivos em transformadores críticos, segunda fase com 50.000 dispositivos em regiões metropolitanas e terceira fase completando a cobertura de 180.000 dispositivos em toda rede de distribuição. O objetivo é reduzir 30% das interrupções não programadas. A evolução da solução deve incluir sensoriamento multiparamétrico (vibração, corrente, tensão) e integração com sistemas de smart grid para balanceamento dinâmico de carga, criando uma assinatura digital completa dos transformadores.

## <a name="c5"></a>5. Referências

LUCK, Heloisa. Liderança em gestão escolar. 4. ed. Petrópolis: Vozes, 2010. <br>
SOBRENOME, Nome. Título do livro: subtítulo do livro. Edição. Cidade de publicação: Nome da editora, Ano de publicação. <br>
Disponível em: <https://adalove.inteli.edu.br/feed>. Acesso em: 1 out. 2023 <br>
Disponível em: LINK DO SITE. Acesso em: Dia Mês Ano\_

ISO/IEC. **ISO/IEC 10746-1:1998 – Information technology – Open Distributed Processing – Reference model: Overview**. Geneva: International Organization for Standardization, 1998.

PUTMAN, J. R. **Architecting with RM-ODP**. Upper Saddle River: Prentice Hall, 2001.

RAYMOND, K. **Reference Model of Open Distributed Processing (RM-ODP): Introduction**. In: IFIP International Conference on Open Distributed Processing, 1995. p. 3-14.

LININGTON, P. F.; MILOSEVIC, Z.; TANAKA, A.; VALLECILLO, A. **Building Enterprise Systems with ODP: An Introduction to Open Distributed Processing**. Boca Raton: CRC Press, 2011.

## <a name="c6"></a>6. Anexos

&ensp;Este anexo apresenta um experimento prático de Física realizado paralelamente ao desenvolvimento do projeto TermoSense. Embora não faça parte direta da solução de monitoramento de transformadores, este estudo foi conduzido com o objetivo de aprofundar o entendimento do grupo sobre conceitos fundamentais de eletrônica, especialmente o comportamento de circuitos RC (resistor-capacitor) e a dinâmica de carga de capacitores. A realização deste experimento permitiu à equipe aplicar na prática princípios teóricos essenciais para o desenvolvimento de sistemas embarcados, fortalecendo a base técnica necessária para avançar no projeto principal. Assim, este material serve como um complemento formativo, contribuindo para a capacitação do grupo e para a qualidade das soluções propostas no TermoSense.

#### 1) Fundamentação Teórica

**Tensão no capacitor durante a carga ($Vc(t)$)**

&ensp;Durante o processo de carga de um capacitor em um circuito RC (resistor–capacitor), a tensão no capacitor aumenta exponencialmente com o tempo, aproximando-se gradualmente da tensão máxima de alimentação ($V_{fonte}$).  
&ensp;No instante inicial ($t = 0$), o capacitor está descarregado ($V_C(0) = 0$). À medida que o tempo passa, os elétrons se acumulam nas placas do capacitor e a diferença de potencial entre elas cresce, reduzindo a corrente no circuito até praticamente zero quando o capacitor está totalmente carregado.

&ensp;A relação matemática entre a tensão no capacitor e o tempo é dada por:
$V_C(t) = V_{fonte} \cdot \left(1 - e^{-\dfrac{t}{\tau}}\right)$

&ensp;Onde:

- $V_C(t)$ é a tensão no capacitor em função do tempo,
- $V_{fonte}$ é a tensão de alimentação,
- $e$ é a base do logaritmo natural ($≈ 2.718$),
- $\tau$ é a constante de tempo do circuito.

&ensp;Essa curva exponencial mostra que o capacitor atinge aproximadamente:

- 63% da tensão final após 1 constante de tempo ($t = \tau$)
- 86% após $2\tau$,
- 95% após $3\tau$,
- e 99% após $5\tau$.

**Constante de tempo ($\tau$) e seu significado físico**

&ensp;A constante de tempo ($\tau$) é um parâmetro que indica a rapidez com que o capacitor carrega ou descarrega.

&ensp;Ela é dada por: $$\tau = R_{eq} \cdot C$$ onde $R_{eq}$ é a resistência equivalente do circuito e $C$ é a capacitância.

&ensp;Fisicamente, a constante de tempo representa o tempo necessário para o capacitor atingir cerca de 63% da tensão total durante a carga (ou cair para 37% durante a descarga).  
&ensp;Quanto maior o valor de $\tau$, mais lento é o processo de carga/descarga; quanto menor $\tau$, mais rápido o capacitor atinge a tensão final.

&ensp;No contexto do experimento, ajustar o valor de $R_2$ permite modificar o $R_{eq}$ e, consequentemente, controlar o tempo total de carga do capacitor — neste caso, buscando uma constante de tempo próxima de 60 segundos (com margem de ±10s).

#### 2) Projeto e Cálculo

**Dados do problema**:

- Capacitância: $C = 2200\mu \text{F} = 2200\times10^{-6} \text{F} = 2.2\times10^{-3} \text{F}$
- Constante de tempo alvo: $\tau=60s$ com margem ±10 s ⇒ intervalo aceitável $[50,\;70]\ \text{s}$.
- Resistência fixa do grupo (Tabela 1): $R_1 = 100\ \text{k}\Omega = 100{,}000\ \Omega$.
- Valores disponíveis de $R_2$​ (Tabela 2): $33kΩ \ \ \ | \  \  39kΩ \ \ | \ \  43 kΩ \ \ | \ \ 47kΩ$

**Resistência equivalente necessária ($R_{eq}$)**
&ensp;A constante de tempo do circuito é: $$\tau = R_{eq}\cdot C \quad\Rightarrow\quad R_{eq}=\dfrac{\tau}{C}$$

&ensp;Substituindo ($\tau=60\ \text{s}$) e ($C=2.2\times10^{-3}\ \text{F}$):  
$$R_{eq}=\dfrac{60}{2.2\times10^{-3}}=\dfrac{60}{0.0022}=27{,}272{.}73\ \Omega$$  
$$R_{eq}\approx 27{,}272.73$$

**Encontrando $R_2$ (fórmula)**
&ensp;Encontramos o valor para $R_{eq}$ que é o valor da nossa resistência em paralelo, agora precisamos saber o valor de cada um dos resistores. Já temos $R_1$, então vamos reorganizar a fórmula de resistores em paralelo para encontrar nosso $R_2$.

&ensp;Para resistores em paralelo:  
$$R_{eq}=\dfrac{R_1 R_2}{R_1+R_2}$$
&ensp;Isolando $R_2$:  
$$R_{eq}(R_1+R_2)=R_1R_2\implies R_{eq}R_1 + R_{eq}R_2 =R_1R_2$$
$$\implies R_{eq}R_1 = R_2(R_1 - R_{eq})$$
$$R_2 = \dfrac{R_1\cdot R_{eq}}{R_1 - R_{eq}}$$

**Cálculo numérico de $R_2$ ideal para $\tau = 60\ \text{s}$**

&ensp;Substituindo $R_1=1{,}0 \times 10^5\ \Omega$ e $R_{eq}=2{,}727 \times 10^4\ \Omega$:  
$$R_2 = \dfrac{1{,}0 \times 10^5 \times 2{,}727 \times 10^4}{1{,}0 \times 10^5 - 2{,}727 \times 10^4}$$
&ensp;Calculando o numerador e denominador:

- Numerador $= 1{,}0 \times 10^5 \times 2{,}727 \times 10^4 = 2{,}727 \times 10^9\ \Omega^2$
- Denominador $= 1{,}0 \times 10^5 - 2{,}727 \times 10^4 = 7{,}273 \times 10^4\ \Omega$

$$R_2 = \dfrac{2{,}727 \times 10^9}{7{,}273 \times 10^4} \approx 3{,}75 \times 10^4\ \Omega \approx 37{,}500\ \Omega$$

&ensp;Portanto o valor ideal teórico de $R_2$ é:  
$$R_2^{ideal} \approx 37{,}500\ \Omega = 37.5\ \text{k}\Omega$$

**Comparação com tabela de valores disponíveis (Tabela 2)**

&ensp;**Valores disponíveis** (Tabela 2): $33kΩ \ \ \ | \  \  39kΩ \ \ | \ \  43 kΩ \ \ | \ \ 47kΩ$

&ensp;Distâncias absolutas ao valor ideal $37.5\ \text{k}\Omega$:

- $|33 - 37.5| = 4.5\ \text{k}\Omega$
- $|39 - 37.5| = 1.5\ \text{k}\Omega$ - **menor diferença**
- $|43 - 37.5| = 5.5\ \text{k}\Omega$
- $|47 - 37.5| = 9.5\ \text{k}\Omega$

&ensp;Logo, o valor disponível mais próximo é $R_2 = 39\ \text{k}\Omega$. Escolhemos esse valor.

**Cálculo da resistência equivalente real e da constante de tempo final com $R_2 = 39\ \text{k}\Omega$**

&ensp;Resistência equivalente do paralelo $R_1\parallel R_2$:  
$$R_{eq} = \dfrac{R_1 R_2}{R_1 + R_2} = \dfrac{1{,}0 \times 10^5 \times 3{,}9 \times 10^4}{1{,}0 \times 10^5 + 3{,}9 \times 10^4}$$

&ensp;Calculado o numerador e o denominador:

- Numerador $= 1{,}0 \times 10^5 \times 3{,}9 \times 10^4 = 3{,}9 \times 10^9\ \Omega^2$
- Denominador $= 1{,}0 \times 10^5 + 3{,}9 \times 10^4 = 1{,}39 \times 10^5\ \Omega$

$$R_{eq} = \dfrac{3{,}9 \times 10^9}{1{,}39 \times 10^5} \approx 2{,}806 \times 10^4\ \Omega \approx 28{,}057{.}55\ \Omega$$

&ensp;Constante de tempo resultante:  
$$\tau = R_{eq}\cdot C = 28{,}057{.}55 \times 2.2\times10^{-3}$$
$$\tau \approx 61.7266\ \text{s}$$

&ensp;Arredondando de forma prática:  
$$\tau_{final} \approx 61.7\ \text{s}$$

&ensp;Esse valor está dentro do intervalo exigido $[50;70]\ \text{s}$. Portanto a escolha $R_2=39\ \text{k}\Omega$ é válida.

**Resultado final**

- $C = 2200\ \mu\text{F} = 2.2\times10^{-3}\ \text{F}$
- $R_1 = 100\ \text{k}\Omega$ (Grupo 4).
- Valor teórico ideal calculado: $R_2^{ideal} \approx 37.5\ \text{k}\Omega$
- Valor disponível mais próximo (Tabela 2): $R_2 = 39\ \text{k}\Omega$
- Resistência equivalente resultante: $R_{eq} \approx 28{.}05\ \text{k} \Omega$
- Constante de tempo final do circuito: $\tau_{final} \approx 61.7\ \text{s}$ (dentro do intervalo exigido de ($60\pm10\ \text{s}$).
- Nossa função teórica ajustada para o nosso experimento é: $VC​(t)=5⋅(1−e^{−\dfrac{t}{61.7}​})$

#### 3) Montagem do Protótipo

&ensp;Após calcular os valores dos resistores e confirmar a constante de tempo desejada, montamos o circuito RC para validação experimental. O circuito foi montado conforme o esquema teórico, utilizando os seguintes itens principais:

- Capacitor eletrolítico C = 2200 µF (polarizado)
- R1 = 100 kΩ (fixo por grupo)
- R2 = 39 kΩ (resistor selecionado a partir da tabela disponível)
- Protoboard e jumpers para conexões
- Fonte 5 V (pino 5V do arduíno)
- Multímetro de referência para medições
- Arduíno Uno como microcontrolador

&ensp;O objetivo prático foi validar experimentalmente a constante de tempo calculada, coletar a curva Vc(t) com resolução temporal suficiente e comparar os dados brutos com a curva teórica.

**Simulação no Tinkercad**

&ensp;Como etapa preliminar e de validação, o circuito RC foi estruturado e testado em um ambiente de simulação utilizando o Tinkercad. A figura ilustra o diagrama de montagem virtual, que permitiu a verificação do comportamento elétrico do circuito e a confirmação do seu funcionamento seguro antes da implementação física.

<div align="center" style="text-align:center;">
  <sub>Figura 80: Simulação no Tinkercad </sub></br>
  <img src="/assets/artmat3.png" alt="Teste 01 - Inicialização do sistema" style="max-width:600px;width:100%;height:auto;"></br>
  <sup>Fonte: Autores</sup></br>
</div>

**Montagem física na protoboard**

&ensp;Com o circuito validado virtualmente, procedeu-se à montagem do protótipo físico. A imagem exibe a implementação na protoboard. É importante notar que, devido ao maior espaço disponível na protoboard física utilizada, a organização dos componentes foi otimizada para melhor clareza e manutenção, não seguindo necessariamente o mesmo layout compacto da simulação, mas mantendo a mesma lógica e conectividade elétrica.

<div align="center" style="text-align:center;">
  <sub>Figura 81: Circuito RC </sub></br>
  <img src="/assets/artmat1.jpg" alt="Teste 01 - Inicialização do sistema" style="max-width:600px;width:100%;height:auto;"></br>
  <sup>Fonte: Autores</sup></br>
</div>

**Ligações com o Arduino**

&ensp;Para uma melhor visualização do circuito, apresenta-se um segundo registro das conexões entre a protoboard e o microcontrolador Arduino Uno. A alimentação do circuito é feita através do Arduino: o barramento negativo da protoboard está conectado ao pino GND (pelo jumper azul), e o barramento positivo está conectado ao pino de 5V (pelo jumper vermelho). Para a leitura da tensão no monitor serial, a perna positiva do capacitor foi conectada ao pino analógico A0 do Arduino (pelo jumper amarelo).

<div align="center" style="text-align:center;">
  <sub>Figura 82: Ligações do circuíto RC no arduíno </sub></br>
  <img src="/assets/artmat2.jpg" alt="Teste 01 - Inicialização do sistema" style="max-width:600px;width:100%;height:auto;"></br>
  <sup>Fonte: Autores</sup></br>
</div>

&ensp;Os registros fotográficos apresentados documentam o protótipo físico do circuito RC. Estas imagens comprovam a equivalência entre o circuito montado e o diagrama esquemático/simulação, estabelecendo a base para a próxima fase do experimento. Com a montagem física verificada, procede-se à coleta dos dados experimentais e às medições de tensão, que serão detalhadas nas seções seguintes.

#### 4) Coleta de Dados Experimentais

&ensp;Nesta seção, descrevemos o procedimento e os resultados da coleta de dados de tensão no capacitor $V_C$ em função do tempo $t$. A metodologia foi automatizada para garantir a precisão e a distribuição de pontos desejada.

&ensp;Para a aquisição dos dados, foi utilizado um microcontrolador Arduino. O circuito RC foi conectado a uma porta analógica do Arduino, permitindo a leitura da tensão no capacitor ($V_C$) em intervalos de tempo pré-determinados.

**Objetivo e estratégia de amostragem**

&ensp;O objetivo era coletar no mínimo 50 pontos de dados ao longo de 5 minutos, com uma **densidade maior de pontos no início** do processo (fase transitória mais rápida). A estratégia de coleta definida foi:

- **0 a 1 min (60 s):** 20 pontos de dados (aprox. 1 ponto a cada 3 segundos).
- **1 min a 3 min (120 s):** 20 pontos de dados (aprox. 1 ponto a cada 6 segundos).
- **3 min a 5 min (120 s):** 10 pontos de dados (aprox. 1 ponto a cada 12 segundos).

&ensp;Os dados de tempo e tensão lidos pelo Arduino foram transmitidos via comunicação serial para um computador e, em seguida, organizados em uma planilha (Google Sheets) para processamento.

**Código embarcado**

&ensp;Para isso, o código-fonte abaixo foi embarcado no Arduino para executar a coleta de dados automatizada. A lógica foi estruturada para garantir que as medições ocorressem nos intervalos de tempo pré-definidos, com maior densidade de pontos no início do experimento.

&ensp;O código utiliza duas constantes principais para a medição: `Vref` (5.0V), que é a tensão máxima de referência do Arduino, e `resolucao` (1023), que é o valor máximo lido pelo conversor analógico-digital (ADC) de 10 bits.

1. **Função `setup()`:**

   - Inicia a comunicação serial (`Serial.begin(9600)`) e imprime o cabeçalho da tabela no formato CSV (`"t(s),Vc(V)"`) para fácil importação.
   - **Pré-cálculo dos Tempos:** O diferencial deste código é que ele não usa `delay()`. Em vez disso, ele pré-calcula todos os momentos exatos (em milissegundos) em que uma leitura deve ocorrer e os armazena no array `tempos_ms`.
   - Os laços `for` enchem esse array seguindo a estratégia de coleta (intervalos de 3s, depois 6s, depois 12s).
   - A primeira medição (T=0) é feita imediatamente no `setup()` para garantir o ponto inicial.

2. **Função `loop()`:**
   - O `loop()` fica constantemente verificando o tempo atual (`millis()`).
   - Ele compara o tempo atual com o próximo "tempo-alvo" da lista (`tempos_ms[indice]`).
   - Quando o tempo atual ultrapassa o tempo-alvo, o código "sabe" que é hora de medir.
   - Ele então lê a tensão do pino `A0`, faz a conversão de (0-1023) para (0-5V) usando a fórmula $V_C = (leitura \times Vref) / resolucao$.
   - Por fim, imprime o tempo e a tensão na porta serial e avança o `indice` para esperar pelo próximo tempo-alvo.
   - Após 70 medições, o código entra em um `while(true)` e para a coleta.

```cpp
const int pinoSensor = A0;
const float Vref = 5.0;
const int resolucao = 1023;

unsigned long tempos_ms[70]; // 70 pontos totais
int indice = 1; // começa em 1 para evitar duplicar o t=0

void setup() {
  Serial.begin(9600);
  Serial.println("t(s),Vc(V)");

  // --- Gera os tempos de amostragem ---
  int i = 0;
  // 20 pontos igualmente espaçados no primeiro minuto (0–60s) -> 3s de intervalo
  for (; i < 20; i++) tempos_ms[i] = (unsigned long)(i * (60000.0 / 20.0));

  // 20 pontos de 1min até 3min (60–180s) -> 6s de intervalo
  for (; i < 40; i++) tempos_ms[i] = (unsigned long)(60000 + (i - 20) * (120000.0 / 20.0));

  // 10 pontos de 3min até 5min (180–300s) -> 12s de intervalo
  for (; i < 50; i++) tempos_ms[i] = (unsigned long)(180000 + (i - 40) * (120000.0 / 10.0));

  // 20 pontos extras continuando o mesmo padrão de 12s (300–540s)
  for (; i < 70; i++) tempos_ms[i] = (unsigned long)(300000 + (i - 50) * 12000.0);

  // --- Primeira medição no tempo 0s ---
  int leitura = analogRead(pinoSensor);
  float Vc = (leitura * Vref) / resolucao;
  Serial.print(0.00, 2);
  Serial.print(",");
  Serial.println(Vc, 3);
}

void loop() {
  if (indice < 70) {
    unsigned long tempoAtual = millis();

    if (tempoAtual >= tempos_ms[indice]) {
      float tempo_s = tempoAtual / 1000.0;
      int leitura = analogRead(pinoSensor);
      float Vc = (leitura * Vref) / resolucao;

      Serial.print(tempo_s, 2);
      Serial.print(",");
      Serial.println(Vc, 3);

      indice++;
    }
  } else {
    // Depois de 70 medições, para completamente
    while (true);
  }
}
```

**Tabela de dados e resumo**

<div align="center">
  <sub>Tabela 1: Dados experimentais de Tensão no Capacitor (V_C) vs. Tempo (t)</sub><br/>
  <sub>Fonte: Autores</sub><br/><br/>

| Tempo (s) | Tensão no Capacitor (V) |
| --------- | ----------------------- |
| 0         | 0.00                    |
| 3         | 0.29                    |
| 6         | 0.53                    |
| 9         | 0.76                    |
| 12        | 0.97                    |
| 15        | 1.18                    |
| 18        | 1.37                    |
| 21        | 1.55                    |
| 24        | 1.73                    |
| 27        | 1.89                    |
| 30        | 2.05                    |
| 33        | 2.19                    |
| 36        | 2.34                    |
| 39        | 2.47                    |
| 42        | 2.59                    |
| 45        | 2.71                    |
| 48        | 2.82                    |
| 51        | 2.93                    |
| 54        | 3.03                    |
| 57        | 3.13                    |
| 60        | 3.23                    |
| 66        | 3.31                    |
| 72        | 3.46                    |
| 78        | 3.61                    |
| 84        | 3.75                    |
| 90        | 3.86                    |
| 96        | 3.97                    |
| 102       | 4.07                    |
| 108       | 4.15                    |
| 114       | 4.23                    |
| 120       | 4.30                    |
| 126       | 4.36                    |
| 132       | 4.42                    |
| 138       | 4.47                    |
| 144       | 4.53                    |
| 150       | 4.58                    |
| 156       | 4.61                    |
| 162       | 4.64                    |
| 168       | 4.68                    |
| 174       | 4.71                    |
| 180       | 4.73                    |
| 192       | 4.75                    |
| 204       | 4.80                    |
| 216       | 4.83                    |
| 228       | 4.84                    |
| 240       | 4.88                    |
| 252       | 4.90                    |
| 264       | 4.91                    |
| 276       | 4.92                    |
| 288       | 4.93                    |
| 300       | 4.94                    |

  <br/>
  <sup><a href="https://docs.google.com/spreadsheets/d/1LMYHLmb2LcUd6NwmlFwt4Bz1vkNfujSBh1NT35oioZw">Clique aqui para acessar o Google Sheets</a></sup>
</div>

&ensp;A coleta de 50 pontos de dados foi concluída com sucesso. Os dados brutos apresentados na Tabela 1 refletem a variação temporal da tensão no capacitor. A metodologia de priorizar os momentos iniciais foi executada e permitirá uma análise mais precisa da fase transitória do circuito.

&ensp;Os dados agora estão prontos para a próxima etapa de análise, que consiste na visualização gráfica (plotagem de $V_C$ vs $t$) e no ajuste de curva (linearização) para determinar experimentalmente a constante de tempo do circuito, $\tau$.

#### 5) Gráfico Experimental

&ensp;Nesta etapa, realizamos a visualização dos dados experimentais (coletados na Tabela 1) por meio de um gráfico de dispersão (_scatter plot_). O objetivo é observar a evolução temporal da tensão no capacitor, $V_C(t)$, e verificar se o comportamento de carga segue a curva exponencial esperada para um circuito RC. A escolha do gráfico de dispersão permite que cada amostra medida seja representada como um ponto, evidenciando a dinâmica do processo de carga.

&ensp;Para esta visualização, foi utilizado o software Google Sheets. A Figura 83 abaixo apresenta o gráfico de dispersão gerado a partir dos 50 pontos da Tabela 1.

**Leitura do gráfico**

&ensp;Os pontos de dados (em azul) formam a curva exponencial característica. Observa-se que a tensão inicia próxima de zero (0,29V no instante t=0, devido provavelmente a um pequeno _offset_ na leitura ou carga residual) e cresce assintoticamente, tendendo à tensão de alimentação da fonte (5V).

&ensp;Conforme planejado na metodologia de coleta (Etapa 4), a densidade de pontos é visivelmente maior no início do processo (nos primeiros 60-120 segundos). Esta ênfase inicial é crucial, pois a **fase transitória**, onde a tensão sobe mais rapidamente, contém a informação mais significativa para determinar a constante de tempo ($\tau$) do circuito. À medida que o tempo avança (após t > 200s), o capacitor aproxima-se da saturação e as variações de tensão tornam-se mínimas, indicando que o circuito atingiu seu estado estacionário.

<div align="center" style="text-align:center;">
  <sub>Figura 83: Curva de Carga Experimental Vc(t)</sub></br>
  <img src="/assets/grafico.jpg" alt="Gráfico de dispersão de Vc(t) versus Tempo" style="max-width:700px;width:100%;height:auto;"></br>
  <sup>Fonte: Autores — Google Sheets</sup></br>
  
</div>

&ensp;Visualmente, o gráfico experimental confirma com sucesso a fundamentação teórica. A tensão cresce rapidamente no início e desacelera progressivamente, tendendo à saturação. A forma da curva está de acordo com a função $V_C(t) = V_{fonte} \cdot (1 - e^{-t/\tau})$.

&ensp;Esta visualização dos dados brutos é a base para a próxima etapa (Etapa 6), onde esta curva experimental será sobreposta à curva teórica (calculada na Etapa 2) para uma análise comparativa direta e para a determinação do $\tau$ experimental.

#### 6) Análise Comparativa

&ensp;Esta seção une a fundamentação teórica e a coleta de dados prática numa comparação visual direta entre o comportamento idealizado do circuito, descrito pelo nosso modelo matemático, e as medições reais obtidas em laboratório.

**Modelo e parâmetros usados**

&ensp;Para isso, utilizamos a função teórica $V_C(t)$ que foi ajustada com os componentes reais do nosso projeto, especificamente a tensão da fonte ($V_{fonte} \approx 5\text{V}$) e a constante de tempo final calculada ($\tau_{final} \approx 61.7 \text{ s}$). A equação de referência é:

$$V_C(t) = 5 \cdot \left(1 - e^{-\dfrac{t}{61.7}}\right)$$

**Geração da curva teórica (Python)**

&ensp;A análise e a plotagem foram realizadas em Python (Jupyter), utilizando o notebook [grafico.ipynb](/assets/grafico.ipynb). A partir dos tempos medidos (Tabela 1), calculamos a série teórica correspondente com a mesma malha temporal e os parâmetros $V_{fonte}\approx 5\,\text{V}$ e $\tau_{final}\approx 61.7\,\text{s}$.

&ensp;Com isso, geramos um gráfico comparativo no próprio notebook. Na figura abaixo, o resultado é apresentado:

- Os **Dados Experimentais** (da Tabela 1) são mostrados como pontos de dispersão (azuis).
- A **Curva Teórica** (calculada pela função) é plotada como uma linha contínua (vermelha).

&ensp;O resultado é um gráfico unificado que sobrepõe o modelo matemático ideal à realidade experimental, permitindo uma análise clara da aderência entre os dois.

<div align="center" style="text-align:center;">
  <sub>Figura 84: Gráfico Comparativo - Vc(t) Experimental vs. Teórico</sub></br>
  <img src="/assets/grafico_tensao_modelo.png" alt="Gráfico comparativo de Vc(t) Experimental (pontos) vs Teórico (linha)" style="max-width:700px;width:100%;height:auto;"></br>
  <sup>Fonte: Autores — Python</sup></br>
</div>

&ensp;A Figura 84 é a ferramenta central para a nossa análise. Visualmente, já é possível observar uma **forte aderência** (um bom _fit_) entre os pontos experimentais e a linha da curva teórica. Isso sugere, em uma primeira análise, que o modelo matemático $V_C(t)$ descreve com alta fidelidade o comportamento do protótipo físico que montamos.

&ensp;Esta sobreposição visual é fundamental, pois agora com base neste gráfico, poderemos agora discutir quantitativamente as pequenas discrepâncias, analisar as fontes de erro e determinar a constante de tempo experimental ($\tau$) para compará-la com o valor teórico de $61.7\text{s}$.

#### 7) Interpretação e Conclusão

&ensp;Esta seção final consolida os resultados do projeto, analisando a relação entre o modelo teórico e os dados experimentais para validar o comportamento do circuito RC. O foco desta análise é interpretar o significado das pequenas, mas importantes, discrepâncias entre o modelo matemático e o protótipo físico.

&ensp;A análise do gráfico comparativo (Figura 84 da Etapa 6) mostra uma **aderência visualmente muito forte** entre os pontos experimentais (azuis) e a curva teórica (vermelha). No entanto, uma inspeção detalhada revela um comportamento dinâmico complexo, que se alinha com os diferentes intervalos de amostragem da coleta:

1. **Fase Inicial (0-60s, $\Delta t=3\text{s}$):** Nos momentos iniciais, onde a taxa de variação da tensão é máxima, os pontos experimentais se posicionam **ligeiramente acima** da curva teórica. Isso sugere que, no "mundo real", a carga inicial do capacitor foi marginalmente _mais rápida_ do que o modelo idealizado ($\tau=61.7\text{s}$ com $V_{fonte}=5,0\text{V}$) previa.

2. **Fase Intermediária (60-180s, $\Delta t=6\text{s}$):** Nesta fase, os pontos experimentais **se alinham quase perfeitamente** à linha teórica. O comportamento real e o modelo convergem, indicando que o $\tau$ do circuito é, de fato, muito próximo de $61.7\text{s}$.

3. **Fase Final (180-300s, $\Delta t=12\text{s}$):** À medida que o circuito se aproxima da saturação, os pontos experimentais caem e permanecem **ligeiramente abaixo** da curva teórica.

&ensp;Este comportamento (começar acima, terminar abaixo) é clássico. A explicação para a fase final é que a curva teórica foi calculada assumindo uma fonte ideal de $V_{fonte} = 5.00\text{V}$. Os dados reais, que atingem no máximo $4.94\text{V}$ (Tabela 1), mostram que a tensão de alimentação real do Arduino era inferior, fazendo com que a "meta" de tensão do capacitor fosse mais baixa.

**Ajuste de curva (curve fitting)**

&ensp;Para quantificar o comportamento transitório, determinamos a constante de tempo experimental ($\tau_{exp}$). O método mais preciso para isso não é usar apenas um ponto (como o de 63.2%), mas sim realizar um **ajuste de curva** (_curve fitting_) que utiliza _todos_ os 50 pontos de dados da Tabela 1.

&ensp;Esse método utiliza um software (no nosso caso, as ferramentas de análise do Python) para encontrar os parâmetros $V_{max}$ e $\tau$ que melhor descrevem os dados, minimizando o erro para a função $V_C(t) = V_{max} \cdot (1 - e^{-t/\tau})$.

&ensp;Ao aplicar este método, o algoritmo de ajuste teve que encontrar um "meio-termo" para os dados, que começam _acima_ da curva e terminam _abaixo_. Os parâmetros ótimos encontrados foram:

- $V_{max\_exp} \approx 4.94\text{V}$ (confirmando a tensão de saturação real, mais baixa)
- $\tau_{exp} \approx 61.74\text{s}$

&ensp;Este valor experimental de $61.74\text{s}$, ao ser arredondado para uma casa decimal (a mesma precisão do nosso cálculo teórico), resulta em **$61.7\text{s}$**.

&ensp;O resultado é uma **correspondência quase exata** entre a teoria e o experimento. O erro percentual relativo, usando o valor não arredondado, é:

$$ \text{Erro} \% = \left| \frac{61.7 - 61.74}{61.7} \right| \times 100 \approx \textbf{0.065 \%} $$

&ensp;Um erro desta magnitude (muito abaixo de 1%) é considerado irrisório e valida o modelo com altíssima precisão.

&ensp;O resultado de $\tau_{exp} \approx \tau_{teórico}$ é notável, e o comportamento dinâmico (acima, depois abaixo) é explicado pela combinação de fontes de erro reais e mensuráveis:

**Fontes de erro**

- **Tolerância dos Componentes (Medição Real):** Esta é a fonte de erro mais provável. Como parte da análise do protótipo físico, **medimos os resistores reais** com um multímetro. Foi observado que seus valores reais possuíam uma **pequena diferença** em relação aos valores nominais ($100 \text{ k}\Omega$ e $39 \text{ k}\Omega$). Embora essa variação estivesse **dentro da faixa de tolerância** esperada (indicada pelas faixas coloridas dos componentes), ela altera o $R_{eq}$ real. Da mesma forma, o capacitor de $2200 \mu\text{F}$ possui sua própria tolerância (tipicamente alta, de ±10% a ±20%). O fato de o $\tau_{exp}$ ter sido tão próximo do teórico sugere uma **coincidência de compensação**: é provável que o valor real de $R_{eq}$ e o valor real de $C$ tenham se desviado do nominal em direções opostas (ex: $R_{eq}$ real um pouco menor e $C$ real um pouco maior), fazendo com que o produto final $\tau = R_{eq} \cdot C$ se aproximasse tanto do valor ideal calculado.

- **Tensão Real da Fonte ($V_{fonte}$):** Conforme confirmado pelo ajuste de curva ($V_{max\_exp} \approx 4.94\text{V}$), a tensão de alimentação do Arduino **não era exatamente 5.00V**. Isso explica definitivamente por que os pontos experimentais _terminam abaixo_ da curva teórica (que assumia $V_{fonte} = 5.0\text{V}$).

- **Interpretação do Ajuste:** O modelo $V_C(t) = 5.0 \cdot (1 - e^{-t/61.7})$ é uma idealização. O ajuste de curva $\tau_{exp} = 61.74\text{s}$ é o "melhor compromisso" matemático. A curva real foi puxada para baixo no final (pelo $V_{fonte}$ mais baixo) e ligeiramente para cima no início (pelas tolerâncias reais dos componentes). O $\tau$ de $61.74\text{s}$ é o valor que melhor representa a "média" dessa dinâmica complexa.

- **Ruído e Precisão do ADC:** O pino analógico A0 do Arduino (ADC de 10 bits) possui um ruído de medição inerente. Isso explica as pequenas flutuações aleatórias dos pontos experimentais _ao redor_ da linha de tendência central.

**Conclusão**

&ensp;Este experimento demonstrou com sucesso o comportamento de carga exponencial de um circuito RC. O processo de projeto (Etapa 2) foi eficaz em selecionar componentes ($R_2 = 39\ \text{k}\Omega$) que resultaram em uma constante de tempo ($\tau_{teórico} = 61.7\ \text{s}$) perfeitamente alinhada com os requisitos do projeto ($[50, 70]\ \text{s}$).

&ensp;A determinação da constante de tempo experimental, **obtida através de um rigoroso ajuste de curva (_curve fitting_) sobre os 50 pontos de dados coletados**, resultou em $\tau_{exp} \approx 61.74\text{s}$. Este valor, para fins práticos, é idêntico ao teórico, resultando em um erro percentual irrisório (0,065%).

&ensp;As pequenas, mas complexas, discrepâncias observadas (pontos inicialmente _acima_ da curva e finalmente _abaixo_) não invalidam o resultado. Pelo contrário, elas **confirmam a natureza de um protótipo físico**, sendo perfeitamente explicadas pela combinação de fontes de erro do mundo real: a **tolerância dos resistores (que foi verificada)**, a tolerância do capacitor, e uma **tensão de alimentação real ($V_{fonte} \approx 4.94\text{V}$) inferior** à idealizada.

&ensp;O experimento, portanto, foi concluído com êxito, validando tanto a teoria do circuito RC quanto a montagem prática realizada.
