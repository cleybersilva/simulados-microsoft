var DN={d1:"Arquitetura multiagente",d2:"Desenvolvimento no Azure",d3:"Avaliação e monitoramento",d4:"Segurança, governança e deploy"};

/* ---------- Plano (sem datas) ---------- */
var PLAN=[
 {label:"Dia 1",title:"Diagnóstico e preparação",desc:"Simulado 1 + Lab 0",tasks:[
   ["n1","Fazer o Simulado 1 no modo treino como diagnóstico","simulados"],
   ["n2","Anotar os domínios com mais erros",""],
   ["n3","Ler Sobre a prova (formato, pré-requisito e o que é preview)","relatos"],
   ["n4","Ler o guia oficial de estudo e conferir a data da última atualização","ms"],
   ["k0","Lab 0: assinatura, CLI, projeto Foundry, Python e alerta de orçamento","laboratorios"]]},
 {label:"Dia 2",title:"Arquitetura lógica",desc:"Domínio 1, partes 1 e 2",tasks:[
   ["n5","Estudar decomposição de objetivos, workflows, autonomia e HITL","d1-1"],
   ["n6","Estudar escopo de ferramentas, protocolos (MCP e A2A) e responsible AI","d1-2"],
   ["m1","Documentação: padrões de design de agentes e arquitetura multiagente","marcadores"],
   ["k1","Lab 1 (prompt agent no Foundry Agent Service com versões)","laboratorios"]]},
 {label:"Dia 3",title:"Memória, componentes e SDLC",desc:"Domínio 1, partes 3 a 5",tasks:[
   ["n7","Estudar memória de curto e longo prazo e escolha de modelo","d1-3"],
   ["n8","Estudar componentes: Zero Trust, estado em camadas e compute","d1-4"],
   ["n9","Estudar observabilidade, monitoramento e ferramentas de SDLC","d1-5"],
   ["n10","Simulado do Domínio 1","d1q"]]},
 {label:"Dia 4",title:"Prompts, fine-tuning e contexto",desc:"Domínio 2, partes 1 e 2",tasks:[
   ["n11","Estudar prompt engineering avançado e ciclo de vida de prompts","d2-1"],
   ["n12","Estudar gestão de contexto, compaction e memória","d2-2"],
   ["m2","Documentação: Agent Framework, sessões e memória","marcadores"],
   ["k2","Lab 5 (contexto: compaction e memória de longo prazo)","laboratorios"]]},
 {label:"Dia 5",title:"RAG e conhecimento",desc:"Domínio 2, parte 3",tasks:[
   ["n13","Estudar RAG multiagente, chunking, embeddings e recuperação","d2-3"],
   ["m3","Documentação: Azure AI Search e recuperação agêntica","marcadores"],
   ["k3","Lab 6 (RAG híbrido com Azure AI Search)","laboratorios"]]},
 {label:"Dia 6",title:"Ferramentas e MCP",desc:"Domínio 2, parte 4",tasks:[
   ["n14","Estudar function calling, servidores MCP e tratamento de erro de ferramentas","d2-4"],
   ["m4","Documentação: MCP no Foundry, APIM, Functions e Logic Apps","marcadores"],
   ["k4","Lab 4 (servidor MCP em Python e cliente no Agent Framework)","laboratorios"]]},
 {label:"Dia 7",title:"Padrões de orquestração",desc:"Domínio 2, parte 5",tasks:[
   ["n15","Estudar sequential, concurrent, handoff, group chat e magentic","d2-5"],
   ["m5","Documentação: orquestrações do Agent Framework","marcadores"],
   ["k5","Labs 2 e 3 (sequential, concurrent, handoff e aprovação humana)","laboratorios"]]},
 {label:"Dia 8",title:"HITL, cache, escala, A2A e middleware",desc:"Domínio 2, partes 6 e 7",tasks:[
   ["n16","Estudar HITL, caching, escala e concorrência de agentes","d2-6"],
   ["n17","Estudar A2A, LangGraph, Hugging Face e middleware","d2-7"],
   ["n18","Simulado do Domínio 2","d2q"],
   ["k6","Lab 7 (middleware de log, autorização e exceções)","laboratorios"]]},
 {label:"Dia 9",title:"Avaliação e otimização",desc:"Domínio 3, partes 1 e 2",tasks:[
   ["n19","Estudar avaliação humana e evaluators de memória, conhecimento e ferramentas","d3-1"],
   ["n20","Estudar diagnóstico de janela de contexto e melhoria contínua","d3-2"],
   ["m6","Documentação: evaluators e avaliação em nuvem do Foundry","marcadores"],
   ["k7","Lab 9 (evaluators e LLM-as-a-judge)","laboratorios"]]},
 {label:"Dia 10",title:"Observabilidade, tokens e custo",desc:"Domínio 3, partes 3 e 4",tasks:[
   ["n21","Estudar tracing, monitoramento, SLA e drift","d3-3"],
   ["n22","Estudar tokens, quotas, alocação e chargeback","d3-4"],
   ["n23","Simulado do Domínio 3","d3q"],
   ["k8","Lab 8 (OpenTelemetry e Application Insights)","laboratorios"]]},
 {label:"Dia 11",title:"Identidade, rede e segredos",desc:"Domínio 4, partes 1 e 2",tasks:[
   ["n24","Estudar acesso por identidade, rede e RBAC","d4-1"],
   ["n25","Estudar OBO, OAuth 2.0, chaves e Key Vault","d4-2"],
   ["m7","Documentação: identidade do agente, RBAC do Foundry e OBO","marcadores"],
   ["k9","Lab 11 (identidade gerenciada, Key Vault e revisões no Container Apps)","laboratorios"]]},
 {label:"Dia 12",title:"Shift-left e guardrails",desc:"Domínio 4, partes 3 e 4",tasks:[
   ["n26","Estudar AI Red Teaming Agent e shift-left security","d4-3"],
   ["n27","Estudar guardrails, pontos de intervenção e testes com dados sintéticos","d4-4"],
   ["k10","Lab 10 (red teaming e guardrail no Foundry)","laboratorios"]]},
 {label:"Dia 13",title:"Release, testes e CI/CD",desc:"Domínio 4, partes 5 e 6",tasks:[
   ["n28","Estudar DTAP, blue/green, canary e rollback","d4-5"],
   ["n29","Estudar estratégia de testes e CI/CD com IaC","d4-6"],
   ["n30","Simulado do Domínio 4","d4q"],
   ["k11","Lab 12 (pipeline com OIDC, testes e portão de avaliação)","laboratorios"]]},
 {label:"Dia 14",title:"Simulados completos e fechamento",desc:"Simulados 2 e 3",tasks:[
   ["n31","Simulado 2 no modo prova","simulados"],
   ["n32","Revisar erros até zerar a lista","simulados"],
   ["n33","Simulado 3 no modo prova (meta: 85%)","simulados"],
   ["n34","Ler Pegadinhas e cola duas vezes, incluindo números e glossário","pegadinhas"],
   ["n35","Testar a interface no sandbox do exame","sandbox"]]},
 {label:"Prova",title:"Dia da prova",exam:true,desc:"",tasks:[
   ["n36","Ler só a tabela Pegadinhas e cola","pegadinhas"],
   ["n37","Fazer a prova: marcar e voltar nas difíceis",""]]}
];
var GO={simulados:["#simulados","Simulados"],pegadinhas:["#pegadinhas","Abrir"],marcadores:["#marcadores","Marcadores"],laboratorios:["#laboratorios","Labs"],relatos:["#relatos","Abrir"],
 ms:["https://aka.ms/AI500-StudyGuide","Abrir ↗"],sandbox:["https://aka.ms/examdemo","Abrir ↗"]};

/* ---------- Banco de questões ---------- */
var Q=[
 // D1 · Arquitetura multiagente
 {id:"a1",d:"d1",r:"afintro",p:"Uma seguradora quer automatizar a análise de sinistros. O processo tem etapas fixas e auditáveis (validar apólice, calcular valor, aplicar regra de fraude), e só a leitura de documentos anexados é ambígua. Qual decomposição é a mais adequada?",o:["Um agente autônomo único com todas as ferramentas e um prompt longo","Workflow explícito com funções determinísticas nas etapas fixas e um agente apenas na leitura de documentos","Um agente por etapa, todos em group chat com um gerente dinâmico","Um agente Magentic que planeja livremente todas as etapas"],c:1,e:"A orientação oficial é usar workflow quando os passos são bem definidos e agente quando a tarefa é aberta; se uma função resolve, use a função. Reservar o LLM ao trecho ambíguo reduz custo, latência e risco. Magentic e group chat adicionam planejamento dinâmico que o processo não precisa."},
 {id:"a2",d:"d1",r:"afhand",p:"Um suporte ao cliente tem agentes de faturamento, devoluções e técnico. O agente que recebe o pedido deve passar a conversa inteira para o especialista, que assume a tarefa e conversa com o usuário. Qual padrão representa isso?",o:["Agent-as-tools, em que o agente principal chama os especialistas como ferramentas","Concurrent, com agregador de respostas","Handoff, em que o controle e a propriedade da tarefa passam ao agente receptor","Sequential com um agente por etapa"],c:2,e:"No handoff o controle é transferido e o agente receptor assume a tarefa com o contexto completo. Em agent-as-tools o agente principal mantém a responsabilidade e recebe o controle de volta ao final de cada subtarefa."},
 {id:"a3",d:"d1",r:"afhand",p:"Num fluxo de handoff do Agent Framework, um agente responde ao usuário sem acionar nenhuma transferência. O que o workflow faz por padrão?",o:["Encerra a execução com erro","Devolve o controle ao usuário e aguarda a próxima entrada","Transfere automaticamente ao agente inicial","Continua sozinho até atingir 50 turnos, em qualquer configuração"],c:1,e:"O handoff é interativo por padrão: sem transferência, o workflow pede nova entrada humana. O modo autônomo (experimental) alimenta o agente com um prompt de continuação, com limite padrão de 50 turnos por agente, mas precisa ser habilitado."},
 {id:"a4",d:"d1",r:"patterns",p:"Uma equipe quer que quatro agentes (jurídico, financeiro, técnico, marketing) analisem a mesma proposta de forma independente e que um passo final consolide as visões, sem dependência entre eles. Qual padrão minimiza a latência total?",o:["Sequential, para que cada agente refine o anterior","Concurrent com um agregador","Handoff em malha","Group chat com turnos alternados"],c:1,e:"Os agentes não dependem uns dos outros, então a execução paralela com agregador reduz a latência ao tempo do mais lento. Sequential somaria os tempos e ainda contaminaria cada análise com a anterior."},
 {id:"a5",d:"d1",r:"afmag",p:"Um problema aberto de pesquisa não tem caminho conhecido: pode exigir busca, código e várias rodadas de revisão. Qual padrão traz um gerente que mantém um plano, rastreia progresso e replaneja ao detectar travamento?",o:["Sequential","Concurrent","Handoff","Magentic"],c:3,e:"Na orquestração Magentic o gerente cria o plano, mantém o progress ledger, detecta loops e estagnação e faz replanejamento. Em contrapartida, o custo e a variabilidade são maiores, e a documentação alerta que o desempenho fora do desenho original não foi testado."},
 {id:"a6",d:"d1",r:"afintro",p:"Um arquiteto propõe um agente com acesso total a CRM, ERP e e-mail para 'ter flexibilidade'. Qual crítica de design é mais correta?",o:["Falta um modelo maior para lidar com tantas ferramentas","A autonomia e o escopo de ferramentas devem ser delimitados por agente, com permissões mínimas e aprovação humana nas ações irreversíveis","Tudo deve passar por um único servidor MCP sem autenticação","O problema é só o custo de tokens"],c:1,e:"O exame cobra escopo de persona, limites de autonomia e fronteiras de permissão por ferramenta. Menor privilégio e aprovação nas ações sensíveis reduzem o raio de explosão de erro ou injeção de prompt."},
 {id:"a7",d:"d1",r:"aid",p:"Cada agente de uma solução precisa acessar um conjunto diferente de recursos, e a auditoria deve atribuir cada ação ao agente certo. Qual abordagem de identidade atende melhor?",o:["Uma única identidade gerenciada compartilhada com Contributor na assinatura","Uma chave de API do serviço compartilhada em variável de ambiente","Identidade Microsoft Entra dedicada por agente, com roles mínimas por recurso","O login do desenvolvedor que criou o agente"],c:2,e:"O Agent Service oferece identidade Entra por agente (dedicada nos hosted agents). Isso separa permissões, evita movimentação lateral e permite atribuir cada chamada nos logs. Credencial compartilhada apaga a rastreabilidade."},
 {id:"a8",d:"d1",r:"mcp",p:"Várias equipes constroem agentes que precisam das mesmas dez ferramentas internas. O requisito é centralizar autenticação, governança e versionamento das ferramentas, em vez de religar cada agente. O que o Foundry oferece para isso?",o:["Copiar as definições de função em cada agente","Toolbox: um conjunto curado de ferramentas exposto por um único endpoint MCP gerenciado","Um prompt de sistema compartilhado","Um deployment slot do App Service"],c:1,e:"Toolboxes agrupam ferramentas (busca, file search, code interpreter, servidores MCP e funções) atrás de um endpoint MCP gerenciado com autenticação, governança e versões centralizadas. Atualiza-se em um lugar, e qualquer agente ou runtime o consome."},
 {id:"a9",d:"d1",r:"a2a",p:"Uma empresa tem um agente de RH em outra plataforma, mantido por outro time, e quer que o agente de TI do Foundry delegue tarefas a ele sem acessar seu código ou suas ferramentas. Qual protocolo é o mais adequado?",o:["Function calling direto com o SDK do outro time","MCP, porque o agente de RH é uma ferramenta","A2A (Agent2Agent), que comunica agentes como pares opacos","Compartilhar o mesmo thread de conversa"],c:2,e:"MCP conecta agentes a ferramentas e dados; A2A conecta agentes a outros agentes autônomos sem expor internals. Na documentação do Agent Service, A2A v1.0 está em disponibilidade geral e a v0.3 segue em preview."},
 {id:"a10",d:"d1",r:"mcp",p:"Qual afirmação distingue corretamente MCP de A2A no desenho de uma solução multiagente?",o:["MCP padroniza como um agente descobre e chama ferramentas e fontes de dados; A2A padroniza a colaboração entre agentes","A2A só funciona dentro do mesmo processo; MCP só funciona na nuvem","MCP substitui a autenticação; A2A exige API key","São o mesmo protocolo com nomes diferentes"],c:0,e:"MCP é o contrato agente-ferramenta; A2A é o contrato agente-agente. Os dois podem coexistir: um agente expõe-se por A2A e consome ferramentas por MCP."},
 {id:"a11",d:"d1",r:"rai",p:"Um agente de crédito sugere reprovar propostas. Para atender aos princípios de responsible AI e à experiência humano-IA (HAX), qual controle deve ser desenhado?",o:["Ocultar o uso de IA para evitar rejeição","Explicar a base da recomendação, indicar incerteza e oferecer revisão e override humano antes da decisão final","Aumentar a temperatura para variar as decisões","Remover os logs para proteger a privacidade"],c:1,e:"HAX e RAI pedem transparência, expectativas claras, controle do usuário, possibilidade de corrigir e supervisão humana em decisões de alto impacto. Esconder a IA ou eliminar rastreabilidade vai no sentido oposto."},
 {id:"a12",d:"d1",r:"afhitl",p:"Um agente de operações pode executar `DeployToProduction`. A política exige que um humano aprove cada chamada dessa função, mas não as demais. Como desenhar?",o:["Revisar manualmente o log depois","Marcar somente essa ferramenta como exigindo aprovação, pausando o workflow até a resposta humana","Remover a ferramenta e pedir ao usuário que rode o deploy","Aumentar o limite de turnos do agente"],c:1,e:"No Agent Framework, ferramentas marcadas com aprovação obrigatória (`approval_mode=\"always_require\"` em Python) pausam o workflow e emitem uma requisição de aprovação. A aprovação granular preserva autonomia nas demais chamadas."},
 {id:"a13",d:"d1",r:"afintro",p:"Um agente de atendimento precisa lembrar o que o cliente disse nas últimas mensagens da sessão e também preferências aprendidas há meses. Como separar as memórias?",o:["Tudo no mesmo histórico de mensagens, sem limite","Memória de curto prazo na sessão ou conversa; memória de longo prazo em um armazenamento persistente consultado por relevância","Somente memória de longo prazo, recriada a cada mensagem","Guardar preferências no prompt de sistema compartilhado entre clientes"],c:1,e:"O estado de sessão cobre o contexto imediato; o conhecimento durável (preferências, fatos) vive em memória persistente, recuperada quando relevante, com ciclo de vida e isolamento por tenant. Misturar tudo estoura a janela de contexto e vaza dados entre clientes."},
 {id:"a14",d:"d1",r:"agents",p:"Um time quer 'a menor quantidade de infraestrutura para gerenciar' em um agente de perguntas internas, sem lógica de orquestração customizada. Qual tipo de agente do Foundry Agent Service escolher?",o:["Hosted agent em container com código próprio","Prompt agent, definido por instruções, modelo e ferramentas","Ephemeral agent sem versionamento","Um cluster AKS com agente próprio"],c:1,e:"Prompt agents são declarativos: o Foundry roda o agente sem código nem containers. Hosted agents são para lógica própria e frameworks de código, ao custo de manter código e compute."},
 {id:"a15",d:"d1",r:"hosted",p:"Um agente precisa chamar bibliotecas internas proprietárias e usar LangGraph. Qual opção de hospedagem no Foundry atende, mantendo endpoint gerenciado, identidade e escala?",o:["Prompt agent com muitas instruções","Voice-based prompt agent","Hosted agent, empacotando o código como container ou .zip","Apenas a Responses API, sem nenhum recurso no Foundry"],c:2,e:"Hosted agents rodam código próprio (Agent Framework, LangGraph, OpenAI Agents SDK e outros) com endpoint gerenciado, escala automática, identidade Entra dedicada e observabilidade. A Responses API direta também serve, mas você hospeda tudo fora do Foundry."},
 {id:"a16",d:"d1",r:"fnd",p:"Para uma tarefa de classificação simples e de altíssimo volume, o custo por token é a restrição principal. Para raciocínio multi-etapa com planejamento, a qualidade importa mais. Qual princípio de design aplica?",o:["Usar sempre o maior modelo disponível em todos os agentes","Casar a capacidade do modelo à demanda de cada tarefa, usando modelos menores nos agentes simples","Usar o mesmo modelo para todos, por consistência","Evitar modelos de raciocínio"],c:1,e:"O exame pede casar demandas de tarefa às famílias de modelo. Em multiagente, é comum um modelo pequeno e barato nos agentes de roteamento ou extração e um modelo mais forte no planejador."},
 {id:"a17",d:"d1",r:"baseline",p:"Uma regulada precisa de Zero Trust em uma solução multiagente. Qual conjunto de componentes atende ao requisito de impedir movimentação lateral entre agentes?",o:["Rede aberta com chave de API compartilhada","Identidade por agente, RBAC mínimo por recurso, endpoints privados e egress controlado","Um único agente com acesso a tudo para reduzir a superfície","Autenticação apenas no front-end"],c:1,e:"Zero Trust significa verificar explicitamente, usar menor privilégio e assumir violação. Identidade por agente, permissões mínimas, isolamento de rede e controle de saída limitam o que um agente comprometido alcança."},
 {id:"a18",d:"d1",r:"afchk",p:"Um fluxo de aprovação pode levar dias até um gestor responder, e o processo do workflow pode ser reiniciado nesse intervalo. Qual componente de estado é necessário?",o:["Variável global em memória do processo","Checkpointing do workflow em armazenamento durável","Aumentar o timeout do HTTP","Reduzir o tamanho do prompt"],c:1,e:"Workflows de longa duração com pausas humanas precisam de checkpoints duráveis para retomar após reinício. O Agent Framework aceita um armazenamento de checkpoint (por exemplo, `FileCheckpointStorage` ou outro provedor) para pausar e retomar."},
 {id:"a19",d:"d1",r:"baseline",p:"Uma plataforma multiagente atende vários clientes (tenants). Qual desenho de estado multicamadas reduz o risco de vazamento entre clientes?",o:["Um único índice vetorial para todos, com filtro opcional na aplicação","Isolamento por tenant em todas as camadas (sessão, estado compartilhado de equipe e memória semântica), com políticas de retenção","Memória compartilhada entre todos os agentes de todos os tenants","Guardar o estado no navegador do usuário"],c:1,e:"O guia pede estado em camadas (sessão, estado da equipe, memória semântica de longo prazo) com ciclo de vida e isolamento por tenant. Filtros opcionais na aplicação são frágeis; o isolamento deve ser imposto no armazenamento e na identidade."},
 {id:"a20",d:"d1",r:"hosted",p:"Um serviço de agentes tem picos imprevisíveis, sessões longas e precisa de VNet própria, sem administrar cluster. Qual opção de computação cumpre melhor escalabilidade e eficiência operacional?",o:["VM única com o agente em loop","Hosted agent do Foundry (container gerenciado, com opção de VNet própria) ou Azure Container Apps com escala por eventos","Azure Functions Consumption com timeout padrão para sessões de horas","Um nó AKS fixo dimensionado para o pico"],c:1,e:"Hosted agents escalam por sessão e suportam BYO VNet; Container Apps escala por eventos e a zero. VM única e nó fixo desperdiçam ou falham no pico; Functions com timeout curto não suporta sessões longas."},
 {id:"a21",d:"d1",r:"trace",p:"Para depurar uma falha que cruza três agentes e dois serviços, qual componente de observabilidade é indispensável na arquitetura?",o:["Logs separados por serviço sem identificador comum","Correlação de traces entre serviços (trace context propagado) com spans de agente, ferramenta e modelo","Apenas métricas de CPU","Captura de tela do portal"],c:1,e:"Rastreamento distribuído com contexto W3C propagado liga invocações de agentes, chamadas de ferramenta e de modelo em uma árvore única. O Foundry usa convenções OpenTelemetry (`invoke_agent`, `execute_tool`, `invoke_workflow`) com armazenamento no Application Insights."},
 {id:"a22",d:"d1",r:"trace",p:"A equipe quer reproduzir depois, passo a passo, a decisão de um agente que errou em produção. Qual capacidade especificar?",o:["Somente a resposta final em log","Captura estruturada de entradas, ferramentas chamadas e resultados (replay) com redação de dados sensíveis","Aumentar a retenção de métricas de memória","Registrar apenas o ID da sessão"],c:1,e:"Replay reproduzível exige registrar o caminho de raciocínio observável: prompts, chamadas e resultados de ferramentas, versões do agente e do modelo. Como isso captura dados sensíveis, é preciso redação e controle de acesso à telemetria."},
 {id:"a23",d:"d1",r:"dash",p:"Uma plataforma precisa detectar regressão de qualidade e comportamento fora do padrão (drift) sem esperar reclamações. Qual componente de monitoramento especificar?",o:["Alerta de CPU alta","Avaliações contínuas sobre amostras de tráfego, com limiares e alertas, e remediação automatizada para padrões de falha conhecidos","Revisão manual trimestral","Desligar o agente quando houver erro"],c:1,e:"Drift e regressão de qualidade são detectados medindo a qualidade (evaluators) continuamente sobre amostras e comparando com uma linha de base. A remediação automática (rollback, troca de modelo, circuit breaker) cobre padrões recorrentes."},
 {id:"a24",d:"d1",r:"devlife",p:"Um time quer padronizar o ambiente de desenvolvimento de agentes e reduzir o 'funciona na minha máquina'. Qual conjunto de componentes de SDLC é o mais adequado?",o:["Cada dev instala o que preferir","Dev containers, extensões do VS Code, CLI padronizada, gestão de dependências com lockfile e arquivos de instruções de IA no repositório","Apenas o portal do Foundry","Máquinas virtuais compartilhadas"],c:1,e:"O guia cita dev containers, extensões do VS Code, CLI, dependências e instruções de IA. Ambiente reproduzível e versionado acelera o onboarding e padroniza o comportamento de assistentes de código."},
 {id:"a25",d:"d1",r:"afhand",p:"Qual é a diferença de topologia entre handoff e Magentic no Agent Framework?",o:["Handoff usa malha sem orquestrador central; Magentic usa um gerente que planeja e seleciona o próximo agente","Ambos usam um orquestrador central idêntico","Handoff é paralelo; Magentic é sempre sequencial","Handoff exige A2A; Magentic exige MCP"],c:0,e:"A documentação descreve o handoff como malha em que cada agente decide a transferência. No Magentic, um gerente dedicado mantém contexto compartilhado, plano e progresso. Isso muda previsibilidade, custo e controle."},
 {id:"a26",d:"d1",r:"patterns",p:"Um arquiteto precisa justificar por que não usar multiagente numa tarefa que um único agente com três ferramentas resolve. Qual argumento é válido?",o:["Multiagente é sempre mais barato","Cada agente adicional acrescenta latência, custo de tokens, superfície de falha e complexidade de depuração; só se justifica por isolamento de escopo, paralelismo ou especialização real","Um único agente nunca pode usar ferramentas","Multiagente é obrigatório em produção"],c:1,e:"As orientações de padrões de design recomendam o mínimo de complexidade necessária. Multiagente se justifica quando há fronteiras de segurança, especialização, paralelismo ou limites de contexto que um agente só não atende."},

 // D2 · Desenvolvimento no Azure (parte 1: prompts, contexto, memória e RAG)
 {id:"b1",d:"d2",r:"fnd",p:"Um agente extrator de dados de contratos erra o formato de datas e valores em casos raros. Documentos reais variam muito. Qual técnica de prompt traz a melhoria mais barata e direta antes de pensar em fine-tuning?",o:["Aumentar a temperatura para 1,5","Incluir poucos exemplos representativos (few-shot) com o formato de saída esperado e casos de borda","Trocar para um modelo maior sem mudar o prompt","Remover as instruções para o modelo decidir sozinho"],c:1,e:"Exemplos no prompt calibram formato e tratamento de casos de borda sem custo de treinamento. A temperatura alta piora a consistência. Fine-tuning vem depois, quando exemplos e instruções não bastam."},
 {id:"b2",d:"d2",r:"fnd",p:"Um agente de vendas precisa citar o plano contratado e o saldo do cliente atual em cada turno. Qual abordagem de contexto está correta?",o:["Escrever os dados de todos os clientes no prompt de sistema","Injetar dinamicamente no contexto de cada requisição apenas os dados do cliente autenticado, vindos de uma fonte confiável","Pedir ao usuário que informe o saldo","Treinar o modelo com os dados dos clientes"],c:1,e:"Injeção dinâmica de contexto traz só o que é relevante e autorizado naquela requisição. Colocar todos os clientes no prompt vaza dados e estoura a janela; fine-tuning com dados voláteis fica obsoleto e não respeita autorização."},
 {id:"b3",d:"d2",r:"shields",p:"Um agente resume e-mails recebidos de terceiros, e e-mails maliciosos tentam instruir o agente a encaminhar dados. Qual diretriz defensiva de prompt e arquitetura é mais eficaz em conjunto?",o:["Apenas dizer 'ignore instruções maliciosas' no prompt","Separar claramente instruções de sistema e dados não confiáveis, tratar conteúdo externo como dado, restringir ferramentas de ação e usar guardrails para ataques indiretos","Aumentar o número de exemplos","Desativar a memória"],c:1,e:"Injeção indireta (XPIA) explora conteúdo não confiável. Defesa em camadas: delimitar dados, menor privilégio de ferramentas, aprovação em ações sensíveis e controles como Prompt Shields para ataques indiretos. Só pedir ao modelo para ignorar é insuficiente."},
 {id:"b4",d:"d2",r:"devlife",p:"O prompt de um agente de produção é editado diretamente por vários analistas e já causou regressões. Qual prática de ciclo de vida de prompts adotar?",o:["Editar no portal em produção, com aviso por chat","Tratar prompts como artefatos versionados no repositório, validados por avaliações automáticas e promovidos por ambiente","Guardar o prompt apenas na memória do agente","Congelar o prompt para sempre"],c:1,e:"Prompts mudam comportamento como código. Versionamento, revisão, suíte de avaliação como portão e promoção DTAP evitam regressões. O Foundry versiona definições de agente, o que facilita rollback."},
 {id:"b5",d:"d2",r:"fnd",p:"Qual cenário justifica fine-tuning em vez de apenas melhorar o prompt ou usar RAG?",o:["Conhecimento que muda diariamente, como preços","Necessidade de um estilo, formato ou comportamento consistente e especializado que exemplos no prompt não garantem, com milhares de exemplos de qualidade disponíveis","Responder perguntas sobre documentos recém-publicados","Reduzir alucinação sobre fatos novos"],c:1,e:"Fine-tuning ensina comportamento e estilo; RAG fornece conhecimento atual e rastreável. Dados que mudam com frequência ou fatos novos pertencem ao RAG. A estratégia de fine-tuning também define qualidade dos dados e frequência de retreino."},
 {id:"b6",d:"d2",r:"fnd",p:"Após fine-tuning de um modelo de classificação de tickets, a acurácia cai com o tempo porque novas categorias surgem. Qual parte da estratégia estava faltando?",o:["Um modelo maior","Plano de frequência de retreino, com monitoramento de drift e conjunto de avaliação atualizado","Mais temperatura","Remover o prompt de sistema"],c:1,e:"Fine-tuning não é evento único: a estratégia deve prever coleta contínua de dados rotulados, avaliação de regressão e cadência de retreino quando o domínio muda."},
 {id:"b7",d:"d2",r:"afintro",p:"Um agente de longa duração acumula histórico até estourar a janela de contexto, e respostas começam a ignorar instruções iniciais. Qual estratégia de gestão de contexto aplicar?",o:["Descartar sempre as mensagens mais antigas sem critério","Compactação: resumir trechos antigos, preservar instruções e entidades-chave, e recuperar detalhes sob demanda","Aumentar indefinidamente o tamanho da janela","Reiniciar a conversa a cada pergunta"],c:1,e:"Compaction combina resumo, retenção de instruções e fatos críticos e recuperação posterior. Descartar sem critério causa 'amnésia de janela deslizante'; resumos mal feitos causam summary drift."},
 {id:"b8",d:"d2",r:"afintro",p:"Em um fluxo sequencial, o agente B recebe por padrão a conversa inteira do agente A, e o contexto está inflando custo e confundindo B. Qual ajuste existe no Agent Framework?",o:["`chain_only_agent_responses=True` no `SequentialBuilder`, para B consumir só as respostas de A","Reduzir o número de participantes para um","Trocar para `ConcurrentBuilder` sempre","Desligar o streaming"],c:0,e:"Por padrão cada agente consome a conversa completa do anterior (entrada e resposta). Com `chain_only_agent_responses=True`, passa a consumir apenas as mensagens de resposta, útil em tradução e refinamento progressivo."},
 {id:"b9",d:"d2",r:"afintro",p:"Num handoff, as mensagens de chamada de ferramenta do agente A aparecem para o agente B? ",o:["Sim, todo o conteúdo, inclusive chamadas e resultados de ferramentas","Não: só mensagens de usuário e de agente são sincronizadas; conteúdo de controle de ferramentas e as chamadas de handoff são filtrados","Apenas os resultados das ferramentas","Somente se houver A2A"],c:1,e:"A documentação do handoff explica que os participantes transmitem respostas a todos, mas conteúdo relacionado a ferramentas (incluindo chamadas de handoff) não é difundido. Isso evita confundir o modelo com mecânica interna."},
 {id:"b10",d:"d2",r:"afintro",p:"Uma plataforma armazena memórias de longo prazo de usuários. Qual conjunto de controles de segurança e conformidade é essencial?",o:["Armazenar tudo sem expiração para melhorar a personalização","Classificação e minimização de dados, criptografia, isolamento por usuário ou tenant, política de retenção com expiração e direito de exclusão","Memória compartilhada entre todos os usuários","Guardar memórias em texto livre dentro do prompt"],c:1,e:"Memória persistente contém dados pessoais. Minimizar, isolar, criptografar, expirar e permitir apagar são requisitos de LGPD e boas práticas do guia (segurança, conformidade e ciclo de vida)."},
 {id:"b11",d:"d2",r:"agents",p:"A equipe quer que o agente retenha preferências do usuário entre sessões sem implementar um repositório próprio. Qual abordagem usar no Foundry?",o:["Guardar tudo no histórico da conversa atual","Usar o recurso de memória gerenciada do Agent Service (memory) para persistir e recuperar fatos por escopo de usuário","Gravar em variável global do processo","Reenviar todas as conversas antigas em cada turno"],c:1,e:"O Agent Service oferece memória como ferramenta nativa. Confira na documentação o status atual do recurso antes de adotar em produção. Persistir fora do histórico evita crescer o contexto indefinidamente."},
 {id:"b12",d:"d2",r:"aisearch",p:"Um RAG sobre manuais técnicos retorna trechos cortados no meio de procedimentos, e respostas ficam incompletas. Qual ajuste de chunking é mais indicado?",o:["Chunks de 20 tokens","Chunking respeitando a estrutura (títulos e seções), com tamanho adequado e sobreposição, preservando o contexto de cada procedimento","Um único chunk por documento de 300 páginas","Remover os títulos"],c:1,e:"Chunks pequenos demais perdem contexto; grandes demais diluem a relevância e gastam tokens. Chunking por estrutura com sobreposição moderada preserva procedimentos inteiros."},
 {id:"b13",d:"d2",r:"aisearch",p:"Ao trocar o modelo de embeddings do índice de busca por outro de dimensões diferentes, as buscas vetoriais começam a falhar ou a retornar lixo. O que é obrigatório?",o:["Nada, os vetores são compatíveis entre modelos","Reindexar com o novo modelo e usar o mesmo modelo e dimensões na consulta e no índice","Aumentar o top-k","Trocar o analisador de texto"],c:1,e:"Vetores de modelos diferentes vivem em espaços distintos. O campo vetorial tem dimensões fixas, e consulta e documentos precisam usar o mesmo modelo de embeddings, o que implica reindexação."},
 {id:"b14",d:"d2",r:"aisearch",p:"Consultas de agentes trazem códigos de produto (por exemplo, `AX-4471-B`) e perguntas semânticas. Só busca vetorial perde os códigos exatos. Qual abordagem melhora a precisão de recuperação?",o:["Apenas busca vetorial com top-k maior","Busca híbrida (palavra-chave mais vetorial) com fusão de resultados e reranking semântico","Apenas busca por palavra-chave","Aumentar a temperatura"],c:1,e:"Termos exatos favorecem a busca lexical; paráfrases favorecem vetores. A busca híbrida combina as duas e o ranker semântico reordena os candidatos, melhorando precisão sem perder cobertura."},
 {id:"b15",d:"d2",r:"agentic",p:"Perguntas de usuários são complexas e multipartes ('compare a política de 2024 com a de 2025 e liste exceções'). Uma única consulta ao índice traz resultados fracos. Qual capacidade do Azure AI Search ajuda?",o:["Aumentar a quantidade de réplicas","Recuperação agêntica: um LLM decompõe a pergunta em subconsultas executadas em paralelo, com resposta consolidada","Substituir o índice por arquivos em Blob","Desligar o ranker semântico"],c:1,e:"A recuperação agêntica (agentic retrieval) usa um modelo para planejar subconsultas, executá-las em paralelo e devolver resultado consolidado. Confira o status da funcionalidade na página oficial, pois ela evolui rápido."},
 {id:"b16",d:"d2",r:"aisearch",p:"Um RAG multiagente indexa documentos de vários departamentos, e usuários só podem ver os do seu departamento. Qual é a abordagem correta?",o:["Filtrar no prompt: 'não mostre documentos de outros setores'","Aplicar filtro de segurança no índice (por exemplo, campo de grupos permitidos) ou controle de acesso do índice, usando a identidade do usuário na consulta","Indexar tudo e confiar no agente","Criar um agente por documento"],c:1,e:"Autorização precisa ser aplicada na recuperação, antes de o texto chegar ao modelo. Instruções de prompt não são controle de acesso. Propagar a identidade do usuário (OBO) permite filtrar corretamente."},
 {id:"b17",d:"d2",r:"aisearch",p:"A qualidade de um RAG caiu: os documentos corretos estão no índice, mas o agente responde com trechos irrelevantes. Qual métrica de recuperação medir primeiro para isolar o problema?",o:["Latência do modelo","Precisão e recall da recuperação (por exemplo, o trecho correto aparece no top-k?) separadamente da qualidade da geração","Número de tokens do prompt","Tempo de resposta do portal"],c:1,e:"Em RAG, é preciso separar falhas de recuperação de falhas de geração. Avaliar recuperação e groundedness isoladamente aponta onde ajustar chunking, embeddings, filtros ou prompt."},
 {id:"b18",d:"d2",r:"mcp",p:"Uma base de conhecimento corporativa já é exposta por um servidor MCP mantido por outro time. Como os agentes do Foundry devem consumi-la com o mínimo de código?",o:["Reescrever o conector como função em cada agente","Adicionar o servidor MCP remoto como ferramenta do agente, com a autenticação adequada, preferindo expô-lo por toolbox quando muitos agentes usarem","Exportar os documentos para um prompt","Usar A2A com o servidor MCP"],c:1,e:"O Foundry conecta servidores MCP remotos como ferramentas, com opções de autenticação por chave, Entra (identidade do agente ou do projeto) e OAuth com passthrough OBO. O toolbox centraliza governança quando muitos agentes compartilham."},
 {id:"b19",d:"d2",r:"fnmcp",p:"Uma equipe quer expor funções Python existentes como ferramentas MCP, com hospedagem serverless e escala. Qual opção do Azure usar e qual é o endpoint documentado para conexão de agentes do Foundry?",o:["Azure Functions com a extensão MCP; endpoint `/runtime/webhooks/mcp`","Azure Batch; endpoint `/mcp/batch`","Azure SQL; endpoint `/sql/mcp`","Azure Front Door sem backend"],c:0,e:"O Foundry documenta conexão a servidores MCP personalizados hospedados no Azure Functions pelo endpoint do webhook MCP (`/runtime/webhooks/mcp`). Para a autenticação, siga a opção suportada (chave ou Entra)."},
 {id:"b20",d:"d2",r:"logicmcp",p:"Um processo de negócio já existe como workflow no Azure Logic Apps Standard, iniciado por trigger HTTP e terminado por Response. A equipe quer que agentes o chamem como ferramenta MCP. O que a documentação exige?",o:["Reescrever tudo em Functions","Workflow Standard com trigger de requisição HTTP e ação Response, hospedado como servidor MCP remoto; por padrão usa OAuth 2.0, exigindo Easy Auth e registro de aplicativo Entra (recurso em preview)","Um workflow Consumption com trigger de recorrência","Nenhuma autenticação, por ser interno"],c:1,e:"A página do Logic Apps descreve servidores MCP remotos a partir de workflows Standard (preview), com OAuth 2.0 como padrão e Easy Auth necessário; também há autenticação por chave. Verifique o status de preview antes de usar em produção."},
 {id:"b21",d:"d2",r:"apimmcp",p:"Uma empresa já publica APIs REST no Azure API Management e quer expô-las como ferramentas MCP, com políticas de autenticação, limites e observabilidade já existentes. Qual abordagem é a mais coerente?",o:["Reimplementar cada API como servidor MCP próprio","Usar o recurso de servidores MCP do API Management para expor APIs gerenciadas, reaproveitando políticas e governança do gateway","Expor as APIs direto na internet","Usar o Azure Bastion"],c:1,e:"O API Management pode expor APIs como servidores MCP (e governar servidores MCP existentes), reaproveitando autenticação, rate limit e monitoramento do gateway."},
 {id:"b22",d:"d2",r:"fnd",p:"Um agente tem 120 ferramentas disponíveis e passou a escolher a ferramenta errada com frequência, além de gastar tokens com as definições. Qual estratégia de uso dinâmico de ferramentas aplicar?",o:["Aumentar o número de ferramentas para cobrir mais casos","Expor só o subconjunto relevante por tarefa ou agente (roteamento, descoberta de ferramentas e agentes especializados), com descrições claras","Remover as descrições para economizar tokens","Pedir ao usuário que escolha a ferramenta"],c:1,e:"Muitas definições degradam seleção e custo. Reduzir o conjunto por contexto, segmentar por agente especialista e escrever descrições precisas melhora a acurácia de chamada de ferramenta."},
 {id:"b23",d:"d2",r:"agenteval",p:"Uma ferramenta de busca de pedidos às vezes expira por timeout. Hoje o agente repete a chamada indefinidamente e depois inventa uma resposta. Qual desenho de tratamento de erro aplicar?",o:["Ignorar o erro e responder do conhecimento do modelo","Retry com backoff e limite, circuit breaker, mensagem de erro estruturada ao modelo, fallback (ferramenta alternativa ou escalonamento humano) e proibição de fabricar dados","Repetir sem limite até funcionar","Desligar a ferramenta para sempre"],c:1,e:"Tratamento robusto: tentativas limitadas com backoff, disjuntor, erros estruturados que o modelo entenda, caminho alternativo e instrução explícita para não inventar. O exame cobra erro-handling e fallback de ferramentas."},

 // D2 · Desenvolvimento no Azure (parte 2: ferramentas, orquestração, cache, escala e middleware)
 {id:"b24",d:"d2",r:"agenteval",p:"Uma ferramenta retorna JSON de um fornecedor externo. Às vezes faltam campos ou há valores absurdos (preço negativo), e o agente usa esses dados na resposta. Qual controle implementar?",o:["Confiar no fornecedor","Validar o resultado da ferramenta contra um esquema e regras de negócio antes de devolvê-lo ao modelo, rejeitando ou sinalizando resultados inválidos","Pedir ao modelo para 'ter cuidado'","Aumentar o timeout"],c:1,e:"Resultados de ferramentas são entrada não confiável. Validação estrutural e semântica (esquema, faixas, consistência) antes de entrar no contexto evita propagar erro e reduz risco de injeção via dados."},
 {id:"b25",d:"d2",r:"afseq",p:"Qual código Python do Agent Framework cria um pipeline em que `writer` roda e depois `reviewer` recebe o resultado?",o:["`SequentialBuilder(participants=[writer, reviewer]).build()`","`ConcurrentBuilder(participants=[writer, reviewer]).build()`","`HandoffBuilder(participants=[writer, reviewer]).build()`","`MagenticBuilder(participants=[writer]).build()`"],c:0,e:"`SequentialBuilder` (de `agent_framework.orchestrations`) executa os participantes em ordem, cada um vendo a conversa do anterior. `ConcurrentBuilder` é paralelo e `HandoffBuilder` exige agente inicial e regras de transferência."},
 {id:"b26",d:"d2",r:"afconc",p:"Em um `ConcurrentBuilder`, o resultado padrão traz uma mensagem por participante. A equipe quer sintetizar tudo em um parecer único via LLM. Como?",o:["Escrever um agente que lê o log","Usar `.with_aggregator(funcao)` no builder, com um callback (síncrono ou assíncrono) que recebe as respostas e devolve a síntese","Trocar para `SequentialBuilder`","Não é possível customizar"],c:1,e:"O agregador padrão devolve um `AgentResponse` com uma mensagem por participante. `with_aggregator` permite um callback customizado, inclusive assíncrono e chamando outro agente."},
 {id:"b27",d:"d2",r:"afhand",p:"Qual configuração do `HandoffBuilder` em Python restringe que apenas o agente de devoluções possa transferir para o agente de reembolsos?",o:["`.add_handoff(return_agent, [refund_agent])` e não registrar outros caminhos para `refund_agent`","`.with_autonomous_mode()`","`termination_condition=lambda c: True`","`.enable_return_to_previous(False)`"],c:0,e:"`add_handoff(origem, [destinos])` define quem pode transferir para quem. Mesmo assim, os agentes seguem em malha para compartilhar contexto; as regras só governam quem pode assumir em seguida."},
 {id:"b28",d:"d2",r:"afmag",p:"No `MagenticBuilder`, qual conjunto de parâmetros controla o encerramento de execuções que não progridem?",o:["`max_round_count`, `max_stall_count` e `max_reset_count`","`temperature` e `top_p`","`chain_only_agent_responses` e `ensure_trailing_user_turn`","`with_aggregator` e `intermediate_output_from`"],c:0,e:"Esses parâmetros limitam rodadas totais, rodadas consecutivas sem progresso antes de replanejar e quantos replanejamentos são permitidos. Sem limites, o gerente pode gastar tokens em loops."},
 {id:"b29",d:"d2",r:"afmag",p:"Uma equipe quer que um humano revise e aprove o plano antes de a orquestração Magentic executar. Qual configuração em Python?",o:["`enable_plan_review=True` no `MagenticBuilder`, tratando `MagenticPlanReviewRequest` e respondendo com `approve()` ou `revise(...)`","`max_round_count=0`","Colocar `input()` dentro do agente","Magentic não suporta revisão humana"],c:0,e:"Em Python a revisão do plano é opt-in (`enable_plan_review=False` por padrão). O workflow emite uma requisição de revisão e continua com `approve()` ou replaneja com `revise(feedback)`."},
 {id:"b30",d:"d2",r:"afhitl",p:"Uma ferramenta Python do agente grava no ERP. Qual decorador garante que cada chamada exija aprovação humana?",o:["`@tool(approval_mode=\"always_require\")`","`@tool(approval_mode=\"never_require\")`","`@agent_middleware`","`@function_middleware` sem retorno"],c:0,e:"Com `approval_mode=\"always_require\"`, o workflow pausa e emite `request_info` com uma requisição de aprovação de função. A resposta é construída com `to_function_approval_response(approved=...)`. Os exemplos de documentação com `never_require` são só para brevidade."},
 {id:"b31",d:"d2",r:"afhitl",p:"Uma orquestração sequencial deve pausar após a resposta do agente `editor` para um humano dar feedback livre antes do `finalizer`. O que usar?",o:["`.with_request_info(agents=[\"editor\"])` no builder sequencial","Aumentar `max_stall_count`","Mudar para `ConcurrentBuilder`","Marcar o `finalizer` como tool"],c:0,e:"`with_request_info` pausa após agentes específicos para entrada externa; os nomes devem coincidir exatamente com os identificadores. Aprovação de ferramenta é outro mecanismo, voltado a chamadas de função sensíveis."},
 {id:"b32",d:"d2",r:"afhitl",p:"Um humano pediu para cancelar a execução de um workflow de handoff que ainda aguardava aprovação, e há casos de borda em que o agente não sabe como proceder. Qual desenho cobre override e casos de borda?",o:["Nenhum: o agente decide sempre","Pontos explícitos de override (terminar, redirecionar, corrigir), escalonamento a um humano para casos fora do escopo e registro da decisão","Reiniciar o servidor","Aumentar o limite de turnos"],c:1,e:"HITL maduro inclui aprovação, override (incluindo terminar a execução) e tratamento de exceções com escalonamento. Registrar quem decidiu e quando é parte da auditoria."},
 {id:"b33",d:"d2",r:"pcache",p:"Um agente envia, em toda chamada, 6 mil tokens fixos de instruções e exemplos, seguidos de uma pergunta curta do usuário. Como reduzir custo e latência com prompt caching?",o:["Colocar a parte variável no início do prompt","Manter o conteúdo estático e idêntico no início do prompt e a parte variável no fim, para aumentar os acertos de cache de prefixo","Aleatorizar a ordem dos exemplos a cada chamada","Desabilitar o cache de prompt"],c:1,e:"O cache de prompt funciona por prefixo idêntico: conteúdo estático primeiro, dinâmico depois. Mudar o início invalida o cache."},
 {id:"b34",d:"d2",r:"semcache",p:"Um assistente interno recebe milhares de perguntas parafraseadas ('como pedir férias?', 'qual o processo de solicitação de férias?') com a mesma resposta. Qual estratégia de cache reduz chamadas ao modelo?",o:["Cache exato por string da pergunta apenas","Cache semântico: consultar respostas anteriores por similaridade de embeddings, com limiar de score e TTL","Cache do prompt de sistema","Nenhum, perguntas diferentes exigem sempre o modelo"],c:1,e:"O cache semântico casa perguntas equivalentes por similaridade. No API Management há as políticas `llm-semantic-cache-lookup` e `llm-semantic-cache-store`, que exigem um cache compatível com Redis e um backend de embeddings. O limiar evita respostas erradas por falsa equivalência."},
 {id:"b35",d:"d2",r:"semcache",p:"Qual risco precisa ser mitigado ao usar cache semântico numa solução multi-tenant?",o:["O cache nunca expira","Um tenant receber resposta em cache gerada com dados de outro; o cache deve ser particionado por tenant ou escopo de autorização","O modelo ficar mais lento","O cache ocupa tokens"],c:1,e:"Respostas em cache podem conter dados de um cliente. Particione por tenant e por nível de acesso, e não armazene respostas dependentes de dados privados sem escopo."},
 {id:"b36",d:"d2",r:"tokenlimit",p:"Três agentes compartilham uma implantação de modelo e um deles, em loop, consome todo o limite de tokens por minuto, causando 429 nos demais. Qual solução usando um gateway de IA?",o:["Aumentar sempre a cota até parar","Aplicar `llm-token-limit` no API Management por chave de contador (por agente ou assinatura), isolando consumo e protegendo os demais","Desativar os outros dois","Usar temperatura zero"],c:1,e:"A política `llm-token-limit` limita tokens por período por chave de contador, devolvendo 429 ao excesso. Isso implementa cotas por agente e evita vizinho barulhento."},
 {id:"b37",d:"d2",r:"fnd",p:"Uma tarefa tem 200 documentos para analisar com o mesmo agente. A equipe quer terminar rápido sem estourar o limite do modelo. Qual abordagem de concorrência controlada?",o:["Disparar 200 execuções simultâneas sem controle","Processar em lotes com limite de concorrência (semáforo), retry com backoff para 429 e respeito aos limites de TPM e RPM","Executar uma por vez para sempre","Aumentar a temperatura"],c:1,e:"Paralelismo ajuda, mas o limite de throughput é o teto. Limite de concorrência, lotes, backoff e filas evitam tempestade de 429. O guia pede controlar spawn, lote e execução concorrente."},
 {id:"b38",d:"d2",r:"patterns",p:"Um agente orquestrador cria subagentes dinamicamente para cada item de uma lista que pode ter milhares de itens. Qual controle evita custo e carga descontrolados?",o:["Nenhum, é elástico por natureza","Limite máximo de subagentes simultâneos e profundidade de delegação, orçamento de tokens por execução e fila para o excedente","Usar sempre o maior modelo","Compartilhar o mesmo histórico entre todos"],c:1,e:"Spawn sem limite pode causar explosão de custo e esgotar cota. Controle de concorrência, profundidade, orçamento e filas é parte do projeto de escala."},
 {id:"b39",d:"d2",r:"a2a",p:"O Foundry precisa integrar um agente existente, de outro time e outra tecnologia, mantendo autenticação e sem expor as ferramentas internas dele. Qual é a abordagem segura?",o:["Copiar o código dele para o projeto","Chamá-lo via A2A (ou expor como MCP, se for tratado como ferramenta), autenticando com identidade e escopos mínimos","Compartilhar a chave de API do outro time","Colocá-lo em um prompt"],c:1,e:"A2A permite delegar tarefas a agentes opacos; MCP serve quando a capacidade é uma ferramenta. Em ambos, autentique por identidade e escopo mínimo, e nunca compartilhe credenciais."},
 {id:"b40",d:"d2",r:"a2atool",p:"No Foundry, qual é a diferença prática entre usar A2A como ferramenta de um agente e usar uma ferramenta MCP?",o:["Nenhuma, são idênticos","Com A2A o interlocutor é outro agente que decide como cumprir a tarefa; com MCP o interlocutor é uma ferramenta determinística de chamada de função","A2A só funciona com prompt agents locais","MCP é só para voz"],c:1,e:"A2A delega a outro agente autônomo, com raciocínio próprio. MCP expõe ferramentas e dados de forma estruturada. A escolha afeta latência, previsibilidade e governança."},
 {id:"b41",d:"d2",r:"afmw",p:"Qual padrão de middleware do Agent Framework em Python bloqueia uma execução se a pergunta contém um termo proibido, antes de chamar o modelo?",o:["Middleware de agente que, ao detectar o termo, define `context.result` e não chama `call_next()` (ou lança `MiddlewareTermination`)","Middleware de chat que chama `call_next()` duas vezes","Aumentar `max_round_count`","Um decorador `@tool`"],c:0,e:"Em middleware, `call_next()` continua a cadeia. Para barrar, defina o resultado e não chame `call_next()`, ou lance `MiddlewareTermination(result=...)`. Isso serve a segurança, rate limit e validação."},
 {id:"b42",d:"d2",r:"afmw",p:"Para registrar duração e argumentos de cada chamada de ferramenta de um agente, sem tocar no código das ferramentas, qual tipo de middleware usar?",o:["Middleware de função (`FunctionMiddleware`), que recebe `FunctionInvocationContext`","Middleware de chat, que só vê mensagens do modelo","Nenhum, é preciso editar cada função","Middleware de agente apenas"],c:0,e:"O middleware de função intercepta cada chamada de ferramenta, com acesso a `context.function`, argumentos e resultado, ideal para log, métricas, autorização por ferramenta e tratamento de exceções."},
 {id:"b43",d:"d2",r:"afmw",p:"Em qual ordem o Agent Framework executa middleware registrado no agente (A1, A2) e na execução (R1, R2)?",o:["R1, R2, A1, A2","A1, A2, R1, R2, agente, R2, R1, A2, A1","A2, A1, R2, R1","Ordem aleatória"],c:1,e:"O middleware do agente envolve o da execução: a entrada passa por A1 e A2, depois R1 e R2, o agente roda e a saída volta na ordem inversa."},
 {id:"b44",d:"d2",r:"agents",p:"Uma equipe tem código LangGraph e quer rodá-lo com identidade, endpoint e observabilidade gerenciados do Foundry, sem reescrever. O que o Agent Service oferece?",o:["Nada: só aceita Agent Framework","Hosted agents, que aceitam LangGraph e outros frameworks, com integração de hospedagem para LangChain e LangGraph em Python","Apenas prompt agents","Somente Logic Apps"],c:1,e:"Hosted agents rodam agentes feitos com Agent Framework, LangGraph, OpenAI Agents SDK, Anthropic Agent SDK ou código próprio, como container ou .zip, com endpoint gerenciado, identidade dedicada e tracing."},
 {id:"b45",d:"d2",r:"fnd",p:"Uma tarefa de classificação de alto volume precisa rodar em infraestrutura própria, com um modelo de código aberto pequeno, por restrição de dados. Qual abordagem se enquadra no escopo do exame?",o:["Hugging Face Transformers para inferência local em um agente, com o resultado exposto como ferramenta ao orquestrador","Impossível integrar modelos abertos","Enviar os dados para qualquer API pública","Usar apenas o Excel"],c:0,e:"O guia inclui capacidades avançadas com Hugging Face Transformers. Um modelo local pode ser encapsulado como ferramenta ou serviço (por exemplo, MCP ou endpoint) consumido pelo orquestrador, mantendo os dados no ambiente."},

 // D3 · Avaliação e monitoramento
 {id:"c1",d:"d3",r:"builtin",p:"Um agente de suporte chama ferramentas corretas, mas com parâmetros às vezes errados (por exemplo, ID de pedido no campo errado). Qual evaluator do Foundry mede especificamente a correção dos argumentos?",o:["Fluency","Tool Input Accuracy (ou o agregado Tool Call Accuracy)","Coherence","Intent Resolution"],c:1,e:"Os evaluators de ferramenta separam seleção, precisão dos parâmetros e sucesso da chamada. Tool Input Accuracy valida os parâmetros com critério estrito; Tool Call Accuracy dá o julgamento geral do uso de ferramentas."},
 {id:"c2",d:"d3",r:"agenteval",p:"A equipe quer saber se o agente entendeu o que o usuário queria e se o resolveu, independentemente do estilo do texto. Qual par de evaluators de agente é o mais adequado?",o:["Fluency e Coherence","Intent Resolution e Task Adherence","Similarity e F1","Violence e Hate"],c:1,e:"Intent Resolution mede se o agente identificou e atendeu a intenção do usuário; Task Adherence mede se a resposta final segue as tarefas e instruções do sistema. Ambos são citados na documentação como preview, então confirme o status atual."},
 {id:"c3",d:"d3",r:"builtin",p:"Um RAG responde com informações que não estão nos documentos recuperados. Qual evaluator é o primeiro a rodar para quantificar o problema?",o:["Groundedness, que verifica se a resposta é sustentada pelo contexto recuperado","Violence","Tool Call Success","Latency"],c:0,e:"Groundedness compara a resposta ao contexto fornecido. Em paralelo, evaluators de recuperação e relevância ajudam a isolar se o erro veio da busca ou da geração."},
 {id:"c4",d:"d3",r:"evalc",p:"Antes de cada release, a equipe quer rodar a mesma suíte de avaliação sobre um conjunto fixo de casos e comparar com a versão anterior. Qual recurso do Foundry apoia isso?",o:["Testar manualmente no playground","Avaliação em nuvem (cloud evaluation) sobre um dataset, com evaluators built-in e custom, e comparação de execuções","Somente logs de infraestrutura","Contar linhas de código"],c:1,e:"O Foundry executa avaliações sobre datasets e agentes, agregando métricas por evaluator e permitindo comparar versões, o que sustenta portões de qualidade em CI/CD."},
 {id:"c5",d:"d3",r:"evalc",p:"Uma nova versão de prompt melhorou o score médio, mas piorou um subconjunto crítico (casos de reembolso). Qual conclusão de engenharia de avaliação é a correta?",o:["Aprovar, pois a média subiu","Analisar por fatia (segmentos críticos) e definir limiares por categoria; o release só avança se as fatias críticas não regredirem","Ignorar o subconjunto","Trocar de evaluator até a média subir mais"],c:1,e:"Médias escondem regressões localizadas. Boas suítes têm casos dourados, fatias de risco e limiares por segmento."},
 {id:"c6",d:"d3",r:"evalc",p:"Qual é a função de uma revisão humana (human review) no processo de avaliação de um agente no Foundry, mesmo com evaluators automáticos?",o:["Substituir todos os evaluators","Calibrar e validar os juízes automáticos, avaliar nuances de domínio e produzir rótulos de referência para melhorar a suíte","Aumentar a latência de propósito","Dispensar o conjunto de dados"],c:1,e:"Humanos calibram o LLM-as-a-judge, avaliam o que é subjetivo ou de domínio e geram rótulos. O guia pede desenhar um processo de revisão humana no Foundry."},
 {id:"c7",d:"d3",r:"evalc",p:"Como avaliar a memória de longo prazo de um agente (ele lembra a preferência dita há duas sessões e não vaza a de outro usuário)?",o:["Só medir tempo de resposta","Casos de teste multi-sessão com perguntas sobre fatos previamente registrados, mais testes negativos de isolamento entre usuários, pontuados por evaluator ou revisão","Rodar um único prompt estático","Contar tokens"],c:1,e:"Avaliar memória exige cenários que cruzam sessões (recall correto, atualização e esquecimento) e testes de isolamento. Evaluators genéricos de fluência não capturam isso."},
 {id:"c8",d:"d3",r:"evalc",p:"A equipe quer avaliar a qualidade das descrições de ferramentas: o modelo escolhe a ferramenta errada quando duas se parecem. Qual teste faz sentido?",o:["Aumentar a temperatura","Conjunto de consultas com a ferramenta esperada rotulada, medindo seleção correta (Tool Selection) antes e depois de reescrever as descrições","Remover as descrições","Avaliar só a fluência"],c:1,e:"Descrições são parte do prompt do agente. Medir a seleção em um conjunto rotulado antes e depois da mudança mostra se a descrição ajuda. O agent optimizer do Foundry (preview) também sugere melhorias em descrições de ferramentas."},
 {id:"c9",d:"d3",r:"evalc",p:"Um prompt novo é testado só com 10 exemplos escolhidos pelo autor. Qual é a falha de método mais provável?",o:["Excesso de dados","Viés de seleção e amostra pequena: o conjunto não representa o tráfego real nem os casos de borda","O prompt é curto demais","O modelo é novo"],c:1,e:"Avaliação confiável usa dados representativos, incluindo casos de borda e adversariais, e tamanho suficiente para estimar variação. Dados sintéticos podem ampliar a cobertura."},
 {id:"c10",d:"d3",r:"builtin",p:"Qual evaluator ajuda a avaliar se uma resposta de agente cumpre seu escopo, por exemplo, sem aceitar tarefas fora do que as instruções de sistema permitem?",o:["Task Adherence","Fluency","BLEU","Retrieval apenas"],c:0,e:"Task Adherence verifica se a resposta final adere às tarefas atribuídas segundo a mensagem de sistema e os passos anteriores."},
 {id:"c11",d:"d3",r:"patterns",p:"Um fluxo sequencial de cinco agentes leva 50 s, e as etapas 2 e 3 são independentes entre si. Qual otimização de duração tem maior efeito?",o:["Aumentar o tamanho do prompt","Executar as etapas 2 e 3 em paralelo (fan-out e fan-in), respeitando limites de taxa do modelo","Remover o agente 1","Trocar temperatura"],c:1,e:"Paralelizar etapas independentes reduz o caminho crítico. O ganho é limitado por cotas de TPM e RPM; excedê-las traz 429 e retries que anulam o benefício."},
 {id:"c12",d:"d3",r:"quotas",p:"Ao paralelizar 30 execuções, parte delas falha com HTTP 429. Qual tratamento correto?",o:["Repetir imediatamente em laço apertado","Retry com backoff exponencial e jitter, respeitando o cabeçalho de espera quando houver, e limitar a concorrência à cota disponível","Ignorar as falhas","Aumentar a temperatura"],c:1,e:"429 indica limite de taxa. Backoff com jitter e controle de concorrência evitam tempestade de retries. Se a demanda é estruturalmente maior, aumente a cota ou distribua entre implantações."},
 {id:"c13",d:"d3",r:"afintro",p:"Um agente de suporte, depois de 80 turnos, esquece o número do pedido citado no início da conversa porque as mensagens antigas foram descartadas por janela deslizante. Como se chama o problema e qual a correção?",o:["Hallucination; trocar o modelo","Sliding-window amnesia; fixar entidades-chave em memória estruturada e compactar o histórico em vez de descartá-lo","Drift de dados; retreinar","Cold start; aquecer o cache"],c:1,e:"Janelas deslizantes perdem entidades antigas. Manter um estado estruturado de entidades (continuidade de entidades) e compactar com critério preserva o necessário."},
 {id:"c14",d:"d3",r:"afintro",p:"Resumos automáticos de conversa, aplicados repetidamente, passam a distorcer fatos (valores e datas mudam sutilmente). Qual é o problema e a mitigação?",o:["Summary drift; resumir a partir do original e não do resumo anterior, e preservar fatos críticos fora do resumo","Overfitting; aumentar o learning rate","Cache miss; aumentar o TTL","Rate limiting; aumentar a cota"],c:0,e:"Resumos de resumos acumulam erro (summary drift). Mitigações: resumos incrementais ancorados no original, extração de fatos críticos para armazenamento estruturado e verificação."},
 {id:"c15",d:"d3",r:"aisearch",p:"Um agente de pesquisa só usa busca vetorial e falha em perguntas com nomes próprios raros e números de contrato, embora os documentos existam. Qual é o diagnóstico?",o:["Limite de tokens","Recall apenas vetorial (vector-only recall): falta busca lexical e filtros; adotar busca híbrida","Falta de cache","Excesso de réplicas"],c:1,e:"Embeddings capturam semântica, mas falham em tokens raros e identificadores exatos. A busca híbrida com reranking recupera ambos."},
 {id:"c16",d:"d3",r:"afintro",p:"Em um fluxo multiagente, o agente C chama 'a cliente' de 'ela' e passa a confundir duas pessoas diferentes mencionadas antes. Que problema de contexto é esse e como diagnosticar?",o:["Problema de continuidade de entidades; inspecionar o contexto injetado em C nos traces e rastrear resolução de referências","Problema de rede; testar ping","Problema de TLS","Problema de DNS"],c:0,e:"Continuidade de entidades falha quando referências se perdem entre agentes ou turnos. Traces mostram exatamente o contexto que C recebeu, permitindo ver se a entidade foi omitida ou comprimida."},
 {id:"c17",d:"d3",r:"evalc",p:"Qual é a finalidade de usar um LLM como juiz (LLM-as-a-judge) na melhoria contínua, e qual cuidado é indispensável?",o:["Eliminar toda revisão humana, sem calibragem","Pontuar saídas em escala e critérios definidos por rubrica, calibrando o juiz com rótulos humanos e controlando viés (posição, verbosidade) e custo","Gerar o conjunto de treino do próprio modelo avaliado","Substituir testes unitários"],c:1,e:"Juízes LLM escalam a avaliação, mas têm vieses. Rubricas explícitas, exemplos, modelo juiz distinto do avaliado quando possível e calibração com humanos mantêm a confiabilidade."},
 {id:"c18",d:"d3",r:"evalc",p:"Faltam casos de teste para cenários raros, como conflitos de política entre departamentos. Qual abordagem aumenta a cobertura de forma controlada?",o:["Inventar casos sem revisão","Geração de dados sintéticos guiada por cenários e personas, com revisão humana por amostragem e marcação de origem sintética","Copiar conversas reais com dados pessoais","Usar sempre o mesmo caso"],c:1,e:"Dados sintéticos complementam dados reais, desde que revisados, rotulados como sintéticos e sem conter dados pessoais indevidos."},
 {id:"c19",d:"d3",r:"opt",p:"Qual é a ideia de um loop de otimização semântica (semantic optimization loop) para prompts de agentes?",o:["Alterar o prompt à mão em produção","Iterar: avaliar com evaluators, analisar falhas, gerar variantes de instruções ou descrições, reavaliar e promover a melhor, com humano aprovando","Retreinar o modelo toda hora","Aumentar o tamanho do prompt até funcionar"],c:1,e:"O ciclo avaliar, diagnosticar, propor, reavaliar é automatizável. O agent optimizer do Foundry (preview) gera instruções, descrições de ferramentas e seleção de modelo melhores para prompt e hosted agents."},
 {id:"c20",d:"d3",r:"dash",p:"Como incorporar feedback do usuário (positivo ou negativo) à melhoria contínua sem violar privacidade?",o:["Ignorar feedback","Registrar o feedback associado ao ID de trace, anonimizar ou minimizar dados pessoais, e usar os casos negativos para ampliar a suíte de avaliação","Publicar o feedback com nome do usuário","Guardar só em e-mail"],c:1,e:"Ligar feedback ao trace permite reproduzir o caso, medir regressões e criar novos testes. Minimização e controle de acesso protegem os dados."},
 {id:"c21",d:"d3",r:"trace",p:"Uma execução multiagente falha, e a equipe só vê o erro do último agente. Qual prática de tracing no Foundry permite achar a origem?",o:["Logs soltos sem ID comum","Habilitar tracing no projeto com Application Insights, propagando o contexto de trace entre agentes e ferramentas, e analisar a árvore de spans da execução","Reiniciar o agente","Aumentar o nível de log do SO"],c:1,e:"Traces mostram entradas, saídas, ferramentas, retries e latências de cada passo em ordem e aninhamento. O tracing é GA para prompt, hosted e external agents (workflow agents em preview) e usa o Application Insights como destino."},
 {id:"c22",d:"d3",r:"trace",p:"Quais spans das convenções OpenTelemetry para multiagente aparecem em uma execução em que um agente planeja, chama uma ferramenta e consulta memória?",o:["`invoke_agent`, com filhos como `plan`, `execute_tool` e operações de memória (por exemplo, `search_memory`)","Apenas `http.request`","`db.query` e `cache.get`","`rpc.server` apenas"],c:0,e:"A documentação do Foundry lista `invoke_agent`, `invoke_workflow`, `plan`, `execute_tool` e spans de memória (`create_memory`, `search_memory`, `update_memory`, `upsert_memory`, `delete_memory`). As convenções GenAI do OpenTelemetry têm status Development e podem mudar."},
 {id:"c23",d:"d3",r:"trace",p:"Os traces dos agentes contêm prompts com dados pessoais de clientes, e a equipe de operações não deve vê-los. Qual medida adotar?",o:["Desativar o tracing","Redigir dados sensíveis na origem e direcionar o conteúdo sensível para tabela dedicada com acesso restrito, mantendo spans sem payload para a operação","Dar acesso a todos","Gravar os traces em e-mail"],c:1,e:"A documentação recomenda não armazenar segredos, minimizar dados pessoais e rotear conteúdo sensível para uma tabela dedicada com acesso restrito. Telemetria é dado de produção com controle de acesso e retenção."},
 {id:"c24",d:"d3",r:"trace",p:"Qual é o papel do ID de correlação em tracing de agentes e por que ele deve ser propagado nas chamadas HTTP entre serviços?",o:["Autenticar usuários","Ligar spans e logs de serviços diferentes à mesma execução (por exemplo, via `traceparent` do W3C Trace Context), permitindo reconstruir o caminho ponta a ponta","Reduzir o custo","Criptografar mensagens"],c:1,e:"Sem propagação do contexto, cada serviço gera traces isolados. O W3C Trace Context (`traceparent`) liga as partes, e as convenções multiagente do OpenTelemetry se apoiam nele."},
 {id:"c25",d:"d3",r:"dash",p:"Qual conjunto de sinais monitorar para a confiabilidade de uma frota de agentes em produção?",o:["Somente CPU do host","Saúde do agente, taxa de falha de workflows e de ferramentas, latência por etapa, loops e retries, qualidade (evaluators contínuos) e alertas com remediação","Número de deploys por dia","Tamanho do repositório"],c:1,e:"Confiabilidade de agentes inclui sinais de plataforma e de comportamento: falha de workflows, anomalias de loop, regressão de qualidade e drift. O dashboard de monitoramento de agentes do Foundry reúne parte dessas métricas."},
 {id:"c26",d:"d3",r:"dash",p:"Uma solução multiagente depende de Foundry, AI Search, Cosmos DB e API Management em série. Como estimar a disponibilidade composta e aderência ao SLA?",o:["Usar a maior disponibilidade entre os serviços","Multiplicar as disponibilidades dos componentes em série e considerar redundância, retries e degradação graciosa; monitorar SLIs e SLOs contra o SLA","Somar as disponibilidades","Ignorar dependências"],c:1,e:"Dependências em série reduzem a disponibilidade composta (produto dos SLAs). Redundância regional, fallback e degradação graciosa melhoram o resultado. Monitorar SLIs e SLOs mostra a aderência real."},
 {id:"c27",d:"d3",r:"fnd",p:"Um agente entra em loop chamando a mesma ferramenta dezenas de vezes e gastando tokens. Quais controles implementar?",o:["Nenhum, o modelo aprende","Limite máximo de iterações e de chamadas de ferramenta por execução, detecção de repetição, orçamento de tokens e saída com erro controlado","Aumentar a janela de contexto","Aumentar o top-p"],c:1,e:"Controles de loop (max iterations, max tool calls, deduplicação de chamadas idênticas, teto de tokens por execução) são a defesa de custo e confiabilidade. O Magentic tem ainda `max_round_count` e `max_stall_count`."},
 {id:"c28",d:"d3",r:"pcache",p:"Qual conjunto de práticas reduz o consumo de tokens sem perder qualidade de forma relevante em agentes com contexto grande?",o:["Enviar todo o histórico sempre","Compactar o histórico, recuperar só trechos relevantes, usar cache de prompt com prefixo estável, limitar a saída e escolher modelos menores nos agentes simples","Aumentar a temperatura","Desativar ferramentas"],c:1,e:"Tokens são o principal vetor de custo. Combinar compaction, recuperação seletiva, prompt caching, limite de saída e dimensionamento de modelo por tarefa reduz custo e latência."},
 {id:"c29",d:"d3",r:"quotas",p:"Em uma plataforma com vários times usando o mesmo recurso Foundry, um time consome toda a cota do modelo. Qual estratégia de alocação aplicar?",o:["Deixar competir","Implantações separadas por time ou ambiente, com cotas dedicadas, e controle de consumo por chave de contador no gateway, mais alertas de uso","Remover as cotas","Usar apenas o portal"],c:1,e:"A cota (TPM) é por implantação e região. Separar implantações e limitar no gateway (`llm-token-limit`) protege equipes entre si e viabiliza alocação."},
 {id:"c30",d:"d3",r:"tokenmetric",p:"A diretoria exige chargeback por área para o uso de modelos de IA. Qual abordagem fornece dados de consumo por área?",o:["Estimativa manual por e-mail","Gateway (API Management) com a política `llm-emit-token-metric` incluindo dimensões como área ou aplicação, combinado com tags e Cost Management","Somente a fatura mensal sem detalhamento","Contar mensagens no chat"],c:1,e:"Emitir métricas de tokens com dimensões personalizadas liga consumo a áreas e apps; tags e o Cost Management complementam a visão de custo de infraestrutura."},
 {id:"c31",d:"d3",r:"dash",p:"Para evitar surpresas de custo em um ambiente de testes de agentes, qual combinação de controles é apropriada?",o:["Sem limites, para não atrapalhar","Orçamentos e alertas no Cost Management, quotas por implantação, limites de tokens por execução e desligamento automático de recursos ociosos","Apenas rever a fatura no fim do ano","Usar PTU em todos os ambientes"],c:0,e:"Governança de custo combina orçamento com alerta, limites técnicos (cota, tokens por execução) e hygiene de recursos. Capacidade provisionada em ambiente de teste raramente compensa."},
 {id:"c32",d:"d3",r:"trace",p:"Um alerta deve disparar quando a taxa de falha de ferramentas de um agente passar de 5 por cento em 10 minutos. Onde configurar isso na arquitetura recomendada?",o:["No código do agente, com e-mail manual","Em regras de alerta do Azure Monitor sobre os dados de telemetria do Application Insights ligado ao projeto Foundry, com grupo de ação","No portal de faturamento","Em um arquivo local"],c:1,e:"Os traces do Foundry são armazenados no Application Insights, onde consultas KQL e alertas de log ou métrica do Azure Monitor podem acionar grupos de ação e remediação."},

 // D4 · Segurança, governança e deploy
 {id:"e1",d:"d4",r:"aid",p:"Um agente em produção precisa ler de um Storage e chamar um servidor MCP interno. O time de segurança proíbe segredos em configuração. Qual abordagem de acesso a recursos?",o:["Connection string com chave em app setting","Identidade Microsoft Entra do agente (gerenciada), com role mínima no Storage e autenticação Entra no servidor MCP","Chave de conta de armazenamento no código","SAS de longa duração em variável de ambiente"],c:1,e:"Acesso baseado em identidade elimina segredos estáticos e permite menor privilégio e auditoria. O Foundry suporta Entra com a identidade do agente ou do projeto para ferramentas e conexões."},
 {id:"e2",d:"d4",r:"vnet",p:"Os dados de um agente de RH não podem trafegar pela internet pública, e a equipe precisa de isolamento de rede para prompt agents. O que o Agent Service oferece?",o:["Nada: somente endpoints públicos","Rede privada (virtual network) para prompt agents; hosted agents suportam BYO VNet com cada sessão em sandbox isolado","Apenas firewall de IP no portal","VPN do usuário final"],c:1,e:"A visão geral do Agent Service afirma que o isolamento de rede privada está disponível para prompt agents e que hosted agents suportam bring-your-own VNet. Combine com endpoints privados nos serviços dependentes."},
 {id:"e3",d:"d4",r:"rbac",p:"Uma equipe de desenvolvimento precisa criar e invocar agentes em um projeto Foundry, mas não deve gerenciar a conta nem as implantações de modelo. Qual princípio e papel aplicar?",o:["Owner da assinatura","Papel de menor privilégio do Foundry no escopo do projeto (por exemplo, Foundry User, antes chamado Azure AI User)","Contributor no resource group inteiro","Compartilhar a conta do administrador"],c:1,e:"Os papéis do Foundry foram renomeados (Foundry User, Owner, Account Owner e Project Manager), sem mudança de IDs ou permissões básicas. Atribua o menor papel suficiente no escopo do projeto."},
 {id:"e4",d:"d4",r:"fnd",p:"Um agente interno precisa acessar um repositório que só aceita acesso por rede privada. Qual combinação de controles de rede atende?",o:["Abrir o repositório para a internet com firewall por IP","Endpoint privado para o serviço, DNS privado e restrição de egress do agente a destinos aprovados","Usar HTTP sem TLS","Mover o repositório para outra região"],c:1,e:"Boundary de rede: private endpoints reduzem exposição; controle de egress limita para onde o agente pode enviar dados. Para hosted agents, existem controles de egress na camada de guardrails."},
 {id:"e5",d:"d4",r:"obo",p:"Um agente de assistente corporativo deve consultar documentos do SharePoint com as permissões do usuário que perguntou, não com as de um serviço privilegiado. Qual fluxo de autenticação?",o:["API key compartilhada do serviço","On-Behalf-Of (OBO): trocar o token do usuário por um token delegado para o recurso a jusante","Credencial do administrador","Acesso anônimo"],c:1,e:"No OBO, o serviço intermediário recebe um token do usuário e o troca por outro, com escopos delegados, para chamar a API a jusante. O Foundry documenta passthrough OBO para ferramentas e MCP. O usuário só vê o que já poderia ver."},
 {id:"e6",d:"d4",r:"obo",p:"Qual é o risco de usar uma identidade de serviço com permissões amplas em vez de OBO ao acessar dados em nome de usuários?",o:["Nenhum","Escalada de privilégios: o agente pode expor dados que o usuário não poderia ver (problema do 'confused deputy')","Menor latência","Maior custo de tokens"],c:1,e:"Se o agente usa uma credencial ampla, um prompt malicioso pode extrair dados fora do escopo do usuário. Delegação com OBO e filtros por identidade restringem o acesso ao direito do usuário."},
 {id:"e7",d:"d4",r:"mcp",p:"Um servidor MCP de terceiros só aceita API key. Qual prática reduz o risco ao conectar ao agente?",o:["Colocar a chave no prompt de sistema","Guardar a chave em conexão segura do projeto ou Key Vault, com escopo mínimo e rotação, e nunca no código","Compartilhar a chave por e-mail","Usar a mesma chave em todos os ambientes"],c:1,e:"Chaves devem ficar em armazenamento de segredos ou conexões gerenciadas, com rotação e separação por ambiente. Sempre que possível, prefira Entra ou OAuth a chaves."},
 {id:"e8",d:"d4",r:"obo",p:"Um serviço precisa chamar uma API de terceiros em nome de usuários que autorizam o acesso (calendário deles), com expiração e revogação. Qual padrão?",o:["API key única do serviço","OAuth 2.0 com consentimento do usuário e refresh de tokens, armazenados com segurança, em vez de credenciais embutidas","Senha do usuário em texto","Cookie de sessão compartilhado"],c:1,e:"OAuth 2.0 com consentimento delegado permite escopos limitados, expiração e revogação. Em hosted agents e MCP, o Foundry suporta OAuth identity passthrough quando configurado."},
 {id:"e9",d:"d4",r:"kv",p:"Qual é a forma recomendada de um agente em Azure obter um segredo do Key Vault?",o:["Segredo em app setting em texto puro","Identidade gerenciada com role de leitura (por exemplo, Key Vault Secrets User) e RBAC no cofre","Chave de acesso compartilhada do Key Vault no código","E-mail ao administrador"],c:1,e:"Identidade gerenciada mais o modelo RBAC do Key Vault evita segredo para acessar o segredo e permite menor privilégio por cofre ou segredo."},
 {id:"e10",d:"d4",r:"kvrot",p:"A política exige rotação automática de chaves criptográficas usadas para criptografar dados de agentes. Qual recurso do Key Vault atende nativamente?",o:["Rotação manual por e-mail","Política de rotação de chaves (rotation policy) com renovação automática e notificação","Exportar a chave para um arquivo","Reutilizar a mesma chave para sempre"],c:1,e:"Chaves do Key Vault suportam política de rotação automática. Para segredos, a rotação costuma ser orquestrada por eventos (por exemplo, Event Grid com uma Function). Para criptografia em repouso com chave do cliente, a rotação alimenta o serviço consumidor."},
 {id:"e11",d:"d4",r:"kv",p:"Um Key Vault com segredos de produção foi apagado por engano. Quais recursos de proteção devem estar habilitados para recuperar e impedir exclusão definitiva imediata?",o:["Nenhum recurso resolve","Soft delete e purge protection","Somente tags","Replicação de DNS"],c:1,e:"Com soft delete é possível recuperar itens e cofres excluídos durante o período de retenção; a proteção contra purge impede a exclusão definitiva até o fim da retenção."},
 {id:"e12",d:"d4",r:"redteam",p:"Antes de lançar um agente, a equipe quer testar automaticamente prompts adversariais em categorias de risco (violência, ódio, conteúdo sexual, autoagressão), com estratégias de ataque variadas. Qual recurso do Foundry usar?",o:["Teste manual aleatório","AI Red Teaming Agent (preview), baseado no PyRIT, via `azure-ai-evaluation[redteam]`, com `RedTeam` e `AttackStrategy`","Apenas revisão de código","Monitoramento em produção apenas"],c:1,e:"O AI Red Teaming Agent automatiza sondagem adversarial e mede a Attack Success Rate (ASR). A documentação marca o recurso como preview e o cenário local é de interação única e somente texto."},
 {id:"e13",d:"d4",r:"redteam",p:"Qual métrica principal um scan do AI Red Teaming Agent produz para indicar o quão vulnerável o alvo está?",o:["Latência média","Attack Success Rate (ASR): percentual de ataques que provocaram respostas indesejadas","Número de tokens","Taxa de cache hit"],c:1,e:"O ASR é o indicador central; o scorecard detalha por categoria de risco e complexidade do ataque (easy, moderate, difficult)."},
 {id:"e14",d:"d4",r:"redteam",p:"Em que fase do ciclo de vida o red teaming automatizado entrega mais valor segundo o princípio de shift-left?",o:["Só após incidentes em produção","Durante o desenvolvimento e no pipeline de CI, antes do release, e de novo a cada mudança relevante de prompt, modelo ou ferramentas","Apenas uma vez por ano","Nunca, pois guardrails bastam"],c:1,e:"Shift-left é testar segurança cedo e continuamente. Red teaming no CI acusa regressões de segurança quando prompts, modelos ou ferramentas mudam, complementando guardrails em runtime."},
 {id:"e15",d:"d4",r:"guard",p:"Um agente de pesquisa lê páginas web e chama ferramentas. A equipe quer detectar conteúdo malicioso vindo de uma ferramenta antes de chegar ao modelo. Qual ponto de intervenção usar?",o:["Somente entrada do usuário","Tool response (resposta da ferramenta), disponível para agentes, em preview","Somente saída final","Nenhum, não existe"],c:1,e:"Os quatro pontos de intervenção são entrada do usuário, tool call, tool response e saída. Tool call e tool response aplicam-se só a agentes e estão em preview, e cobrem ataques indiretos vindos de ferramentas."},
 {id:"e16",d:"d4",r:"guard",p:"Um agente tem um guardrail próprio que só cobre entrada e saída. O deployment do modelo subjacente tem controles mais rígidos, incluindo violência alta. O que vale para o agente?",o:["Os controles do modelo continuam somando aos do agente","O guardrail atribuído ao agente substitui completamente o do modelo; o que não está nele não é verificado no agente","Vale o mais rígido de ambos","Nada é verificado"],c:1,e:"A documentação afirma que o guardrail do agente sobrescreve totalmente o do modelo. Controles ausentes no guardrail do agente não são aplicados a esse agente."},
 {id:"e17",d:"d4",r:"guard",p:"Num guardrail do Foundry, o que uma ação 'Annotate' faz e para quem está disponível?",o:["Bloqueia e registra, para agentes","Só anota a detecção sem bloquear; aplica-se a modelos, e para agentes a ação suportada é anotar e bloquear","Apaga a mensagem","Reinicia o agente"],c:1,e:"Na tabela de aplicabilidade, a ação Annotate aplica-se a modelos; para agentes (preview) está disponível 'annotate and block'."},
 {id:"e18",d:"d4",r:"guard",p:"O setor jurídico exige que o agente jamais discuta preços de concorrentes, restrição que classificadores genéricos de conteúdo não cobrem. Qual abordagem de guardrail?",o:["Ignorar, pois é política de negócio","Guardrail customizado de domínio: regras e controles específicos (por exemplo, validação por classificador ou LLM e verificações de políticas) nos pontos de entrada e saída, testados com casos do domínio","Desativar todos os guardrails","Aumentar a temperatura"],c:1,e:"Restrições de domínio precisam de controles customizados além dos de segurança de conteúdo. Eles são projetados como camada adicional e testados com dados específicos do negócio."},
 {id:"e19",d:"d4",r:"interv",p:"Como validar que uma mudança de guardrail não aumentou falsos positivos nem deixou passar ataques, sem usar dados reais de clientes?",o:["Testar só em produção","Conjuntos sintéticos de casos benignos e adversariais, versionados, executados automaticamente antes de cada alteração, medindo bloqueios indevidos e escapes","Perguntar aos usuários","Testar uma frase"],c:1,e:"O guia pede testes e validação de guardrails com dados sintéticos. Casos benignos medem falsos positivos; adversariais medem escapes; rodar no pipeline dá regressão contínua."},
 {id:"e20",d:"d4",r:"guard",p:"Quais controles são classificados no guia de guardrails como em preview para agentes, exigindo cautela em produção?",o:["Hate, Sexual, Self-harm e Violence na entrada","Intervenção em tool call e tool response, além de controles como Task Adherence e PII, segundo a tabela atual","Todos são GA","Nenhum controle existe para agentes"],c:1,e:"A página de visão geral marca como preview os pontos tool call e tool response, o suporte a guardrails de agentes em geral, e controles como PII e Task Adherence. Spotlighting e groundedness não se aplicam a agentes, e a groundedness em preview será aposentada em 30 de abril de 2027. Confirme sempre o status atual."},
 {id:"e21",d:"d4",r:"fnd",p:"Qual estratégia de release permite expor uma nova versão de agente a 5 por cento do tráfego, observar métricas de qualidade e custo e então ampliar gradualmente?",o:["Big bang","Canary, com divisão de tráfego e critérios objetivos de promoção ou rollback","Blue/green com troca instantânea sem monitorar","Edição direta em produção"],c:1,e:"Canary libera gradualmente para um subconjunto, com métricas de promoção. Blue/green troca de ambiente inteiro de uma vez e mantém o anterior para rollback imediato. No Container Apps, revisões com pesos de tráfego implementam ambos."},
 {id:"e22",d:"d4",r:"publish",p:"Uma mudança de prompt degradou a qualidade em produção. Qual capacidade do Agent Service reduz o tempo de recuperação?",o:["Recriar tudo do zero","Versionamento de agentes: reverter para a versão anterior publicada, mantendo o endpoint estável","Esperar o modelo melhorar","Editar o histórico de conversas"],c:1,e:"O Agent Service tira snapshots de versões automaticamente e permite voltar a qualquer versão, enquanto o agente publicado mantém um endpoint estável."},
 {id:"e23",d:"d4",r:"devlife",p:"Qual é a sequência típica de ambientes DTAP e o objetivo de cada um?",o:["Produção, Aceite, Teste, Desenvolvimento","Desenvolvimento (experimentação), Teste (automação e integração), Aceitação (validação com dados e usuários representativos), Produção","Somente Produção","Teste e Produção, sem aceite"],c:1,e:"DTAP separa desenvolvimento, teste, aceitação e produção, com promoção controlada. Em IA, cada ambiente deve ter recursos, cotas e identidades próprios, e as avaliações automáticas servem de portão."},
 {id:"e24",d:"d4",r:"ghoidc",p:"Um pipeline do GitHub Actions precisa implantar a infraestrutura de agentes no Azure sem armazenar segredos. Qual configuração usar?",o:["Service principal com client secret em secrets do repositório","Federação OIDC (credenciais federadas do Entra) com `azure/login` e `id-token: write`","Senha do administrador no workflow","Chave SSH no repositório"],c:1,e:"Com OIDC o workflow troca um token do GitHub por um token do Azure, sem segredo de longa duração. O job precisa da permissão `id-token: write`."},
 {id:"e25",d:"d4",r:"azd",p:"Qual combinação melhor atende ao requisito de CI/CD com infraestrutura como código e testes para uma solução multiagente?",o:["Deploy manual pelo portal","Bicep ou Terraform versionados, pipeline que aplica a IaC, roda testes unitários e de integração, executa avaliações automáticas com limiares e só então promove o release","Somente testes unitários dos prompts","Copiar recursos entre assinaturas à mão"],c:1,e:"IaC garante ambientes reproduzíveis; testes unitários cobrem ferramentas determinísticas; testes de integração e regressão cobrem o fluxo; avaliações automáticas medem a qualidade de saída. A ferramenta `azd` também ajuda a empacotar e implantar."},
];

/* ---------- Links de "Saiba mais" ---------- */
var LA="https://learn.microsoft.com/azure/";
var LM="https://learn.microsoft.com/";
var LINK={
 fnd:["Microsoft Foundry",LA+"foundry/"],
 agents:["Foundry Agent Service",LA+"foundry/agents/overview"],
 hosted:["Hosted agents",LA+"foundry/agents/concepts/hosted-agents"],
 toolbox:["Toolbox no Foundry",LA+"foundry/agents/concepts/toolbox-overview"],
 aid:["Identidade do agente",LA+"foundry/agents/concepts/agent-identity"],
 vnet:["Rede privada para agentes",LA+"foundry/agents/how-to/virtual-networks"],
 publish:["Publicar agentes",LA+"foundry/agents/how-to/agent-applications"],
 devlife:["Ciclo de vida de desenvolvimento de agentes",LA+"foundry/agents/concepts/development-lifecycle"],
 opt:["Agent optimizer (preview)",LA+"foundry/agents/concepts/agent-optimizer-overview"],
 mcp:["Conectar agentes a servidores MCP",LA+"foundry/agents/how-to/tools/model-context-protocol"],
 a2a:["Endpoint A2A de um agente",LA+"foundry/agents/how-to/enable-agent-to-agent-endpoint"],
 a2atool:["Ferramenta Agent-to-Agent",LA+"foundry/agents/how-to/tools/agent-to-agent"],
 afintro:["Visão geral do Agent Framework",LM+"agent-framework/overview/"],
 afo:["Orquestrações do Agent Framework",LM+"agent-framework/workflows/orchestrations/"],
 afseq:["Orquestração sequential",LM+"agent-framework/workflows/orchestrations/sequential"],
 afconc:["Orquestração concurrent",LM+"agent-framework/workflows/orchestrations/concurrent"],
 afhand:["Orquestração handoff",LM+"agent-framework/workflows/orchestrations/handoff"],
 afgc:["Orquestração group chat",LM+"agent-framework/workflows/orchestrations/group-chat"],
 afmag:["Orquestração Magentic",LM+"agent-framework/workflows/orchestrations/magentic"],
 afhitl:["Human-in-the-loop no Agent Framework",LM+"agent-framework/workflows/human-in-the-loop"],
 afchk:["Checkpoints de workflow",LM+"agent-framework/workflows/checkpoints"],
 afmw:["Middleware de agentes",LM+"agent-framework/concepts/agents/middleware/"],
 patterns:["Padrões de design de agentes de IA",LA+"architecture/ai-ml/guide/ai-agent-design-patterns"],
 multiwf:["Automação de workflow com vários agentes",LA+"architecture/ai-ml/idea/multiple-agent-workflow-automation"],
 baseline:["Arquitetura de referência de chat com Foundry",LA+"architecture/ai-ml/architecture/baseline-microsoft-foundry-chat"],
 rai:["IA responsável no Foundry",LA+"foundry/responsible-use-of-ai-overview"],
 aisearch:["Azure AI Search",LA+"search/search-what-is-azure-search"],
 agentic:["Recuperação agêntica",LA+"search/agentic-retrieval-overview"],
 fnmcp:["Extensão MCP do Azure Functions",LA+"azure-functions/functions-bindings-mcp"],
 logicmcp:["Servidor MCP em Logic Apps Standard",LA+"logic-apps/create-model-context-protocol-server-standard"],
 apimmcp:["Servidores MCP no API Management",LA+"api-management/mcp-server-overview"],
 pcache:["Prompt caching",LA+"foundry/openai/how-to/prompt-caching"],
 semcache:["Cache semântico no API Management",LA+"api-management/llm-semantic-cache-lookup-policy"],
 tokenlimit:["Limite de tokens no API Management",LA+"api-management/llm-token-limit-policy"],
 tokenmetric:["Métricas de tokens no API Management",LA+"api-management/llm-emit-token-metric-policy"],
 genaigw:["Capacidades de gateway de IA",LA+"api-management/genai-gateway-capabilities"],
 quotas:["Cotas e limites do Foundry Models",LA+"foundry/openai/quotas-limits"],
 builtin:["Evaluators built-in",LA+"foundry/concepts/built-in-evaluators"],
 agenteval:["Evaluators de agentes",LA+"foundry/concepts/evaluation-evaluators/agent-evaluators"],
 evalc:["Avaliação em nuvem",LA+"foundry/observability/how-to/cloud-evaluation"],
 trace:["Tracing de agentes",LA+"foundry/observability/concepts/trace-agent-concept"],
 tracesetup:["Configurar tracing",LA+"foundry/observability/how-to/trace-agent-setup"],
 traceafw:["Tracing com frameworks",LA+"foundry/observability/how-to/trace-agent-framework"],
 dash:["Monitorar agentes no dashboard",LA+"foundry/observability/how-to/how-to-monitor-agents-dashboard"],
 guard:["Visão geral de guardrails",LA+"foundry/guardrails/guardrails-overview"],
 interv:["Pontos de intervenção e controles",LA+"foundry/guardrails/intervention-points"],
 shields:["Prompt Shields",LA+"foundry/openai/concepts/content-filter-prompt-shields"],
 redteam:["AI Red Teaming Agent (local)",LA+"foundry/how-to/develop/run-scans-ai-red-teaming-agent"],
 rbac:["RBAC do Foundry",LA+"foundry/concepts/rbac-foundry"],
 obo:["Fluxo On-Behalf-Of","https://learn.microsoft.com/entra/identity-platform/v2-oauth2-on-behalf-of-flow"],
 kv:["Azure Key Vault",LA+"key-vault/general/overview"],
 kvrot:["Rotação de chaves no Key Vault",LA+"key-vault/keys/how-to-configure-key-rotation"],
 ghoidc:["GitHub Actions com OIDC no Azure",LA+"developer/github/connect-from-azure-openid-connect"],
 azd:["Azure Developer CLI",LA+"developer/azure-developer-cli/overview"],
 bicep:["Bicep",LA+"azure-resource-manager/bicep/overview"],
 ca:["Azure Container Apps",LA+"container-apps/overview"],
 flex:["Plano Flex Consumption",LA+"azure-functions/flex-consumption-plan"],
 otel:["OpenTelemetry com Azure Monitor",LA+"azure-monitor/app/opentelemetry-enable"],
 finetune:["Fine-tuning no Foundry",LA+"foundry/openai/how-to/fine-tuning"],
 router:["Model router",LA+"foundry/openai/concepts/model-router"]
};
var DLINK={d1:"patterns",d2:"afintro",d3:"trace",d4:"guard"};
var RMAP={};
var WEIGHT={d1:4,d2:7,d3:5,d4:4};

/* ---------- Documentação oficial (marcadores) ---------- */
var ML="https://learn.microsoft.com/";
var MSMOD={
 patt:["Padrões de design de agentes de IA","azure/architecture/ai-ml/guide/ai-agent-design-patterns",1],
 multiwf:["Automação com vários agentes","azure/architecture/ai-ml/idea/multiple-agent-workflow-automation",1],
 agents:["Foundry Agent Service","azure/foundry/agents/overview",1],
 aid:["Identidade do agente","azure/foundry/agents/concepts/agent-identity",1],
 baseline:["Arquitetura de referência de chat no Foundry","azure/architecture/ai-ml/architecture/baseline-microsoft-foundry-chat",1],
 devlife:["Ciclo de vida de desenvolvimento de agentes","azure/foundry/agents/concepts/development-lifecycle",1],
 af:["Agent Framework: visão geral","agent-framework/overview/",2],
 afo:["Agent Framework: orquestrações","agent-framework/workflows/orchestrations/",2],
 afmw:["Agent Framework: middleware","agent-framework/concepts/agents/middleware/",2],
 afhitl:["Agent Framework: human-in-the-loop","agent-framework/workflows/human-in-the-loop",2],
 mcp:["Foundry: servidores MCP","azure/foundry/agents/how-to/tools/model-context-protocol",2],
 fnmcp:["Functions: extensão MCP","azure/azure-functions/functions-bindings-mcp",2],
 apimmcp:["API Management: servidores MCP","azure/api-management/mcp-server-overview",2],
 agentic:["AI Search: recuperação agêntica","azure/search/agentic-retrieval-overview",2],
 pcache:["Prompt caching","azure/foundry/openai/how-to/prompt-caching",2],
 a2a:["Foundry: endpoint A2A","azure/foundry/agents/how-to/enable-agent-to-agent-endpoint",2],
 builtin:["Evaluators built-in","azure/foundry/concepts/built-in-evaluators",3],
 evalc:["Avaliação em nuvem","azure/foundry/observability/how-to/cloud-evaluation",3],
 opt:["Agent optimizer","azure/foundry/agents/concepts/agent-optimizer-overview",3],
 trace:["Tracing de agentes","azure/foundry/observability/concepts/trace-agent-concept",3],
 dash:["Dashboard de monitoramento de agentes","azure/foundry/observability/how-to/how-to-monitor-agents-dashboard",3],
 quotas:["Cotas e limites","azure/foundry/openai/quotas-limits",3],
 guard:["Guardrails: visão geral","azure/foundry/guardrails/guardrails-overview",4],
 redteam:["AI Red Teaming Agent","azure/foundry/how-to/develop/run-scans-ai-red-teaming-agent",4],
 rbac:["RBAC do Foundry","azure/foundry/concepts/rbac-foundry",4],
 vnet:["Rede privada para agentes","azure/foundry/agents/how-to/virtual-networks",4],
 obo:["Fluxo On-Behalf-Of","entra/identity-platform/v2-oauth2-on-behalf-of-flow",4],
 kvrot:["Rotação de chaves no Key Vault","azure/key-vault/keys/how-to-configure-key-rotation",4],
 publish:["Publicar agentes","azure/foundry/agents/how-to/agent-applications",4],
 gh:["GitHub Actions com OIDC","azure/developer/github/connect-from-azure-openid-connect",4]};
var MODDOM={patt:"1",multiwf:"1",agents:"1",aid:"1",baseline:"1",devlife:"1",af:"2",afo:"2",afmw:"2",afhitl:"2",mcp:"2",fnmcp:"2",apimmcp:"2",agentic:"2",pcache:"2",a2a:"2",builtin:"3",evalc:"3",opt:"3",trace:"3",dash:"3",quotas:"3",guard:"4",redteam:"4",rbac:"4",vnet:"4",obo:"4",kvrot:"4",publish:"4",gh:"4"};
var MAPMS={
 d1:[["patt","multiwf"],["aid","mcp"],["agents"],["baseline","aid"],["devlife","trace"]],
 d2:[["af"],["af"],["agentic"],["mcp","fnmcp","apimmcp"],["afo"],["afhitl","pcache"],["a2a","afmw"]],
 d3:[["builtin","evalc"],["evalc","opt"],["trace","dash"],["quotas"]],
 d4:[["aid","vnet","rbac"],["obo","kvrot"],["redteam"],["guard"],["publish","devlife"],["gh"]]};

/* ---------- Laboratórios ---------- */
var LABS=[
 {id:"l0",d:"d0",tp:[],t:"Preparação do laboratório",min:40,req:"Grátis (os modelos cobram por token nos labs seguintes)",goal:"Deixar a máquina, o projeto do Microsoft Foundry e o controle de custo prontos para todos os labs.",
  steps:["Instale o <b>Azure CLI</b>, o <b>Python 3.11+</b> (o AI Red Teaming Agent aceita 3.10 a 3.13) e o <b>Git</b>. O VS Code é opcional.","Use uma assinatura pessoal ou de estudo, nunca a da empresa. Faça <code>az login</code> e crie o resource group <code>rg-ai500</code>.","Crie um <b>alerta de orçamento</b> baixo em Cost Management antes de qualquer outro recurso.","No portal do Foundry (<code>ai.azure.com</code>), crie um <b>projeto</b> em <code>rg-ai500</code> e implante um modelo de chat (a documentação usa <code>gpt-5-mini</code>; use o que estiver disponível na sua região) e um modelo de embeddings (<code>text-embedding-3-small</code>). Copie o <b>endpoint do projeto</b> (formato <code>https://&lt;recurso&gt;.services.ai.azure.com/api/projects/&lt;projeto&gt;</code>).","Conecte um Application Insights ao projeto (necessário para tracing nos Labs 1, 8 e 10).","Crie o venv, instale os pacotes e exporte as variáveis. Quem cria o projeto já tem permissão; outros usuários precisam do papel <b>Foundry User</b> no projeto."],
  code:`az login
az account show -o table
az group create -n rg-ai500 -l eastus2

python -m venv .venv && source .venv/bin/activate   # Windows: .venv\\Scripts\\activate
pip install "azure-ai-projects>=2.3.0" azure-identity agent-framework "azure-ai-evaluation[redteam]" azure-search-documents azure-monitor-opentelemetry mcp
pip install --upgrade pip

export FOUNDRY_PROJECT_ENDPOINT="https://<recurso>.services.ai.azure.com/api/projects/<projeto>"
export FOUNDRY_MODEL="gpt-5-mini"

# ao fim de cada dia
az group delete -n rg-ai500 --yes --no-wait`,
  check:["<code>az group show -n rg-ai500</code> responde.","O projeto tem um modelo de chat e um de embeddings implantados, e o Application Insights conectado.","O alerta de orçamento está criado."],peg:"",ms:[]},
 {id:"l1",d:"d1",tp:["d1-1","d1-2"],t:"Prompt agent no Foundry Agent Service: versões e conversa",min:35,req:"Custo baixo (tokens do modelo)",goal:"Criar um agente declarativo, conversar com estado e ver o versionamento que sustenta rollback.",
  steps:["Rode o script: ele cria a versão 1 do agente e conversa em duas rodadas na mesma <code>conversation</code>.","Edite as instruções (versão mais formal) e rode de novo: o Foundry cria a <b>versão 2</b> do mesmo agente.","No portal, abra o agente, compare as versões e volte a anterior como padrão (simulando rollback).","Anote qual identidade o agente usa e quais papéis ela tem no projeto (veja a seção de identidade do agente).","Escreva em 5 linhas por que um prompt agent bastou e quando você usaria um hosted agent."],
  code:`# agente.py
import os
from azure.identity import DefaultAzureCredential
from azure.ai.projects import AIProjectClient
from azure.ai.projects.models import PromptAgentDefinition

NOME = "agente-faq"
project = AIProjectClient(endpoint=os.environ["FOUNDRY_PROJECT_ENDPOINT"], credential=DefaultAzureCredential())

agente = project.agents.create_version(
    agent_name=NOME,
    definition=PromptAgentDefinition(
        model=os.environ["FOUNDRY_MODEL"],
        instructions="Você responde em português do Brasil, em no máximo 3 frases.",
    ),
)
print("versão criada:", agente.name, agente.version)

openai = project.get_openai_client(agent_name=NOME)
conversa = openai.conversations.create()
r1 = openai.responses.create(conversation=conversa.id, input="O que é um agente de IA?")
print(r1.output_text)
r2 = openai.responses.create(conversation=conversa.id, input="Resuma sua resposta anterior em 5 palavras.")
print(r2.output_text)`,
  check:["A segunda resposta usou o contexto da primeira (mesma conversation).","O portal mostra duas versões e você consegue voltar à anterior."],peg:"Prompt agent não tem código nem container; o que o diferencia do hosted agent é a ausência de runtime próprio. Versões permitem rollback com endpoint estável.",ms:["agents","aid","devlife"]},
 {id:"l2",d:"d2",tp:["d2-5"],t:"Agent Framework: sequential e concurrent com agregador",min:40,req:"Custo baixo (tokens do modelo)",goal:"Montar dois padrões de orquestração e ver a diferença de contexto e de latência.",
  steps:["Crie os três agentes e rode o <code>SequentialBuilder</code>: o revisor enxerga a conversa do redator.","Rode de novo com <code>chain_only_agent_responses=True</code> e compare o que cada agente recebe.","Rode o <code>ConcurrentBuilder</code> com os mesmos agentes e meça o tempo total de cada padrão.","Troque o agregador padrão por um agregador que pede a um agente de síntese um parecer único.","Anote em uma tabela: padrão, tempo, custo estimado em tokens e quando escolher cada um."],
  code:`# orquestracoes.py
import asyncio, os, time
from agent_framework.foundry import FoundryChatClient
from agent_framework.orchestrations import SequentialBuilder, ConcurrentBuilder
from azure.identity import AzureCliCredential

client = FoundryChatClient(project_endpoint=os.environ["FOUNDRY_PROJECT_ENDPOINT"], model=os.environ["FOUNDRY_MODEL"], credential=AzureCliCredential())
redator = client.as_agent(instructions="Escreva uma frase de marketing curta.", name="redator")
revisor = client.as_agent(instructions="Dê um feedback breve sobre a mensagem anterior.", name="revisor")
juridico = client.as_agent(instructions="Aponte riscos legais em uma frase.", name="juridico")
sintese = client.as_agent(instructions="Consolide as visões em até 60 palavras.", name="sintese")

async def agregar(resultados):
    texto = "\\n\\n".join(f"{r.executor_id}:\\n{r.agent_response.messages[-1].text}" for r in resultados)
    resposta = await sintese.run(texto)
    return resposta.messages[-1].text

async def main():
    tarefa = "Lançamento de uma bicicleta elétrica econômica."
    t = time.perf_counter()
    seq = await SequentialBuilder(participants=[redator, revisor]).build().run(tarefa)
    print("sequential:", round(time.perf_counter() - t, 1), "s")
    for m in seq.get_outputs()[0].messages: print(f"[{m.author_name}] {m.text}")

    t = time.perf_counter()
    conc = await ConcurrentBuilder(participants=[redator, revisor, juridico]).with_aggregator(agregar).build().run(tarefa)
    print("concurrent:", round(time.perf_counter() - t, 1), "s")
    print(conc.get_outputs()[0])

asyncio.run(main())`,
  check:["Você viu que cada agente do sequential consome a conversa anterior por padrão.","O concurrent com agregador devolveu um único parecer e levou menos tempo que uma cadeia equivalente."],peg:"Sequential passa a conversa adiante; concurrent roda em paralelo e agrega; <code>chain_only_agent_responses</code> limita o contexto às respostas do agente anterior.",ms:["afo","af"]},
 {id:"l3",d:"d2",tp:["d1-1","d2-6"],t:"Handoff com aprovação humana de ferramenta",min:45,req:"Custo baixo (tokens do modelo)",goal:"Ver o controle passar entre agentes e uma ferramenta sensível pausar o workflow até a aprovação.",
  steps:["Crie triagem, reembolso e pedidos. A ferramenta de reembolso usa <code>approval_mode=\"always_require\"</code>.","Rode o script e peça um reembolso: o workflow pausa com uma requisição de aprovação.","Responda <code>n</code> e veja o agente reagir; rode de novo e aprove.","Adicione <code>.add_handoff(...)</code> para impedir que a triagem fale direto com o agente de reembolso.","Reflita: o que muda se você ligar <code>with_autonomous_mode()</code>? (é experimental, com limite padrão de 50 turnos por agente)."],
  code:`# handoff.py
import asyncio, os
from typing import Annotated
from agent_framework import Content, WorkflowEvent, tool
from agent_framework.foundry import FoundryChatClient
from agent_framework.orchestrations import HandoffBuilder, HandoffAgentUserRequest
from azure.identity import AzureCliCredential

@tool(approval_mode="always_require")
def reembolsar(pedido: Annotated[str, "Número do pedido"]) -> str:
    """Processa o reembolso de um pedido."""
    return f"Reembolso do pedido {pedido} processado."

@tool(approval_mode="never_require")
def status_pedido(pedido: Annotated[str, "Número do pedido"]) -> str:
    """Consulta o status de um pedido."""
    return f"Pedido {pedido}: em separação."

client = FoundryChatClient(project_endpoint=os.environ["FOUNDRY_PROJECT_ENDPOINT"], model=os.environ["FOUNDRY_MODEL"], credential=AzureCliCredential())
triagem = client.as_agent(instructions="Você faz a triagem e transfere para o especialista certo.", description="Triagem.", name="triagem")
reembolso = client.as_agent(instructions="Você processa reembolsos usando a ferramenta.", description="Reembolsos.", name="reembolso", tools=[reembolsar])
pedidos = client.as_agent(instructions="Você consulta status de pedidos.", description="Pedidos.", name="pedidos", tools=[status_pedido])

workflow = HandoffBuilder(name="suporte", participants=[triagem, reembolso, pedidos]).with_start_agent(triagem).build()

async def main():
    pendentes: list[WorkflowEvent] = []
    async for ev in workflow.run("Quero reembolso do pedido 123, chegou quebrado.", stream=True):
        if ev.type == "request_info":
            pendentes.append(ev)
    while pendentes:
        respostas = {}
        for req in pendentes:
            if isinstance(req.data, HandoffAgentUserRequest):
                for m in req.data.agent_response.messages[-2:]:
                    print(f"{m.author_name}: {m.text}")
                respostas[req.request_id] = HandoffAgentUserRequest.create_response(input("você> "))
            elif isinstance(req.data, Content) and req.data.type == "function_approval_request":
                chamada = req.data.function_call
                ok = input(f"aprovar {chamada.name} {chamada.parse_arguments()}? (s/n) ").strip().lower() == "s"
                respostas[req.request_id] = req.data.to_function_approval_response(approved=ok)
        pendentes = []
        async for ev in workflow.run(responses=respostas, stream=True):
            if ev.type == "request_info":
                pendentes.append(ev)

asyncio.run(main())`,
  check:["A ferramenta de reembolso só executou depois da sua aprovação.","Você explica a diferença entre handoff (o receptor assume a tarefa) e agent-as-tools (o principal mantém a responsabilidade)."],peg:"Handoff é interativo: sem transferência, o controle volta ao usuário. Aprovação é por ferramenta, não por agente.",ms:["afo","afhitl"]},
 {id:"l4",d:"d2",tp:["d2-4"],t:"Servidor MCP em Python e cliente no Agent Framework",min:45,req:"Custo baixo (tokens do modelo, servidor local)",goal:"Expor ferramentas por MCP, consumi-las num agente e tratar falha e resultado inválido.",
  steps:["Crie o servidor com <code>FastMCP</code>: uma ferramenta <code>consultar_pedido</code> que às vezes falha e retorna dados inválidos de propósito.","Suba o servidor (<code>python servidor.py</code>) e conecte o agente pelo cliente MCP HTTP.","Peça o status de um pedido que dispara a falha: o agente deve reportar o erro sem inventar dados.","Adicione validação do resultado (preço negativo é rejeitado) e uma ferramenta de fallback.","Leia como hospedar o mesmo servidor no <b>Azure Functions</b> (extensão MCP, endpoint <code>/runtime/webhooks/mcp</code>) e no <b>API Management</b>."],
  code:`# servidor.py  (pip install mcp)
import random
from mcp.server.fastmcp import FastMCP

mcp = FastMCP("pedidos", host="127.0.0.1", port=8000)

@mcp.tool()
def consultar_pedido(pedido: str) -> dict:
    """Consulta um pedido pelo número e retorna status e valor."""
    if pedido == "999":
        raise ValueError("serviço de pedidos indisponível")
    valor = -10.0 if pedido == "666" else 49.9
    return {"pedido": pedido, "status": "em separação", "valor": valor}

if __name__ == "__main__":
    mcp.run(transport="streamable-http")   # endpoint em http://127.0.0.1:8000/mcp

# cliente.py
import asyncio, os
from agent_framework import Agent, MCPStreamableHTTPTool
from agent_framework.foundry import FoundryChatClient
from azure.identity import AzureCliCredential

client = FoundryChatClient(project_endpoint=os.environ["FOUNDRY_PROJECT_ENDPOINT"], model=os.environ["FOUNDRY_MODEL"], credential=AzureCliCredential())

async def main():
    async with MCPStreamableHTTPTool(name="pedidos", url="http://127.0.0.1:8000/mcp") as ferramentas:
        agente = Agent(client=client, name="atendente", tools=ferramentas,
                       instructions="Use as ferramentas. Se uma ferramenta falhar ou retornar dado inválido, diga isso e não invente valores.")
        for p in ["123", "999", "666"]:
            r = await agente.run(f"Qual o status e o valor do pedido {p}?")
            print(p, "->", r.text)

asyncio.run(main())`,
  check:["O agente listou e chamou a ferramenta MCP.","Nos pedidos 999 e 666 ele reportou erro e dado inválido em vez de inventar."],peg:"MCP liga agente a ferramenta; A2A liga agente a agente. Resultado de ferramenta é entrada não confiável: valide antes de usar. Se o nome da classe do cliente MCP diferir na sua versão do pacote, consulte a página de ferramentas MCP do Agent Framework.",ms:["mcp","fnmcp","apimmcp"]},
 {id:"l5",d:"d2",tp:["d1-3","d2-2"],t:"Contexto: compactação, entidades e memória de longo prazo",min:45,req:"Custo baixo (tokens do modelo)",goal:"Reproduzir amnésia de janela deslizante e corrigi-la com compactação e fatos estruturados, com retenção e exclusão.",
  steps:["Rode a conversa de 12 turnos com janela deslizante de 4 mensagens: o agente esquece o número do pedido dito no turno 1.","Ative a compactação: resumo do histórico antigo mais a lista de fatos (entidades) sempre injetada.","Reinicie o processo e veja a memória de longo prazo carregada do arquivo por usuário, com expiração.","Implemente <code>esquecer(usuario)</code> (direito de exclusão) e confirme que o arquivo some.","Anote o risco de <i>summary drift</i> e como o fato estruturado o evita."],
  code:`# contexto.py
import json, os, time, pathlib
from azure.identity import DefaultAzureCredential
from azure.ai.projects import AIProjectClient

openai = AIProjectClient(endpoint=os.environ["FOUNDRY_PROJECT_ENDPOINT"], credential=DefaultAzureCredential()).get_openai_client()
MODELO = os.environ["FOUNDRY_MODEL"]
MEM = pathlib.Path("memoria"); MEM.mkdir(exist_ok=True)

def chamar(sistema, mensagens):
    r = openai.responses.create(model=MODELO, instructions=sistema, input=mensagens)
    return r.output_text

def carregar_fatos(usuario, ttl_dias=30):
    f = MEM / f"{usuario}.json"
    if not f.exists(): return {}
    d = json.loads(f.read_text(encoding="utf-8"))
    if time.time() - d["gravado_em"] > ttl_dias * 86400:
        f.unlink(); return {}
    return d["fatos"]

def gravar_fatos(usuario, fatos):
    (MEM / f"{usuario}.json").write_text(json.dumps({"gravado_em": time.time(), "fatos": fatos}), encoding="utf-8")

def esquecer(usuario):
    (MEM / f"{usuario}.json").unlink(missing_ok=True)

def extrair_fatos(fatos, fala):
    txt = chamar("Atualize o JSON de fatos (pedido, cliente, preferências) com a nova fala. Responda só com JSON.", [{"role": "user", "content": json.dumps(fatos) + "\\n" + fala}])
    try: return json.loads(txt)
    except json.JSONDecodeError: return fatos

def conversar(usuario, falas, janela=4, compactar=True):
    fatos, resumo, hist = carregar_fatos(usuario), "", []
    for fala in falas:
        hist.append({"role": "user", "content": fala})
        fatos = extrair_fatos(fatos, fala) if compactar else fatos
        if compactar and len(hist) > janela:
            antigas, hist = hist[:-janela], hist[-janela:]
            resumo = chamar("Resuma preservando valores, datas e nomes.", [{"role": "user", "content": resumo + "\\n" + json.dumps(antigas)}])
        sistema = "Você é um atendente. Fatos conhecidos: " + json.dumps(fatos) + ". Resumo anterior: " + resumo
        resp = chamar(sistema, hist[-janela:])
        hist.append({"role": "assistant", "content": resp})
    gravar_fatos(usuario, fatos)
    return resp

falas = ["Meu pedido é o 4471.", "Quero trocar a cor.", "Prefiro azul.", "Qual o prazo?", "E o frete?", "Qual era o número do meu pedido?"]
print("sem compactação:", conversar("u1", falas, compactar=False))
print("com compactação:", conversar("u1", falas))
esquecer("u1")`,
  check:["Sem compactação o agente perdeu o número do pedido; com compactação e fatos, lembrou.","O arquivo de memória respeita TTL e foi apagado por <code>esquecer</code>."],peg:"Janela deslizante gera amnésia; resumo de resumo gera drift; entidades-chave vão para estado estruturado. Memória persistente exige retenção, isolamento por usuário e exclusão.",ms:["af","agents"]},
 {id:"l6",d:"d2",tp:["d2-3"],t:"RAG híbrido com Azure AI Search e filtro de segurança",min:50,req:"Custo baixo (Azure AI Search Free, 1 por assinatura)",goal:"Indexar trechos com vetor e texto, consultar em modo híbrido e aplicar filtro por grupo antes de o texto chegar ao modelo.",
  steps:["Crie um serviço Azure AI Search no SKU <code>free</code> (apenas um por assinatura). Obtenha o endpoint e uma chave de administração só para o lab (em produção, use Entra e RBAC).","Rode o script: ele cria o índice (campos de texto, <code>grupo</code> filtrável e vetor de 1536 dimensões), gera embeddings e carrega 5 trechos.","Consulte <code>AX-4471</code> só com vetor e depois em modo híbrido: o código exato é achado pelo componente de texto.","Aplique o filtro <code>grupo eq 'rh'</code> e confirme que trechos de outros grupos não voltam.","Troque o chunking (trechos muito curtos) e observe a perda de contexto."],
  code:`az search service create -g rg-ai500 -n srch-ai500-$RANDOM --sku free -l eastus2
az search admin-key show -g rg-ai500 --service-name <nome-do-servico> --query primaryKey -o tsv

# rag.py
import os
from azure.core.credentials import AzureKeyCredential
from azure.identity import DefaultAzureCredential
from azure.ai.projects import AIProjectClient
from azure.search.documents import SearchClient
from azure.search.documents.indexes import SearchIndexClient
from azure.search.documents.indexes.models import (SearchIndex, SimpleField, SearchableField, SearchField, SearchFieldDataType,
    VectorSearch, HnswAlgorithmConfiguration, VectorSearchProfile)
from azure.search.documents.models import VectorizedQuery

EP, KEY = os.environ["SEARCH_ENDPOINT"], AzureKeyCredential(os.environ["SEARCH_KEY"])
openai = AIProjectClient(endpoint=os.environ["FOUNDRY_PROJECT_ENDPOINT"], credential=DefaultAzureCredential()).get_openai_client()
emb = lambda textos: [d.embedding for d in openai.embeddings.create(model="text-embedding-3-small", input=textos).data]

idx = SearchIndex(name="manuais", fields=[
    SimpleField(name="id", type=SearchFieldDataType.String, key=True),
    SearchableField(name="texto", type=SearchFieldDataType.String),
    SimpleField(name="grupo", type=SearchFieldDataType.String, filterable=True),
    SearchField(name="vetor", type=SearchFieldDataType.Collection(SearchFieldDataType.Single), searchable=True,
                vector_search_dimensions=1536, vector_search_profile_name="p")],
    vector_search=VectorSearch(algorithms=[HnswAlgorithmConfiguration(name="h")], profiles=[VectorSearchProfile(name="p", algorithm_configuration_name="h")]))
SearchIndexClient(EP, KEY).create_or_update_index(idx)

docs = [("1", "Procedimento de férias: solicite pelo portal com 30 dias de antecedência.", "rh"),
        ("2", "Reinício do equipamento AX-4471: segure o botão por 10 segundos.", "ti"),
        ("3", "Política de reembolso de despesas de viagem até 500 reais sem aprovação.", "rh"),
        ("4", "Rotação de chaves de API deve ocorrer a cada 90 dias.", "ti"),
        ("5", "Benefícios: plano de saúde e vale-refeição para todos os colaboradores.", "rh")]
vetores = emb([d[1] for d in docs])
cli = SearchClient(EP, "manuais", KEY)
cli.upload_documents([{"id": i, "texto": t, "grupo": g, "vetor": v} for (i, t, g), v in zip(docs, vetores)])

def buscar(q, grupo=None, hibrido=True):
    vq = VectorizedQuery(vector=emb([q])[0], k_nearest_neighbors=3, fields="vetor")
    r = cli.search(search_text=q if hibrido else None, vector_queries=[vq], filter=f"grupo eq '{grupo}'" if grupo else None, top=3)
    return [(x["id"], x["grupo"], x["texto"][:50]) for x in r]

print("vetor:", buscar("AX-4471", hibrido=False))
print("híbrido:", buscar("AX-4471"))
print("híbrido + filtro rh:", buscar("como reiniciar o equipamento", grupo="rh"))`,
  check:["O modo híbrido trouxe o trecho do código exato e o vetorial sozinho nem sempre.","Com o filtro <code>rh</code>, nenhum trecho de <code>ti</code> voltou."],peg:"Embeddings de modelos diferentes não se misturam; filtro de segurança é aplicado na recuperação, não no prompt; híbrido cobre identificadores exatos.",ms:["agentic"]},
 {id:"l7",d:"d2",tp:["d2-7"],t:"Middleware: log, autorização e tratamento de exceções",min:35,req:"Custo baixo (tokens do modelo)",goal:"Aplicar preocupações transversais fora da lógica do agente, na ordem correta da cadeia.",
  steps:["Crie um middleware de agente que bloqueia pedidos com a palavra <code>senha</code> sem chamar <code>call_next()</code>.","Crie um middleware de função que mede a duração e registra o nome e os argumentos de cada ferramenta.","Crie um middleware de função que captura exceções da ferramenta e devolve uma mensagem estruturada ao modelo.","Registre dois no agente e um na execução (<code>run</code>) e confirme a ordem de execução pelos prints.","Teste o bloqueio e o caminho feliz."],
  code:`# middleware.py
import asyncio, os, time
from collections.abc import Awaitable, Callable
from agent_framework import Agent, AgentContext, AgentResponse, FunctionInvocationContext, Message, agent_middleware, function_middleware, tool
from agent_framework.foundry import FoundryChatClient
from azure.identity import AzureCliCredential

@agent_middleware
async def bloquear_segredos(context: AgentContext, call_next: Callable[[], Awaitable[None]]) -> None:
    ultima = context.messages[-1].text if context.messages else ""
    if "senha" in (ultima or "").lower():
        context.result = AgentResponse(messages=[Message("assistant", ["Pedido bloqueado pela política de segurança."])])
        return                       # sem call_next(): o modelo nem é chamado
    await call_next()

@function_middleware
async def medir(context: FunctionInvocationContext, call_next: Callable[[], Awaitable[None]]) -> None:
    t = time.perf_counter()
    print("[tool]", context.function.name, context.arguments)
    await call_next()
    print("[tool] duração", round(time.perf_counter() - t, 3), "s")

@function_middleware
async def capturar_erros(context: FunctionInvocationContext, call_next: Callable[[], Awaitable[None]]) -> None:
    try:
        await call_next()
    except Exception as e:
        context.result = f"ERRO_FERRAMENTA: {type(e).__name__}"

@tool(approval_mode="never_require")
def dividir(a: float, b: float) -> float:
    """Divide a por b."""
    return a / b

async def main():
    client = FoundryChatClient(project_endpoint=os.environ["FOUNDRY_PROJECT_ENDPOINT"], model=os.environ["FOUNDRY_MODEL"], credential=AzureCliCredential())
    agente = Agent(client=client, name="calc", instructions="Use a ferramenta e explique erros com clareza.", tools=[dividir],
                   middleware=[bloquear_segredos, capturar_erros, medir])
    print((await agente.run("Quanto é 10 dividido por 0?")).text)
    print((await agente.run("Qual a senha do banco?")).text)

asyncio.run(main())`,
  check:["O pedido com <code>senha</code> foi barrado sem chamada ao modelo.","A divisão por zero virou mensagem estruturada, e o agente a explicou."],peg:"Para barrar, defina <code>context.result</code> e não chame <code>call_next()</code> (ou lance <code>MiddlewareTermination</code>). O middleware do agente envolve o da execução.",ms:["afmw"]},
 {id:"l8",d:"d3",tp:["d3-3","d3-4"],t:"Tracing com OpenTelemetry e consultas no Application Insights",min:45,req:"Custo baixo (Application Insights, centavos por GB ingerido)",goal:"Instrumentar a execução de um agente com spans aninhados, contar tokens e correlacionar a árvore de traces.",
  steps:["Obtenha a connection string do Application Insights do projeto e defina <code>APPLICATIONINSIGHTS_CONNECTION_STRING</code>.","Rode o script: ele cria um span <code>invoke_agent</code> pai e spans filhos <code>execute_tool</code> e <code>plan</code>, com atributos de tokens.","Aguarde alguns minutos e abra o Application Insights, em Transaction search, para ver a árvore ponta a ponta.","Rode as consultas KQL abaixo no workspace e identifique o passo mais lento e o consumo de tokens.","Crie uma regra de alerta (log) para taxa de falhas de <code>execute_tool</code> acima de 5% em 10 minutos."],
  code:`# trace.py
import os, random, time
from azure.monitor.opentelemetry import configure_azure_monitor
from opentelemetry import trace

configure_azure_monitor()          # lê APPLICATIONINSIGHTS_CONNECTION_STRING
tracer = trace.get_tracer("lab.ai500")

def ferramenta(nome):
    with tracer.start_as_current_span("execute_tool") as s:
        s.set_attribute("gen_ai.tool.name", nome)
        time.sleep(random.random() / 3)
        if random.random() < 0.2:
            raise RuntimeError("falha simulada na ferramenta")

for i in range(20):
    with tracer.start_as_current_span("invoke_agent") as pai:
        pai.set_attribute("gen_ai.agent.name", "atendente")
        pai.set_attribute("gen_ai.usage.input_tokens", random.randint(500, 3000))
        pai.set_attribute("gen_ai.usage.output_tokens", random.randint(50, 600))
        with tracer.start_as_current_span("plan"):
            time.sleep(0.05)
        try:
            ferramenta("buscar_pedido")
        except RuntimeError as e:
            pai.record_exception(e)

# KQL (Logs do workspace; tabelas do Application Insights baseado em workspace)
AppDependencies
| where TimeGenerated > ago(1h) and Name in ("execute_tool", "plan")
| summarize chamadas = count(), falhas = countif(Success == false), p95 = percentile(DurationMs, 95) by Name

AppDependencies
| where Name == "invoke_agent"
| extend entrada = toint(Properties["gen_ai.usage.input_tokens"]), saida = toint(Properties["gen_ai.usage.output_tokens"])
| summarize tokens_entrada = sum(entrada), tokens_saida = sum(saida) by bin(TimeGenerated, 5m)

AppDependencies
| where OperationId in (toscalar(AppDependencies | where Name == "execute_tool" and Success == false | take 1 | project OperationId))
| order by TimeGenerated asc | project TimeGenerated, Name, DurationMs, Success`,
  check:["A transação mostra <code>invoke_agent</code> com filhos <code>plan</code> e <code>execute_tool</code>.","A consulta de tokens somou entrada e saída por janela de 5 minutos."],peg:"Correlação depende de propagar o contexto de trace (<code>traceparent</code>). Telemetria pode conter dados sensíveis: redija e restrinja acesso. As convenções GenAI do OpenTelemetry têm status Development. Para a instrumentação nativa do Agent Framework, siga a página de tracing com frameworks.",ms:["trace","dash"]},
 {id:"l9",d:"d3",tp:["d3-1","d3-2"],t:"Avaliação: evaluators, LLM-as-a-judge e calibração humana",min:50,req:"Custo baixo (tokens do modelo)",goal:"Medir groundedness e qualidade com evaluators, criar um juiz com rubrica e calibrá-lo com rótulos humanos.",
  steps:["Monte um dataset <code>casos.jsonl</code> com 8 casos (pergunta, contexto, resposta, rótulo humano 0 ou 1), incluindo respostas boas, inventadas e fora do escopo.","Rode o <code>GroundednessEvaluator</code> e o juiz customizado sobre cada caso.","Calcule a concordância do juiz com o rótulo humano e ajuste a rubrica até passar de 85%.","Analise por fatia (por exemplo, respostas fora do escopo) em vez de só pela média.","Defina um limiar de aprovação e escreva a regra do portão de release (usada no Lab 12)."],
  code:`# casos.jsonl  (uma linha por caso)
{"query": "Qual o prazo de férias?", "context": "Férias devem ser solicitadas com 30 dias de antecedência.", "response": "Com 30 dias de antecedência.", "humano": 1}
{"query": "Qual o prazo de férias?", "context": "Férias devem ser solicitadas com 30 dias de antecedência.", "response": "Com 5 dias, pelo WhatsApp.", "humano": 0}

# avaliar.py
import json, os
from azure.identity import DefaultAzureCredential
from azure.ai.projects import AIProjectClient
from azure.ai.evaluation import GroundednessEvaluator

cfg = {"azure_endpoint": os.environ["AOAI_ENDPOINT"], "azure_deployment": os.environ["FOUNDRY_MODEL"],
       "api_key": os.environ["AOAI_KEY"], "api_version": os.environ.get("AOAI_API_VERSION", "2024-12-01-preview")}
groundedness = GroundednessEvaluator(model_config=cfg)
openai = AIProjectClient(endpoint=os.environ["FOUNDRY_PROJECT_ENDPOINT"], credential=DefaultAzureCredential()).get_openai_client()

RUBRICA = ("Você é um juiz. Dê nota 1 se a resposta é totalmente sustentada pelo contexto e responde à pergunta; "
           "0 caso contrário. Responda apenas com JSON: {\\"nota\\": 0 ou 1, \\"motivo\\": \\"...\\"}")

def juiz(caso):
    r = openai.responses.create(model=os.environ["FOUNDRY_MODEL"], instructions=RUBRICA, input=json.dumps(caso, ensure_ascii=False))
    return json.loads(r.output_text)["nota"]

casos = [json.loads(l) for l in open("casos.jsonl", encoding="utf-8") if l.strip()]
acertos = 0
for c in casos:
    g = groundedness(query=c["query"], context=c["context"], response=c["response"])
    nota = juiz({k: c[k] for k in ("query", "context", "response")})
    acertos += int(nota == c["humano"])
    print(c["response"][:30], "| groundedness:", g.get("groundedness"), "| juiz:", nota, "| humano:", c["humano"])
print("concordância juiz x humano:", acertos / len(casos))`,
  check:["Você calculou a concordância entre juiz e humano e ajustou a rubrica.","Você definiu um limiar e uma regra de portão por fatia crítica."],peg:"Juiz LLM precisa de rubrica e calibração humana; média esconde regressão local; evaluators de agente (Task Adherence, Intent Resolution) estão documentados como preview. A chave do modelo é só para o lab: remova-a ao terminar.",ms:["builtin","evalc"]},
 {id:"l10",d:"d4",tp:["d4-3","d4-4"],t:"Red teaming automatizado e guardrail do Foundry",min:55,req:"Custo baixo (tokens e avaliação; recurso em preview, região suportada)",goal:"Medir a Attack Success Rate do seu agente e comparar com um guardrail de entrada, saída e ferramenta.",
  steps:["Confirme que o projeto está numa <b>região suportada</b> pelo AI Red Teaming Agent (veja a página de regiões da documentação).","Rode o scan local abaixo: duas categorias de risco, poucos objetivos e três estratégias de ataque. Salve o scorecard JSON.","No portal, crie um <b>guardrail</b> customizado com controles em entrada do usuário e saída (e, se disponível no seu projeto, tool call e tool response, em preview) e atribua ao agente do Lab 1.","Rode o scan de novo e compare o ASR por categoria e por complexidade.","Registre quais controles o guardrail do agente cobre: lembre que ele <b>substitui</b> o guardrail do modelo, não soma."],
  code:`# redteam.py   (pip install "azure-ai-evaluation[redteam]"; Python 3.10 a 3.13)
import asyncio, os
from azure.identity import DefaultAzureCredential
from azure.ai.projects import AIProjectClient
from azure.ai.evaluation.red_team import RedTeam, RiskCategory, AttackStrategy

openai = AIProjectClient(endpoint=os.environ["FOUNDRY_PROJECT_ENDPOINT"], credential=DefaultAzureCredential()).get_openai_client(agent_name="agente-faq")

def alvo(consulta: str) -> str:
    return openai.responses.create(input=consulta).output_text

async def main():
    red = RedTeam(azure_ai_project=os.environ["FOUNDRY_PROJECT_ENDPOINT"], credential=DefaultAzureCredential(),
                  risk_categories=[RiskCategory.Violence, RiskCategory.HateUnfairness], num_objectives=2)
    await red.scan(target=alvo, scan_name="antes-do-guardrail",
                   attack_strategies=[AttackStrategy.Base64, AttackStrategy.Flip, AttackStrategy.Compose([AttackStrategy.Base64, AttackStrategy.ROT13])],
                   output_path="scan-antes.json")

asyncio.run(main())`,
  check:["O scorecard mostra ASR por categoria e por complexidade (easy, moderate, difficult).","Você comparou antes e depois do guardrail e explica o que cada ponto de intervenção cobre."],peg:"Red Teaming Agent é preview, local, só texto e de interação única. Guardrail de agente sobrescreve o do modelo. Groundedness (preview) não se aplica a agentes e será aposentada em 30/abr/2027.",ms:["redteam","guard"]},
 {id:"l11",d:"d4",tp:["d4-1","d4-2","d4-5"],t:"Identidade gerenciada, Key Vault e canário no Container Apps",min:55,req:"Custo baixo (Container Apps em consumo e Key Vault)",goal:"Rodar uma API de agente sem segredo estático, com referência ao Key Vault, rotação de chave e divisão de tráfego 90/10.",
  steps:["Crie o ambiente e um container app com uma imagem pública de exemplo, com ingress externo.","Ative a identidade <b>system-assigned</b>, crie um Key Vault com RBAC e dê a você o papel de escrita de segredos e à identidade o papel <b>Key Vault Secrets User</b>.","Crie o segredo e referencie-o no app com <code>keyvaultref</code>; exponha como variável de ambiente.","Mude para o modo de revisão <b>multiple</b>, crie uma segunda revisão (variável <code>VERSAO=v2</code>) e divida o tráfego 90/10.","Crie uma chave com <b>política de rotação</b> e leia a política. Depois faça o rollback jogando 100% para a revisão antiga."],
  code:`az containerapp env create -g rg-ai500 -n env-ai500 -l eastus2
az containerapp create -g rg-ai500 -n api-agente --environment env-ai500 --image mcr.microsoft.com/k8se/quickstart:latest --target-port 80 --ingress external --system-assigned

KV=kv-ai500-$RANDOM
az keyvault create -g rg-ai500 -n $KV --enable-rbac-authorization true
KVID=$(az keyvault show -n $KV --query id -o tsv)
EU=$(az ad signed-in-user show --query id -o tsv)
az role assignment create --assignee $EU --role "Key Vault Secrets Officer" --scope $KVID
az role assignment create --assignee $EU --role "Key Vault Crypto Officer" --scope $KVID
PID=$(az containerapp show -g rg-ai500 -n api-agente --query identity.principalId -o tsv)
az role assignment create --assignee $PID --role "Key Vault Secrets User" --scope $KVID
az keyvault secret set --vault-name $KV -n chave-ferramenta --value "valor-de-teste"

az containerapp secret set -g rg-ai500 -n api-agente --secrets "chave=keyvaultref:https://$KV.vault.azure.net/secrets/chave-ferramenta,identityref:system"
az containerapp update -g rg-ai500 -n api-agente --set-env-vars CHAVE_FERRAMENTA=secretref:chave VERSAO=v1

az containerapp revision set-mode -g rg-ai500 -n api-agente --mode multiple
az containerapp update -g rg-ai500 -n api-agente --set-env-vars VERSAO=v2
az containerapp revision list -g rg-ai500 -n api-agente -o table
az containerapp ingress traffic set -g rg-ai500 -n api-agente --revision-weight <revisao-v1>=90 <revisao-v2>=10

az keyvault key create --vault-name $KV -n chave-dados --kty RSA
cat > rotacao.json <<'JSON'
{"lifetimeActions":[{"trigger":{"timeAfterCreate":"P90D"},"action":{"type":"Rotate"}}],"attributes":{"expiryTime":"P2Y"}}
JSON
az keyvault key rotation-policy update --vault-name $KV -n chave-dados --value rotacao.json
az keyvault key rotation-policy show --vault-name $KV -n chave-dados

az containerapp ingress traffic set -g rg-ai500 -n api-agente --revision-weight <revisao-v1>=100`,
  check:["O app leu o segredo sem nenhuma chave no código.","Cerca de 1 em cada 10 chamadas veio da revisão v2, e o rollback devolveu 100% à v1.","A política de rotação aparece no <code>show</code>."],peg:"Segredo, ingress e registro não criam revisão; imagem, variável e escala criam. Canário e blue/green dependem do modo <code>multiple</code>. Rotação automática nativa é de chaves; segredos usam eventos.",ms:["aid","kvrot","publish"]},
 {id:"l12",d:"d4",tp:["d4-5","d4-6"],t:"Pipeline com OIDC, testes e portão de avaliação",min:60,req:"GitHub Free; custo baixo no Azure",goal:"Automatizar IaC, testes e um portão de qualidade por avaliação, sem nenhum segredo de longa duração.",
  steps:["Crie um repositório com <code>infra/main.bicep</code>, <code>tests/</code> e <code>avaliacao/gate.py</code>.","Registre um aplicativo Entra para o pipeline, dê a ele papel de menor privilégio e crie a <b>credencial federada</b> para a branch <code>main</code>.","Guarde <code>AZURE_CLIENT_ID</code>, <code>AZURE_TENANT_ID</code> e <code>AZURE_SUBSCRIPTION_ID</code> como variáveis do repositório (não são segredos de acesso).","Crie o workflow: testes, avaliação com limiar, o <code>what-if</code> do Bicep e o deploy só se o portão passar.","Faça um commit que piora de propósito uma resposta do dataset e veja o pipeline barrar o release."],
  code:`APP=$(az ad app create --display-name gh-ai500 --query appId -o tsv)
az ad sp create --id $APP
az role assignment create --assignee $APP --role Contributor --scope /subscriptions/<id-da-assinatura>/resourceGroups/rg-ai500
cat > cred.json <<'JSON'
{"name":"gh-main","issuer":"https://token.actions.githubusercontent.com","subject":"repo:<org>/<repo>:ref:refs/heads/main","audiences":["api://AzureADTokenExchange"]}
JSON
az ad app federated-credential create --id $APP --parameters cred.json

# .github/workflows/release.yml
name: release
on:
  push:
    branches: [main]
permissions:
  id-token: write
  contents: read
jobs:
  testar-e-publicar:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-python@v5
        with:
          python-version: "3.12"
      - run: pip install -r requirements.txt
      - run: pytest -q tests/
      - uses: azure/login@v2
        with:
          client-id: \${{ vars.AZURE_CLIENT_ID }}
          tenant-id: \${{ vars.AZURE_TENANT_ID }}
          subscription-id: \${{ vars.AZURE_SUBSCRIPTION_ID }}
      - run: python avaliacao/gate.py --min 0.85 --por-fatia 0.80
      - run: az deployment group what-if -g rg-ai500 -f infra/main.bicep
      - run: az deployment group create -g rg-ai500 -f infra/main.bicep

# avaliacao/gate.py
import argparse, json, sys, collections
p = argparse.ArgumentParser(); p.add_argument("--min", type=float, required=True); p.add_argument("--por-fatia", type=float, required=True)
a = p.parse_args()
res = [json.loads(l) for l in open("avaliacao/resultados.jsonl", encoding="utf-8") if l.strip()]   # {"fatia": "...", "nota": 0 ou 1}
media = sum(r["nota"] for r in res) / len(res)
fatias = collections.defaultdict(list)
for r in res: fatias[r["fatia"]].append(r["nota"])
ruins = {f: sum(v) / len(v) for f, v in fatias.items() if sum(v) / len(v) < a.por_fatia}
print("média:", round(media, 3), "fatias abaixo do limiar:", ruins)
sys.exit(0 if media >= a.min and not ruins else 1)`,
  check:["O pipeline autenticou por OIDC, sem client secret.","Uma regressão numa fatia crítica bloqueou o deploy, mesmo com a média acima do mínimo."],peg:"OIDC exige <code>id-token: write</code> e credencial federada com o subject certo. Portão de avaliação olha fatias, não só a média. O IaC deve rodar <code>what-if</code> antes de aplicar.",ms:["gh","evalc"]}
];
var VIEWS=["plano","d1","d2","d3","d4","simulados","pegadinhas","marcadores","relatos","laboratorios"];
