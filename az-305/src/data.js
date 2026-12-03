var DN={d1:"Identidade, governança e monitoramento",d2:"Armazenamento de dados",d3:"Continuidade de negócios",d4:"Infraestrutura"};

/* ---------- Plano (sem datas) ---------- */
var PLAN=[
 {label:"Dia 1",title:"Diagnóstico e preparação",desc:"Simulado 1 + Lab 0",tasks:[
   ["n1","Fazer o Simulado 1 no modo treino como diagnóstico","simulados"],
   ["n2","Anotar os domínios com mais erros",""],
   ["n3","Ler Sobre a prova (pré-requisito AZ-104, formato e foco em design)","relatos"],
   ["k0","Lab 0: assinatura, CLI, resource group e alerta de orçamento","laboratorios"]]},
 {label:"Dia 2",title:"Logs e monitoramento",desc:"Domínio 1, partes 1 e 2",tasks:[
   ["n4","Estudar Log Analytics, workspaces e retenção","d1-1"],
   ["n5","Estudar roteamento de logs, Azure Monitor, alertas e Sentinel","d1-2"],
   ["m1","Documentação: workspaces, diagnostic settings e alertas","marcadores"],
   ["k1","Lab 1 (workspace, diagnostic settings, KQL e alerta)","laboratorios"]]},
 {label:"Dia 3",title:"Autenticação e autorização",desc:"Domínio 1, partes 3 a 5",tasks:[
   ["n6","Estudar autenticação: identidade híbrida, B2B, External ID e Conditional Access","d1-3"],
   ["n7","Estudar RBAC, PIM e identidades gerenciadas","d1-4"],
   ["n8","Estudar acesso a recursos on-premises (App Proxy, Domain Services, Arc)","d1-5"],
   ["k2","Lab 2 (RBAC, identidade gerenciada e Key Vault)","laboratorios"]]},
 {label:"Dia 4",title:"Segredos e governança",desc:"Domínio 1, partes 6 a 8",tasks:[
   ["n9","Estudar Key Vault, Managed HSM e certificados","d1-6"],
   ["n10","Estudar management groups, assinaturas, resource groups e tags","d1-7"],
   ["n11","Estudar Policy, Defender for Cloud e governança de identidade","d1-8"],
   ["k3","Lab 3 (Policy, tags e locks)","laboratorios"],
   ["n12","Simulado do Domínio 1","d1q"]]},
 {label:"Dia 5",title:"Dados relacionais",desc:"Domínio 2, partes 1 e 2",tasks:[
   ["n13","Estudar a escolha entre SQL Database, Managed Instance, VM e open source","d2-1"],
   ["n14","Estudar camadas de computação, escala e proteção de dados relacionais","d2-2"],
   ["m2","Documentação: camadas do Azure SQL, elastic pools e failover groups","marcadores"],
   ["k4","Lab 4 (SQL Database serverless, restauração e geo-replicação)","laboratorios"]]},
 {label:"Dia 6",title:"Dados semiestruturados e não estruturados",desc:"Domínio 2, partes 3 e 4",tasks:[
   ["n15","Estudar Cosmos DB, Table e escolha do modelo","d2-3"],
   ["n16","Estudar Blob, Files, ADLS Gen2, NetApp, camadas e redundância","d2-4"],
   ["k5","Lab 5 (redundância, lifecycle e proteção no Storage)","laboratorios"],
   ["k6","Lab 6 (Cosmos DB: consistência e escala)","laboratorios"]]},
 {label:"Dia 7",title:"Integração e análise de dados",desc:"Domínio 2, partes 5 e 6",tasks:[
   ["n17","Estudar Data Factory e integração de dados","d2-5"],
   ["n18","Estudar Synapse, Fabric, Databricks e Stream Analytics","d2-6"],
   ["m3","Documentação: Data Factory e Stream Analytics","marcadores"],
   ["n19","Simulado do Domínio 2","d2q"]]},
 {label:"Dia 8",title:"Backup e recuperação de desastres",desc:"Domínio 3, partes 1 a 4",tasks:[
   ["n20","Estudar RTO, RPO e Azure Site Recovery","d3-1"],
   ["n21","Estudar backup de computação, bancos e dados não estruturados","d3-2"],
   ["m4","Documentação: Recovery Services vault, Site Recovery e backup de dados","marcadores"],
   ["k7","Lab 7 (Azure Backup de uma VM e restauração)","laboratorios"]]},
 {label:"Dia 9",title:"Alta disponibilidade",desc:"Domínio 3, partes 5 e 6",tasks:[
   ["n22","Estudar zonas, availability sets, VMSS e HA de PaaS","d3-5"],
   ["n23","Estudar HA de dados relacionais, Cosmos DB e Storage","d3-6"],
   ["k8","Lab 8 (Site Recovery: replicação e failover de teste)","laboratorios"],
   ["n24","Simulado do Domínio 3","d3q"]]},
 {label:"Dia 10",title:"Computação",desc:"Domínio 4, partes 1 a 4",tasks:[
   ["n25","Estudar VMs, containers, serverless e batch","d4-1"],
   ["n26","Estudar a escolha de computação por requisito","d4-4"],
   ["m5","Documentação: AKS, Container Apps, App Service e Functions","marcadores"],
   ["k9","Lab 9 (VMs em zonas de disponibilidade atrás de um Load Balancer)","laboratorios"]]},
 {label:"Dia 11",title:"Arquitetura de aplicações",desc:"Domínio 4, partes 5 a 7",tasks:[
   ["n27","Estudar mensageria e eventos: Service Bus, Event Grid, Event Hubs","d4-5"],
   ["n28","Estudar APIM, Redis e App Configuration","d4-6"],
   ["n29","Estudar implantação automatizada (Bicep, slots, pipelines)","d4-7"],
   ["k10","Lab 10 (Service Bus e Event Grid)","laboratorios"]]},
 {label:"Dia 12",title:"Migração",desc:"Domínio 4, partes 8 e 9",tasks:[
   ["n30","Estudar Cloud Adoption Framework e Azure Migrate","d4-8"],
   ["n31","Estudar migração de IaaS, PaaS, bancos e dados não estruturados","d4-9"],
   ["m6","Documentação: Azure Migrate, DMS e Data Box","marcadores"],
   ["n32","Revisar as perguntas erradas dos domínios 1 a 3","simulados"]]},
 {label:"Dia 13",title:"Redes",desc:"Domínio 4, partes 10 a 12",tasks:[
   ["n33","Estudar conectividade com a internet e com o on-premises","d4-10"],
   ["n34","Estudar segurança e desempenho de rede","d4-11"],
   ["n35","Estudar balanceamento e roteamento (Front Door, Application Gateway, Load Balancer, Traffic Manager)","d4-12"],
   ["k11","Lab 11 (peering, private endpoint e DNS privado)","laboratorios"],
   ["k12","Lab 12 (Traffic Manager e slots no App Service)","laboratorios"],
   ["n36","Simulado do Domínio 4","d4q"]]},
 {label:"Dia 14",title:"Simulados completos e fechamento",desc:"Simulados 2 e 3 + practice",tasks:[
   ["n37","Simulado 2 no modo prova","simulados"],
   ["n38","Fazer o practice assessment oficial (AI Skills Navigator)","ms"],
   ["n39","Assistir ao vídeo oficial de preparação","video"],
   ["n40","Simulado 3 no modo prova (meta: 85%) e revisar os erros","simulados"],
   ["n41","Ler Pegadinhas e cola duas vezes, incluindo os números","pegadinhas"],
   ["n42","Testar a interface no sandbox do exame","sandbox"]]},
 {label:"Prova",title:"Dia da prova",exam:true,desc:"",tasks:[
   ["n43","Ler só a tabela Pegadinhas e cola","pegadinhas"],
   ["n44","Fazer a prova: marcar e voltar nas difíceis",""]]}
];
var GO={simulados:["#simulados","Simulados"],pegadinhas:["#pegadinhas","Abrir"],marcadores:["#marcadores","Marcadores"],laboratorios:["#laboratorios","Labs"],relatos:["#relatos","Abrir"],
 ms:["https://aka.ms/AZ305-PA","Abrir ↗"],video:["https://aka.ms/AZ305-ExamPrep","Abrir ↗"],sandbox:["https://aka.ms/examdemo","Abrir ↗"]};

/* ---------- Banco de questões ---------- */
var Q=[
 // d1
 {"id":"a1","d":"d1","r":"lawdesign","p":"Uma empresa tem assinaturas em vários países. Os logs de recursos da União Europeia não podem sair da UE por exigência legal, e as demais regiões podem ser centralizadas. Cada equipe de aplicação deve consultar só os logs dos próprios recursos. Qual design de Log Analytics atende?","o":["Um workspace na UE para os recursos europeus e um workspace central para o restante, com modo de acesso baseado no contexto do recurso (resource-context)","Um workspace por equipe de aplicação, todos na mesma região","Uma storage account por equipe, com logs exportados em JSON","Um workspace único nos Estados Unidos com acesso no contexto do workspace para todas as equipes"],"c":0,"e":"Residência de dados é um motivo clássico para mais de um workspace (o workspace fica numa região). O acesso no contexto do recurso (resource-context) deixa cada equipe consultar só os logs dos recursos sobre os quais tem permissão. Um workspace único nos EUA viola o requisito legal."},
 {"id":"a2","d":"d1","r":"lawret","p":"Os logs de auditoria precisam ser retidos por sete anos por conformidade, mas só são consultados em investigações raras. Qual abordagem reduz o custo mantendo o dado no Azure Monitor?","o":["Aumentar a retenção interativa (analytics) do workspace para sete anos","Manter a retenção interativa curta e configurar a retenção total de longo prazo nas tabelas","Enviar tudo para um Event Hub com retenção máxima","Habilitar o Application Insights em cada recurso"],"c":1,"e":"A retenção total da tabela pode ser estendida por vários anos (a documentação fala em até 12 anos) enquanto a retenção interativa fica curta, o que custa menos. Estender a retenção interativa por sete anos é a opção mais cara. Event Hubs não é armazenamento de longo prazo."},
 {"id":"a3","d":"d1","r":"diag","p":"O time de segurança usa um SIEM de terceiros fora do Azure e precisa receber os logs de recursos do Azure quase em tempo real. Qual é o roteamento recomendado?","o":["Application Insights com amostragem de 100%","Diagnostic settings enviando para uma storage account e leitura em lote diária","Diagnostic settings enviando para um Event Hub, consumido pelo SIEM","Exportar o Activity log manualmente pelo portal toda semana"],"c":2,"e":"Diagnostic settings têm como destinos Log Analytics, storage account, Event Hubs e soluções de parceiros. O Event Hub é o destino indicado para streaming a ferramentas externas. Storage serve para arquivamento, não para tempo quase real."},
 {"id":"a4","d":"d1","r":"diag","p":"A auditoria exige guardar o Activity log da assinatura por mais tempo do que a retenção padrão e consultá-lo com KQL. Qual é a solução?","o":["Habilitar o soft delete na assinatura","Criar um alerta de Activity log","Copiar os eventos manualmente para uma planilha","Criar um diagnostic setting da assinatura enviando o Activity log para um workspace do Log Analytics"],"c":3,"e":"O Activity log é guardado por um período limitado na própria plataforma. Para reter mais e consultar com KQL, envie-o por um diagnostic setting para um workspace (ou storage, para arquivamento). Alertas apenas notificam."},
 {"id":"a5","d":"d1","r":"vminsights","p":"Uma empresa quer monitorar 300 VMs (Windows e Linux), com métricas de sistema operacional convidado, processos e mapa de dependências entre servidores, com configuração em escala. O que usar?","o":["VM insights com o Azure Monitor Agent e regras de coleta de dados (DCR)","Application Insights nas VMs","Azure Advisor","Somente métricas de plataforma das VMs"],"c":0,"e":"VM insights usa o Azure Monitor Agent e DCRs para coletar métricas e dados do convidado e mostrar o mapa de dependências. Métricas de plataforma não incluem dados do sistema operacional convidado. Application Insights mede aplicações, não a VM."},
 {"id":"a6","d":"d1","r":"appins","p":"Uma API em App Service chama vários serviços e o time quer rastrear transações distribuídas, encontrar dependências lentas e ver o mapa da aplicação. Qual recurso do Azure Monitor?","o":["VM insights","Application Insights (baseado em workspace)","Network Watcher","Azure Service Health"],"c":1,"e":"Application Insights é a solução de APM do Azure Monitor: rastreamento distribuído, Application Map, falhas e dependências. A versão baseada em workspace guarda os dados no Log Analytics."},
 {"id":"a7","d":"d1","r":"alerts","p":"Quando um alerta disparar, é preciso enviar e-mail e SMS ao plantão e executar um runbook de automação. A mesma configuração será reutilizada por dezenas de regras. O que criar?","o":["Um dashboard compartilhado","Uma regra de alerta por canal de notificação","Um action group com as notificações e ações, associado às regras","Uma política do Azure Policy"],"c":2,"e":"Action groups reúnem notificações e ações (e-mail, SMS, runbook, webhook, ITSM) e podem ser reutilizados por várias regras de alerta."},
 {"id":"a8","d":"d1","r":"sentinel","p":"Uma empresa precisa detectar ameaças correlacionando eventos do Azure, do Microsoft 365 e de servidores on-premises, com regras analíticas e resposta automatizada. Qual solução recomendar?","o":["Azure Advisor","Application Insights","Network Watcher","Microsoft Sentinel sobre um workspace do Log Analytics"],"c":3,"e":"Microsoft Sentinel é o SIEM/SOAR nativo do Azure: conectores de dados, regras analíticas, incidentes e playbooks. Ele é habilitado sobre um workspace do Log Analytics."},
 {"id":"a9","d":"d1","r":"lawplans","p":"Uma tabela personalizada recebe um grande volume de logs de depuração, consultados raramente e de forma simples, e o custo de ingestão está alto. Qual medida reduz o custo?","o":["Mudar o plano da tabela para Basic ou Auxiliary, conforme a necessidade de consulta","Duplicar o workspace","Aumentar a retenção interativa","Desativar o diagnostic setting de todas as tabelas"],"c":0,"e":"Os planos de tabela (Analytics, Basic e Auxiliary) permitem equilibrar custo e capacidade de consulta. Dados de volume alto e consulta rara são candidatos aos planos mais baratos, com consultas mais limitadas."},
 {"id":"a10","d":"d1","r":"ciam","p":"Um aplicativo de varejo vai ter milhões de consumidores que se cadastram com e-mail ou conta social (Google, Facebook), com a identidade visual da marca na tela de entrada. Qual solução de identidade?","o":["Convidados B2B no tenant corporativo","Microsoft Entra External ID (tenant externo, para clientes)","Microsoft Entra Domain Services","Federação com AD FS"],"c":1,"e":"Entra External ID para clientes (CIAM) atende cadastro e login de consumidores com provedores sociais e personalização da experiência. B2B é para colaboração com parceiros que usam identidades corporativas."},
 {"id":"a11","d":"d1","r":"b2b","p":"Parceiros de várias empresas precisam acessar um aplicativo interno usando as próprias contas corporativas, sem que a TI crie senhas novas. O que usar?","o":["Azure Bastion","Contas locais criadas no tenant com senha temporária","Microsoft Entra B2B (usuários convidados)","Microsoft Entra Domain Services"],"c":2,"e":"B2B convida identidades externas como guests, que se autenticam no provedor de origem. Assim a TI não gerencia credenciais dos parceiros."},
 {"id":"a12","d":"d1","r":"hybrid","p":"A empresa tem um AD DS on-premises e quer SSO na nuvem com o mínimo de infraestrutura local, de modo que os usuários continuem entrando mesmo se o ambiente on-premises ficar indisponível. Qual método de autenticação?","o":["Autenticação por certificado em cada servidor","Federação com AD FS","Pass-through authentication","Password hash synchronization"],"c":3,"e":"Com a sincronização de hash de senha, a validação ocorre na nuvem, então o login continua mesmo com o on-premises fora do ar, e não exige infraestrutura extra. PTA e AD FS dependem de agentes ou servidores on-premises disponíveis."},
 {"id":"a13","d":"d1","r":"hybrid","p":"Uma política interna proíbe armazenar qualquer derivação de senha na nuvem, e a validação deve acontecer no AD on-premises, sem montar uma infraestrutura de federação. Qual método?","o":["Pass-through authentication, com agentes on-premises","Somente contas na nuvem","Microsoft Entra Domain Services","Password hash synchronization"],"c":0,"e":"A pass-through authentication valida a senha diretamente no AD DS por agentes leves, sem guardar hash na nuvem e sem a complexidade do AD FS."},
 {"id":"a14","d":"d1","r":"cloudsync","p":"Uma organização tem várias florestas AD desconectadas (após aquisições) e quer sincronizar identidades para o Microsoft Entra ID com agentes leves, sem um servidor de sincronização completo. O que escolher?","o":["Application Proxy","Microsoft Entra Cloud Sync","Importar usuários por CSV a cada mês","Entra Domain Services"],"c":1,"e":"O Cloud Sync usa agentes de provisionamento leves e suporta cenários de várias florestas, inclusive desconectadas, com gerenciamento na nuvem."},
 {"id":"a15","d":"d1","r":"ca","p":"Administradores devem usar MFA sempre, e o aplicativo financeiro só pode ser acessado de dispositivos compatíveis (compliant) e a partir de países autorizados. Qual recurso aplica essas regras?","o":["Network security groups","Resource locks","Políticas de Conditional Access","Azure Policy"],"c":2,"e":"Conditional Access avalia sinais (usuário, local, dispositivo, risco, aplicativo) e exige controles como MFA ou dispositivo compatível. Ele depende de licenciamento Microsoft Entra ID P1 ou superior."},
 {"id":"a16","d":"d1","r":"pim","p":"Administradores precisam das roles de alto privilégio apenas quando necessário, com aprovação, justificativa e expiração automática, e o time quer trilha de auditoria. O que usar?","o":["Uma conta compartilhada de emergência","Blueprints","Atribuição permanente da role Owner","Privileged Identity Management com atribuições elegíveis"],"c":3,"e":"O PIM oferece acesso just-in-time: atribuições elegíveis que são ativadas por tempo limitado, com aprovação, MFA, justificativa e auditoria. Ele requer licenciamento Entra ID P2 ou Governance."},
 {"id":"a17","d":"d1","r":"rbac","p":"Uma equipe de desenvolvimento precisa criar e gerenciar VMs apenas no resource group rg-dev, sem acesso ao restante da assinatura e sem gerenciar permissões de outros usuários. Qual design de acesso?","o":["Atribuir a role Virtual Machine Contributor a um grupo do Entra, com escopo no rg-dev","Criar uma role de administrador global do Entra","Compartilhar a chave da conta de armazenamento","Atribuir Owner na assinatura a cada desenvolvedor"],"c":0,"e":"Princípio do menor privilégio: role específica, atribuída a um grupo, no menor escopo necessário (o resource group). Owner permitiria gerenciar acessos e todo o restante."},
 {"id":"a18","d":"d1","r":"mi","p":"Uma aplicação em uma única VM precisa ler segredos do Key Vault sem armazenar credenciais. O ciclo de vida da identidade deve acompanhar o da VM. Qual solução?","o":["Service principal com segredo no arquivo de configuração","Identidade gerenciada atribuída ao sistema (system-assigned) e a role Key Vault Secrets User","Chave da storage account no código","Usuário compartilhado com MFA desativado"],"c":1,"e":"A identidade gerenciada atribuída ao sistema nasce e morre com o recurso e dispensa credenciais no código. A role Key Vault Secrets User dá leitura de segredos pelo RBAC."},
 {"id":"a19","d":"d1","r":"mi","p":"Dez Function Apps e três VMs precisam do mesmo acesso a uma conta de armazenamento, e a identidade deve existir independentemente de cada recurso. O que usar?","o":["Um usuário convidado B2B","Uma identidade atribuída ao sistema em cada recurso","Uma identidade gerenciada atribuída ao usuário (user-assigned) compartilhada","Uma chave de acesso da conta"],"c":2,"e":"A identidade atribuída ao usuário é um recurso próprio, reutilizável por vários recursos e com ciclo de vida independente, o que simplifica a concessão de acesso uma só vez."},
 {"id":"a20","d":"d1","r":"appproxy","p":"Um site interno com autenticação integrada do Windows deve ser publicado para usuários remotos com pré-autenticação do Entra ID, sem VPN e sem abrir portas de entrada no firewall. Qual solução?","o":["Azure Bastion","NAT Gateway","Application Gateway com IP público apontando para o servidor","Microsoft Entra Application Proxy com conectores on-premises"],"c":3,"e":"O Application Proxy publica aplicações web internas por meio de conectores que fazem conexões de saída, aplica pré-autenticação e Conditional Access e dispensa VPN e portas de entrada."},
 {"id":"a21","d":"d1","r":"eds","p":"Aplicações legadas migradas para VMs no Azure precisam de LDAP, Kerberos/NTLM e ingresso em domínio, e a empresa não quer implantar e manter controladores de domínio. O que usar?","o":["Microsoft Entra Domain Services","Entra Application Proxy","Azure Front Door","Entra B2B"],"c":0,"e":"O Domain Services é um domínio gerenciado (LDAP, Kerberos, NTLM, ingresso em domínio, Group Policy) sem a administração de controladores de domínio."},
 {"id":"a22","d":"d1","r":"arc","p":"Servidores físicos on-premises e VMs em outra nuvem devem receber Azure Policy, RBAC e Defender for Cloud como se fossem recursos do Azure. O que implantar?","o":["Azure Bastion","Azure Arc-enabled servers","Azure Site Recovery","Azure Migrate"],"c":1,"e":"O Azure Arc projeta servidores de fora do Azure no Azure Resource Manager, permitindo governança, RBAC, Policy e segurança no mesmo plano de controle."},
 {"id":"a23","d":"d1","r":"mhsm","p":"Uma instituição financeira exige chaves protegidas por HSM em um pool dedicado, de locatário único, sob controle exclusivo da instituição. O que recomendar?","o":["Application Configuration","Key Vault Standard","Azure Key Vault Managed HSM","Armazenar chaves em uma storage account"],"c":2,"e":"O Managed HSM é um serviço de HSM de locatário único, totalmente gerenciado, com o domínio de segurança sob controle do cliente. O Key Vault Standard usa proteção por software."},
 {"id":"a24","d":"d1","r":"kv","p":"Os certificados TLS de dezenas de aplicações vencem com frequência. A equipe quer emissão e renovação automáticas pela autoridade certificadora integrada. O que usar?","o":["Scripts manuais em cada VM","Arquivos .pfx em uma storage account","Um segredo com a senha do certificado","Certificados do Key Vault com política de renovação e uma CA integrada"],"c":3,"e":"O Key Vault gerencia o ciclo de vida de certificados, com renovação automática e integração com autoridades certificadoras como DigiCert e GlobalSign."},
 {"id":"a25","d":"d1","r":"kvrbac","p":"Qual é o modelo de permissões recomendado para novos cofres do Key Vault, para ter controle centralizado e atribuições granulares?","o":["Azure RBAC","SAS tokens","Chaves compartilhadas","Access policies do cofre"],"c":0,"e":"A documentação recomenda o Azure RBAC para o plano de dados do Key Vault: modelo unificado, com escopo, auditoria e integração com PIM."},
 {"id":"a26","d":"d1","r":"kvbp","p":"Chaves do Key Vault protegem discos e bancos de dados. Como proteger contra exclusão acidental ou maliciosa que causaria perda de dados criptografados?","o":["Desligar o diagnóstico","Habilitar soft delete e purge protection","Duplicar as chaves em outra assinatura","Usar o tier Basic"],"c":1,"e":"Soft delete mantém o objeto excluído por um período de retenção e a purge protection impede a eliminação definitiva até o fim desse período, mesmo por administradores."},
 {"id":"a27","d":"d1","r":"pl","p":"O Key Vault só pode ser acessado por recursos de uma rede virtual, sem exposição à internet pública. Qual configuração?","o":["Um endereço IP público no cofre","Tag NetworkRestricted","Private endpoint para o cofre e acesso à rede pública desabilitado","Somente uma regra de NSG na sub-rede de origem"],"c":2,"e":"O private endpoint dá ao cofre um IP privado na VNet. Desabilitar o acesso público garante que o tráfego passe só pelo caminho privado."},
 {"id":"a28","d":"d1","r":"mg","p":"Uma empresa tem 30 assinaturas de produção e desenvolvimento em várias unidades de negócio e quer aplicar políticas e atribuições de RBAC por ambiente de forma herdada. Como estruturar?","o":["Um resource group por pessoa","Políticas aplicadas manualmente em cada recurso","Uma assinatura única com 30 resource groups","Hierarquia de management groups (por exemplo, por ambiente e carga de trabalho), com política e RBAC atribuídos nos grupos"],"c":3,"e":"Management groups organizam assinaturas em hierarquia, e políticas e atribuições de RBAC aplicadas a eles são herdadas pelas assinaturas abaixo. É a base das landing zones."},
 {"id":"a29","d":"d1","r":"landing","p":"Duas unidades de negócio precisam de faturamento separado e de cotas independentes, para que o consumo de uma não afete a outra. Qual é o limite de gerenciamento adequado?","o":["Assinaturas separadas","Tags diferentes","Regiões diferentes","Resource groups separados"],"c":0,"e":"A assinatura é a unidade de faturamento, de cotas e de limites de escala. Resource groups e tags organizam, mas não separam cobrança nem cotas."},
 {"id":"a30","d":"d1","r":"locks","p":"É preciso impedir que o resource group de produção seja excluído por engano, inclusive por usuários com a role Owner, mas as alterações normais devem continuar permitidas. O que aplicar?","o":["Azure Policy com efeito audit","Resource lock do tipo CanNotDelete","Resource lock do tipo ReadOnly","Remover a role Owner de todos"],"c":1,"e":"CanNotDelete permite ler e modificar, mas bloqueia a exclusão. ReadOnly impediria também as alterações. Para remover o lock é preciso permissão específica, o que protege contra enganos."},
 {"id":"a31","d":"d1","r":"tags","p":"O financeiro exige a tag centrodecusto em todos os recursos, herdada do resource group quando ausente, para rateio de custos. Qual abordagem?","o":["Azure Advisor","Tags aplicadas manualmente por cada equipe","Azure Policy com o efeito modify para herdar a tag do resource group (e deny para exigir onde cabe)","Resource lock"],"c":2,"e":"Tags não são herdadas por padrão. Uma política com efeito modify pode copiar a tag do resource group, e o efeito deny exige a tag na criação. Isso automatiza e dá consistência."},
 {"id":"a32","d":"d1","r":"policy","p":"A empresa precisa garantir que nenhuma conta de armazenamento permita acesso público a blobs em todas as assinaturas, ver o nível de conformidade e corrigir os recursos já existentes. Qual solução?","o":["Um alerta de métrica","Uma role personalizada de RBAC","Um NSG por conta","Uma iniciativa do Azure Policy atribuída ao management group, com remediation tasks"],"c":3,"e":"Azure Policy avalia a conformidade em escala, e efeitos como deny, modify e deployIfNotExists impedem ou corrigem desvios. As remediation tasks corrigem recursos existentes. RBAC controla quem pode agir, não o estado dos recursos."},
 {"id":"a33","d":"d1","r":"defender","p":"A empresa precisa avaliar a postura de segurança das assinaturas contra padrões regulatórios (como ISO 27001 e PCI DSS), com recomendações priorizadas. O que usar?","o":["Microsoft Defender for Cloud, com o painel de conformidade regulatória","Azure Monitor Metrics","Application Insights","Azure Cost Management"],"c":0,"e":"O Defender for Cloud mede a postura (CSPM), mapeia recomendações para padrões regulatórios e mostra o progresso de conformidade."},
 {"id":"a34","d":"d1","r":"accessrev","p":"A cada trimestre, os donos de grupos devem recertificar quem ainda precisa de acesso, especialmente usuários convidados, removendo automaticamente quem não for aprovado. Qual recurso?","o":["Blueprints","Access reviews do Microsoft Entra ID Governance","Conditional Access","Azure Policy"],"c":1,"e":"As access reviews automatizam a recertificação periódica de acesso a grupos, aplicativos e roles, com remoção dos não aprovados."},
 {"id":"a35","d":"d1","r":"entitle","p":"Parceiros externos devem solicitar um pacote de acessos (grupos, aplicativos e sites) com aprovação do patrocinador e expiração automática. Qual recurso?","o":["Resource locks","Application Proxy","Entitlement management com access packages","PIM para roles do Azure"],"c":2,"e":"O entitlement management agrupa recursos em access packages, com fluxo de solicitação, aprovação, prazo de validade e revisões."},
 {"id":"a36","d":"d1","r":"lifecycle","p":"O RH quer automatizar as tarefas de entrada, mudança de área e saída de colaboradores (criar contas, adicionar a grupos, desativar o acesso). Qual recurso do Entra ID Governance?","o":["Access reviews","Conditional Access","Identity Protection","Lifecycle workflows"],"c":3,"e":"Lifecycle workflows automatizam o ciclo joiner, mover e leaver com tarefas disparadas por atributos como data de admissão e de desligamento."},
 // d2
 {"id":"b1","d":"d2","r":"sqlmi","p":"Uma empresa vai migrar um SQL Server on-premises que usa SQL Server Agent, consultas entre bancos e linked servers, com o mínimo de alterações e sem gerenciar o sistema operacional. Qual serviço?","o":["Azure SQL Managed Instance","SQL Server em VM do Azure","Azure Database for MySQL","Azure SQL Database (banco único)"],"c":0,"e":"O Managed Instance oferece quase total compatibilidade com o SQL Server (Agent, consultas entre bancos, linked servers) como PaaS. O banco único não cobre todos esses recursos. A VM exigiria gerenciar o sistema operacional."},
 {"id":"b2","d":"d2","r":"sqlsls","p":"Uma aplicação nova tem uso intermitente e imprevisível, com longos períodos ociosos, e o custo deve acompanhar o consumo, pausando a computação quando não há uso. Qual opção do Azure SQL Database?","o":["Provisionado General Purpose, com vCores fixos","Camada de computação serverless (vCore) com pausa automática","Business Critical","Elastic pool com 100 bancos"],"c":1,"e":"No serverless, a computação escala automaticamente dentro de um intervalo e é cobrada por segundo de uso, com pausa automática em ociosidade (só o armazenamento é cobrado)."},
 {"id":"b3","d":"d2","r":"hyperscale","p":"Uma base de dados de dezenas de terabytes precisa de backups e restaurações rápidos, crescimento automático do armazenamento e réplicas de leitura adicionais sem copiar todos os dados. Qual camada?","o":["Business Critical com disco local","General Purpose","Hyperscale","Basic (DTU)"],"c":2,"e":"A camada Hyperscale usa arquitetura de armazenamento desacoplada, com capacidade muito maior, backups por snapshot, restauração rápida e réplicas nomeadas de leitura."},
 {"id":"b4","d":"d2","r":"elastic","p":"Uma plataforma SaaS tem 200 bancos de clientes no Azure SQL Database, cada um com picos em momentos diferentes. Como reduzir o custo mantendo o desempenho?","o":["Hyperscale para todos","Migrar para arquivos em Blob","Um banco provisionado grande para cada cliente","Um elastic pool compartilhando os recursos entre os bancos"],"c":3,"e":"Elastic pools compartilham eDTUs ou vCores entre bancos com picos em horários diferentes, o que custa menos do que dimensionar cada banco para o pior caso."},
 {"id":"b5","d":"d2","r":"sqlchoose","p":"Um software de terceiros exige acesso ao sistema operacional e instalação de agentes e de uma versão específica do SQL Server, sem suporte a PaaS. Qual alternativa?","o":["SQL Server em uma VM do Azure (IaaS)","Azure Cosmos DB","Azure SQL Managed Instance","Azure SQL Database"],"c":0,"e":"Somente o SQL Server em VM oferece controle do sistema operacional e de versões e instalações personalizadas. Os serviços PaaS não dão acesso ao sistema operacional."},
 {"id":"b6","d":"d2","r":"sqlvcore","p":"A empresa possui licenças de SQL Server com Software Assurance e quer reduzir custo, além de escalar computação e armazenamento de forma independente e usar reservas de capacidade. Qual modelo de compra?","o":["DTU","vCore","Somente serverless sem licença","Basic"],"c":1,"e":"O modelo vCore permite Azure Hybrid Benefit, reservas de capacidade e escala independente de computação e armazenamento. O modelo DTU empacota recursos e não permite esses ajustes."},
 {"id":"b7","d":"d2","r":"readscale","p":"Relatórios pesados estão degradando as transações no banco principal do Azure SQL. O time quer isolá-los sem custo adicional de uma nova cópia. Qual recurso aproveitar?","o":["Mudar para a camada Basic","Desligar o TDE","A réplica de leitura incluída na camada Business Critical, com ApplicationIntent=ReadOnly","Exportar um .bacpac toda noite"],"c":2,"e":"As camadas Premium e Business Critical incluem uma réplica secundária de leitura. Basta direcionar o tráfego de relatórios com ApplicationIntent=ReadOnly, sem pagar por outra réplica."},
 {"id":"b8","d":"d2","r":"alwaysenc","p":"Números de documentos de clientes devem permanecer criptografados mesmo para DBAs e para operadores da nuvem, e só a aplicação cliente deve ter acesso ao texto claro. Qual recurso?","o":["Dynamic data masking","Firewall do servidor","TDE com chave gerenciada pelo serviço","Always Encrypted"],"c":3,"e":"No Always Encrypted a criptografia e a descriptografia ocorrem no driver do cliente, e as chaves nunca são reveladas ao mecanismo do banco. O TDE protege dados em repouso, mas o servidor vê o texto claro."},
 {"id":"b9","d":"d2","r":"dmask","p":"Analistas de suporte precisam consultar a tabela de clientes, mas só devem ver parte do e-mail e do telefone (por exemplo, aXXX@XXXX.com). Qual recurso, sem alterar o dado armazenado?","o":["Dynamic data masking","Always Encrypted","TDE","Geo-replicação"],"c":0,"e":"O dynamic data masking ofusca dados sensíveis nos resultados das consultas para usuários sem privilégio, sem alterar o dado armazenado. Não é um controle de criptografia."},
 {"id":"b10","d":"d2","r":"pg","p":"Uma aplicação já usa PostgreSQL e precisa de um serviço gerenciado com alta disponibilidade entre zonas de disponibilidade e backups automáticos, com mudanças mínimas no código. O que recomendar?","o":["Azure SQL Database","Azure Database for PostgreSQL flexible server com alta disponibilidade redundante entre zonas","Cosmos DB for NoSQL","Tabelas do Azure Storage"],"c":1,"e":"O flexible server é o serviço gerenciado de PostgreSQL, com opção de HA redundante entre zonas, backups automáticos e compatibilidade com o ecossistema PostgreSQL."},
 {"id":"b11","d":"d2","r":"geo","p":"Usuários na Europa e na Ásia fazem leituras intensas num banco cujas gravações ocorrem em uma única região. Como oferecer leituras locais de baixa latência no Azure SQL Database?","o":["Duplicar o banco manualmente todo mês","Colocar o banco em uma storage account","Active geo-replication com secundárias legíveis nessas regiões","Um elastic pool em cada região sem replicação"],"c":2,"e":"A active geo-replication cria secundárias legíveis em outras regiões (até quatro), úteis para leitura local e como destino de failover manual."},
 {"id":"b12","d":"d2","r":"cosmos","p":"Uma aplicação global precisa armazenar documentos JSON com latência de milissegundos de um dígito em qualquer região, escrita em várias regiões e esquema flexível. Qual serviço?","o":["Azure Table Storage em uma região","Azure Files","Azure SQL Database","Azure Cosmos DB for NoSQL"],"c":3,"e":"O Cosmos DB é um banco distribuído globalmente, com SLAs de latência, escrita em várias regiões e modelo de documentos flexível."},
 {"id":"b13","d":"d2","r":"cosmoscons","p":"Num carrinho de compras no Cosmos DB, cada usuário deve ler as próprias escritas em ordem, com bom equilíbrio entre latência, custo e consistência. Qual nível?","o":["Session","Eventual","Bounded staleness com K = 1","Strong"],"c":0,"e":"Session garante leitura das próprias escritas e leituras monotônicas dentro da sessão, com latência e custo baixos. É o nível padrão e o mais usado."},
 {"id":"b14","d":"d2","r":"cosmosauto","p":"Um contêiner do Cosmos DB em produção tem tráfego com picos de até dez vezes a média, em horários variáveis, e a equipe não quer estimar a capacidade manualmente. Qual opção de capacidade?","o":["Throughput manual fixo no pico","Throughput com autoscale","Consistência Strong","Aumentar a quantidade de índices"],"c":1,"e":"O autoscale ajusta o throughput automaticamente entre 10% e 100% do máximo configurado. Para cargas esporádicas e de desenvolvimento, serverless também é uma opção; para picos variáveis em produção, autoscale é o indicado."},
 {"id":"b15","d":"d2","r":"sa","p":"Uma aplicação guarda bilhões de entidades simples de chave e valor, sem relacionamentos e sem necessidade de distribuição global, ao menor custo possível. O que escolher?","o":["Azure SQL Hyperscale","Azure NetApp Files","Azure Table Storage","Cosmos DB com escrita em várias regiões"],"c":2,"e":"O Table Storage é um armazenamento NoSQL de chave e atributos, econômico e simples. Se fosse necessária distribuição global e baixa latência, o Cosmos DB for Table seria a evolução."},
 {"id":"b16","d":"d2","r":"tiers","p":"Uma empresa de mídia guarda milhões de imagens e vídeos para streaming e download por URL, com acesso por HTTP, com custo otimizado. Qual tipo de armazenamento?","o":["Azure Disk","Azure SQL Database","Azure Queue Storage","Azure Blob Storage"],"c":3,"e":"Blob Storage é o armazenamento de objetos para dados não estruturados em grande escala, com acesso por HTTP e camadas de custo (hot, cool, cold e archive)."},
 {"id":"b17","d":"d2","r":"files","p":"Servidores de arquivos on-premises (SMB) devem ir para a nuvem com autenticação por AD, mantendo cache local rápido nas filiais. Qual solução?","o":["Azure Files com Azure File Sync","Azure Blob Storage com SAS","Azure Table Storage","Azure Queue Storage"],"c":0,"e":"O Azure Files oferece compartilhamentos SMB gerenciados, e o Azure File Sync mantém o cache local em servidores Windows, sincronizado com a nuvem."},
 {"id":"b18","d":"d2","r":"anf","p":"Uma carga corporativa (por exemplo, SAP ou Oracle) precisa de arquivos NFS ou SMB com latência submilissegundo e altos níveis de desempenho, com snapshots e replicação entre regiões. Qual serviço?","o":["Azure Queue Storage","Azure NetApp Files","Azure Blob Storage na camada cool","Azure Table Storage"],"c":1,"e":"O Azure NetApp Files é um serviço de arquivos de alto desempenho (NFS e SMB) para cargas corporativas com baixa latência, snapshots e replicação."},
 {"id":"b19","d":"d2","r":"adls","p":"Um data lake para análise de big data precisa de namespace hierárquico, ACLs no padrão POSIX e compatibilidade com Spark e Hadoop. O que usar?","o":["Disco gerenciado","Cosmos DB","Storage account com namespace hierárquico habilitado (Data Lake Storage Gen2)","Azure Files Premium"],"c":2,"e":"O Data Lake Storage Gen2 é a conta de armazenamento com namespace hierárquico: diretórios reais, ACLs POSIX e otimização para análise."},
 {"id":"b20","d":"d2","r":"lifecyc","p":"Logs de aplicação são acessados com frequência nos primeiros 30 dias, raramente depois e devem ser mantidos por sete anos pelo menor custo. Como automatizar?","o":["Mover os blobs manualmente a cada mês","Manter tudo em hot","Mudar a conta para LRS","Política de lifecycle management movendo de hot para cool e archive, e excluindo ao fim do prazo"],"c":3,"e":"O lifecycle management aplica regras baseadas em idade ou último acesso para mudar de camada e excluir, sem trabalho manual. Lembre das penalidades de exclusão antecipada e que archive é offline (reidratação)."},
 {"id":"b21","d":"d2","r":"immut","p":"Uma regra regulatória exige que registros financeiros não possam ser alterados ou excluídos por um período definido, nem por administradores. Qual recurso do Blob Storage?","o":["Imutabilidade (WORM) com política de retenção baseada em tempo","Soft delete com retenção de 1 dia","Lifecycle com exclusão","Camada archive apenas"],"c":0,"e":"A política de imutabilidade baseada em tempo (WORM) impede alterar e excluir blobs durante a retenção, atendendo requisitos como SEC 17a-4 e similares. Soft delete é recuperável, não imutável."},
 {"id":"b22","d":"d2","r":"redund","p":"Os dados devem sobreviver tanto à falha de uma zona de disponibilidade quanto à perda total de uma região, e a aplicação não precisa ler do secundário. Qual redundância mais adequada?","o":["ZRS","GZRS","GRS com acesso de leitura (RA-GRS)","LRS"],"c":1,"e":"O GZRS replica de forma síncrona entre zonas na região primária (ZRS) e de forma assíncrona para uma região secundária. Protege contra falha de zona e de região. O GRS usa LRS no primário, sem proteção contra zona."},
 {"id":"b23","d":"d2","r":"redund","p":"Uma conta de armazenamento numa região com zonas precisa tolerar a falha de um datacenter (zona), sem replicação para outra região e com o menor custo que atenda. O que escolher?","o":["GZRS","LRS","ZRS","GRS"],"c":2,"e":"O ZRS replica os dados de forma síncrona entre três zonas na mesma região. LRS não protege contra falha de datacenter. GRS e GZRS custam mais e adicionam replicação regional não exigida."},
 {"id":"b24","d":"d2","r":"authz","p":"Um parceiro precisa baixar um único blob por 24 horas, e a empresa não quer compartilhar chaves da conta e prefere credenciais do Entra ID. Qual solução?","o":["Compartilhar a chave de acesso da conta","Tornar o contêiner público","SAS de conta assinada com a chave da conta","SAS de delegação de usuário (user delegation SAS)"],"c":3,"e":"A SAS de delegação de usuário é assinada com credenciais do Entra ID, e não com a chave da conta, e dá acesso limitado no tempo e no escopo. É a opção recomendada de SAS."},
 {"id":"b25","d":"d2","r":"adf","p":"A empresa precisa orquestrar pipelines ETL/ELT agendados que copiam dados de bancos on-premises e de SaaS para um data lake, com baixo código e centenas de conectores. Qual serviço?","o":["Azure Data Factory, com integration runtime auto-hospedado para o on-premises","Azure Stream Analytics","Azure Queue Storage","Azure Bastion"],"c":0,"e":"O Data Factory orquestra movimentação e transformação de dados com muitos conectores, e o integration runtime auto-hospedado alcança fontes em redes privadas."},
 {"id":"b26","d":"d2","r":"synapse","p":"Uma equipe de dados quer uma plataforma analítica unificada com data warehouse SQL, Spark e pipelines no mesmo ambiente. Qual serviço do Azure oferece essa combinação de análise empresarial?","o":["Azure Load Balancer","Azure Synapse Analytics (ou Microsoft Fabric como plataforma SaaS)","Azure Cache for Redis","Azure Event Grid"],"c":1,"e":"O Synapse Analytics integra data warehouse SQL, Spark e pipelines. O Microsoft Fabric é a plataforma analítica SaaS unificada da Microsoft."},
 {"id":"b27","d":"d2","r":"asa","p":"Telemetria de sensores chega pelo IoT Hub e deve ser analisada em tempo real com consultas semelhantes a SQL em janelas de tempo, com resultados enviados para um painel. Qual serviço?","o":["Azure Backup","Azure Files","Azure Stream Analytics","Azure Data Factory com gatilho diário"],"c":2,"e":"O Stream Analytics processa fluxos em tempo real com uma linguagem SQL, janelas de tempo e várias saídas, sem gerenciar servidores."},
 {"id":"b28","d":"d2","r":"dbx","p":"Cientistas de dados precisam de notebooks colaborativos com Apache Spark gerenciado para engenharia de dados e machine learning em grande escala. Qual serviço?","o":["Azure SQL Database","Azure Load Balancer","Azure Key Vault","Azure Databricks"],"c":3,"e":"O Azure Databricks é a plataforma Apache Spark gerenciada com notebooks colaborativos para engenharia de dados e machine learning."},
 // d3
 {"id":"c1","d":"d3","r":"rto","p":"A diretoria define que, em caso de desastre, a aplicação pode perder no máximo 15 minutos de dados e deve voltar a operar em até 4 horas. Qual métrica determina a frequência necessária de replicação ou backup?","o":["RPO (15 minutos)","SLA composto","MTBF","RTO (4 horas)"],"c":0,"e":"O RPO é a perda máxima de dados aceitável e define a frequência de replicação ou backup. O RTO é o tempo máximo para restaurar o serviço e define o tipo de estratégia de recuperação (restaurar, standby morno ou ativo)."},
 {"id":"c2","d":"d3","r":"asrarch","p":"Um conjunto de VMs de aplicação em East US precisa de recuperação de desastre em outra região, com ordem de inicialização entre camadas e testes de failover sem impacto na produção. O que usar?","o":["Snapshots dos discos em uma storage account LRS","Azure Site Recovery com plano de recuperação e failover de teste","Azure Backup com restauração manual","Availability set na mesma região"],"c":1,"e":"O Site Recovery replica VMs entre regiões; os planos de recuperação orquestram a ordem e os scripts, e o failover de teste valida o DR em uma rede isolada sem afetar a produção."},
 {"id":"c3","d":"d3","r":"asr","p":"Servidores VMware e físicos on-premises devem ter o Azure como site de recuperação de desastre, com replicação contínua e failover quando o datacenter falhar. Qual serviço?","o":["Azure Migrate apenas para avaliar","Azure Front Door","Azure Site Recovery","Azure Backup somente"],"c":2,"e":"O Site Recovery suporta DR de VMware, Hyper-V e servidores físicos para o Azure. O Backup protege dados por pontos de restauração, mas não oferece failover orquestrado."},
 {"id":"c4","d":"d3","r":"vmbk","p":"As VMs do Azure precisam de backups diários consistentes com a aplicação, com retenção de longo prazo e restauração de VM inteira ou de arquivos. Qual solução?","o":["Cópias manuais de discos","Azure Site Recovery","Deployment slots","Azure Backup com Recovery Services vault e uma política de backup"],"c":3,"e":"O Azure Backup protege VMs com snapshots consistentes com a aplicação, política de retenção (diária, semanal, mensal, anual) e restauração de disco, VM ou arquivos."},
 {"id":"c5","d":"d3","r":"rsv","p":"Se a região primária ficar indisponível, o time precisa restaurar VMs a partir dos backups na região pareada. Como configurar o cofre?","o":["Redundância geográfica (GRS) do cofre com Cross Region Restore habilitado","Cofre com LRS","Um cofre por VM","Snapshots em discos premium"],"c":0,"e":"Com redundância GRS e Cross Region Restore, os backups ficam replicados e podem ser restaurados na região secundária, inclusive durante uma interrupção regional."},
 {"id":"c6","d":"d3","r":"mua","p":"Um administrador comprometido poderia excluir ou reduzir a retenção dos backups, como em um ataque de ransomware. Qual controle exige aprovação de uma segunda parte para operações críticas?","o":["Redundância ZRS do cofre","Autorização multiusuário (MUA) com Resource Guard","Somente soft delete","Tags no cofre"],"c":1,"e":"A MUA usa um Resource Guard, em outra assinatura e sob outro responsável, para autorizar operações destrutivas no cofre. Combinada a soft delete e cofre imutável, protege os backups."},
 {"id":"c7","d":"d3","r":"sqlbackup","p":"O Azure SQL Database já faz backups automáticos, mas a auditoria exige guardar backups completos mensais por 10 anos. O que configurar?","o":["Exportar .bacpac manualmente","Elastic pool","Política de retenção de longo prazo (LTR)","Aumentar a retenção do point-in-time restore para 10 anos"],"c":2,"e":"A retenção de longo prazo (LTR) guarda backups completos semanais, mensais ou anuais por até 10 anos. A restauração em ponto no tempo (PITR) tem janela curta."},
 {"id":"c8","d":"d3","r":"sqlbk","p":"Um SQL Server em VM do Azure precisa de backups de log a cada 15 minutos e restauração em ponto no tempo, gerenciados centralmente. Qual solução?","o":["Snapshots de disco sem coordenação com o SQL","Azure Site Recovery apenas","Copiar arquivos .bak por FTP","Azure Backup para SQL Server em VM do Azure, com Recovery Services vault"],"c":3,"e":"O Azure Backup tem proteção nativa de cargas SQL em VM, com backups completos, diferenciais e de log e restauração em ponto no tempo, gerenciados no cofre."},
 {"id":"c9","d":"d3","r":"cosmosbk","p":"Um desenvolvedor excluiu um contêiner do Cosmos DB por engano, e a equipe quer restaurar a um instante anterior, escolhendo o momento exato dentro da janela. Qual modo de backup?","o":["Backup contínuo, com restauração em ponto no tempo","Backup periódico sem alterações","Exportar JSON manualmente","Consistência Strong"],"c":0,"e":"O backup contínuo permite restauração em ponto no tempo, com janela de 7, 30 ou 35 dias conforme a camada. O periódico restaura por snapshots, por solicitação ao suporte."},
 {"id":"c10","d":"d3","r":"pitr","p":"Um contêiner de Blob Storage com blocos precisa ser revertido ao estado de ontem após uma exclusão em massa. Quais recursos devem ser habilitados para a restauração em ponto no tempo?","o":["Replicação de objetos sem versionamento","Blob soft delete, versionamento e change feed, e então o point-in-time restore","Somente a camada archive","Somente tags de índice"],"c":1,"e":"O point-in-time restore para block blobs depende de soft delete, versionamento e change feed habilitados. Ele reverte o conjunto de blobs de um contêiner a um instante anterior."},
 {"id":"c11","d":"d3","r":"filesbk","p":"Usuários excluem arquivos de um compartilhamento do Azure Files, e a equipe quer restaurar arquivos individuais e o compartilhamento inteiro, com política de retenção. O que usar?","o":["Cópia manual para outro compartilhamento","Azure Site Recovery","Azure Backup para Azure Files (snapshots do compartilhamento)","Replicação de objetos"],"c":2,"e":"O Azure Backup gerencia snapshots de compartilhamentos do Azure Files com políticas de retenção, e restaura arquivos ou o compartilhamento inteiro. O soft delete de share protege contra exclusão do compartilhamento."},
 {"id":"c12","d":"d3","r":"mars","p":"Servidores Windows on-premises precisam fazer backup de arquivos e pastas para o Azure sem instalar um servidor de backup dedicado. Qual componente?","o":["Azure Site Recovery Mobility service","Azure Data Box","AzCopy agendado","Agente MARS (Microsoft Azure Recovery Services)"],"c":3,"e":"O agente MARS faz backup de arquivos, pastas e estado do sistema direto para um Recovery Services vault, sem servidor de backup intermediário."},
 {"id":"c13","d":"d3","r":"azones","p":"Uma camada web em VMs precisa do maior SLA de disponibilidade para VMs, e a região tem zonas de disponibilidade. Qual design?","o":["VMs distribuídas em duas ou mais zonas de disponibilidade, atrás de um Standard Load Balancer","Todas as VMs em uma única zona","Availability set com uma só VM","VM única com disco Premium"],"c":0,"e":"Distribuir instâncias entre zonas protege contra falha de datacenter e oferece o SLA mais alto de VMs. O Standard Load Balancer zone-redundant distribui o tráfego."},
 {"id":"c14","d":"d3","r":"avset","p":"Em uma região sem zonas de disponibilidade, é preciso proteger VMs de manutenção planejada e de falhas de rack no mesmo datacenter. O que usar?","o":["Proximity placement group","Availability set com domínios de falha e de atualização","Uma só VM grande","Zone-redundant storage"],"c":1,"e":"Availability sets distribuem VMs em domínios de falha (hardware) e de atualização (manutenção). Proximity placement groups reduzem latência, e não aumentam disponibilidade."},
 {"id":"c15","d":"d3","r":"vmss","p":"Uma camada web sem estado precisa escalar automaticamente com a demanda e tolerar a falha de uma zona. O que recomendar?","o":["Um availability set de 20 VMs sem autoscale","Uma VM com acelerador de rede","Virtual Machine Scale Set com orquestração flexível, distribuído em zonas e com autoscale","Duas VMs fixas em uma zona"],"c":2,"e":"VMSS permite autoscale e distribuição entre zonas. Para cargas sem estado, é a base de escalabilidade e disponibilidade em IaaS."},
 {"id":"c16","d":"d3","r":"appsvcrel","p":"Um aplicativo web em App Service deve continuar disponível se uma zona da região falhar, sem reescrever o código. Qual configuração?","o":["Um slot de staging","Um plano com uma única instância","Replicação de objetos","Habilitar a redundância de zona (zone redundancy) no plano do App Service, com várias instâncias"],"c":3,"e":"Planos com redundância de zona distribuem instâncias entre zonas da região. Slots servem para implantação, não para resiliência a falhas de zona."},
 {"id":"c17","d":"d3","r":"fd","p":"Um site público é implantado em duas regiões e precisa de failover automático e rápido entre elas, com WAF e cache de conteúdo na borda. Qual serviço de roteamento?","o":["Azure Front Door","Azure Load Balancer interno","Azure Bastion","NAT Gateway"],"c":0,"e":"O Front Door é o balanceador global de camada 7, com probes de integridade, failover entre origens, WAF e cache. O Load Balancer é regional."},
 {"id":"c18","d":"d3","r":"sqlha","p":"Um banco do Azure SQL Database na camada General Purpose ou Business Critical deve tolerar a falha de uma zona de disponibilidade sem mudar a string de conexão. O que habilitar?","o":["Elastic pool","Configuração com redundância de zona (zone-redundant)","Active geo-replication manual","Backup LTR"],"c":1,"e":"A configuração zone-redundant distribui as réplicas entre zonas da mesma região, com failover automático e transparente, sem mudar o ponto de conexão."},
 {"id":"c19","d":"d3","r":"fog","p":"Uma aplicação precisa fazer failover do banco para outra região, com os endpoints de leitura e escrita permanecendo os mesmos para que a string de conexão não mude, e com política de failover automático. Qual recurso do Azure SQL?","o":["Backup geo-redundante","Réplica de leitura local","Auto-failover group","Active geo-replication sem grupo"],"c":2,"e":"O failover group fornece endpoints listener de leitura e escrita estáveis, que apontam automaticamente para o primário atual após o failover, com política automática ou manual."},
 {"id":"c20","d":"d3","r":"cosmosha","p":"Um aplicativo crítico no Cosmos DB deve continuar disponível se uma região inteira falhar, com failover automático e o mínimo de intervenção. O que configurar?","o":["Uma única região com autoscale","Backup periódico apenas","Exportar dados para CSV","Várias regiões, com failover automático gerenciado pelo serviço (e opcionalmente escrita em várias regiões) e zonas de disponibilidade"],"c":3,"e":"Replicar a conta para várias regiões, com failover automático e prioridade de regiões, mantém a disponibilidade em falhas regionais. Zonas de disponibilidade protegem dentro da região."},
 {"id":"c21","d":"d3","r":"redund","p":"Uma aplicação precisa continuar lendo dados de uma conta de armazenamento durante uma indisponibilidade da região primária, mesmo que as gravações fiquem suspensas. Qual redundância?","o":["RA-GRS ou RA-GZRS, lendo pelo endpoint secundário","LRS","ZRS","GRS (sem leitura no secundário)"],"c":0,"e":"As opções com acesso de leitura (RA-GRS e RA-GZRS) expõem o endpoint secundário para leitura. No GRS comum o secundário só é acessível após um failover."},
 {"id":"c22","d":"d3","r":"files","p":"Um compartilhamento SMB do Azure Files de produção deve sobreviver à falha de uma zona de disponibilidade sem intervenção. Qual redundância escolher para a conta?","o":["LRS","ZRS","Archive","Somente snapshots"],"c":1,"e":"O ZRS replica sincronicamente entre zonas, mantendo o compartilhamento disponível se uma zona falhar. LRS fica em um único datacenter."},
 // d4
 {"id":"e1","d":"d4","r":"vmsizes","p":"Um banco de dados em memória exige muita RAM por vCPU para manter todo o conjunto de dados na memória. Qual família de VMs é a mais adequada?","o":["Otimizada para GPU","Otimizada para computação","Otimizada para memória","Uso geral (burstable)"],"c":2,"e":"As famílias otimizadas para memória têm alta relação memória por vCPU, indicadas para bancos relacionais, caches e análise em memória. As otimizadas para computação têm mais vCPU por GB."},
 {"id":"e2","d":"d4","r":"reserv","p":"Uma carga de produção roda 24 horas por dia, em uma série e região fixas, por pelo menos três anos. Como reduzir o custo da computação?","o":["Pagamento por uso sem compromisso","VMs spot","Reduzir o disco para HDD","Reservas de VM (reserved instances) de 3 anos, com Azure Hybrid Benefit quando houver licença"],"c":3,"e":"Reservas de capacidade com compromisso de 1 ou 3 anos dão descontos sobre o pagamento por uso para cargas estáveis. O Hybrid Benefit reduz o custo de licenças Windows e SQL. Spot não oferece garantia de execução."},
 {"id":"e3","d":"d4","r":"spot","p":"Um processamento em lote tolera interrupções, grava checkpoints e deve custar o mínimo possível. Qual opção de VM?","o":["VMs spot","VMs sob demanda em uma reserva de 3 anos","Dedicated Host","VM com SLA máximo e zona única"],"c":0,"e":"As VMs spot usam capacidade excedente com grande desconto, mas podem ser removidas com pouco aviso. São adequadas a cargas tolerantes a interrupção, com checkpoints."},
 {"id":"e4","d":"d4","r":"vmsizes","p":"Um requisito de conformidade exige que as VMs da empresa rodem em hardware físico dedicado, não compartilhado com outros clientes. Qual opção?","o":["Proximity placement group","Azure Dedicated Host","Availability set","VMSS flexível"],"c":1,"e":"O Azure Dedicated Host fornece servidores físicos dedicados a uma única organização, atendendo a requisitos de conformidade e de licenciamento."},
 {"id":"e5","d":"d4","r":"aca","p":"Uma plataforma de microsserviços em contêineres deve escalar por eventos (inclusive a zero), sem administrar clusters Kubernetes. Qual serviço?","o":["VMs com Docker instalado","Azure Container Instances com script de agendamento","Azure Container Apps","AKS com node pools gerenciados pela equipe"],"c":2,"e":"O Container Apps é uma plataforma serverless de contêineres, com escala por eventos (KEDA) e a zero, sem expor o plano de controle do Kubernetes."},
 {"id":"e6","d":"d4","r":"aks","p":"Uma equipe precisa de controle total do Kubernetes: CRDs e operadores personalizados, service mesh e múltiplos node pools com configurações específicas. O que escolher?","o":["Azure App Service","Azure Functions","Azure Container Apps","Azure Kubernetes Service (AKS)"],"c":3,"e":"O AKS expõe a API do Kubernetes e oferece o controle de CRDs, operadores, mesh e node pools. O Container Apps abstrai o Kubernetes e restringe esse nível de controle."},
 {"id":"e7","d":"d4","r":"aci","p":"Uma tarefa simples e isolada deve executar um único contêiner por poucos minutos, sem orquestração, e ser cobrada somente durante a execução. O que usar?","o":["Azure Container Instances","AKS","Azure App Service Environment","VMSS"],"c":0,"e":"O Container Instances executa contêineres sob demanda, com cobrança por segundo e sem gerenciar servidores ou orquestradores."},
 {"id":"e8","d":"d4","r":"appsvc","p":"Uma aplicação web .NET precisa de PaaS com deployment slots, autoscale, domínio personalizado e certificados, sem gerenciar sistema operacional. Qual serviço?","o":["Azure Container Instances","Azure App Service","VM com IIS","Azure Batch"],"c":1,"e":"O App Service é o PaaS para aplicações web e APIs, com slots, autoscale, domínios e TLS gerenciados."},
 {"id":"e9","d":"d4","r":"fnscale","p":"Uma API HTTP baseada em eventos tem uso esporádico, precisa escalar a zero, ser cobrada por execução e acessar recursos dentro de uma rede virtual. Qual plano do Azure Functions?","o":["VM com cron","Dedicated (App Service plan) sempre ligado","Flex Consumption","Consumption legado, sem integração de rede virtual"],"c":2,"e":"O Flex Consumption combina escala a zero, cobrança por uso e integração com rede virtual. O plano Premium evita cold start com instâncias pré-aquecidas, mas tem custo base."},
 {"id":"e10","d":"d4","r":"batch","p":"Um estúdio precisa renderizar milhares de quadros em paralelo, com pools de nós que escalam automaticamente e usam capacidade de baixo custo. Qual serviço?","o":["Azure Logic Apps","Azure Service Bus","Azure Front Door","Azure Batch"],"c":3,"e":"O Azure Batch agenda e executa trabalhos paralelos e de HPC em pools de VMs, com autoscale e suporte a VMs de baixo custo."},
 {"id":"e11","d":"d4","r":"sb","p":"Um sistema de pedidos exige entrega ordenada (FIFO), dead-letter queue, transações e deduplicação de mensagens. Qual serviço de mensageria?","o":["Azure Service Bus","Azure Event Grid","Azure Queue Storage","Azure Event Hubs"],"c":0,"e":"O Service Bus é o broker de mensagens corporativo, com sessões (FIFO), DLQ, transações e detecção de duplicatas."},
 {"id":"e12","d":"d4","r":"eh","p":"Milhões de eventos de telemetria por segundo precisam ser ingeridos em fluxo, com retenção e reprocessamento por vários consumidores independentes. Qual serviço?","o":["Azure Logic Apps","Azure Event Hubs","Azure Service Bus Basic","Azure Queue Storage"],"c":1,"e":"O Event Hubs é a plataforma de ingestão de streaming de alto volume, com partições, grupos de consumidores e retenção para reprocessamento."},
 {"id":"e13","d":"d4","r":"eg","p":"Quando um arquivo é criado em um contêiner de Blob, três sistemas independentes devem reagir (indexação, notificação e auditoria), com roteamento e filtros por tipo de evento. O que usar?","o":["Azure Backup","VM com polling","Azure Event Grid","Uma fila do Queue Storage com três leitores competindo"],"c":2,"e":"O Event Grid roteia eventos discretos (como BlobCreated) para múltiplos assinantes com filtros, no modelo reativo e sem polling."},
 {"id":"e14","d":"d4","r":"queues","p":"Uma aplicação precisa de uma fila simples e barata para desacoplar tarefas em segundo plano, sem necessidade de FIFO estrito, tópicos ou transações. O que escolher?","o":["Azure Service Bus Premium","Event Hubs Dedicated","Azure Cache for Redis","Azure Queue Storage"],"c":3,"e":"O Queue Storage é uma fila simples e econômica, integrada à conta de armazenamento. Quando é preciso FIFO, tópicos, DLQ e transações, o Service Bus é o indicado."},
 {"id":"e15","d":"d4","r":"messaging","p":"Uma mensagem de pedido deve ser entregue a vários sistemas, cada um filtrando apenas o que lhe interessa (por exemplo, por região), com confiabilidade de mensagens. Qual padrão?","o":["Tópico do Service Bus com assinaturas e filtros","Uma única fila com vários consumidores","Blob com polling","Event Hubs sem grupos de consumidores"],"c":0,"e":"Tópicos e assinaturas implementam publicação e assinatura, com filtros por assinatura, entregando uma cópia a cada assinante interessado."},
 {"id":"e16","d":"d4","r":"apim","p":"A empresa vai expor APIs de backend a parceiros, com chaves de assinatura, limitação de taxa (throttling), transformação de respostas e portal para desenvolvedores. Qual serviço?","o":["Azure Traffic Manager","Azure API Management","Azure Load Balancer","Azure Bastion"],"c":1,"e":"O API Management publica, protege e monitora APIs, com políticas (limites, transformação, validação), assinaturas e portal do desenvolvedor."},
 {"id":"e17","d":"d4","r":"apim","p":"As APIs internas só devem ser acessíveis dentro da rede virtual, mas uma parte precisa ser exposta externamente com inspeção de WAF. Qual arquitetura?","o":["Traffic Manager apontando para as VMs","NAT Gateway na frente do API Management","API Management em modo de rede virtual interna atrás de um Application Gateway com WAF","API Management com endereço IP público e sem WAF"],"c":2,"e":"Um padrão comum é manter o APIM em modo de VNet interna e publicá-lo por um Application Gateway com WAF, controlando e inspecionando a entrada."},
 {"id":"e18","d":"d4","r":"redis","p":"Uma aplicação com muita leitura sobrecarrega o banco de dados com consultas repetidas. Qual solução reduz a carga e a latência?","o":["Aumentar o tamanho do disco do banco","Mais regras de NSG","Azure Bastion","Cache com Azure Managed Redis (padrão cache-aside)"],"c":3,"e":"Um cache em memória (Redis) serve leituras repetidas com latência baixa e alivia o banco. No padrão cache-aside a aplicação consulta o cache primeiro e o preenche em caso de miss."},
 {"id":"e19","d":"d4","r":"appcfg","p":"Várias aplicações precisam de configuração centralizada, feature flags e atualização sem reimplantar, com referências a segredos mantidos no Key Vault. O que usar?","o":["Azure App Configuration","Variáveis de ambiente em cada VM","Um arquivo no Blob","Azure Policy"],"c":0,"e":"O App Configuration centraliza configurações e feature flags, e pode referenciar segredos do Key Vault, sem guardar o segredo no próprio serviço."},
 {"id":"e20","d":"d4","r":"bicep","p":"A infraestrutura de três ambientes (dev, teste e produção) deve ser implantada de modo repetível e versionado, com parâmetros por ambiente. Qual abordagem?","o":["Snapshots de VM","Infraestrutura como código com Bicep (ou ARM) em um pipeline","Configuração manual pelo portal em cada ambiente","Scripts copiados por e-mail"],"c":1,"e":"O Bicep compila para ARM e define a infraestrutura de forma declarativa, versionável e idempotente, com parâmetros por ambiente."},
 {"id":"e21","d":"d4","r":"cafmigrate","p":"Antes de migrar, a empresa quer alinhar objetivos de negócio, avaliar o patrimônio digital e preparar a landing zone. Qual guia estrutura essas etapas (estratégia, plano, preparação, adoção, governança e gestão)?","o":["Azure Service Health","Azure Resource Graph","Cloud Adoption Framework para Azure","Azure Advisor"],"c":2,"e":"O Cloud Adoption Framework organiza a jornada em estratégia, plano, preparação (inclui landing zone), adoção (migrar e inovar), governança e gestão."},
 {"id":"e22","d":"d4","r":"migrate","p":"É preciso descobrir e avaliar centenas de servidores VMware on-premises, com dimensionamento sugerido, estimativa de custo e análise de dependências, antes de decidir o que migrar. Qual ferramenta?","o":["Azure Site Recovery apenas","AzCopy","Azure Backup","Azure Migrate (descoberta e avaliação)"],"c":3,"e":"O Azure Migrate descobre servidores, avalia a prontidão, dimensiona e estima custos, e tem análise de dependências."},
 {"id":"e23","d":"d4","r":"migprep","p":"A equipe não conhece as comunicações entre servidores e teme migrar uma parte sem a outra, causando quebra de aplicações. O que fazer antes?","o":["Usar a análise de dependências do Azure Migrate para agrupar servidores por aplicação","Migrar em ordem alfabética","Migrar tudo ao mesmo tempo sem agrupar","Ignorar dependências de rede"],"c":0,"e":"A análise de dependências mostra as conexões entre servidores, ajudando a definir grupos de migração coerentes por aplicação."},
 {"id":"e24","d":"d4","r":"migrate","p":"Uma carga em VMware deve ser migrada para VMs do Azure (rehost) com replicação contínua e janela de corte curta. Qual ferramenta?","o":["Azure Stream Analytics","Azure Migrate: Server Migration","Azure Data Box","Azure File Sync"],"c":1,"e":"O Server Migration replica as VMs para o Azure continuamente e permite um corte (cutover) com pouca indisponibilidade, no modelo lift-and-shift para IaaS."},
 {"id":"e25","d":"d4","r":"dms","p":"Um SQL Server on-premises vai migrar para o Azure SQL Managed Instance com o mínimo de indisponibilidade, mantendo as origens e o destino sincronizados até o corte. Qual serviço?","o":["Copiar arquivos .mdf manualmente","Azure Data Box","Azure Database Migration Service, no modo online","Exportar e importar .bacpac em horário comercial"],"c":2,"e":"O Database Migration Service dá suporte à migração online com sincronização contínua (log shipping ou replicação de alterações), reduzindo a janela de indisponibilidade."},
 {"id":"e26","d":"d4","r":"databox","p":"200 TB de dados de arquivos precisam ir para o Azure, mas a banda do link da empresa tornaria a transferência impraticável. O que usar?","o":["AzCopy pela internet","Azure File Sync","Azure Queue Storage","Azure Data Box (transferência offline)"],"c":3,"e":"O Data Box é um dispositivo físico para enviar grandes volumes ao Azure offline, quando a rede é lenta ou cara demais."},
 {"id":"e27","d":"d4","r":"mover","p":"Um compartilhamento NFS on-premises deve ser migrado de forma gerenciada para o Blob Storage, com tarefas recorrentes de cópia e acompanhamento de progresso. O que usar?","o":["Azure Storage Mover","Azure Backup","ExpressRoute sozinho","Azure Bastion"],"c":0,"e":"O Storage Mover é o serviço gerenciado de migração de arquivos para o Azure, com agentes, projetos e trabalhos de cópia. O AzCopy é uma ferramenta de linha de comando, sem esse gerenciamento."},
 {"id":"e28","d":"d4","r":"nat","p":"Dezenas de VMs em uma sub-rede precisam de saída para a internet com um conjunto de IPs públicos estáveis para liberar em parceiros, evitando exaustão de portas SNAT. Qual recurso?","o":["Traffic Manager","NAT Gateway associado à sub-rede","Um IP público em cada VM","Azure Bastion"],"c":1,"e":"O NAT Gateway fornece conectividade de saída com IPs públicos previsíveis e grande capacidade de portas SNAT. Ele só trata o tráfego de saída."},
 {"id":"e29","d":"d4","r":"pl","p":"Uma conta de armazenamento deve ser acessível a partir da rede on-premises (por VPN ou ExpressRoute) por um endereço IP privado, com o acesso público desabilitado. O que usar?","o":["Regra de firewall com IP público da empresa","SAS token com validade longa","Private endpoint com zona de DNS privado","Service endpoint da sub-rede"],"c":2,"e":"O private endpoint dá um IP privado do serviço PaaS dentro da VNet, acessível também a partir do on-premises. Service endpoints não são alcançáveis por redes on-premises."},
 {"id":"e30","d":"d4","r":"se","p":"Uma VM numa sub-rede deve acessar o Azure Storage pela rede de backbone da Microsoft, mantendo o IP público do serviço e restringindo o firewall da conta àquela sub-rede, sem custo de endpoint privado. Qual recurso?","o":["NAT Gateway","Azure Bastion","Application Gateway","Service endpoint de rede virtual"],"c":3,"e":"Service endpoints estendem a identidade da sub-rede ao serviço PaaS, que passa a aceitar apenas essas sub-redes. O serviço continua com IP público, e o recurso não atende o on-premises."},
 {"id":"e31","d":"d4","r":"vpngw","p":"Uma filial precisa de conexão criptografada ao Azure pela internet, de implantação rápida e custo moderado, sem exigência de largura de banda dedicada. Qual solução?","o":["VPN Gateway site a site (IPsec/IKE)","ExpressRoute com circuito dedicado","Azure Bastion","Private Link"],"c":0,"e":"A VPN site a site conecta redes pela internet pública com túneis IPsec/IKE, com implantação rápida e custo menor que o ExpressRoute."},
 {"id":"e32","d":"d4","r":"er","p":"Um datacenter precisa de conectividade privada ao Azure, com latência previsível, maior largura de banda e sem passar pela internet pública. Qual solução?","o":["NAT Gateway","ExpressRoute","VPN ponto a site","Azure Front Door"],"c":1,"e":"O ExpressRoute oferece conexão privada com o provedor de conectividade, com mais previsibilidade e throughput. Muitas empresas mantêm uma VPN como backup."},
 {"id":"e33","d":"d4","r":"vwan","p":"Uma empresa com dezenas de filiais, várias regiões do Azure e usuários remotos quer conectividade transitiva (any-to-any) com gerenciamento simplificado de hubs e rotas. O que escolher?","o":["Um NSG por filial","Azure Bastion","Azure Virtual WAN","Um VNet peering por par de redes"],"c":2,"e":"O Virtual WAN oferece hubs gerenciados, com conectividade transitiva entre VNets, VPN, ExpressRoute e usuários, reduzindo a complexidade de malhas de peering e de rotas."},
 {"id":"e34","d":"d4","r":"hubspoke","p":"Em uma topologia hub-and-spoke, todo o tráfego dos spokes para a internet deve passar por um Azure Firewall no hub. O que configurar nos spokes?","o":["Um NSG permitindo qualquer tráfego","Um IP público por VM","Um segundo peering sem rotas","UDR com rota 0.0.0.0/0 e próximo salto no Azure Firewall"],"c":3,"e":"Uma rota definida pelo usuário (UDR) com próximo salto virtual appliance (o firewall) força a inspeção. Também é preciso ter peering entre hub e spokes e as regras no firewall."},
 {"id":"e35","d":"d4","r":"ppg","p":"Nós de um cluster de computação exigem a menor latência de rede possível entre si. Qual recurso reduz a distância física entre as VMs?","o":["Proximity placement group, com rede acelerada","Availability set em datacenters diferentes","Zonas diferentes para cada nó","Traffic Manager"],"c":0,"e":"Proximity placement groups colocam recursos fisicamente próximos, e a rede acelerada reduz a latência e o jitter entre as VMs. É uma escolha de desempenho, que reduz o isolamento de falhas."},
 {"id":"e36","d":"d4","r":"waf","p":"Um site público precisa de proteção contra injeção de SQL e cross-site scripting no tráfego HTTP(S). Qual controle?","o":["Azure Bastion","Web Application Firewall (no Application Gateway ou no Front Door)","NSG liberando só a porta 443","Azure DDoS Protection somente"],"c":1,"e":"O WAF inspeciona a camada 7 com regras gerenciadas (OWASP). NSGs filtram portas e IPs na camada 3 e 4 e não enxergam o conteúdo da requisição."},
 {"id":"e37","d":"d4","r":"ddos","p":"Aplicações de IaaS com IPs públicos precisam de mitigação de DDoS volumétrico, com ajuste adaptativo ao perfil de tráfego, telemetria e suporte de resposta rápida. O que habilitar?","o":["Azure Bastion","Private Link","Azure DDoS Protection","Network Security Group"],"c":2,"e":"O DDoS Protection (Network ou IP Protection) oferece mitigação adaptativa de ataques volumétricos e de protocolo para recursos de IP público. A proteção de infraestrutura básica é padrão, mas sem esses recursos avançados."},
 {"id":"e38","d":"d4","r":"fw","p":"A política exige filtrar o tráfego de saída por FQDN e categorias web, com detecção e prevenção de intrusão (IDPS) e inspeção TLS. Qual SKU do Azure Firewall?","o":["Basic","Standard sem inspeção","NSG com ASGs","Premium"],"c":3,"e":"O Azure Firewall Premium acrescenta inspeção TLS, IDPS, filtragem por URL e categorias web. NSGs não filtram por FQDN nem inspecionam conteúdo."},
 {"id":"e39","d":"d4","r":"bastion","p":"Administradores precisam acessar RDP e SSH às VMs sem IPs públicos e sem abrir portas de gerenciamento à internet. O que implantar?","o":["Azure Bastion","Um IP público e NSG liberando a porta 3389","VPN de cada administrador sem controle","NAT Gateway"],"c":0,"e":"O Bastion fornece RDP e SSH pelo portal e por TLS, sem expor portas de gerenciamento nem IPs públicos às VMs."},
 {"id":"e40","d":"d4","r":"fd","p":"Uma aplicação web em várias regiões precisa de acesso global de camada 7, roteamento por caminho, aceleração, cache e WAF, apresentando um único ponto de entrada. Qual serviço?","o":["NAT Gateway","Azure Front Door","Azure Load Balancer","Traffic Manager"],"c":1,"e":"O Front Door é o balanceador global HTTP(S), com aceleração na borda da Microsoft, roteamento por caminho, cache e WAF. O Traffic Manager atua só por DNS."},
 {"id":"e41","d":"d4","r":"agw","p":"Dentro de uma região, uma aplicação precisa de roteamento por URL (por exemplo, /api e /imagens para pools distintos), terminação TLS e WAF. Qual serviço?","o":["Traffic Manager","VPN Gateway","Application Gateway","Standard Load Balancer"],"c":2,"e":"O Application Gateway é o balanceador regional de camada 7, com roteamento por URL e host, terminação TLS, afinidade de sessão e WAF opcional. O Load Balancer trabalha na camada 4."},
 {"id":"e42","d":"d4","r":"lb","p":"Uma carga TCP não HTTP (por exemplo, um banco de mensagens) precisa de balanceamento regional de camada 4 de alto desempenho e baixa latência, com zonas de disponibilidade. O que usar?","o":["Application Gateway","Azure Front Door","Traffic Manager","Standard Load Balancer"],"c":3,"e":"O Azure Load Balancer opera na camada 4 (TCP/UDP) e a SKU Standard tem suporte a zonas. Application Gateway e Front Door são voltados a HTTP(S)."}
];

/* ---------- Links de "Saiba mais" ---------- */
var LA="https://learn.microsoft.com/azure/";
var LE="https://learn.microsoft.com/entra/";
var LINK={
 lawdesign:["Design de workspaces do Log Analytics",LA+"azure-monitor/logs/workspace-design"],
 lawret:["Retenção de dados no Log Analytics",LA+"azure-monitor/logs/data-retention-configure"],
 lawplans:["Planos de tabela do Azure Monitor Logs",LA+"azure-monitor/logs/data-platform-logs"],
 diag:["Diagnostic settings",LA+"azure-monitor/essentials/diagnostic-settings"],
 vminsights:["VM insights",LA+"azure-monitor/vm/vminsights-overview"],
 appins:["Application Insights",LA+"azure-monitor/app/app-insights-overview"],
 alerts:["Alertas do Azure Monitor",LA+"azure-monitor/alerts/alerts-overview"],
 sentinel:["Microsoft Sentinel",LA+"sentinel/overview"],
 ciam:["Entra External ID para clientes",LE+"external-id/customers/overview-customers-ciam"],
 b2b:["Colaboração B2B no Entra",LE+"external-id/what-is-b2b"],
 hybrid:["Escolher o método de autenticação híbrida",LE+"identity/hybrid/connect/choose-ad-authn"],
 cloudsync:["Microsoft Entra Cloud Sync",LE+"identity/hybrid/cloud-sync/what-is-cloud-sync"],
 ca:["Conditional Access",LE+"identity/conditional-access/overview"],
 pim:["Privileged Identity Management",LE+"id-governance/privileged-identity-management/pim-configure"],
 rbac:["Azure RBAC",LA+"role-based-access-control/overview"],
 mi:["Identidades gerenciadas",LE+"identity/managed-identities-azure-resources/overview"],
 appproxy:["Entra Application Proxy",LE+"identity/app-proxy/overview-what-is-app-proxy"],
 eds:["Entra Domain Services",LE+"identity/domain-services/overview"],
 arc:["Azure Arc",LA+"azure-arc/overview"],
 mhsm:["Managed HSM",LA+"key-vault/managed-hsm/overview"],
 kv:["Azure Key Vault",LA+"key-vault/general/overview"],
 kvrbac:["Key Vault com Azure RBAC",LA+"key-vault/general/rbac-guide"],
 kvbp:["Boas práticas do Key Vault",LA+"key-vault/general/best-practices"],
 pl:["Azure Private Link",LA+"private-link/private-link-overview"],
 mg:["Management groups",LA+"governance/management-groups/overview"],
 landing:["Landing zones do Cloud Adoption Framework",LA+"cloud-adoption-framework/ready/landing-zone/"],
 locks:["Bloqueio de recursos",LA+"azure-resource-manager/management/lock-resources"],
 tags:["Tags de recursos",LA+"azure-resource-manager/management/tag-resources"],
 policy:["Azure Policy",LA+"governance/policy/overview"],
 defender:["Defender for Cloud",LA+"defender-for-cloud/defender-for-cloud-introduction"],
 accessrev:["Access reviews",LE+"id-governance/access-reviews-overview"],
 entitle:["Entitlement management",LE+"id-governance/entitlement-management-overview"],
 lifecycle:["Lifecycle workflows",LE+"id-governance/what-are-lifecycle-workflows"],
 sqlchoose:["Azure SQL: IaaS ou PaaS",LA+"azure-sql/azure-sql-iaas-vs-paas-what-is-overview"],
 sqlvcore:["Modelo vCore do SQL Database",LA+"azure-sql/database/service-tiers-sql-database-vcore"],
 sqlsls:["SQL Database serverless",LA+"azure-sql/database/serverless-tier-overview"],
 hyperscale:["Camada Hyperscale",LA+"azure-sql/database/service-tier-hyperscale"],
 elastic:["Elastic pools",LA+"azure-sql/database/elastic-pool-overview"],
 sqlmi:["SQL Managed Instance",LA+"azure-sql/managed-instance/sql-managed-instance-paas-overview"],
 readscale:["Read scale-out no SQL Database",LA+"azure-sql/database/read-scale-out"],
 alwaysenc:["Always Encrypted","https://learn.microsoft.com/sql/relational-databases/security/encryption/always-encrypted-database-engine"],
 dmask:["Dynamic data masking","https://learn.microsoft.com/sql/relational-databases/security/dynamic-data-masking"],
 pg:["Azure Database for PostgreSQL",LA+"postgresql/flexible-server/overview"],
 geo:["Active geo-replication",LA+"azure-sql/database/active-geo-replication-overview"],
 cosmos:["Azure Cosmos DB",LA+"cosmos-db/introduction"],
 cosmoscons:["Níveis de consistência do Cosmos DB",LA+"cosmos-db/consistency-levels"],
 cosmosauto:["Autoscale do Cosmos DB",LA+"cosmos-db/provision-throughput-autoscale"],
 sa:["Table Storage",LA+"storage/tables/table-storage-overview"],
 tiers:["Camadas de acesso do Blob",LA+"storage/blobs/access-tiers-overview"],
 files:["Azure Files",LA+"storage/files/storage-files-introduction"],
 anf:["Azure NetApp Files",LA+"azure-netapp-files/azure-netapp-files-introduction"],
 adls:["Data Lake Storage Gen2",LA+"storage/blobs/data-lake-storage-introduction"],
 lifecyc:["Lifecycle management do Blob",LA+"storage/blobs/lifecycle-management-overview"],
 immut:["Armazenamento imutável",LA+"storage/blobs/immutable-storage-overview"],
 redund:["Redundância do Storage",LA+"storage/common/storage-redundancy"],
 authz:["Shared access signatures",LA+"storage/common/storage-sas-overview"],
 adf:["Azure Data Factory",LA+"data-factory/introduction"],
 synapse:["Azure Synapse Analytics",LA+"synapse-analytics/overview-what-is"],
 asa:["Azure Stream Analytics",LA+"stream-analytics/stream-analytics-introduction"],
 dbx:["Azure Databricks",LA+"databricks/introduction"],
 rto:["Métricas de confiabilidade (RTO e RPO)",LA+"well-architected/reliability/metrics"],
 asrarch:["Arquitetura do Site Recovery entre regiões",LA+"site-recovery/azure-to-azure-architecture"],
 asr:["Azure Site Recovery",LA+"site-recovery/site-recovery-overview"],
 vmbk:["Backup de VMs do Azure",LA+"backup/backup-azure-vms-introduction"],
 rsv:["Recovery Services vault",LA+"backup/backup-azure-recovery-services-vault-overview"],
 mua:["Autorização multiusuário no Azure Backup",LA+"backup/multi-user-authorization-concept"],
 sqlbackup:["Backups automáticos do SQL Database",LA+"azure-sql/database/automated-backups-overview"],
 sqlbk:["Backup do SQL Server em VM do Azure",LA+"backup/backup-azure-sql-database"],
 cosmosbk:["Backup contínuo do Cosmos DB",LA+"cosmos-db/continuous-backup-restore-introduction"],
 pitr:["Point-in-time restore do Blob",LA+"storage/blobs/point-in-time-restore-overview"],
 filesbk:["Backup de Azure Files",LA+"backup/azure-file-share-backup-overview"],
 mars:["Agente MARS",LA+"backup/backup-azure-about-mars"],
 azones:["Zonas de disponibilidade",LA+"reliability/availability-zones-overview"],
 avset:["Availability sets",LA+"virtual-machines/availability-set-overview"],
 vmss:["Virtual Machine Scale Sets",LA+"virtual-machine-scale-sets/overview"],
 appsvcrel:["Confiabilidade do App Service",LA+"reliability/reliability-app-service"],
 sqlha:["Alta disponibilidade do SQL Database",LA+"azure-sql/database/high-availability-sla-local-zone-redundancy"],
 fog:["Failover groups",LA+"azure-sql/database/failover-group-sql-db"],
 cosmosha:["Alta disponibilidade do Cosmos DB",LA+"cosmos-db/high-availability"],
 vmsizes:["Tamanhos de VM",LA+"virtual-machines/sizes/overview"],
 reserv:["Reservas de computação",LA+"cost-management-billing/reservations/save-compute-costs-reservations"],
 spot:["VMs spot",LA+"virtual-machines/spot-vms"],
 aca:["Azure Container Apps",LA+"container-apps/overview"],
 aks:["Azure Kubernetes Service",LA+"aks/what-is-aks"],
 aci:["Azure Container Instances",LA+"container-instances/container-instances-overview"],
 appsvc:["Azure App Service",LA+"app-service/overview"],
 fnscale:["Planos de hospedagem do Functions",LA+"azure-functions/functions-scale"],
 batch:["Azure Batch",LA+"batch/batch-technical-overview"],
 sb:["Azure Service Bus",LA+"service-bus-messaging/service-bus-messaging-overview"],
 eh:["Azure Event Hubs",LA+"event-hubs/event-hubs-about"],
 eg:["Azure Event Grid",LA+"event-grid/overview"],
 queues:["Queue Storage",LA+"storage/queues/storage-queues-introduction"],
 messaging:["Escolher um serviço de mensageria",LA+"architecture/guide/technology-choices/messaging"],
 apim:["API Management",LA+"api-management/api-management-key-concepts"],
 redis:["Azure Managed Redis",LA+"redis/overview"],
 appcfg:["Azure App Configuration",LA+"azure-app-configuration/overview"],
 bicep:["Bicep",LA+"azure-resource-manager/bicep/overview"],
 cafmigrate:["Migração no Cloud Adoption Framework",LA+"cloud-adoption-framework/migrate/"],
 migrate:["Azure Migrate",LA+"migrate/migrate-services-overview"],
 migprep:["Preparar para a migração",LA+"migrate/prepare-for-migration"],
 dms:["Database Migration Service",LA+"dms/dms-overview"],
 databox:["Azure Data Box",LA+"databox/data-box-overview"],
 mover:["Azure Storage Mover",LA+"storage-mover/service-overview"],
 nat:["NAT Gateway",LA+"nat-gateway/nat-overview"],
 se:["Service endpoints de rede virtual",LA+"virtual-network/virtual-network-service-endpoints-overview"],
 vpngw:["VPN Gateway",LA+"vpn-gateway/vpn-gateway-about-vpngateways"],
 er:["ExpressRoute",LA+"expressroute/expressroute-introduction"],
 vwan:["Azure Virtual WAN",LA+"virtual-wan/virtual-wan-about"],
 hubspoke:["Topologia hub-spoke",LA+"architecture/networking/architecture/hub-spoke"],
 ppg:["Proximity placement groups",LA+"virtual-machines/co-location"],
 waf:["Web Application Firewall",LA+"web-application-firewall/overview"],
 ddos:["DDoS Protection",LA+"ddos-protection/ddos-protection-overview"],
 fw:["Azure Firewall",LA+"firewall/overview"],
 bastion:["Azure Bastion",LA+"bastion/bastion-overview"],
 fd:["Azure Front Door",LA+"frontdoor/front-door-overview"],
 agw:["Application Gateway",LA+"application-gateway/overview"],
 lb:["Azure Load Balancer",LA+"load-balancer/load-balancer-overview"],
 tm:["Traffic Manager",LA+"traffic-manager/traffic-manager-overview"],
 peering:["Peering de redes virtuais",LA+"virtual-network/virtual-network-peering-overview"],
 pdns:["DNS privado",LA+"dns/private-dns-overview"],
 slots:["Deployment slots do App Service",LA+"app-service/deploy-staging-slots"]
};
var DLINK={d1:"lawdesign",d2:"sqlchoose",d3:"rto",d4:"messaging"};
var RMAP={};
var WEIGHT={d1:6,d2:4,d3:3,d4:7};

/* ---------- Documentação oficial (marcadores) ---------- */
var ML="https://learn.microsoft.com/";
var MSMOD={
 lawdesign:["Log Analytics: design de workspaces","azure/azure-monitor/logs/workspace-design",1],
 diag:["Azure Monitor: diagnostic settings","azure/azure-monitor/essentials/diagnostic-settings",1],
 alerts:["Azure Monitor: alertas","azure/azure-monitor/alerts/alerts-overview",1],
 ca:["Entra: Conditional Access","entra/identity/conditional-access/overview",1],
 pim:["Entra: Privileged Identity Management","entra/id-governance/privileged-identity-management/pim-configure",1],
 rbac:["Azure RBAC","azure/role-based-access-control/overview",1],
 mi:["Identidades gerenciadas","entra/identity/managed-identities-azure-resources/overview",1],
 kv:["Azure Key Vault","azure/key-vault/general/overview",1],
 mg:["Management groups","azure/governance/management-groups/overview",1],
 policy:["Azure Policy","azure/governance/policy/overview",1],
 accessrev:["Entra: access reviews","entra/id-governance/access-reviews-overview",1],
 sqlchoose:["Azure SQL: IaaS ou PaaS","azure/azure-sql/azure-sql-iaas-vs-paas-what-is-overview",2],
 elastic:["Azure SQL: elastic pools","azure/azure-sql/database/elastic-pool-overview",2],
 cosmoscons:["Cosmos DB: consistência","azure/cosmos-db/consistency-levels",2],
 redund:["Storage: redundância","azure/storage/common/storage-redundancy",2],
 lifecyc:["Blob: lifecycle management","azure/storage/blobs/lifecycle-management-overview",2],
 immut:["Blob: armazenamento imutável","azure/storage/blobs/immutable-storage-overview",2],
 adf:["Azure Data Factory","azure/data-factory/introduction",2],
 asa:["Azure Stream Analytics","azure/stream-analytics/stream-analytics-introduction",2],
 asr:["Azure Site Recovery","azure/site-recovery/site-recovery-overview",3],
 rsv:["Recovery Services vault","azure/backup/backup-azure-recovery-services-vault-overview",3],
 sqlbackup:["Azure SQL: backups automáticos","azure/azure-sql/database/automated-backups-overview",3],
 pitr:["Blob: point-in-time restore","azure/storage/blobs/point-in-time-restore-overview",3],
 azones:["Zonas de disponibilidade","azure/reliability/availability-zones-overview",3],
 fog:["Azure SQL: failover groups","azure/azure-sql/database/failover-group-sql-db",3],
 vmsizes:["Tamanhos de VM","azure/virtual-machines/sizes/overview",4],
 aca:["Azure Container Apps","azure/container-apps/overview",4],
 aks:["Azure Kubernetes Service","azure/aks/what-is-aks",4],
 fnscale:["Functions: planos de hospedagem","azure/azure-functions/functions-scale",4],
 sb:["Azure Service Bus","azure/service-bus-messaging/service-bus-messaging-overview",4],
 apim:["API Management","azure/api-management/api-management-key-concepts",4],
 bicep:["Bicep","azure/azure-resource-manager/bicep/overview",4],
 migrate:["Azure Migrate","azure/migrate/migrate-services-overview",4],
 dms:["Database Migration Service","azure/dms/dms-overview",4],
 databox:["Azure Data Box","azure/databox/data-box-overview",4],
 er:["ExpressRoute","azure/expressroute/expressroute-introduction",4],
 vwan:["Azure Virtual WAN","azure/virtual-wan/virtual-wan-about",4],
 pl:["Azure Private Link","azure/private-link/private-link-overview",4],
 fw:["Azure Firewall","azure/firewall/overview",4],
 fd:["Azure Front Door","azure/frontdoor/front-door-overview",4],
 lb:["Azure Load Balancer","azure/load-balancer/load-balancer-overview",4]};
var MODDOM={lawdesign:"1",diag:"1",alerts:"1",ca:"1",pim:"1",rbac:"1",mi:"1",kv:"1",mg:"1",policy:"1",accessrev:"1",sqlchoose:"2",elastic:"2",cosmoscons:"2",redund:"2",lifecyc:"2",immut:"2",adf:"2",asa:"2",asr:"3",rsv:"3",sqlbackup:"3",pitr:"3",azones:"3",fog:"3",vmsizes:"4",aca:"4",aks:"4",fnscale:"4",sb:"4",apim:"4",bicep:"4",migrate:"4",dms:"4",databox:"4",er:"4",vwan:"4",pl:"4",fw:"4",fd:"4",lb:"4"};
var MAPMS={
 d1:[["lawdesign"],["diag","alerts"],["ca"],["rbac","pim"],["mi"],["kv"],["mg"],["policy","accessrev"]],
 d2:[["sqlchoose"],["elastic"],["cosmoscons"],["redund","lifecyc","immut"],["adf"],["asa"]],
 d3:[["asr"],["rsv"],["sqlbackup"],["pitr"],["azones"],["fog"]],
 d4:[["vmsizes"],["aks","aca"],["fnscale"],["aks","fnscale"],["sb"],["apim"],["bicep"],["migrate"],["dms","databox"],["er","vwan","pl"],["fw"],["fd","lb"]]};

/* ---------- Laboratórios ---------- */
var LABS=[
 {id:"l0",d:"d0",tp:[],t:"Preparação do laboratório",min:30,req:"Grátis",goal:"Deixar a máquina e a assinatura prontas para todos os labs, com controle de custo.",
  steps:["Instale o <b>Azure CLI</b> e, se quiser, o VS Code com a extensão Bicep.","Use uma assinatura pessoal ou de estudo (conta gratuita ou pay-as-you-go). Faça <code>az login</code> e confira a assinatura ativa. Alguns labs usam VMs, SQL Database e App Service no plano S1, que podem exigir uma assinatura paga.","Crie o resource group <code>rg-az305</code> e um <b>alerta de orçamento</b> baixo em Cost Management.","Registre os providers usados nos labs (comando abaixo).","Defina o hábito de apagar tudo ao fim de cada dia: os labs de VM, SQL e Site Recovery cobram por hora."],
  code:`az login
az account show -o table
az group create -n rg-az305 -l eastus2
for p in Microsoft.Compute Microsoft.Network Microsoft.Storage Microsoft.Sql \\
  Microsoft.DocumentDB Microsoft.RecoveryServices Microsoft.ServiceBus Microsoft.EventGrid \\
  Microsoft.Web Microsoft.KeyVault Microsoft.ContainerInstance Microsoft.ManagedIdentity \\
  Microsoft.OperationalInsights Microsoft.Insights Microsoft.PolicyInsights; do az provider register -n $p; done

# ao fim de cada dia
az group delete -n rg-az305 --yes --no-wait`,
  check:["<code>az group show -n rg-az305</code> responde.","O alerta de orçamento está criado."],peg:"",ms:[]},
 {id:"l1",d:"d1",tp:["d1-1","d1-2"],t:"Log Analytics, diagnostic settings, KQL e alerta",min:40,req:"Custo baixo (ingestão no Log Analytics)",goal:"Rotear logs de um recurso e do Activity log para um workspace, consultar com KQL e criar um alerta com action group.",
  steps:["Crie um workspace do Log Analytics e uma storage account.","Crie um <b>diagnostic setting</b> da conta (serviço blob) enviando as categorias de leitura e escrita ao workspace.","Envie alguns blobs para gerar logs e aguarde alguns minutos.","No workspace, rode a consulta KQL abaixo na tabela <code>StorageBlobLogs</code>.","Crie um diagnostic setting da <b>assinatura</b> para enviar o Activity log ao mesmo workspace.","Crie um action group com e-mail e uma regra de alerta de métrica na conta."],
  code:`az monitor log-analytics workspace create -g rg-az305 -n law-az305 --retention-time 30
LAW=$(az monitor log-analytics workspace show -g rg-az305 -n law-az305 --query id -o tsv)
SA=staz305$RANDOM
az storage account create -g rg-az305 -n $SA --sku Standard_LRS
SAID=$(az storage account show -g rg-az305 -n $SA --query id -o tsv)
az monitor diagnostic-settings create --name ds-blob --resource $SAID/blobServices/default \\
  --workspace $LAW --logs '[{"category":"StorageRead","enabled":true},{"category":"StorageWrite","enabled":true}]'

az role assignment create --assignee $(az ad signed-in-user show --query id -o tsv) \\
  --role "Storage Blob Data Contributor" --scope $SAID
az storage container create --account-name $SA -n teste --auth-mode login
echo ola > a.txt; az storage blob upload --account-name $SA -c teste -f a.txt -n a.txt --auth-mode login

# KQL (portal: Log Analytics > Logs)
# StorageBlobLogs | summarize total = count() by OperationName | order by total desc

az monitor diagnostic-settings subscription create --name ds-activity \\
  --location eastus2 --workspace $LAW --logs '[{"category":"Administrative","enabled":true}]'
az monitor action-group create -g rg-az305 -n ag-az305 --short-name ag305 --action email dono voce@exemplo.com
az monitor metrics alert create -g rg-az305 -n alerta-transacoes --scopes $SAID \\
  --condition "total Transactions > 100" --action ag-az305`,
  check:["A consulta KQL retornou operações como PutBlob.","O action group e a regra de alerta aparecem em Monitor > Alerts."],peg:"Destinos do diagnostic setting: Log Analytics, storage, Event Hubs e parceiros; Event Hubs é para SIEM externo.",ms:["lawdesign","diag","alerts"]},
 {id:"l2",d:"d1",tp:["d1-4","d1-6"],t:"RBAC, identidade gerenciada e Key Vault",min:40,req:"Custo baixo (Container Instances por segundo)",goal:"Dar a um contêiner acesso a um segredo sem credenciais, com identidade atribuída ao usuário e o menor privilégio.",
  steps:["Crie um Key Vault com <b>Azure RBAC</b> e um segredo; dê a si mesmo a role de gravação de segredos.","Crie uma identidade gerenciada atribuída ao usuário.","Conceda à identidade apenas <b>Key Vault Secrets User</b>, no escopo do cofre.","Crie um contêiner (ACI) com essa identidade, que faz login com <code>--identity</code> e lê o segredo.","Remova a role e repita para ver o acesso negado. Use <b>Check access</b> no portal para entender a atribuição efetiva."],
  code:`KV=kv-az305-$RANDOM
az keyvault create -g rg-az305 -n $KV --enable-rbac-authorization true
KVID=$(az keyvault show -n $KV --query id -o tsv)
az role assignment create --assignee $(az ad signed-in-user show --query id -o tsv) \\
  --role "Key Vault Secrets Officer" --scope $KVID
az keyvault secret set --vault-name $KV -n msg --value "lido sem credencial"

az identity create -g rg-az305 -n id-az305
PID=$(az identity show -g rg-az305 -n id-az305 --query principalId -o tsv)
CID=$(az identity show -g rg-az305 -n id-az305 --query clientId -o tsv)
IDRES=$(az identity show -g rg-az305 -n id-az305 --query id -o tsv)
az role assignment create --assignee-object-id $PID --assignee-principal-type ServicePrincipal \\
  --role "Key Vault Secrets User" --scope $KVID

az container create -g rg-az305 -n aci-az305 --image mcr.microsoft.com/azure-cli \\
  --assign-identity $IDRES --restart-policy Never \\
  --command-line "/bin/bash -c 'az login --identity --username $CID -o none && az keyvault secret show --vault-name $KV -n msg --query value -o tsv'"
az container logs -g rg-az305 -n aci-az305`,
  check:["O log do contêiner mostra o valor do segredo.","Sem a role, o acesso retorna erro de autorização."],peg:"Atribuída ao sistema: ciclo de vida do recurso. Atribuída ao usuário: reutilizável e independente. Key Vault: prefira RBAC às access policies.",ms:["rbac","mi","kv"]},
 {id:"l3",d:"d1",tp:["d1-7","d1-8"],t:"Azure Policy, herança de tags e locks",min:40,req:"Grátis",goal:"Aplicar uma política que nega regiões, outra que herda tag do resource group e um lock contra exclusão.",
  steps:["Atribua a política interna <b>Allowed locations</b> ao resource group e tente criar uma storage account em outra região: o <code>deny</code> bloqueia.","Atribua a política interna <b>Inherit a tag from the resource group if missing</b> (efeito modify) com identidade gerenciada e crie uma remediation task.","Marque o resource group com a tag <code>centrodecusto</code> e confira que novos recursos a herdam.","Crie um lock <b>CanNotDelete</b> no resource group e tente excluir um recurso.","Opcional: crie um management group e mova a assinatura de estudo (exige permissões no tenant)."],
  code:`SUB=$(az account show --query id -o tsv)
RGID=/subscriptions/$SUB/resourceGroups/rg-az305
AL=$(az policy definition list --query "[?displayName=='Allowed locations'].name | [0]" -o tsv)
az policy assignment create -n so-eastus2 --policy $AL --scope $RGID \\
  --params '{"listOfAllowedLocations":{"value":["eastus2"]}}'
az storage account create -g rg-az305 -n stnegado$RANDOM -l westeurope --sku Standard_LRS   # deve falhar

az group update -n rg-az305 --tags centrodecusto=ti
IT=$(az policy definition list --query "[?displayName=='Inherit a tag from the resource group if missing'].name | [0]" -o tsv)
az policy assignment create -n herda-tag --policy $IT --scope $RGID --params '{"tagName":{"value":"centrodecusto"}}' \\
  --mi-system-assigned --location eastus2 --role Contributor --identity-scope $RGID
az storage account create -g rg-az305 -n sttag$RANDOM -l eastus2 --sku Standard_LRS
az policy remediation create -n rem-tag -g rg-az305 --policy-assignment herda-tag

az lock create -n nao-excluir --lock-type CanNotDelete -g rg-az305
az group delete -n rg-az305 --yes     # deve falhar com o lock
az lock delete -n nao-excluir -g rg-az305`,
  check:["A criação em westeurope foi negada pela política.","Os novos recursos receberam a tag; o lock impediu a exclusão."],peg:"Policy avalia o estado dos recursos (deny, modify, deployIfNotExists); RBAC controla quem pode agir; tags não são herdadas por padrão.",ms:["policy","mg"]},
 {id:"l4",d:"d2",tp:["d2-1","d2-2","d3-6"],t:"Azure SQL Database serverless, geo-replicação e failover group",min:50,req:"Custo baixo a médio (dois servidores; apague no mesmo dia)",goal:"Criar um banco serverless, ver a pausa automática e fazer failover entre regiões por um failover group.",
  steps:["Crie um servidor lógico e um banco <b>serverless</b> General Purpose com pausa automática.","Libere seu IP no firewall e conecte pelo portal (Query editor) para ver o banco retomar.","Confira o TDE ligado e a política de backup (PITR).","Crie um segundo servidor em outra região e um <b>failover group</b> com o banco.","Teste a conexão pelo endpoint do listener de leitura e escrita e execute um failover manual."],
  code:`SQ1=sq1-az305-$RANDOM; SQ2=sq2-az305-$RANDOM
az sql server create -g rg-az305 -n $SQ1 -l eastus2 -u azadmin -p '<senha-forte>'
az sql db create -g rg-az305 -s $SQ1 -n db1 --edition GeneralPurpose --compute-model Serverless \\
  --family Gen5 --capacity 1 --auto-pause-delay 60
az sql server firewall-rule create -g rg-az305 -s $SQ1 -n meuip --start-ip-address <seu-ip> --end-ip-address <seu-ip>
az sql db tde show -g rg-az305 -s $SQ1 -d db1
az sql db show -g rg-az305 -s $SQ1 -n db1 --query "{estado:status, pausa:autoPauseDelay}"

az sql server create -g rg-az305 -n $SQ2 -l centralus -u azadmin -p '<senha-forte>'
az sql failover-group create -g rg-az305 -n fog-az305-$RANDOM -s $SQ1 --partner-server $SQ2 --add-db db1 --failover-policy Manual
az sql failover-group list -g rg-az305 -s $SQ1 -o table
# failover manual (execute no servidor secundário)
az sql failover-group set-primary -g rg-az305 -s $SQ2 -n <nome-do-fog>`,
  check:["O listener <code>&lt;fog&gt;.database.windows.net</code> aponta para o novo primário depois do failover.","Você viu o banco pausar e retomar."],peg:"Serverless: pausa automática, cobra computação por segundo; failover group mantém os endpoints de leitura e escrita estáveis.",ms:["sqlchoose","elastic","fog"]},
 {id:"l5",d:"d2",tp:["d2-4","d3-6"],t:"Storage: redundância, lifecycle, proteção e imutabilidade",min:45,req:"Custo baixo",goal:"Comparar LRS, ZRS e RA-GRS, automatizar camadas e proteger dados com soft delete, versionamento e WORM.",
  steps:["Crie três contas: LRS, ZRS e RA-GRS e compare os endpoints (a RA-GRS tem endpoint secundário de leitura).","Na conta ZRS, habilite versionamento, soft delete, change feed e point-in-time restore.","Crie uma política de <b>lifecycle</b> que move para cool após 30 dias e para archive após 90 (só vale a leitura da regra).","Mude um blob para a camada Cool com <code>set-tier</code> e leia a camada.","Aplique uma política de imutabilidade <b>sem travá-la</b> em um contêiner, tente excluir um blob e depois remova a política."],
  code:`for t in lrs zrs ragrs; do eval "S$t=stlab$t$RANDOM"; done
az storage account create -g rg-az305 -n $Slrs -l eastus2 --sku Standard_LRS
az storage account create -g rg-az305 -n $Szrs -l eastus2 --sku Standard_ZRS
az storage account create -g rg-az305 -n $Sragrs -l eastus2 --sku Standard_RAGRS
az storage account show -g rg-az305 -n $Sragrs --query "secondaryEndpoints.blob"

az storage account blob-service-properties update -g rg-az305 --account-name $Szrs \\
  --enable-versioning true --enable-delete-retention true --delete-retention-days 7 \\
  --enable-change-feed true --enable-restore-policy true --restore-days 6

cat > lc.json <<'EOF'
{"rules":[{"enabled":true,"name":"envelhecer","type":"Lifecycle","definition":{
 "filters":{"blobTypes":["blockBlob"]},
 "actions":{"baseBlob":{"tierToCool":{"daysAfterModificationGreaterThan":30},
                        "tierToArchive":{"daysAfterModificationGreaterThan":90}}}}}]}
EOF
az storage account management-policy create -g rg-az305 --account-name $Szrs --policy @lc.json

az role assignment create --assignee $(az ad signed-in-user show --query id -o tsv) \\
  --role "Storage Blob Data Contributor" --scope $(az storage account show -g rg-az305 -n $Szrs --query id -o tsv)
az storage container create --account-name $Szrs -n dados --auth-mode login
echo x > f.txt; az storage blob upload --account-name $Szrs -c dados -f f.txt -n f.txt --auth-mode login
az storage blob set-tier --account-name $Szrs -c dados -n f.txt --tier Cool --auth-mode login

az storage container immutability-policy create --account-name $Szrs -c dados --period 1
az storage blob delete --account-name $Szrs -c dados -n f.txt --auth-mode login   # deve ser negado
az storage container immutability-policy delete --account-name $Szrs -c dados --if-match "*"`,
  check:["A conta RA-GRS mostra o endpoint secundário.","A exclusão do blob foi negada durante a retenção."],peg:"Cool 30 dias, cold 90 e archive 180 de permanência mínima; archive é offline; nunca trave (lock) uma política de teste.",ms:["redund","lifecyc","immut"]},
 {id:"l6",d:"d2",tp:["d2-3"],t:"Cosmos DB: partition key, RU e consistência",min:40,req:"Custo baixo (serverless)",goal:"Medir o custo em RU de point read e query e ver o impacto do nível de consistência.",
  steps:["Crie uma conta <b>serverless</b> com consistência Session e dê a si mesmo a role de dados.","Crie o container com a partition key <code>/userId</code>.","Insira alguns itens e rode o script: compare o <code>x-ms-request-charge</code> do point read e da query entre partições.","Altere o nível de consistência padrão e releia a conta.","Leia na documentação por que a escrita em várias regiões exige uma conta provisionada (serverless é de uma região só)."],
  code:`COS=cos-az305-$RANDOM
az cosmosdb create -g rg-az305 -n $COS --capabilities EnableServerless --default-consistency-level Session
az cosmosdb sql role assignment create -g rg-az305 -a $COS --scope / \\
  --principal-id $(az ad signed-in-user show --query id -o tsv) --role-definition-id 00000000-0000-0000-0000-000000000002
az cosmosdb sql database create -g rg-az305 -a $COS -n loja
az cosmosdb sql container create -g rg-az305 -a $COS -d loja -n pedidos --partition-key-path /userId

# rus.py  (pip install azure-cosmos azure-identity)
from azure.cosmos import CosmosClient
from azure.identity import DefaultAzureCredential
c = CosmosClient("https://<conta>.documents.azure.com", DefaultAzureCredential())
ct = c.get_database_client("loja").get_container_client("pedidos")
for i in range(20): ct.upsert_item({"id": str(i), "userId": "u" + str(i % 4), "total": i})
ct.read_item("3", partition_key="u3")
print("point read:", ct.client_connection.last_response_headers["x-ms-request-charge"])
list(ct.query_items("SELECT * FROM c WHERE c.total > 5", enable_cross_partition_query=True))
print("query:", ct.client_connection.last_response_headers["x-ms-request-charge"])

az cosmosdb update -g rg-az305 -n $COS --default-consistency-level BoundedStaleness --max-staleness-prefix 100 --max-interval 5`,
  check:["O point read custou menos RU que a query entre partições.","A conta aceitou a mudança do nível de consistência."],peg:"Session é o padrão; Strong não combina com várias regiões de escrita; partition key de alta cardinalidade.",ms:["cosmoscons"]},
 {id:"l7",d:"d3",tp:["d3-2"],t:"Azure Backup de uma VM e restauração",min:50,req:"Custo baixo (VM B1s e instância protegida)",goal:"Proteger uma VM, disparar um backup sob demanda, listar os pontos de recuperação e limpar o cofre corretamente.",
  steps:["Crie uma VM Linux pequena e um Recovery Services vault.","Habilite a proteção com a política padrão e dispare o backup sob demanda.","Acompanhe o job e liste os pontos de recuperação.","No portal, veja as opções de restauração (criar VM, restaurar discos, recuperar arquivos).","Para limpar, interrompa a proteção apagando os dados e desative o soft delete antes de excluir o cofre."],
  code:`az vm create -g rg-az305 -n vm-bk --image Ubuntu2204 --size Standard_B1s --admin-username azadmin --generate-ssh-keys
az backup vault create -g rg-az305 -n rsv-az305 -l eastus2
az backup protection enable-for-vm -g rg-az305 --vault-name rsv-az305 --vm vm-bk --policy-name DefaultPolicy
az backup protection backup-now -g rg-az305 --vault-name rsv-az305 --container-name vm-bk --item-name vm-bk \\
  --backup-management-type AzureIaasVM --workload-type VM --retain-until 31-12-2030
az backup job list -g rg-az305 --vault-name rsv-az305 -o table
az backup recoverypoint list -g rg-az305 --vault-name rsv-az305 --container-name vm-bk --item-name vm-bk \\
  --backup-management-type AzureIaasVM --workload-type VM -o table

# limpeza
az backup protection disable -g rg-az305 --vault-name rsv-az305 --container-name vm-bk --item-name vm-bk \\
  --backup-management-type AzureIaasVM --workload-type VM --delete-backup-data true --yes
az backup vault backup-properties set -g rg-az305 -n rsv-az305 --soft-delete-feature-state Disable`,
  check:["O job de backup terminou com sucesso e há um ponto de recuperação.","Você entendeu por que o cofre não é excluído enquanto houver itens protegidos."],peg:"Cross Region Restore exige cofre GRS; MUA com Resource Guard protege operações críticas; LTR é do SQL Database.",ms:["rsv","pitr"]},
 {id:"l8",d:"d3",tp:["d3-1"],t:"Azure Site Recovery: replicação e failover de teste",min:60,req:"Custo baixo (VM B1s e cobrança por instância protegida; faça no mesmo dia)",goal:"Replicar uma VM para outra região e executar um failover de teste sem afetar a origem.",
  steps:["Crie uma VM pequena em eastus2.","No portal, abra a VM, <b>Disaster recovery</b>, e habilite a replicação para <code>centralus</code> (aceite os recursos de destino sugeridos).","Aguarde a sincronização inicial: o status deve chegar a <b>Protected</b>.","Execute um <b>failover de teste</b> em uma rede isolada e verifique a VM de teste.","Faça <b>cleanup test failover</b> e depois desabilite a replicação para remover a cobrança."],
  code:`az vm create -g rg-az305 -n vm-dr --image Ubuntu2204 --size Standard_B1s --admin-username azadmin --generate-ssh-keys
# Habilitar a replicação: portal > VM > Operations > Disaster recovery
# Acompanhar:
az resource list -g rg-az305 -o table
# Ao final, desabilite a replicação no portal e apague os grupos de recursos criados no destino (ASR)`,
  check:["O item replicado ficou Protected e o failover de teste criou a VM no destino.","O cleanup do failover de teste foi concluído e a replicação, desabilitada."],peg:"Failover de teste não interrompe a produção; plano de recuperação ordena as camadas; Backup guarda pontos de restauração, ASR orquestra o failover.",ms:["asr"]},
 {id:"l9",d:"d3",tp:["d3-5"],t:"VMs em zonas de disponibilidade atrás de um Standard Load Balancer",min:50,req:"Custo baixo (duas VMs B1s e Load Balancer Standard)",goal:"Montar uma camada web distribuída em duas zonas, com IP público zone-redundant, e verificar o failover entre zonas.",
  steps:["Crie uma VNet e um IP público Standard zone-redundant.","Crie o Load Balancer Standard com probe HTTP e regra na porta 80.","Crie duas NICs ligadas ao pool e duas VMs em zonas diferentes com nginx via cloud-init.","Acesse o IP várias vezes e veja as duas VMs respondendo.","Pare uma VM (simulando a falha de uma zona) e confirme que o tráfego continua pela outra."],
  code:`az network vnet create -g rg-az305 -n vnet-lb --address-prefix 10.10.0.0/16 --subnet-name web --subnet-prefix 10.10.1.0/24
az network public-ip create -g rg-az305 -n pip-lb --sku Standard --zone 1 2 3
az network lb create -g rg-az305 -n lb-az305 --sku Standard --public-ip-address pip-lb \\
  --frontend-ip-name fe --backend-pool-name pool
az network lb probe create -g rg-az305 --lb-name lb-az305 -n http --protocol Http --port 80 --path /
az network lb rule create -g rg-az305 --lb-name lb-az305 -n r80 --protocol Tcp --frontend-port 80 \\
  --backend-port 80 --frontend-ip-name fe --backend-pool-name pool --probe-name http

cat > ci.txt <<'EOF'
#cloud-config
packages: [nginx]
runcmd:
  - echo "servidor $(hostname)" > /var/www/html/index.html
EOF
for z in 1 2; do
  az network nic create -g rg-az305 -n nic$z --vnet-name vnet-lb --subnet web --lb-name lb-az305 --lb-address-pools pool
  az vm create -g rg-az305 -n vm-web$z --nics nic$z --zone $z --image Ubuntu2204 --size Standard_B1s \\
    --admin-username azadmin --generate-ssh-keys --custom-data ci.txt
done
az network nsg rule create -g rg-az305 --nsg-name vm-web1NSG -n http --priority 100 --destination-port-ranges 80 --access Allow
IP=$(az network public-ip show -g rg-az305 -n pip-lb --query ipAddress -o tsv)
for i in 1 2 3 4 5 6; do curl -s http://$IP; done
az vm deallocate -g rg-az305 -n vm-web1`,
  check:["As respostas alternam entre vm-web1 e vm-web2.","Com uma VM desalocada, o endereço continua respondendo pela outra zona."],peg:"Zonas dão o SLA mais alto de VM; availability set só protege dentro de um datacenter; Standard Load Balancer é de camada 4.",ms:["azones","lb"]},
 {id:"l10",d:"d4",tp:["d4-5"],t:"Service Bus com tópico filtrado e Event Grid",min:45,req:"Custo baixo (Service Bus Standard)",goal:"Entregar uma mensagem a assinaturas com filtros diferentes e rotear eventos de Blob para uma fila.",
  steps:["Crie um namespace Service Bus Standard, um tópico <code>pedidos</code> e duas assinaturas (<code>br</code> e <code>todas</code>).","Troque a regra padrão da assinatura <code>br</code> por um filtro SQL <code>regiao = 'BR'</code>.","No Service Bus Explorer do portal, envie mensagens com a propriedade <code>regiao</code> BR e US e veja quem recebe.","Crie uma fila <code>eventos</code> e uma assinatura do Event Grid na storage account (BlobCreated) com destino na fila.","Envie um blob e verifique que a fila recebeu o evento."],
  code:`SB=sb-az305-$RANDOM
az servicebus namespace create -g rg-az305 -n $SB --sku Standard -l eastus2
az servicebus topic create -g rg-az305 --namespace-name $SB -n pedidos
az servicebus topic subscription create -g rg-az305 --namespace-name $SB --topic-name pedidos -n br
az servicebus topic subscription create -g rg-az305 --namespace-name $SB --topic-name pedidos -n todas
az servicebus topic subscription rule delete -g rg-az305 --namespace-name $SB --topic-name pedidos --subscription-name br -n '$Default'
az servicebus topic subscription rule create -g rg-az305 --namespace-name $SB --topic-name pedidos \\
  --subscription-name br -n so-br --filter-sql-expression "regiao = 'BR'"

az servicebus queue create -g rg-az305 --namespace-name $SB -n eventos
QID=$(az servicebus queue show -g rg-az305 --namespace-name $SB -n eventos --query id -o tsv)
SA=stev$RANDOM
az storage account create -g rg-az305 -n $SA --sku Standard_LRS
SAID=$(az storage account show -g rg-az305 -n $SA --query id -o tsv)
az eventgrid event-subscription create --name blob-para-fila --source-resource-id $SAID \\
  --endpoint-type servicebusqueue --endpoint $QID --included-event-types Microsoft.Storage.BlobCreated
az role assignment create --assignee $(az ad signed-in-user show --query id -o tsv) --role "Storage Blob Data Contributor" --scope $SAID
az storage container create --account-name $SA -n docs --auth-mode login
echo x > e.txt; az storage blob upload --account-name $SA -c docs -f e.txt -n e.txt --auth-mode login
az servicebus queue show -g rg-az305 --namespace-name $SB -n eventos --query countDetails.activeMessageCount`,
  check:["A assinatura <code>br</code> só recebeu as mensagens de BR; <code>todas</code> recebeu as duas.","A fila <code>eventos</code> tem pelo menos 1 mensagem ativa."],peg:"Fila: um consumidor; tópico: um por assinatura; Event Grid reage a eventos; Event Hubs ingere streaming.",ms:["sb"]},
 {id:"l11",d:"d4",tp:["d4-10","d4-11"],t:"VNet peering, private endpoint e DNS privado",min:55,req:"Custo baixo (VM B1s e private endpoint)",goal:"Conectar duas redes por peering e acessar uma conta de armazenamento por IP privado, sem acesso público.",
  steps:["Crie duas VNets (hub e spoke) e conecte-as com peering nos dois sentidos.","Crie uma storage account e um <b>private endpoint</b> para o serviço blob na sub-rede do hub.","Crie a zona de DNS privado <code>privatelink.blob.core.windows.net</code>, vincule às duas VNets e associe ao private endpoint.","Desabilite o acesso à rede pública da conta.","De uma VM no spoke, resolva o nome da conta: deve retornar um IP privado 10.x."],
  code:`az network vnet create -g rg-az305 -n vnet-hub --address-prefix 10.20.0.0/16 --subnet-name pe --subnet-prefix 10.20.1.0/24
az network vnet create -g rg-az305 -n vnet-spoke --address-prefix 10.30.0.0/16 --subnet-name app --subnet-prefix 10.30.1.0/24
az network vnet peering create -g rg-az305 -n hub-spoke --vnet-name vnet-hub --remote-vnet vnet-spoke --allow-vnet-access
az network vnet peering create -g rg-az305 -n spoke-hub --vnet-name vnet-spoke --remote-vnet vnet-hub --allow-vnet-access

SA=stpe$RANDOM
az storage account create -g rg-az305 -n $SA --sku Standard_LRS
SAID=$(az storage account show -g rg-az305 -n $SA --query id -o tsv)
az network vnet subnet update -g rg-az305 --vnet-name vnet-hub -n pe --private-endpoint-network-policies Disabled
az network private-endpoint create -g rg-az305 -n pe-blob --vnet-name vnet-hub --subnet pe \\
  --private-connection-resource-id $SAID --group-id blob --connection-name conn-blob
az network private-dns zone create -g rg-az305 -n privatelink.blob.core.windows.net
for v in vnet-hub vnet-spoke; do
  az network private-dns link vnet create -g rg-az305 -z privatelink.blob.core.windows.net -n link-$v \\
    --virtual-network $v --registration-enabled false; done
az network private-endpoint dns-zone-group create -g rg-az305 --endpoint-name pe-blob -n zg \\
  --private-dns-zone privatelink.blob.core.windows.net --zone-name blob
az storage account update -g rg-az305 -n $SA --public-network-access Disabled

az vm create -g rg-az305 -n vm-spoke --vnet-name vnet-spoke --subnet app --image Ubuntu2204 --size Standard_B1s \\
  --admin-username azadmin --generate-ssh-keys --public-ip-address ""
az vm run-command invoke -g rg-az305 -n vm-spoke --command-id RunShellScript --scripts "nslookup $SA.blob.core.windows.net"`,
  check:["O nslookup retornou um IP 10.20.1.x.","O acesso público da conta está desabilitado."],peg:"Service endpoint não atende o on-premises; private endpoint exige DNS privado; peering não é transitivo.",ms:["pl","er"]},
 {id:"l12",d:"d4",tp:["d4-7","d4-12"],t:"Traffic Manager entre regiões e slots no App Service",min:55,req:"Custo baixo (dois planos S1 por algumas horas)",goal:"Fazer failover por DNS entre duas regiões e trocar versões com deployment slots.",
  steps:["Crie dois web apps em planos S1, um em eastus2 e outro em centralus.","Crie um slot <code>staging</code> no primeiro app e faça o swap com a produção.","Crie um perfil do Traffic Manager com roteamento por <b>prioridade</b> e os dois apps como endpoints.","Consulte o nome DNS do perfil: ele aponta para o app primário.","Desabilite o endpoint primário e consulte de novo: o nome passa a apontar para o secundário."],
  code:`for r in "eastus2 1" "centralus 2"; do set -- $r
  az appservice plan create -g rg-az305 -n plan$2 -l $1 --sku S1 --is-linux
  az webapp create -g rg-az305 -p plan$2 -n web-az305-$2-$RANDOM --runtime "NODE:20-lts"
done
W1=$(az webapp list -g rg-az305 --query "[?contains(name,'-1-')].name | [0]" -o tsv)
W2=$(az webapp list -g rg-az305 --query "[?contains(name,'-2-')].name | [0]" -o tsv)
az webapp deployment slot create -g rg-az305 -n $W1 --slot staging
az webapp deployment slot swap -g rg-az305 -n $W1 --slot staging --target-slot production

TM=tm-az305-$RANDOM
az network traffic-manager profile create -g rg-az305 -n $TM --routing-method Priority --unique-dns-name $TM
az network traffic-manager endpoint create -g rg-az305 --profile-name $TM -n ep1 --type azureEndpoints \\
  --target-resource-id $(az webapp show -g rg-az305 -n $W1 --query id -o tsv) --priority 1
az network traffic-manager endpoint create -g rg-az305 --profile-name $TM -n ep2 --type azureEndpoints \\
  --target-resource-id $(az webapp show -g rg-az305 -n $W2 --query id -o tsv) --priority 2
nslookup $TM.trafficmanager.net
az network traffic-manager endpoint update -g rg-az305 --profile-name $TM -n ep1 --type azureEndpoints --endpoint-status Disabled
nslookup $TM.trafficmanager.net`,
  check:["Antes e depois de desabilitar o ep1, o nome CNAME muda para o app secundário.","O swap trocou o conteúdo entre staging e produção."],peg:"Traffic Manager é DNS (qualquer protocolo); Front Door é camada 7 com cache e WAF; slots exigem Standard ou superior.",ms:["fd","lb"]}
];
var VIEWS=["plano","d1","d2","d3","d4","simulados","pegadinhas","marcadores","relatos","laboratorios"];
