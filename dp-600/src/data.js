var DN={d1:"Manter a solução",d2:"Preparar dados",d3:"Modelos semânticos"};

/* ---------- Plano (sem datas) ---------- */
var PLAN=[
 {label:"Dia 1",title:"Diagnóstico e preparação",desc:"Simulado 1 + Lab 0",tasks:[
   ["n1","Fazer o Simulado 1 no modo treino como diagnóstico","simulados"],
   ["n2","Anotar os domínios com mais erros",""],
   ["n3","Ler Sobre a prova (formato, duração e o que mudou em out/2026)","relatos"],
   ["k0","Lab 0: trial do Fabric, workspace e como não gastar capacidade paga","laboratorios"]]},
 {label:"Dia 2",title:"Segurança e governança",desc:"Domínio 1, partes 1 a 3",tasks:[
   ["n4","Estudar roles de workspace e permissões de item","d1-1"],
   ["n5","Estudar RLS, CLS, OLS e OneLake security","d1-2"],
   ["n6","Estudar sensitivity labels e endosso","d1-3"],
   ["k1","Lab 1 (RLS, CLS e máscara no warehouse)","laboratorios"]]},
 {label:"Dia 3",title:"Ciclo de vida do desenvolvimento",desc:"Domínio 1, partes 4 a 6",tasks:[
   ["n7","Estudar Git, .pbip e deployment pipelines","d1-4"],
   ["n8","Estudar análise de impacto, XMLA e ativos reutilizáveis","d1-6"],
   ["n9","Simulado do Domínio 1","d1q"],
   ["k2","Labs 2 e 3 (Git e deployment pipeline)","laboratorios"]]},
 {label:"Dia 4",title:"Obter e ingerir dados",desc:"Domínio 2, partes 1 a 3",tasks:[
   ["n10","Estudar conexões, OneLake catalog e Real-Time hub","d2-1"],
   ["n11","Estudar shortcuts, mirroring, pipelines e Dataflow Gen2","d2-2"],
   ["n12","Estudar como escolher o armazenamento","d2-3"],
   ["k3","Labs 4 e 5 (lakehouse com notebook, Dataflow Gen2)","laboratorios"]]},
 {label:"Dia 5",title:"Transformar dados",desc:"Domínio 2, partes 4 a 6",tasks:[
   ["n13","Estudar views, funções e stored procedures","d2-4"],
   ["n14","Estudar esquema estrela, desnormalização e enriquecimento","d2-5"],
   ["n15","Estudar agregação, joins, duplicados, nulos e tipos","d2-6"],
   ["k4","Labs 6 e 7 (warehouse com T-SQL, SQL analytics endpoint)","laboratorios"]]},
 {label:"Dia 6",title:"Consultar com SQL, KQL e DAX",desc:"Domínio 2, partes 7 a 9",tasks:[
   ["n16","Estudar o visual query editor e SQL","d2-7"],
   ["n17","Estudar KQL","d2-8"],
   ["n18","Estudar DAX para consulta","d2-9"],
   ["n19","Simulado do Domínio 2","d2q"],
   ["k5","Lab 8 (Eventstream, Eventhouse e KQL)","laboratorios"]]},
 {label:"Dia 7",title:"Storage mode e relacionamentos",desc:"Domínio 3, partes 1, 2 e 5",tasks:[
   ["n20","Estudar Import, DirectQuery, Dual e Direct Lake","d3-1"],
   ["n21","Estudar esquema estrela, bridge tables e muitos-para-muitos","d3-2"],
   ["n22","Estudar large format e composite models","d3-5"],
   ["k6","Lab 9 (modelo semântico Direct Lake)","laboratorios"]]},
 {label:"Dia 8",title:"DAX avançado e calculation groups",desc:"Domínio 3, partes 3 e 4",tasks:[
   ["n23","Estudar variáveis, iteradores, filtros, janela e funções de informação","d3-3"],
   ["n24","Estudar calculation groups, dynamic format strings e field parameters","d3-4"],
   ["k7","Labs 10 e 11 (DAX e calculation group)","laboratorios"]]},
 {label:"Dia 9",title:"Desempenho, Direct Lake e simulado 2",desc:"Domínio 3, partes 6 a 8 + Simulado 2",tasks:[
   ["n25","Estudar desempenho de consultas, visuais e DAX","d3-6"],
   ["n26","Estudar Direct Lake: fallback, refresh e qual escolher","d3-7"],
   ["n27","Estudar incremental refresh","d3-8"],
   ["n28","Simulado do Domínio 3","d3q"],
   ["n29","Simulado 2 no modo prova","simulados"],
   ["k8","Lab 12 (incremental refresh, large format e desempenho)","laboratorios"]]},
 {label:"Dia 10",title:"Practice oficial e fechamento",desc:"Simulado 3 + pegadinhas",tasks:[
   ["n30","Fazer o practice assessment oficial (AI Skills Navigator)","ms"],
   ["n31","Assistir ao vídeo oficial de preparação","video"],
   ["n32","Simulado 3 no modo prova (meta: 85%)","simulados"],
   ["n33","Revisar erros e reler os domínios onde ficou abaixo de 70%","simulados"],
   ["n34","Ler Pegadinhas e cola duas vezes, incluindo números e glossário","pegadinhas"],
   ["n35","Testar a interface no sandbox do exame","sandbox"]]},
 {label:"Prova",title:"Dia da prova",exam:true,desc:"",tasks:[
   ["n36","Ler só a tabela Pegadinhas e cola","pegadinhas"],
   ["n37","Fazer a prova: marcar e voltar nas difíceis",""]]}
];
var GO={simulados:["#simulados","Simulados"],pegadinhas:["#pegadinhas","Abrir"],marcadores:["#marcadores","Marcadores"],laboratorios:["#laboratorios","Labs"],relatos:["#relatos","Abrir"],
 ms:["https://aka.ms/DP600-PA","Abrir ↗"],video:["https://aka.ms/DP600-ExamPrep","Abrir ↗"],sandbox:["https://aka.ms/examdemo","Abrir ↗"]};

/* ---------- Banco de questões ---------- */
var Q=[
 // D1 · Manter a solução de analytics
 {id:"a1",d:"d1",r:"secws",p:"A Contoso quer que um engenheiro de dados crie e edite notebooks, pipelines e warehouses em um workspace, mas sem poder adicionar pessoas nem compartilhar itens. Qual role de workspace atende ao requisito com o menor privilégio?",o:["Viewer","Contributor","Member","Admin"],c:1,e:"Contributor cria e edita itens, mas não gerencia pessoas nem permite reshare. Viewer só lê. Member e Admin adicionam pessoas com permissões menores ou iguais."},
 {id:"a2",d:"d1",r:"git",p:"Um líder técnico, com role Member no workspace, tenta conectá-lo a um repositório do Azure DevOps e a opção não aparece. Qual é a causa?",o:["O repositório precisa estar no GitHub Enterprise Server local","Apenas a role Admin do workspace pode conectar o workspace a um repositório Git","O workspace precisa estar na região do repositório","É preciso uma licença Premium Per User para o Git"],c:1,e:"Conectar o workspace a um repositório Git é capacidade exclusiva de Admin. As demais roles podem trabalhar com o workspace já conectado conforme suas permissões."},
 {id:"a3",d:"d1",r:"secperm",p:"Uma analista precisa executar T-SQL de leitura em um warehouse, mas não deve receber role de workspace nem acessar outros itens. Como conceder o acesso mínimo?",o:["Role Viewer no workspace inteiro","Compartilhar o warehouse com ela e marcar a permissão de ler todos os dados com SQL (ReadData)","Role Contributor e depois remover a permissão de escrita","Conceder ReadAll para que ela use Apache Spark"],c:1,e:"O compartilhamento do item com Read e ReadData dá acesso de consulta T-SQL somente àquele warehouse. ReadAll serve para acesso a arquivos do OneLake via Spark e role de workspace é mais ampla."},
 {id:"a4",d:"d1",r:"secperm",p:"Um cientista de dados precisa ler os arquivos e tabelas de um lakehouse por meio de notebooks Spark, sem receber role de workspace. Qual permissão de item deve ser concedida ao compartilhar o lakehouse?",o:["Read apenas","ReadData (ler todos os dados com SQL)","ReadAll (ler todos os dados do Apache Spark)","Reshare"],c:2,e:"ReadAll libera o acesso aos dados no OneLake para engines como Spark. ReadData é para o SQL analytics endpoint e Read apenas permite conectar ao item."},
 {id:"a5",d:"d1",r:"secws",p:"Quais roles de workspace do Fabric podem, por padrão, permitir que outros usuários compartilhem (reshare) itens do workspace?",o:["Somente Admin","Admin e Member","Admin, Member e Contributor","Todas, inclusive Viewer"],c:1,e:"Compartilhar itens e permitir o reshare é capacidade de Admin e Member. Contributor e Viewer não têm essa capacidade."},
 {id:"a6",d:"d1",r:"secws",p:"Um pipeline de automação chama a API REST de itens do Fabric para criar notebooks em um workspace. A equipe de segurança proíbe credenciais de usuário em scripts. O que usar?",o:["Uma conta de usuário compartilhada com role Admin","Um service principal do Microsoft Entra com role de workspace atribuída","Um token SAS do OneLake","Um link de compartilhamento anônimo do workspace"],c:1,e:"Service principals do Entra podem receber roles de workspace e herdam as permissões para operações via API, como a Items REST API e a Job Scheduler API."},
 {id:"a7",d:"d1",r:"pbirls",p:"Um modelo semântico tem uma role de RLS por região. Um colaborador com role Contributor no workspace abre um relatório e vê as linhas de todas as regiões, embora esteja listado na role de RLS. Por quê?",o:["A RLS só funciona em modelos Import","A RLS do modelo semântico só se aplica a usuários da role Viewer, pois quem tem permissão de escrita no modelo não sofre o filtro","A role Contributor exige uma segunda role de OLS","A RLS ignora usuários que usam Power BI Desktop"],c:1,e:"Usuários com Admin, Member ou Contributor têm permissão de escrita e contornam a RLS do modelo. Para testar, use Viewer ou o recurso de validar como role."},
 {id:"a8",d:"d1",r:"rlswh",p:"Cada vendedor deve ver somente as linhas de `dbo.Vendas` em que a coluna `Vendedor` coincide com o seu login, ao consultar o warehouse via T-SQL. Qual implementação do Fabric Data Warehouse atende?",o:["Uma função com valor de tabela embutida (inline) como predicado e `CREATE SECURITY POLICY` com `ADD FILTER PREDICATE`","Uma view que seleciona todas as linhas e uma role de workspace Viewer","`GRANT SELECT` somente nas colunas de interesse","Uma máscara dinâmica `MASKED WITH (FUNCTION = 'default()')`"],c:0,e:"A RLS do warehouse é baseada em predicado: uma inline TVF define o filtro e a security policy a aplica à tabela. GRANT por coluna é CLS e a máscara apenas oculta valores."},
 {id:"a9",d:"d1",r:"dlhow",p:"Um modelo semântico Direct Lake on SQL analytics endpoint lê um warehouse protegido por RLS em T-SQL. O que acontece quando um usuário consulta o relatório com o comportamento padrão do modelo?",o:["A consulta falha porque Direct Lake não suporta RLS","A consulta faz fallback para DirectQuery para respeitar a RLS do SQL","A RLS é ignorada e todas as linhas aparecem","O modelo converte automaticamente em Import"],c:1,e:"Com segurança baseada em SQL, o Direct Lake on SQL endpoint volta para DirectQuery (comportamento Automatic). Com DirectLakeOnly a consulta falharia."},
 {id:"a10",d:"d1",r:"dl",p:"Um modelo Direct Lake on OneLake lê tabelas de um lakehouse cujo SQL analytics endpoint tem RLS em T-SQL definida. Qual é o efeito sobre as consultas ao modelo?",o:["A RLS do SQL é aplicada normalmente","As consultas funcionam, mas a RLS baseada em SQL não é aplicada, porque o acesso é pelos arquivos do OneLake","As consultas falham sempre","As consultas fazem fallback para DirectQuery"],c:1,e:"Direct Lake on OneLake não faz fallback para o SQL endpoint e exige acesso aos arquivos, que não observa a RLS do SQL. Use RLS do modelo ou OneLake security para proteger."},
 {id:"a11",d:"d1",r:"clswh",p:"Os analistas de marketing devem consultar a tabela `Clientes` do warehouse, exceto a coluna `CartaoCredito`. Como implementar com T-SQL?",o:["`GRANT SELECT ON Clientes(CustomerID, Nome, Email) TO [grupo]` listando só as colunas permitidas","Criar uma security policy com predicado de filtro","Aplicar sensitivity label Highly Confidential à tabela","Remover o analista do workspace"],c:0,e:"A segurança em nível de coluna usa GRANT/DENY SELECT por coluna. Consultas com `SELECT *` falham com erro de permissão negada na coluna restrita."},
 {id:"a12",d:"d1",r:"ddm",p:"O time de suporte deve ver os e-mails dos clientes no formato `aXXX@XXXX.com` sem perder a consulta à coluna. Qual recurso do warehouse atende?",o:["Column-level security","Dynamic data masking com `MASKED WITH (FUNCTION = 'email()')`","Row-level security","Object-level security do modelo semântico"],c:1,e:"A máscara dinâmica altera o que é exibido sem remover o acesso à coluna. Usuários com permissão UNMASK veem o valor real."},
 {id:"a13",d:"d1",r:"pbiols",p:"Um modelo semântico tem a coluna `Salario`. Para os usuários da role `Gerentes` ela deve ficar totalmente invisível: a coluna não aparece na lista de campos e visuais que a usam falham. Qual recurso usar?",o:["Row-level security com DAX `FALSE()`","Object-level security (OLS) na role do modelo semântico","Dynamic data masking no warehouse de origem","Apenas ocultar a coluna na visão de relatório"],c:1,e:"OLS restringe tabelas e colunas por role do modelo, como se não existissem. Ocultar a coluna é cosmético e RLS filtra linhas, não colunas."},
 {id:"a14",d:"d1",r:"pbirls",p:"Em vez de criar uma role por gerente, o arquiteto quer uma única role de RLS dinâmica no modelo semântico: cada gerente vê apenas as linhas da tabela `DimGerente` com seu e-mail. Qual expressão de filtro DAX usar na tabela?",o:["`[Email] = USERPRINCIPALNAME()`","`[Email] = NOW()`","`[Email] = SELECTEDVALUE([Email])`","`USERCULTURE() = [Email]`"],c:0,e:"`USERPRINCIPALNAME()` devolve o UPN do usuário conectado e permite RLS dinâmica com uma única role. Os demais não identificam o usuário."},
 {id:"a15",d:"d1",r:"pbirls",p:"Depois de criar roles de RLS no Power BI Desktop, como o autor valida o que um membro de uma role enxerga antes de publicar?",o:["Publicar e pedir para um usuário Admin conferir","Usar Exibir como (View as) com a role escolhida","Habilitar o XMLA em modo leitura e gravação","Exportar o .pbix para .pbit"],c:1,e:"A opção Exibir como aplica a role escolhida no Desktop e no serviço (Testar como função) mostra o resultado real do filtro."},
 {id:"a16",d:"d1",r:"onesecdata",p:"Um lakehouse armazena arquivos de várias regiões em pastas distintas. A equipe de BI da região Sul deve ler somente a pasta `Files/sul` por Spark e OneLake, e nada das outras. Qual recurso de controle de acesso usar?",o:["Uma role de OneLake security limitada à pasta","A role Viewer do workspace","Sensitivity label no lakehouse","RLS no modelo semântico"],c:0,e:"OneLake security define roles de dados no item e as escopa a pastas, tabelas, linhas e colunas. Role de workspace e labels não restringem por pasta."},
 {id:"a17",d:"d1",r:"onesec",p:"Qual afirmação descreve corretamente os dois planos de segurança do OneLake?",o:["Roles de workspace governam o plano de dados e OneLake security o plano de controle","Roles de workspace e permissões de item governam o plano de controle, e OneLake security governa o plano de dados","Ambos governam apenas o plano de controle","Sensitivity labels governam o plano de dados"],c:1,e:"Plano de controle é o que se pode fazer com o item (criar, configurar, compartilhar); plano de dados é o que se pode ler ou alterar nos dados, definido pelo OneLake security."},
 {id:"a18",d:"d1",r:"sens",p:"A governança quer que, ao aplicar a label `Confidential` a um modelo semântico, os relatórios e itens que dependem dele herdem a classificação automaticamente. Qual capacidade das sensitivity labels atende?",o:["Mandatory labeling","Downstream inheritance","Programmatic labeling","Endosso Certified"],c:1,e:"A herança downstream propaga a label para os itens dependentes. Mandatory labeling obriga a rotular e programmatic labeling usa APIs."},
 {id:"a19",d:"d1",r:"sens",p:"As sensitivity labels usadas no Fabric são definidas e publicadas em qual serviço?",o:["Microsoft Purview Information Protection","Azure Policy","Microsoft Entra Conditional Access","Power BI Premium capacity settings"],c:0,e:"As labels vêm do Microsoft Purview Information Protection e o Fabric as aplica aos itens; a proteção pode acompanhar os dados exportados."},
 {id:"a20",d:"d1",r:"endorse",p:"Um modelo semântico foi validado pela equipe de qualidade e a empresa quer destacá-lo como confiável para toda a organização. Quem pode atribuir o selo Certified?",o:["Qualquer usuário com permissão de escrita no item","Somente revisores autorizados por meio da configuração de tenant definida pelo administrador","Somente o Admin do workspace, sempre","Apenas o proprietário da capacidade"],c:1,e:"Promoted pode ser aplicado por quem tem escrita no item. Certified exige revisores autorizados pelo administrador do Fabric na configuração de tenant."},
 {id:"a21",d:"d1",r:"endorse",p:"Quais são os três selos de endosso disponíveis no Fabric e no Power BI?",o:["Promoted, Certified e Master data","Draft, Reviewed e Published","Bronze, Silver e Gold","Verified, Trusted e Official"],c:0,e:"Os selos são Promoted, Certified e Master data. Master data indica a fonte principal de um tipo de dado da organização."},
 {id:"a22",d:"d1",r:"git",p:"Quais provedores Git são suportados na integração de workspaces do Fabric?",o:["Azure DevOps, GitHub e GitHub Enterprise (somente na nuvem)","Apenas Azure DevOps","GitLab e Bitbucket","Qualquer servidor Git local por SSH"],c:0,e:"A integração com Git do Fabric suporta Azure DevOps, GitHub e GitHub Enterprise, em ambiente de nuvem."},
 {id:"a23",d:"d1",r:"gitwf",p:"Um colega fez commit na branch `main` com mudanças em um notebook. Como você traz essas mudanças para o seu workspace conectado a `main`?",o:["Selecionar Update all no controle de origem do workspace","Excluir e reimportar o notebook","Publicar o workspace como app","Criar um deployment pipeline"],c:0,e:"No controle de origem do workspace, Update all aplica no workspace as mudanças que chegaram à branch. Commit envia mudanças do workspace para o Git."},
 {id:"a24",d:"d1",r:"gitwf",p:"Cada desenvolvedor da equipe deve trabalhar em isolamento, sem afetar o workspace compartilhado de desenvolvimento. Qual prática do fluxo com Git?",o:["Todos editam diretamente o workspace principal","Cada desenvolvedor cria uma branch própria e a conecta a um workspace isolado","Usar um único .pbix compartilhado no OneDrive","Habilitar XMLA read-write para todos"],c:1,e:"O fluxo recomendado usa uma branch de feature por desenvolvedor, ligada a seu workspace, e o merge via pull request para a branch principal."},
 {id:"a25",d:"d1",r:"pbip",p:"Duas pessoas editam o mesmo relatório do Power BI Desktop e a equipe quer diffs legíveis e revisão de código no Git. Qual formato de salvamento usar?",o:["Power BI project (.pbip), que grava definições em arquivos de texto","Power BI file (.pbix) binário","Template (.pbit)","Arquivo .pbids"],c:0,e:"O .pbip salva o modelo e o relatório em pasta de arquivos de texto (como TMDL), ideal para controle de versão. O .pbix é um único binário."},
 {id:"a26",d:"d1",r:"pbip",p:"Em um projeto .pbip, a definição do modelo semântico é gravada em qual formato de texto para leitura e edição em Git?",o:["TMDL (Tabular Model Definition Language)","XML do SSIS","CSV","Parquet"],c:0,e:"O modelo do projeto é gravado em TMDL, um formato de texto legível. Parquet e CSV guardam dados, não definições."},
 {id:"a27",d:"d1",r:"piprules",p:"Em um deployment pipeline, o semantic model Import deve ler de um SQL Server de teste no estágio Test e do servidor de produção no estágio Production, sem editar o modelo manualmente a cada deploy. O que configurar?",o:["Uma deployment rule do tipo data source no estágio de destino","Um novo workspace por deploy","Uma sensitivity label por estágio","Uma branch Git por estágio"],c:0,e:"Regras de deployment (data source ou parameter) são definidas no estágio de destino e reaplicadas a cada deploy, trocando servidor, banco ou parâmetro."},
 {id:"a28",d:"d1",r:"dl",p:"Um modelo Direct Lake on OneLake passa por deployment pipeline entre estágios, e cada estágio tem seu lakehouse. Qual abordagem de rebind é a suportada para esse tipo de modelo?",o:["Regras de data source","Parâmetros M no modelo e regras de parâmetro (parameter rules)","Editar o JSON manualmente em cada estágio","Não há suporte a rebind"],c:1,e:"Para Direct Lake on OneLake, regras de data source não são suportadas: use parâmetros M e regras de parâmetro. Data source rules valem para Direct Lake on SQL."},
 {id:"a29",d:"d1",r:"sharedds",p:"Vários times criam relatórios sobre as mesmas métricas de vendas e hoje cada um mantém sua cópia do modelo. Como reduzir duplicação e manter uma única fonte de verdade?",o:["Publicar um modelo semântico compartilhado (idealmente endossado) e criar relatórios em outros workspaces conectados a ele","Exportar o modelo para .pbit para cada time","Duplicar o workspace para cada time","Usar um modelo por relatório com atualização diária"],c:0,e:"Um modelo semântico compartilhado serve vários relatórios, com permissão Build para os autores. Endossar (Certified ou Promoted) ajuda a descoberta."},
 {id:"a30",d:"d1",r:"impact",p:"Antes de renomear colunas em um lakehouse, o engenheiro precisa saber quais semantic models, relatórios e dashboards, inclusive em outros workspaces, serão afetados. O que usar?",o:["Impact analysis a partir do item na lineage view","Git diff do workspace","Performance Analyzer","Deployment rules"],c:0,e:"A análise de impacto lista os itens downstream (por tipo ou por workspace) a partir do item selecionado, mostrando o que pode quebrar."},
 {id:"a31",d:"d1",r:"impact",p:"Depois de ver os itens downstream afetados por uma mudança planejada em um dataflow, o engenheiro quer avisar os responsáveis. Qual recurso da análise de impacto ajuda?",o:["Notificar contatos dos workspaces afetados direto do painel de impact analysis","Exportar a lineage para PDF e enviar manualmente","Atribuir a label Highly Confidential","Aumentar o tamanho da capacidade"],c:0,e:"O painel de impact analysis permite notificar as pessoas relevantes sobre uma mudança feita ou planejada nos itens dependentes."},
 {id:"a32",d:"d1",r:"xmla",p:"A equipe quer implantar e gerenciar um modelo semântico com Tabular Editor, escrevendo no serviço pelo endpoint XMLA. Por padrão a capacidade só permite leitura. O que habilitar?",o:["XMLA endpoint em modo read-write nas configurações da capacidade","Dynamic data masking no warehouse","Mandatory labeling","Git integration no workspace"],c:0,e:"O padrão é somente leitura. Operações de gravação por ferramentas externas exigem habilitar read-write do endpoint XMLA na capacidade."},
 {id:"a33",d:"d1",r:"pbit",p:"Uma consultoria entrega a vários clientes o mesmo layout de relatório e o mesmo modelo, pedindo que cada cliente informe o próprio servidor e banco ao abrir o arquivo. O que entregar?",o:["Um arquivo de template do Power BI (.pbit) com parâmetros, sem dados","Um .pbix com os dados do cliente anterior","Um arquivo .pbids","Um deployment pipeline vazio"],c:0,e:"O .pbit guarda modelo, consultas e layout, sem dados, e solicita os valores dos parâmetros ao abrir. O .pbids só define a conexão com a fonte."},
 {id:"a34",d:"d1",r:"pbids",p:"Para padronizar a conexão de todos os analistas a um mesmo SQL Server, sem que cada um digite servidor e banco, a TI quer distribuir um arquivo que abra o Power BI Desktop já apontando para a fonte. O que usar?",o:["Arquivo de fonte de dados do Power BI (.pbids)","Arquivo .pbit com dados embutidos","Arquivo .pbip","Um relatório paginado"],c:0,e:"O .pbids é um JSON com a definição da conexão (sem credenciais) que abre o Desktop já configurado para a fonte."},

 // D2 · Preparar dados
 {id:"b1",d:"d2",r:"onelakecat",p:"Um analista novo na empresa precisa descobrir quais lakehouses, warehouses e modelos semânticos endossados existem em todos os workspaces a que tem acesso, filtrando por tipo e proprietário. Onde fazer isso?",o:["No OneLake catalog","No Azure Resource Graph","No painel de Capacity Metrics","No log de atividades do Microsoft 365"],c:0,e:"O OneLake catalog (aba Explore) lista e filtra itens do Fabric por tipo, workspace, proprietário e endosso. As demais opções não inventariam itens de dados do Fabric dessa forma."},
 {id:"b2",d:"d2",r:"rth",p:"O time de operações quer descobrir e se inscrever em fluxos de dados em movimento da organização, como eventstreams e eventos de armazenamento, em um único lugar. Qual recurso usar?",o:["Real-Time hub","Dataflow Gen2","OneLake shortcuts","Deployment pipelines"],c:0,e:"O Real-Time hub é o catálogo central de dados em movimento: permite descobrir fluxos, criar eventstreams e configurar alertas. Dataflows e shortcuts tratam de dados em repouso."},
 {id:"b3",d:"d2",r:"connections",p:"Um Dataflow Gen2 precisa ingerir tabelas de um SQL Server dentro da rede corporativa, sem exposição pública. O que é necessário para a conexão?",o:["Um on-premises data gateway instalado na rede e a conexão associada a ele","Um shortcut do OneLake para o SQL Server","Uma role de OneLake security","Um deployment pipeline em modo privado"],c:0,e:"Fontes locais exigem um on-premises data gateway para que serviços de nuvem do Fabric alcancem a origem. Shortcuts apontam para armazenamento, não para bancos SQL."},
 {id:"b4",d:"d2",r:"shortcuts",p:"Os dados brutos ficam em um bucket do Amazon S3 e o time quer consultá-los em um lakehouse do Fabric sem copiá-los nem criar pipeline. O que criar?",o:["Um shortcut do OneLake para o S3","Um warehouse com COPY INTO","Um eventstream","Um modelo semântico Import"],c:0,e:"Shortcuts criam uma referência virtual a dados externos ou internos, sem duplicação. Para aparecerem como tabela, o destino precisa estar em formato Delta; caso contrário ficam em Files."},
 {id:"b5",d:"d2",r:"mirroring",p:"A empresa quer replicar continuamente um banco Azure SQL Database para o OneLake, em quase tempo real, sem construir pipelines de ETL, e consultar os dados como tabelas Delta. Qual recurso do Fabric?",o:["Mirroring (banco espelhado)","Dataflow Gen2 agendado de hora em hora","Notebook com ciclo while","Deployment pipeline"],c:0,e:"O mirroring replica bancos operacionais para o OneLake em formato Delta e mantém a cópia sincronizada, dispensando ETL manual."},
 {id:"b6",d:"d2",r:"copy",p:"É preciso mover 2 TB de arquivos Parquet de uma conta do Azure Data Lake Storage Gen2 para tabelas de um lakehouse, sem transformação. Qual é a ferramenta mais direta?",o:["Atividade Copy data de um data pipeline","Dataflow Gen2 com várias etapas M","Visual query editor","Atividade de Notebook com loop manual"],c:0,e:"A Copy activity foi feita para mover grandes volumes com alto throughput e conectores nativos. Dataflows servem melhor para transformação com Power Query."},
 {id:"b7",d:"d2",r:"dfg2",p:"Analistas com experiência em Power Query precisam limpar um arquivo, mesclar tabelas e gravar o resultado em um warehouse, sem escrever código Spark. Qual item do Fabric?",o:["Dataflow Gen2 com destino configurado","Notebook PySpark","Eventstream","KQL queryset"],c:0,e:"O Dataflow Gen2 usa o editor Power Query (M) e permite definir destino de dados, como lakehouse ou warehouse."},
 {id:"b8",d:"d2",r:"notebook",p:"A transformação exige bibliotecas Python, tratamento de dados semiestruturados e treinamento de um modelo de machine learning sobre o resultado, tudo sobre dados no lakehouse. Qual ferramenta é a mais adequada?",o:["Notebook com Spark","Visual query editor","Dataflow Gen1","Mirroring"],c:0,e:"Notebooks executam PySpark e Python com bibliotecas, adequados a engenharia de dados e ciência de dados sobre o lakehouse."},
 {id:"b9",d:"d2",r:"copy",p:"Um processo noturno deve executar, nesta ordem, um notebook de limpeza, um Dataflow Gen2 e a atualização de um modelo semântico, parando se algo falhar. Como orquestrar?",o:["Data pipeline com atividades encadeadas por dependência de sucesso e agendamento","Três agendamentos independentes com horários próximos","Um shortcut entre os itens","Um deployment pipeline"],c:0,e:"Data pipelines orquestram atividades com dependências (on success, on failure) e agendamento, garantindo a ordem e o controle de erros."},
 {id:"b10",d:"d2",r:"lakehouse",p:"Em um notebook PySpark, o DataFrame `df` já está limpo. Qual comando grava os dados como tabela Delta gerenciada chamada `vendas` no lakehouse padrão, substituindo o conteúdo anterior?",o:["`df.write.format(\"delta\").mode(\"overwrite\").saveAsTable(\"vendas\")`","`df.show(\"vendas\")`","`df.write.csv(\"vendas\")`","`df.cache(\"vendas\")`"],c:0,e:"`saveAsTable` com formato Delta cria a tabela gerenciada que aparece em Tables; `mode(\"overwrite\")` substitui os dados anteriores."},
 {id:"b11",d:"d2",r:"shortcuts",p:"Um shortcut criado dentro da pasta Files de um lakehouse aponta para arquivos CSV. O time quer que esses dados apareçam como tabela consultável no SQL analytics endpoint. O que fazer?",o:["Carregar os arquivos para uma tabela Delta (por exemplo, com Load to tables ou um notebook)","Nada: pastas de Files viram tabelas automaticamente","Trocar a role do usuário para Admin","Criar o shortcut dentro de um warehouse"],c:0,e:"Apenas tabelas Delta em Tables aparecem no SQL analytics endpoint. Arquivos em Files precisam ser carregados para uma tabela."},
 {id:"b12",d:"d2",r:"eventstream",p:"Telemetria de dispositivos chega por Azure Event Hubs e deve ser filtrada e roteada, com poucas linhas de código, até uma tabela de um KQL database. Qual item do Fabric usar?",o:["Eventstream","Dataflow Gen2","Notebook agendado a cada hora","Semantic model Import"],c:0,e:"Eventstreams capturam, transformam e roteiam eventos em tempo real para destinos como Eventhouse (KQL database) e lakehouse, com experiência de baixo código."},
 {id:"b13",d:"d2",r:"copy",p:"Uma equipe quer copiar dados de várias tabelas de um banco de origem para o lakehouse, de forma incremental e sem montar um pipeline complexo. Qual item de integração de dados simplifica o cenário?",o:["Copy job","Eventhouse","Visual query editor","Semantic model"],c:0,e:"O Copy job oferece experiência simplificada de movimentação de dados, com suporte a cópia incremental, sem necessidade de montar um pipeline completo."},
 {id:"b14",d:"d2",r:"decision",p:"Uma empresa precisa armazenar dados de eventos de streaming, com alta granularidade, e executar análises interativas rápidas com KQL. Qual armazenamento do Fabric escolher?",o:["Eventhouse","Warehouse","Lakehouse","SQL database in Fabric"],c:0,e:"Eventhouse (KQL database) é indicado para eventos de streaming e análise interativa em alta granularidade. Warehouse e lakehouse atendem a cenários em lote e SQL/Spark."},
 {id:"b15",d:"d2",r:"decision",p:"O departamento financeiro exige um data warehouse corporativo com transações T-SQL completas entre várias tabelas (INSERT, UPDATE, DELETE), esquema relacional curado e consumo por BI. Qual armazenamento escolher?",o:["Fabric Data Warehouse","Lakehouse com SQL analytics endpoint","Eventhouse","Cosmos DB in Fabric"],c:0,e:"O Warehouse suporta DML completo e transações multitabela em T-SQL. O SQL analytics endpoint do lakehouse é somente leitura para as tabelas."},
 {id:"b16",d:"d2",r:"decision",p:"O time de dados precisa de engenharia de dados e machine learning com arquivos não estruturados, semiestruturados e estruturados, usando Spark. Qual armazenamento escolher?",o:["Lakehouse","Warehouse","SQL database in Fabric","Eventhouse"],c:0,e:"O lakehouse combina arquivos e tabelas Delta e é a opção para big data, engenharia de dados e ML com Spark."},
 {id:"b17",d:"d2",r:"decision",p:"Uma aplicação transacional (OLTP) nova precisa de um banco relacional operacional dentro do Fabric, com dados disponíveis para análise no OneLake. Qual opção?",o:["SQL database in Fabric","Lakehouse","Eventhouse","Warehouse"],c:0,e:"O SQL database in Fabric atende cargas OLTP e replica seus dados para o OneLake. Warehouse e lakehouse são voltados a analytics."},
 {id:"b18",d:"d2",r:"eh_onelake",p:"Os dados de um KQL database precisam ser lidos por um modelo semântico em Direct Lake e por notebooks Spark, sem pipeline de cópia. O que habilitar?",o:["OneLake availability no KQL database","Um shortcut para o Event Hubs","Dynamic data masking","XMLA read-write"],c:0,e:"Com OneLake availability, os dados do KQL database ficam disponíveis como cópia lógica em Delta Lake, consumível por Direct Lake, Spark, warehouse e outros engines."},
 {id:"b19",d:"d2",r:"pbi_onelake",p:"Uma equipe tem modelos semânticos em modo Import e quer que seus dados também fiquem disponíveis como tabelas Delta no OneLake para lakehouses, notebooks e SQL, sem migrar o modelo. Qual recurso usar?",o:["OneLake integration for semantic models","Direct Lake on SQL","Mirroring","Copy job"],c:0,e:"A OneLake integration escreve automaticamente as tabelas Import em Delta no OneLake, liberando integração com shortcuts, SQL e notebooks."},
 {id:"b20",d:"d2",r:"whdoc",p:"Um engenheiro executa `UPDATE` em uma tabela de um lakehouse pelo SQL analytics endpoint e recebe erro. Qual é a causa e a alternativa?",o:["O endpoint é somente leitura para os dados das tabelas; use Spark para alterar a tabela ou um warehouse para T-SQL com DML","O endpoint precisa de licença Premium Per User","A tabela está em modo DirectQuery","É preciso habilitar mirroring"],c:0,e:"O SQL analytics endpoint do lakehouse permite consultar e criar views, funções e procedures, mas as tabelas são alteradas via Spark. Para DML em T-SQL use o warehouse."},
 {id:"b21",d:"d2",r:"tsql",p:"Qual objeto T-SQL devolve um conjunto de linhas parametrizado e pode ser usado na cláusula FROM de outra consulta?",o:["Função com valor de tabela (table-valued function)","Stored procedure com `PRINT`","Variável de tabela global","Trigger"],c:0,e:"Uma TVF retorna tabela e pode ser consultada como `SELECT ... FROM dbo.funcao(@p)`. Procedures são executadas com EXEC e não entram em FROM."},
 {id:"b22",d:"d2",r:"tsql",p:"Após uma atividade Copy data carregar tabelas de stage em um warehouse, é preciso executar uma procedure de carga que faz MERGE nas tabelas finais. Como automatizar?",o:["Atividade Stored procedure (ou Script) no mesmo data pipeline, após a cópia","Um shortcut na procedure","Um deployment pipeline","Uma sensitivity label"],c:0,e:"Pipelines podem chamar procedures do warehouse logo após a cópia, encadeando a atividade por dependência de sucesso."},
 {id:"b23",d:"d2",r:"ingest",p:"Qual instrução T-SQL do warehouse é indicada para ingerir em alta velocidade arquivos CSV ou Parquet de uma conta de armazenamento do Azure para uma tabela?",o:["`COPY INTO`","`BULK DELETE`","`LOAD DATA INFILE`","`ALTER TABLE ... IMPORT`"],c:0,e:"`COPY INTO dbo.Tabela FROM 'https://...' WITH (FILE_TYPE = 'CSV', FIRSTROW = 2)` carrega arquivos em escala. As demais não existem em T-SQL."},
 {id:"b24",d:"d2",r:"ingest",p:"Um analista precisa criar uma nova tabela `dbo.VendasResumo` no warehouse a partir do resultado de uma consulta de agregação. Qual abordagem?",o:["`CREATE TABLE dbo.VendasResumo AS SELECT ...` (CTAS)","`SELECT INTO #global`","`ALTER VIEW`","`COPY INTO` sem arquivos"],c:0,e:"CTAS cria e preenche a tabela em uma só operação, comum em cargas de transformação do warehouse."},
 {id:"b25",d:"d2",r:"tsql",p:"Ao modelar o warehouse, o engenheiro declara `PRIMARY KEY` e `FOREIGN KEY` em tabelas de dimensão e fato. Qual é o comportamento dessas constraints no Fabric Data Warehouse?",o:["São suportadas apenas com a opção NOT ENFORCED (servem como metadado)","São sempre impostas, rejeitando linhas inválidas","Não são suportadas de nenhuma forma","São impostas somente em tabelas pequenas"],c:0,e:"No warehouse, PRIMARY KEY, UNIQUE e FOREIGN KEY só podem ser criadas como NOT ENFORCED: documentam a relação e ajudam o otimizador, mas não validam dados."},
 {id:"b26",d:"d2",r:"whdoc",p:"Uma view que une duas tabelas Delta de um lakehouse precisa ficar disponível para analistas SQL sem copiar dados. Onde criar essa view?",o:["No SQL analytics endpoint do lakehouse com `CREATE VIEW`","No notebook, com `df.write`","No Eventstream","Em um deployment rule"],c:0,e:"O SQL analytics endpoint permite criar views, funções e procedures sobre as tabelas Delta, sem mover dados."},
 {id:"b27",d:"d2",r:"tsql",p:"Para consultar tabelas de um lakehouse e de um warehouse do mesmo workspace em uma única instrução T-SQL, qual técnica o Fabric oferece?",o:["Consulta entre itens (cross-database) com nomes de três partes `Item.schema.tabela` no warehouse","Replicar manualmente todas as tabelas","Linked server","Exportar para CSV"],c:0,e:"Dentro do mesmo workspace, o warehouse pode referenciar tabelas de outros warehouses ou lakehouses por nomes de três partes, evitando cópia."},
 {id:"b28",d:"d2",r:"starschema",p:"Um modelo tem a tabela `FatoVendas` com chaves de produto, cliente e data, e tabelas `DimProduto`, `DimCliente` e `DimData` com atributos descritivos. Qual desenho é esse?",o:["Esquema estrela","Tabela única achatada","Modelo de documento","Data vault"],c:0,e:"Uma tabela de fatos central ligada a dimensões descritivas por chaves é o esquema estrela, base recomendada para modelos semânticos."},
 {id:"b29",d:"d2",r:"starschema",p:"O produto está normalizado em três tabelas (Produto, Subcategoria, Categoria), o que complica o modelo e as consultas. Qual transformação aproxima o desenho de um esquema estrela?",o:["Desnormalizar, trazendo subcategoria e categoria para uma única dimensão Produto","Criar mais relacionamentos em cadeia","Transformar tudo em medidas","Converter as dimensões em fatos"],c:0,e:"Desnormalizar achata hierarquias em uma dimensão, reduzindo junções e simplificando o modelo (de snowflake para star)."},
 {id:"b30",d:"d2",r:"starschema",p:"A área de negócio precisa preservar o histórico de endereços de clientes: cada mudança deve gerar nova versão da linha, com período de vigência e indicador da versão atual. Qual padrão de dimensão?",o:["Slowly changing dimension tipo 2","Slowly changing dimension tipo 1","Tabela de fatos transacional","Dimensão degenerada"],c:0,e:"O SCD tipo 2 guarda novas linhas por mudança, com chave substituta, datas de início e fim e flag de linha atual. O tipo 1 sobrescreve e perde histórico."},
 {id:"b31",d:"d2",r:"starschema",p:"As funções de inteligência de tempo (acumulado do ano, mesmo período do ano anterior) não retornam resultados corretos em um modelo. Há apenas a coluna de data da tabela de fatos, com lacunas nos dias sem venda. Qual é a correção?",o:["Criar uma dimensão de data contínua e marcá-la como tabela de datas, relacionada à fato","Trocar o storage mode para DirectQuery","Criar uma medida com `FORMAT`","Remover os relacionamentos"],c:0,e:"Inteligência de tempo exige uma tabela de datas contínua, sem lacunas, marcada como date table e relacionada à fato por uma coluna de data."},
 {id:"b32",d:"d2",r:"notebook",p:"Em PySpark, o DataFrame `df` tem as colunas `Receita` e `Custo`. Qual código adiciona a coluna calculada `Margem`?",o:["`df = df.withColumn(\"Margem\", F.col(\"Receita\") - F.col(\"Custo\"))`","`df.add_column(\"Margem\", df.Receita - df.Custo)`","`df.Margem = df.Receita - df.Custo`","`df.select(\"Margem\")`"],c:0,e:"`withColumn` devolve um novo DataFrame com a coluna derivada, usando `pyspark.sql.functions as F`. DataFrames Spark são imutáveis e não aceitam atribuição de atributo."},
 {id:"b33",d:"d2",r:"dfg2",p:"No Dataflow Gen2, a consulta de vendas só tem `ProdutoId`. É preciso trazer o nome da categoria, que está em outra consulta, mantendo todas as vendas. Qual transformação?",o:["Merge queries com Left outer e expandir a coluna de categoria","Append queries","Group by em ProdutoId","Pivot de colunas"],c:0,e:"Merge faz a junção por colunas; o left outer preserva todas as linhas de vendas. Append apenas empilha linhas de tabelas com colunas semelhantes."},
 {id:"b34",d:"d2",r:"tsql",p:"Uma consulta deve listar apenas os clientes cuja soma de compras seja maior que 10.000. Qual cláusula filtra o resultado depois do `GROUP BY ClienteId`?",o:["`HAVING SUM(Valor) > 10000`","`WHERE SUM(Valor) > 10000`","`ORDER BY SUM(Valor) > 10000`","`TOP SUM(Valor)`"],c:0,e:"HAVING filtra grupos após a agregação. WHERE roda antes do agrupamento e não aceita funções de agregação."},
 {id:"b35",d:"d2",r:"tsql",p:"A tabela de stage tem várias linhas por `ClienteId`, e só a mais recente (maior `AtualizadoEm`) deve seguir para a dimensão. Qual padrão T-SQL remove os duplicados?",o:["`ROW_NUMBER() OVER (PARTITION BY ClienteId ORDER BY AtualizadoEm DESC)` e manter `= 1`","`SELECT DISTINCT *` sem outras colunas","`GROUP BY` sem agregação","`TOP 1` sobre a tabela inteira"],c:0,e:"ROW_NUMBER numerando por chave e ordenando pela data mais recente permite filtrar `= 1`. DISTINCT * não resolve linhas com datas diferentes."},
 {id:"b36",d:"d2",r:"notebook",p:"No DataFrame `df`, a coluna `Desconto` tem valores nulos que devem virar 0. Qual comando PySpark faz isso?",o:["`df.fillna({\"Desconto\": 0})`","`df.dropDuplicates([\"Desconto\"])`","`df.cache(0)`","`df.withColumnRenamed(\"Desconto\", 0)`"],c:0,e:"`fillna` com dicionário substitui nulos por coluna. `dropDuplicates` remove linhas repetidas, não trata nulos."},
 {id:"b37",d:"d2",r:"dfg2",p:"Em uma consulta M do Dataflow Gen2, qual expressão remove linhas duplicadas considerando apenas a coluna `ClienteId`?",o:["`Table.Distinct(Fonte, {\"ClienteId\"})`","`Table.Sort(Fonte, {\"ClienteId\"})`","`Table.FirstN(Fonte, 1)`","`Table.RemoveColumns(Fonte, {\"ClienteId\"})`"],c:0,e:"`Table.Distinct` com lista de colunas mantém a primeira ocorrência por chave. As demais funções ordenam, limitam linhas ou removem a coluna."},
 {id:"b38",d:"d2",r:"tsql",p:"Uma carga recebe textos de data e valor e algumas linhas têm valores inválidos que não devem interromper o processo. Qual função converte o tipo devolvendo NULL em vez de erro?",o:["`TRY_CAST`","`CAST`","`CONVERT` sem estilo","`STR`"],c:0,e:"`TRY_CAST` retorna NULL quando a conversão falha, permitindo tratar os inválidos depois. `CAST` interrompe a consulta com erro."},
 {id:"b39",d:"d2",r:"tsql",p:"Quais clientes nunca fizeram pedido? Existem `dbo.Clientes` e `dbo.Pedidos`. Qual consulta devolve só os clientes sem pedido?",o:["`SELECT c.ClienteId FROM dbo.Clientes c LEFT JOIN dbo.Pedidos p ON p.ClienteId = c.ClienteId WHERE p.ClienteId IS NULL`","`SELECT c.ClienteId FROM dbo.Clientes c INNER JOIN dbo.Pedidos p ON p.ClienteId = c.ClienteId`","`SELECT c.ClienteId FROM dbo.Clientes c CROSS JOIN dbo.Pedidos p`","`SELECT DISTINCT ClienteId FROM dbo.Pedidos`"],c:0,e:"O LEFT JOIN seguido de filtro IS NULL na chave da direita é o anti-join: mantém só as linhas da esquerda sem correspondência."},
 {id:"b40",d:"d2",r:"dfg2",p:"No Power Query, qual operação empilha as linhas de duas consultas com as mesmas colunas (por exemplo, vendas de 2025 e de 2026)?",o:["Append queries","Merge queries","Pivot columns","Group by"],c:0,e:"Append (Table.Combine) concatena linhas. Merge combina colunas por chave, como uma junção."},
 {id:"b41",d:"d2",r:"notebook",p:"No PySpark, `vendas` e `produtos` compartilham a coluna `ProdutoId`. Qual código mantém todas as vendas e traz os dados de produto quando existirem?",o:["`vendas.join(produtos, \"ProdutoId\", \"left\")`","`vendas.union(produtos)`","`vendas.join(produtos, \"ProdutoId\", \"inner\")`","`vendas.crossJoin(produtos)`"],c:0,e:"O join left preserva todas as linhas de `vendas`. O inner descarta vendas sem produto e union empilha DataFrames com mesmo esquema."},
 {id:"b42",d:"d2",r:"tsql",p:"A coluna `Desconto` do warehouse é nula em muitas linhas e o cálculo `Valor - Desconto` está devolvendo NULL. Como tratar no T-SQL?",o:["`Valor - COALESCE(Desconto, 0)`","`Valor - NULLIF(Desconto, 0)`","`Valor - ISNUMERIC(Desconto)`","`Valor - TOP(Desconto)`"],c:0,e:"`COALESCE` troca NULL por um valor padrão e evita que a expressão inteira vire NULL. `NULLIF` faz o oposto: devolve NULL quando os valores são iguais."},
 {id:"b43",d:"d2",r:"visualquery",p:"Uma analista de negócio sem conhecimento de T-SQL precisa juntar duas tabelas de um warehouse, agrupar e filtrar, arrastando e soltando. Qual recurso usar?",o:["Visual query editor","KQL queryset","Notebook PySpark","Deployment rules"],c:0,e:"O visual query editor monta consultas sem código sobre warehouse e SQL analytics endpoint, com merge, group by e filtros, e mostra o SQL gerado."},
 {id:"b44",d:"d2",r:"visualquery",p:"Depois de montar a consulta no visual query editor, a analista quer reutilizá-la como objeto do banco para outros consumidores. O que fazer?",o:["Usar Save as view","Exportar para .pbit","Criar um shortcut","Copiar o resultado para o Excel"],c:0,e:"Save as view cria uma view no schema escolhido a partir da consulta visual, disponível para outros usuários e para modelos semânticos."},
 {id:"b45",d:"d2",r:"tsql",p:"Qual expressão T-SQL calcula o total acumulado de `Valor` por cliente, ordenado por `DataPedido`?",o:["`SUM(Valor) OVER (PARTITION BY ClienteId ORDER BY DataPedido ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW)`","`SUM(Valor) GROUP BY ClienteId, DataPedido`","`SUM(Valor) PARTITION BY ClienteId`","`RUNNING_SUM(Valor)`"],c:0,e:"Funções de janela com `OVER` e o frame de início ilimitado até a linha atual produzem o acumulado sem colapsar as linhas."},
 {id:"b46",d:"d2",r:"tsql",p:"Uma consulta T-SQL longa precisa de etapas intermediárias nomeadas e legíveis (por exemplo, vendas filtradas e depois agrupadas), referenciadas na consulta final. Qual construção usar?",o:["Common table expressions (CTE) com `WITH`","Variáveis escalares","Triggers","Índices clustered"],c:0,e:"CTEs nomeiam subconsultas e as encadeiam, melhorando legibilidade sem criar objetos permanentes."},
 {id:"b47",d:"d2",r:"tsql",p:"Para filtrar todas as vendas de 2026 em uma tabela grande, qual predicado é mais eficiente, por permitir eliminar dados sem aplicar função em toda a coluna?",o:["`WHERE DataPedido >= '2026-01-01' AND DataPedido < '2027-01-01'`","`WHERE YEAR(DataPedido) = 2026`","`WHERE CAST(DataPedido AS varchar) LIKE '2026%'`","`WHERE DATEPART(yy, DataPedido) = 2026`"],c:0,e:"Intervalo sobre a coluna pura é sargable e favorece a eliminação de dados. Aplicar função à coluna obriga a avaliar linha a linha."},
 {id:"b48",d:"d2",r:"kqlfabric",p:"Em um KQL database há a tabela `Eventos` com a coluna `Tipo`. Qual consulta KQL devolve os 5 tipos mais frequentes?",o:["`Eventos | summarize Total = count() by Tipo | top 5 by Total desc`","`SELECT TOP 5 Tipo FROM Eventos GROUP BY Tipo`","`Eventos | group Tipo | limit 5`","`Eventos | count by Tipo | first 5`"],c:0,e:"KQL encadeia operadores com pipe: `summarize ... by` agrega e `top 5 by ... desc` ordena e limita. A sintaxe SQL e os operadores `group` ou `first` não existem."},
 {id:"b49",d:"d2",r:"kqlfabric",p:"Qual consulta KQL calcula a temperatura média por hora na tabela `Telemetria`?",o:["`Telemetria | summarize avg(Temperatura) by bin(Timestamp, 1h)`","`Telemetria | avg Temperatura per hour`","`Telemetria | summarize avg(Temperatura) by hour(Timestamp)`","`Telemetria | extend avg(Temperatura) by 1h`"],c:0,e:"`bin()` arredonda o tempo em intervalos e permite agrupar por hora dentro de `summarize`."},
 {id:"b50",d:"d2",r:"kql",p:"Qual operador KQL restringe os registros da tabela `Logs` ao último dia?",o:["`Logs | where Timestamp > ago(1d)`","`Logs | last 1d`","`Logs | filter Timestamp = today()`","`Logs | take 1d`"],c:0,e:"`where` filtra linhas e `ago(1d)` devolve o instante de um dia atrás. `take` limita quantidade de linhas, não período."},
 {id:"b51",d:"d2",r:"kql",p:"Na tabela `Vendas` (colunas `Qtd` e `Preco`), qual operador KQL cria a coluna `Total = Qtd * Preco` mantendo todas as demais colunas?",o:["`extend`","`project`","`summarize`","`distinct`"],c:0,e:"`extend` adiciona colunas calculadas e preserva as existentes. `project` devolve só as colunas listadas."},
 {id:"b52",d:"d2",r:"kql",p:"Um analista faz `Pedidos | join Clientes on ClienteId` em KQL, sem informar o tipo, e o total de linhas é menor que o esperado porque há várias linhas de `Pedidos` por cliente. Qual é a causa?",o:["O tipo padrão de join no KQL é innerunique, que deduplica as chaves da tabela da esquerda","O KQL só aceita left joins","O KQL exige índice no ClienteId","O pipe `|` limita o resultado a 100 linhas"],c:0,e:"No KQL, o join padrão é `innerunique`: considera uma linha por valor de chave da esquerda. Use `kind=inner` para o comportamento relacional comum."},
 {id:"b53",d:"d2",r:"kql",p:"Qual função KQL estima o número de usuários distintos (`UserId`) por dia na tabela `Acessos`?",o:["`Acessos | summarize dcount(UserId) by bin(Timestamp, 1d)`","`Acessos | distinct count UserId`","`Acessos | summarize sum(UserId) by day`","`Acessos | uniq UserId`"],c:0,e:"`dcount()` calcula a contagem distinta aproximada. Para valor exato existe `count_distinct()`."},
 {id:"b54",d:"d2",r:"kql",p:"Um analista executa `Logs | take 10` esperando as 10 linhas mais recentes. O que a consulta realmente devolve?",o:["10 linhas arbitrárias, sem garantia de ordem","As 10 linhas com maior Timestamp","As 10 primeiras linhas por ordem de inserção garantida","As 10 linhas de menor tamanho"],c:0,e:"`take` devolve um conjunto arbitrário de linhas. Para as mais recentes use `top 10 by Timestamp desc` ou `order by` seguido de `take`."},
 {id:"b55",d:"d2",r:"daxref",p:"No DAX query view, qual consulta devolve a receita total por ano, usando a medida `[Receita Total]` e a coluna `'Date'[Ano]`?",o:["`EVALUATE SUMMARIZECOLUMNS('Date'[Ano], \"Receita\", [Receita Total])`","`SELECT 'Date'[Ano], [Receita Total] FROM Sales`","`EVALUATE VALUES('Date'[Ano]) + [Receita Total]`","`EVALUATE SUM([Receita Total])`"],c:0,e:"Consultas DAX começam com `EVALUATE` e retornam tabelas. `SUMMARIZECOLUMNS` agrupa pelas colunas e avalia as expressões nomeadas por grupo."},
 {id:"b56",d:"d2",r:"daxref",p:"O autor quer testar uma medida nova, ainda não adicionada ao modelo, em uma consulta DAX. Qual construção usar?",o:["`DEFINE MEASURE Vendas[Margem] = SUM(Vendas[Receita]) - SUM(Vendas[Custo])` antes do `EVALUATE`","`CREATE MEASURE Margem AS ...`","`EVALUATE MEASURE(...)`","`ALTER MODEL ADD MEASURE`"],c:0,e:"`DEFINE MEASURE` cria medida local à consulta, usada no `EVALUATE` sem alterar o modelo, ideal para teste."},
 {id:"b57",d:"d2",r:"daxref",p:"Qual consulta DAX devolve os 5 produtos com maior `[Receita Total]`?",o:["`EVALUATE TOPN(5, VALUES(Produto[Nome]), [Receita Total], DESC)`","`EVALUATE TOP 5 Produto[Nome]`","`EVALUATE FIRSTN(5, Produto[Nome])`","`EVALUATE LIMIT(Produto[Nome], 5)`"],c:0,e:"`TOPN(n, tabela, expressão, ordem)` devolve as n linhas de maior valor da expressão. As demais funções não existem em DAX."},
 {id:"b58",d:"d2",r:"daxref",p:"Uma consulta DAX devolve resultado agrupado, mas a ordem das linhas muda entre execuções. Como garantir ordenação por `[Receita]` decrescente?",o:["Adicionar `ORDER BY [Receita] DESC` após o `EVALUATE`","Usar `TOPN(1, ...)`","Trocar `EVALUATE` por `RETURN`","Nada: o DAX sempre ordena pela primeira coluna"],c:0,e:"A ordem do resultado de `EVALUATE` não é garantida sem a cláusula `ORDER BY`."},
 {id:"b59",d:"d2",r:"daxref",p:"Para adicionar uma coluna calculada com a receita ao resultado agrupado por categoria, qual padrão é recomendado em vez de passar expressões como argumentos de `SUMMARIZE`?",o:["`ADDCOLUMNS(SUMMARIZE(Vendas, Produto[Categoria]), \"Receita\", [Receita Total])`","`SUMMARIZE(Vendas, Produto[Categoria], \"Receita\", [Receita Total])` sempre","`GROUPBY` sem agregação","`DISTINCT(Produto[Categoria], [Receita Total])`"],c:0,e:"A prática recomendada é usar SUMMARIZE só para agrupar e ADDCOLUMNS para as expressões, evitando resultados e planos imprevisíveis."},
 {id:"b60",d:"d2",r:"daxref",p:"O autor quer listar, por consulta DAX no DAX query view, as medidas existentes no modelo para documentação. Qual função usar?",o:["`EVALUATE INFO.MEASURES()`","`EVALUATE LIST(MEASURES)`","`EVALUATE SELECTEDMEASURE()`","`EVALUATE TABLE.MEASURES`"],c:0,e:"As funções `INFO.*` expõem metadados do modelo (tabelas, colunas, medidas) como tabelas consultáveis por `EVALUATE`."},

 // D3 · Modelos semânticos
 {id:"c1",d:"d3",r:"storagemode",p:"Um modelo de 800 MB usa várias fontes diferentes, exige transformações complexas em Power Query e pode ser atualizado uma vez por dia. Qual storage mode oferece o melhor desempenho de consulta para esse cenário?",o:["Import","DirectQuery","Dual","Live connection"],c:0,e:"Import carrega os dados na memória do VertiPaq, com consultas mais rápidas e suporte a todos os conectores e transformações. DirectQuery depende da fonte a cada consulta."},
 {id:"c2",d:"d3",r:"storagemode",p:"Os dados de pedidos ficam em um banco SQL com bilhões de linhas, mudam o tempo todo e os relatórios precisam refletir o estado atual da fonte sem agendar atualização. Qual storage mode escolher?",o:["DirectQuery","Import com atualização a cada 8 vezes ao dia","Dual","Um .pbit"],c:0,e:"DirectQuery envia as consultas à fonte em tempo de execução, sem cópia, adequado a volumes enormes e dados muito atuais, ao custo de desempenho dependente da origem."},
 {id:"c3",d:"d3",r:"composite",p:"Em um modelo composto, a tabela fato está em DirectQuery e uma dimensão é usada em slicers e também em filtros sobre uma tabela Import. Qual storage mode da dimensão evita consultas desnecessárias à fonte e preserva o desempenho?",o:["Dual","Somente DirectQuery","Somente Import com relacionamento inativo","Live connection"],c:0,e:"Dual permite que a tabela se comporte como Import ou DirectQuery conforme a consulta, otimizando relacionamentos entre tabelas de modos diferentes."},
 {id:"c4",d:"d3",r:"dl",p:"Um lakehouse tem tabelas Delta de dezenas de bilhões de linhas e a equipe quer desempenho semelhante ao Import sem copiar os dados para o modelo nem esperar uma atualização completa. Qual storage mode?",o:["Direct Lake","DirectQuery","Import com partições","Dual"],c:0,e:"No Direct Lake, as colunas são carregadas do OneLake sob demanda e processadas pelo VertiPaq; a atualização (framing) copia apenas metadados."},
 {id:"c5",d:"d3",r:"relmany",p:"Clientes e contas bancárias têm relação muitos-para-muitos (um cliente tem várias contas e uma conta pertence a vários clientes). Qual desenho é recomendado em um esquema estrela?",o:["Uma tabela de ponte (bridge) entre Cliente e Conta, com relacionamentos um-para-muitos a partir de cada dimensão","Uma relação bidirecional direta entre as dimensões, sem ponte","Duplicar a dimensão Cliente","Substituir os relacionamentos por medidas com `LOOKUPVALUE`"],c:0,e:"A tabela de ponte transforma M:N em dois relacionamentos 1:N, com semântica de filtro previsível. O relacionamento muitos-para-muitos nativo também existe, mas exige cuidado com ambiguidade."},
 {id:"c6",d:"d3",r:"starguide",p:"A tabela de fatos tem `DataPedido` e `DataEntrega`, ambas ligadas à mesma dimensão `Date`. Só um relacionamento pode ficar ativo. Como calcular a receita por data de entrega em uma medida?",o:["`CALCULATE([Receita], USERELATIONSHIP(Vendas[DataEntrega], 'Date'[Data]))`","`CALCULATE([Receita], ALL('Date'))`","`[Receita] + RELATED('Date'[Data])`","Criar relacionamento bidirecional adicional"],c:0,e:"`USERELATIONSHIP` ativa temporariamente o relacionamento inativo dentro do `CALCULATE` (role-playing dimension), sem duplicar a tabela de datas."},
 {id:"c7",d:"d3",r:"relguide",p:"Um modelo tem filtro bidirecional em vários relacionamentos e as medidas passaram a devolver resultados ambíguos e lentos. Qual é a melhor prática?",o:["Usar filtro de direção única e habilitar bidirecional apenas onde indispensável (ou por `CROSSFILTER` na medida)","Tornar todos os relacionamentos muitos-para-muitos","Mover todas as tabelas para DirectQuery","Remover as dimensões"],c:0,e:"Filtros bidirecionais ampliam caminhos de filtro e causam ambiguidade e custo. Prefira direção única e ajuste pontualmente."},
 {id:"c8",d:"d3",r:"dl",p:"Em um modelo Direct Lake, uma consulta falha com erro porque a coluna do lado um do relacionamento tem valores duplicados na tabela Delta. Qual é a causa?",o:["As colunas do lado um precisam conter valores únicos, e a consulta falha se houver duplicados","O Direct Lake não suporta relacionamentos","O fallback para DirectQuery está desabilitado em todos os modelos","A tabela precisa estar no modo Dual"],c:0,e:"No Direct Lake, duplicatas na coluna do lado um do relacionamento fazem as consultas falharem. A dimensão precisa ter chave única na origem."},
 {id:"c9",d:"d3",r:"daxvar",p:"Qual é o principal benefício de usar variáveis (`VAR`) em uma medida DAX como `VAR Receita = [Receita Total] RETURN DIVIDE(Receita - [Custo Total], Receita)`?",o:["A expressão da variável é avaliada uma vez e reutilizada, melhorando desempenho e legibilidade","A variável altera o contexto de filtro permanentemente","Variáveis permitem escrita no modelo","Variáveis dispensam o uso de `CALCULATE`"],c:0,e:"Variáveis são avaliadas uma única vez no contexto em que são definidas e podem ser referenciadas várias vezes, além de tornarem a fórmula mais clara."},
 {id:"c10",d:"d3",r:"daxref",p:"Uma coluna de `Vendas` não guarda o total da linha: há `Qtd` e `Preco`. Qual medida soma corretamente o faturamento linha a linha?",o:["`Faturamento = SUMX(Vendas, Vendas[Qtd] * Vendas[Preco])`","`Faturamento = SUM(Vendas[Qtd]) * SUM(Vendas[Preco])`","`Faturamento = SUM(Vendas[Qtd] * Vendas[Preco])`","`Faturamento = COUNTROWS(Vendas)`"],c:0,e:"Iteradores como `SUMX` avaliam a expressão por linha e depois somam. `SUM` aceita apenas uma coluna, e multiplicar as somas dá o resultado errado."},
 {id:"c11",d:"d3",r:"daxref",p:"Um visual já filtra `Produto[Cor]` para Azul ou Vermelho. A medida `CALCULATE([Receita], Produto[Cor] = \"Azul\")` mostra Azul mesmo quando só Vermelho está selecionado. Qual ajuste mantém a interseção com o filtro existente?",o:["`CALCULATE([Receita], KEEPFILTERS(Produto[Cor] = \"Azul\"))`","`CALCULATE([Receita], ALL(Produto[Cor]))`","`CALCULATE([Receita], REMOVEFILTERS(Produto))`","`FILTER(Produto, TRUE())`"],c:0,e:"O argumento booleano do `CALCULATE` substitui o filtro existente na coluna. `KEEPFILTERS` aplica o novo filtro em interseção com o contexto atual."},
 {id:"c12",d:"d3",r:"daxwindow",p:"Qual medida DAX devolve a receita do mês anterior usando uma função de janela (window function) sobre a coluna `'Date'[AnoMes]`?",o:["`CALCULATE([Receita], OFFSET(-1, ALLSELECTED('Date'[AnoMes]), ORDERBY('Date'[AnoMes], ASC)))`","`CALCULATE([Receita], PREVIOUS('Date'[AnoMes]))`","`LAG([Receita], 1)`","`[Receita] - OFFSET(1)`"],c:0,e:"`OFFSET(delta, relação, ORDERBY(...))` seleciona a linha deslocada em relação à atual; com delta -1 devolve a anterior. `LAG` e `PREVIOUS` não existem em DAX."},
 {id:"c13",d:"d3",r:"daxref",p:"Um visual precisa classificar produtos por `[Receita]` com ranking denso (sem saltos em empates) e do maior para o menor. Qual expressão?",o:["`RANKX(ALL(Produto[Nome]), [Receita], , DESC, DENSE)`","`RANKX(Produto[Nome], [Receita], , ASC, SKIP)`","`RANK.EQ([Receita])`","`TOPN(1, Produto)`"],c:0,e:"`RANKX(tabela, expressão, valor, ordem, empates)`: DESC ordena do maior para o menor e DENSE evita saltos após empates."},
 {id:"c14",d:"d3",r:"daxref",p:"Uma matriz com hierarquia Categoria > Produto mostra um percentual que só faz sentido no nível de Produto. Qual função de informação permite devolver BLANK() nos totais e subtotais?",o:["`ISINSCOPE(Produto[Nome])` dentro de `IF`","`ISBLANK(Produto[Nome])`","`USERNAME()`","`CONTAINS(Produto, Produto[Nome])`"],c:0,e:"`ISINSCOPE` retorna TRUE quando a coluna é o nível atual de agrupamento da hierarquia, permitindo esconder valores em subtotais."},
 {id:"c15",d:"d3",r:"daxref",p:"Há uma tabela de datas marcada e relacionada. Qual medida calcula a receita do mesmo período do ano anterior?",o:["`CALCULATE([Receita], SAMEPERIODLASTYEAR('Date'[Data]))`","`[Receita] - 365`","`CALCULATE([Receita], DATEADD('Vendas'[Valor], -1, YEAR))`","`TOTALMTD([Receita], 'Date'[Data])`"],c:0,e:"`SAMEPERIODLASTYEAR` desloca o contexto de datas um ano atrás. `DATEADD` precisa de coluna de data (não de valor) e `TOTALMTD` acumula no mês."},
 {id:"c16",d:"d3",r:"calcgroups",p:"Existem 20 medidas e a equipe precisa de variações YTD, mês anterior e ano anterior para todas, sem criar 60 medidas. Qual recurso do modelo usar?",o:["Calculation group com itens que usam `SELECTEDMEASURE()`","Field parameter","Hierarquia de datas","Role de RLS"],c:0,e:"Um calculation group aplica a lógica de cada item (por exemplo, YTD) a qualquer medida do contexto via `SELECTEDMEASURE()`, evitando multiplicar medidas."},
 {id:"c17",d:"d3",r:"dynfmt",p:"Uma medida de valor deve mostrar `R$ #,0.00` quando o slicer de moeda estiver em BRL e `$ #,0.00` nos demais casos, sem mudar o valor. Qual abordagem?",o:["Dynamic format string na medida com uma expressão DAX que retorna a string de formato","Converter a medida em texto com `FORMAT` em todas as visualizações","Criar duas colunas calculadas","Usar field parameter de medidas"],c:0,e:"A dynamic format string avalia uma expressão DAX para definir o formato, mantendo o valor numérico (ordenação e agregação continuam funcionando). `FORMAT` devolve texto."},
 {id:"c18",d:"d3",r:"fieldparam",p:"Os usuários querem alternar, com um slicer, entre Receita, Lucro e Quantidade no mesmo gráfico, e entre diferentes atributos no eixo, sem editar o relatório. Qual recurso?",o:["Field parameters","Calculation groups","Bookmarks de página","RLS dinâmica"],c:0,e:"Field parameters criam uma tabela de campos (com `NAMEOF`) que um slicer usa para trocar medidas ou colunas no visual."},
 {id:"c19",d:"d3",r:"dl",p:"Um modelo Direct Lake on SQL analytics endpoint não aceita tabelas calculadas comuns. Quais objetos que criam tabelas calculadas implicitamente continuam suportados?",o:["Calculation groups, what-if parameters e field parameters","Tabelas de data automáticas e ranking","Qualquer tabela calculada com `CALENDAR`","Nenhum"],c:0,e:"Calculation groups, parâmetros what-if e field parameters são exceções e continuam suportados em Direct Lake, mesmo criando tabelas calculadas implicitamente."},
 {id:"c20",d:"d3",r:"largemodels",p:"Um modelo semântico em capacidade Fabric passou do limite padrão de tamanho de 1 GB do formato padrão e a publicação falha. O que habilitar?",o:["Large semantic model storage format","Query caching","Direct Lake fallback","Row-level security"],c:0,e:"O Large semantic model storage format remove o limite padrão e passa a limitar o tamanho ao da capacidade (ou ao máximo definido pelo administrador). Está disponível em SKUs F."},
 {id:"c21",d:"d3",r:"composite",p:"Uma equipe de finanças quer adicionar tabelas Import próprias e medidas a um modelo semântico corporativo já publicado, sem copiá-lo nem alterá-lo. Qual recurso do Power BI Desktop permite isso?",o:["Criar um modelo composto sobre o modelo semântico publicado, estendendo-o com novas tabelas e cálculos","Exportar o modelo para .pbit","Editar o modelo original no workspace do TI","Criar um dataflow Gen1"],c:0,e:"Modelos compostos podem ser construídos sobre um modelo semântico existente, adicionando tabelas (Import, DirectQuery ou Dual) e medidas sem alterar o original."},
 {id:"c22",d:"d3",r:"dl",p:"Uma fato muito grande em DirectQuery está lenta. A equipe quer pré-agregar em uma tabela Import menor e fazer o motor decidir quando usá-la. Qual recurso, e ele é suportado em Direct Lake?",o:["Agregações definidas pelo usuário (Manage aggregations); não são suportadas em Direct Lake","Calculation groups; suportados em Direct Lake","Incremental refresh; sem restrições","Hybrid tables; suportadas em Direct Lake"],c:0,e:"Tabelas de agregação Import sobre DirectQuery aceleram consultas resumidas. Pelo comparativo da documentação, agregações definidas pelo usuário não são suportadas em Direct Lake."},
 {id:"c23",d:"d3",r:"perfanalyzer",p:"Um relatório está lento. Qual ferramenta do Power BI Desktop mostra o tempo de cada visual dividido em consulta DAX, exibição e outras partes, e permite copiar a consulta DAX?",o:["Performance Analyzer","Lineage view","Impact analysis","Deployment rules"],c:0,e:"O Performance Analyzer detalha por visual a duração da consulta DAX e da renderização e permite copiar a consulta para executá-la no DAX query view."},
 {id:"c24",d:"d3",r:"optimization",p:"Qual escrita de filtro dentro do `CALCULATE` costuma ser mais eficiente que filtrar a tabela inteira?",o:["`CALCULATE([Receita], Produto[Cor] = \"Azul\")`","`CALCULATE([Receita], FILTER(Produto, Produto[Cor] = \"Azul\"))`","`CALCULATE([Receita], FILTER(ALL(Vendas), RELATED(Produto[Cor]) = \"Azul\"))`","`CALCULATE([Receita], FILTER(CROSSJOIN(Produto, Vendas), TRUE()))`"],c:0,e:"Predicados booleanos sobre uma coluna filtram só os valores distintos dessa coluna. `FILTER` sobre tabelas inteiras itera mais linhas e é mais custoso."},
 {id:"c25",d:"d3",r:"optimization",p:"O modelo Import está grande e lento. Qual conjunto de ações reduz o tamanho e melhora o desempenho?",o:["Remover colunas não usadas, reduzir cardinalidade (por exemplo, separar data e hora) e desabilitar a data/hora automática","Criar colunas calculadas em todas as tabelas","Trocar relacionamentos por `LOOKUPVALUE`","Aumentar a quantidade de visuais por página"],c:0,e:"Menos colunas e menor cardinalidade comprimem melhor no VertiPaq. A data/hora automática cria tabelas ocultas por coluna de data e aumenta o modelo."},
 {id:"c26",d:"d3",r:"optimization",p:"Páginas com 30 visuais e muitos slicers disparam dezenas de consultas a cada interação. Qual mudança de design reduz a carga?",o:["Reduzir visuais por página e usar botões Aplicar nos slicers (query reduction)","Aumentar a quantidade de slicers sincronizados","Colocar tudo em um único visual de tabela","Desabilitar o cache do modelo"],c:0,e:"Menos visuais e redução de consultas (botão Aplicar) diminuem o número de consultas DAX por interação."},
 {id:"c27",d:"d3",r:"dl",p:"Qual é a principal diferença de comportamento diante de condições que impedem o Direct Lake de ler Delta (por exemplo, uma tabela baseada em view SQL) entre Direct Lake on OneLake e Direct Lake on SQL analytics endpoint?",o:["O Direct Lake on OneLake não faz fallback para DirectQuery pelo SQL endpoint; o on SQL pode fazer fallback conforme DirectLakeBehavior","Ambos fazem fallback sempre","Nenhum dos dois suporta fallback","Só o Direct Lake on OneLake faz fallback"],c:0,e:"O fallback para DirectQuery é característica do Direct Lake on SQL analytics endpoint, controlada por `DirectLakeBehavior`. O Direct Lake on OneLake não usa o SQL endpoint."},
 {id:"c28",d:"d3",r:"dlhow",p:"Durante o desenvolvimento, a equipe quer que o modelo Direct Lake on SQL falhe com erro quando precisar recorrer ao DirectQuery, para identificar e corrigir os motivos. Qual valor de `DirectLakeBehavior` usar?",o:["DirectLakeOnly","Automatic","DirectQueryOnly","Disabled"],c:0,e:"DirectLakeOnly faz as consultas falharem se não for possível usar Direct Lake. Automatic (padrão) faz fallback silencioso e DirectQueryOnly sempre usa DirectQuery."},
 {id:"c29",d:"d3",r:"dlhow",p:"Os pipelines gravam novos dados nas tabelas Delta de um lakehouse a cada 10 minutos. Como o modelo Direct Lake passa a enxergar a versão mais recente das tabelas?",o:["Pela operação de refresh (framing), que atualiza as referências aos arquivos Delta mais recentes, manual, agendada ou automática","Reimportando todos os dados para o modelo","Reiniciando a capacidade","Criando um novo shortcut a cada carga"],c:0,e:"O refresh do Direct Lake é o framing: analisa os metadados e atualiza as referências aos arquivos, em segundos. O recurso de automatic updates também pode reenquadrar quando a fonte muda."},
 {id:"c30",d:"d3",r:"dlstorage",p:"Qual prática de manutenção das tabelas Delta de um lakehouse melhora o desempenho do Direct Lake?",o:["Aplicar V-Order, manter poucos arquivos Parquet grandes e row groups grandes, e rodar OPTIMIZE regularmente","Manter milhares de arquivos pequenos para paralelismo","Particionar por coluna de alta cardinalidade como a data completa","Usar sempre overwrite completo a cada carga"],c:0,e:"Direct Lake prefere row groups grandes e poucos arquivos, com V-Order. Muitos arquivos pequenos e particionamento por alta cardinalidade prejudicam a transcodificação."},
 {id:"c31",d:"d3",r:"dlstorage",p:"Um pipeline recarrega a tabela de fatos inteira com `overwrite` diariamente e, depois do refresh, o primeiro acesso dos relatórios fica muito lento. Qual é a causa e a mitigação?",o:["O overwrite impede o incremental framing e força recarga a frio; prefira cargas incrementais (append) ou partição de baixa cardinalidade","O Direct Lake não aceita Delta","O modelo precisa virar DirectQuery","É preciso desabilitar o V-Order"],c:0,e:"Padrões destrutivos como overwrite invalidam os segmentos em memória e causam recarga a frio. Cargas incrementais preservam dados em memória."},
 {id:"c32",d:"d3",r:"incr",p:"Qual é o pré-requisito para configurar a atualização incremental de uma tabela Import no Power BI Desktop?",o:["Criar os parâmetros de data/hora `RangeStart` e `RangeEnd` (nomes reservados, sensíveis a maiúsculas) e filtrar a tabela por eles","Habilitar o Direct Lake","Criar uma tabela calculada de datas","Aplicar uma sensitivity label"],c:0,e:"Os parâmetros reservados `RangeStart` e `RangeEnd` filtram a coluna de data e permitem ao serviço criar as partições da política de atualização incremental."},
 {id:"c33",d:"d3",r:"incrconf",p:"A tabela de fatos recebe correções retroativas em dias antigos e só esses dias devem ser reprocessados. Qual configuração da política de atualização incremental ajuda?",o:["Detect data changes usando uma coluna de data/hora de auditoria diferente da coluna usada para o particionamento","Refresh de todo o histórico a cada execução","Trocar a coluna de partição por texto","Desativar o filtro por RangeStart"],c:0,e:"Detect data changes avalia o valor máximo de uma coluna de auditoria em cada período e atualiza só os períodos que mudaram. Essa coluna não pode ser a mesma do particionamento."},
 {id:"c34",d:"d3",r:"incr",p:"Após configurar a atualização incremental, o refresh no serviço continua lento porque toda a tabela é lida da fonte SQL antes do filtro. Qual é a causa provável?",o:["A etapa de filtro com RangeStart/RangeEnd não sofre query folding, então o filtro não é enviado à fonte","O serviço ignora as políticas incrementais em Import","A fonte SQL não suporta filtros","O modelo precisa estar em Dual"],c:0,e:"Para o refresh incremental ser eficiente, o filtro por RangeStart e RangeEnd precisa ser dobrado (folded) para a consulta da fonte. Sem folding, o Power BI traz tudo e filtra depois."}
];

/* ---------- Links de "Saiba mais" ---------- */
var LA="https://learn.microsoft.com/fabric/";
var LP="https://learn.microsoft.com/power-bi/";
var LD="https://learn.microsoft.com/dax/";
var LINK={
 secws:["Roles de workspace",LA+"fundamentals/roles-workspaces"],
 secperm:["Modelo de permissões do Fabric",LA+"security/permission-model"],
 onesec:["Segurança de dados no OneLake",LA+"onelake/security/get-started-security"],
 onesecdata:["OneLake security",LA+"onelake/security/get-started-onelake-security"],
 rlswh:["RLS no Fabric Data Warehouse",LA+"data-warehouse/row-level-security"],
 clswh:["CLS no Fabric Data Warehouse",LA+"data-warehouse/column-level-security"],
 ddm:["Dynamic data masking",LA+"data-warehouse/dynamic-data-masking"],
 pbirls:["RLS em modelos semânticos",LP+"enterprise/service-admin-rls"],
 pbiols:["Object-level security",LP+"enterprise/service-admin-ols"],
 sens:["Sensitivity labels no Fabric",LA+"governance/information-protection"],
 endorse:["Endosso de itens",LA+"governance/endorsement-overview"],
 git:["Git integration",LA+"cicd/git-integration/intro-to-git-integration"],
 gitwf:["Fluxo de trabalho com Git",LA+"cicd/git-integration/git-integration-process"],
 pbip:["Power BI Desktop projects (.pbip)",LP+"developer/projects/projects-overview"],
 pipelines:["Deployment pipelines",LA+"cicd/deployment-pipelines/intro-to-deployment-pipelines"],
 piprules:["Regras de deployment pipeline",LA+"cicd/deployment-pipelines/create-rules"],
 impact:["Impact analysis",LA+"governance/impact-analysis"],
 xmla:["Endpoint XMLA do modelo semântico",LP+"enterprise/service-premium-connect-tools"],
 pbit:["Templates do Power BI (.pbit)",LP+"create-reports/desktop-templates"],
 pbids:["Arquivos de fonte de dados (.pbids)",LP+"connect-data/desktop-data-sources"],
 sharedds:["Modelos semânticos entre workspaces",LP+"connect-data/service-datasets-across-workspaces"],
 onelakecat:["OneLake catalog",LA+"governance/onelake-catalog-overview"],
 rth:["Real-Time hub",LA+"real-time-hub/real-time-hub-overview"],
 connections:["Gerenciar conexões de dados",LA+"data-factory/data-source-management"],
 shortcuts:["OneLake shortcuts",LA+"onelake/onelake-shortcuts"],
 mirroring:["Mirroring no Fabric",LA+"mirroring/overview"],
 copy:["Copy data activity",LA+"data-factory/copy-data-activity"],
 dfg2:["Dataflow Gen2",LA+"data-factory/dataflows-gen2-overview"],
 notebook:["Notebooks no Fabric",LA+"data-engineering/how-to-use-notebook"],
 lakehouse:["Lakehouse",LA+"data-engineering/lakehouse-overview"],
 eventstream:["Eventstreams",LA+"real-time-intelligence/event-streams/overview"],
 eventhouse:["Eventhouse",LA+"real-time-intelligence/eventhouse"],
 decision:["Guia: escolher um armazenamento",LA+"fundamentals/decision-guide-data-store"],
 eh_onelake:["OneLake availability do Eventhouse",LA+"real-time-intelligence/event-house-onelake-availability"],
 pbi_onelake:["OneLake integration para modelos semânticos",LP+"enterprise/onelake-integration-overview"],
 whdoc:["Fabric Data Warehouse",LA+"data-warehouse/data-warehousing"],
 tsql:["Superfície T-SQL do warehouse",LA+"data-warehouse/tsql-surface-area"],
 ingest:["Ingerir dados no warehouse",LA+"data-warehouse/ingest-data"],
 starschema:["Modelagem dimensional no warehouse",LA+"data-warehouse/dimensional-modeling-overview"],
 visualquery:["Visual query editor",LA+"data-warehouse/visual-query-editor"],
 kqlfabric:["KQL: operadores comuns","https://learn.microsoft.com/kusto/query/tutorials/learn-common-operators"],
 kql:["Linguagem KQL","https://learn.microsoft.com/kusto/query/"],
 daxref:["Referência de funções DAX",LD+"dax-function-reference"],
 daxvar:["Variáveis em DAX",LD+"best-practices/dax-variables"],
 daxwindow:["Função OFFSET",LD+"offset-function-dax"],
 storagemode:["Storage mode das tabelas",LP+"transform-model/desktop-storage-mode"],
 composite:["Modelos compostos",LP+"transform-model/desktop-composite-models"],
 relmany:["Relacionamentos muitos-para-muitos",LP+"transform-model/desktop-many-to-many-relationships"],
 relguide:["Filtro bidirecional",LP+"guidance/relationships-bidirectional-filtering"],
 starguide:["Esquema estrela",LP+"guidance/star-schema"],
 calcgroups:["Calculation groups",LP+"transform-model/calculation-groups"],
 dynfmt:["Dynamic format strings",LP+"create-reports/desktop-dynamic-format-strings"],
 fieldparam:["Field parameters",LP+"create-reports/power-bi-field-parameters"],
 largemodels:["Large semantic model storage format",LP+"enterprise/service-premium-large-models"],
 perfanalyzer:["Performance Analyzer",LP+"create-reports/desktop-performance-analyzer"],
 optimization:["Guia de otimização do Power BI",LP+"guidance/power-bi-optimization"],
 dl:["Direct Lake",LA+"fundamentals/direct-lake-overview"],
 dlhow:["Como o Direct Lake funciona",LA+"fundamentals/direct-lake-how-it-works"],
 dlstorage:["Desempenho do Direct Lake",LA+"fundamentals/direct-lake-understand-storage"],
 incr:["Incremental refresh",LP+"connect-data/incremental-refresh-overview"],
 incrconf:["Configurar incremental refresh",LP+"connect-data/incremental-refresh-configure"],
 trial:["Trial do Fabric",LA+"fundamentals/fabric-trial"]
};
var DLINK={d1:"secws",d2:"decision",d3:"storagemode"};
var RMAP={};
var WEIGHT={d1:5,d2:10,d3:5};

/* ---------- Documentação oficial (marcadores) ---------- */
var ML="https://learn.microsoft.com/";
var MSMOD={
 secperm:["Fabric: modelo de permissões","fabric/security/permission-model",1],
 onesec:["OneLake: segurança de dados","fabric/onelake/security/get-started-security",1],
 rlswh:["Warehouse: row-level security","fabric/data-warehouse/row-level-security",1],
 sens:["Sensitivity labels no Fabric","fabric/governance/information-protection",1],
 endorse:["Endosso de itens","fabric/governance/endorsement-overview",1],
 git:["Git integration","fabric/cicd/git-integration/intro-to-git-integration",1],
 pbip:["Power BI Desktop projects (.pbip)","power-bi/developer/projects/projects-overview",1],
 pipelines:["Deployment pipelines","fabric/cicd/deployment-pipelines/intro-to-deployment-pipelines",1],
 impact:["Impact analysis","fabric/governance/impact-analysis",1],
 xmla:["Endpoint XMLA","power-bi/enterprise/service-premium-connect-tools",1],
 onelakecat:["OneLake catalog","fabric/governance/onelake-catalog-overview",2],
 shortcuts:["OneLake shortcuts","fabric/onelake/onelake-shortcuts",2],
 mirroring:["Mirroring","fabric/mirroring/overview",2],
 dfg2:["Dataflow Gen2","fabric/data-factory/dataflows-gen2-overview",2],
 decision:["Guia: escolher um armazenamento","fabric/fundamentals/decision-guide-data-store",2],
 eh_onelake:["Eventhouse: OneLake availability","fabric/real-time-intelligence/event-house-onelake-availability",2],
 whdoc:["Fabric Data Warehouse","fabric/data-warehouse/data-warehousing",2],
 tsql:["Warehouse: superfície T-SQL","fabric/data-warehouse/tsql-surface-area",2],
 starschema:["Modelagem dimensional","fabric/data-warehouse/dimensional-modeling-overview",2],
 visualquery:["Visual query editor","fabric/data-warehouse/visual-query-editor",2],
 kql:["KQL: visão geral","kusto/query/",2],
 daxref:["DAX: referência de funções","dax/dax-function-reference",2],
 storagemode:["Storage mode","power-bi/transform-model/desktop-storage-mode",3],
 relmany:["Relacionamentos muitos-para-muitos","power-bi/transform-model/desktop-many-to-many-relationships",3],
 starguide:["Esquema estrela no Power BI","power-bi/guidance/star-schema",3],
 calcgroups:["Calculation groups","power-bi/transform-model/calculation-groups",3],
 fieldparam:["Field parameters","power-bi/create-reports/power-bi-field-parameters",3],
 largemodels:["Large semantic model storage format","power-bi/enterprise/service-premium-large-models",3],
 perfanalyzer:["Performance Analyzer","power-bi/create-reports/desktop-performance-analyzer",3],
 dl:["Direct Lake: visão geral","fabric/fundamentals/direct-lake-overview",3],
 dlhow:["Direct Lake: como funciona","fabric/fundamentals/direct-lake-how-it-works",3],
 incr:["Incremental refresh","power-bi/connect-data/incremental-refresh-overview",3]};
var MODDOM={secperm:"1",onesec:"1",rlswh:"1",sens:"1",endorse:"1",git:"1",pbip:"1",pipelines:"1",impact:"1",xmla:"1",onelakecat:"2",shortcuts:"2",mirroring:"2",dfg2:"2",decision:"2",eh_onelake:"2",whdoc:"2",tsql:"2",starschema:"2",visualquery:"2",kql:"2",daxref:"2",storagemode:"3",relmany:"3",starguide:"3",calcgroups:"3",fieldparam:"3",largemodels:"3",perfanalyzer:"3",dl:"3",dlhow:"3",incr:"3"};
var MAPMS={
 d1:[["secperm"],["onesec","rlswh"],["sens","endorse"],["git","pbip"],["pipelines","impact"],["xmla"]],
 d2:[["onelakecat"],["shortcuts","mirroring","dfg2"],["decision","eh_onelake"],["whdoc","tsql"],["starschema"],["tsql","dfg2"],["visualquery","whdoc"],["kql"],["daxref"]],
 d3:[["storagemode"],["relmany","starguide"],["daxref"],["calcgroups","fieldparam"],["largemodels","storagemode"],["perfanalyzer"],["dl","dlhow"],["incr"]]};

/* ---------- Laboratórios ---------- */
var LABS=[
 {id:"l0",d:"d0",tp:[],t:"Preparação: trial do Fabric, workspace e controle de custo",min:30,req:"Trial de 60 dias (ou capacidade F paga com pausa)",goal:"Ter um workspace em capacidade Fabric e saber como não gastar capacidade paga sem querer.",
  steps:["Entre em <code>app.fabric.microsoft.com</code> com uma conta do Microsoft Entra (trabalho, escola ou um tenant de teste). Nunca use a conta nem os dados da empresa.","Abra o <b>Account manager</b> (foto no canto superior direito) e selecione <b>Start trial</b>. O trial dura <b>60 dias</b> e vem como capacidade <b>F4</b> ou <b>F64</b>; escolha a região perto de você e anote a data de expiração (<b>OneLake catalog &gt; Govern &gt; Capacities &gt; Trial</b>).","Se <b>Start trial</b> não aparecer, o administrador do tenant pode ter desabilitado trials ou o limite de capacidades foi atingido: a Microsoft diz que a disponibilidade e o tamanho do trial não são garantidos. Alternativa: assinatura Azure com um recurso <b>Microsoft Fabric capacity</b> no menor SKU (<b>F2</b>), cobrado por hora enquanto <b>não estiver pausado</b>.","Crie o workspace <code>ws-dp600-dev</code> e, em <b>Workspace settings &gt; License info</b>, atribua a capacidade <b>Trial</b> (ou a F2).","Lembre os limites do trial: sem <b>Copilot</b> e sem <b>Trusted workspace access</b>, Private Link desativado e até 3 SQL databases. Armazenamento de até 1 TB no OneLake.","Ao fim de cada sessão: se usar capacidade paga, <b>pause-a</b> no portal do Azure (Microsoft Fabric capacity &gt; Pause). Ao fim do estudo, apague os itens e, se pagou, <b>exclua o recurso</b> da capacidade."],
  code:"",
  check:["Existe o workspace <code>ws-dp600-dev</code> ligado a uma capacidade (Trial ou F2).","Você sabe a data em que o trial expira e onde pausar a capacidade paga."],peg:"Trial: 60 dias, F4 ou F64, sem Copilot. Itens do Fabric (não Power BI) ficam inativos sem capacidade; capacidade F cobra enquanto estiver ativa.",ms:[]},
 {id:"l1",d:"d1",tp:["d1-1","d1-2"],t:"Warehouse: RLS, CLS e máscara dinâmica",min:40,req:"Trial de 60 dias (consome capacidade pouco)",goal:"Aplicar RLS com security policy, CLS por GRANT de colunas e dynamic data masking, e ver que a RLS vale até para o Admin.",
  steps:["No workspace, crie um <b>Warehouse</b> chamado <code>wh_seg</code> e abra uma <b>New SQL query</b>.","Substitua <code>&lt;seu-upn&gt;</code> pelo seu login (UPN) e rode o script abaixo. Se o editor reclamar de <code>GO</code>, execute cada bloco como consulta separada.","Rode <code>SELECT * FROM seg.Vendas</code>: você deve ver só as suas linhas, mesmo sendo Admin do workspace. A policy vale para todos, inclusive dbo.","Ajuste o predicado (<code>OR USER_NAME() = '&lt;seu-upn&gt;'</code>) para um gerente ver tudo, como a documentação orienta para Admin, Member e Contributor.","Se tiver uma segunda conta, compartilhe o warehouse com ela (Read e ReadData) e teste o <code>GRANT</code> por coluna e a máscara; sem segunda conta, o objetivo é montar e conferir os comandos."],
  code:`CREATE SCHEMA seg;
GO
CREATE TABLE seg.Vendas (Id int, Vendedor varchar(100), Cliente varchar(100),
  Email varchar(100), Comissao decimal(10,2), Valor decimal(10,2));
INSERT INTO seg.Vendas VALUES
 (1,'<seu-upn>','Alfa','alfa@exemplo.com',10.50,100),
 (2,'<seu-upn>','Beta','beta@exemplo.com',20.00,200),
 (3,'outro@exemplo.com','Gama','gama@exemplo.com',30.00,300);
GO
-- RLS: predicado como inline table-valued function + security policy
CREATE FUNCTION seg.fn_rls (@Vendedor AS varchar(100))
RETURNS TABLE WITH SCHEMABINDING AS
RETURN SELECT 1 AS permitido WHERE @Vendedor = USER_NAME();
GO
CREATE SECURITY POLICY seg.PoliticaVendas
ADD FILTER PREDICATE seg.fn_rls(Vendedor) ON seg.Vendas
WITH (STATE = ON);
GO
SELECT * FROM seg.Vendas;
-- CLS: o usuário só enxerga as colunas concedidas
GRANT SELECT ON seg.Vendas (Id, Vendedor, Cliente, Valor) TO [<usuario-convidado>];
-- DDM: mostra aXXX@XXXX.com para quem não tem UNMASK
ALTER TABLE seg.Vendas ALTER COLUMN Email ADD MASKED WITH (FUNCTION = 'email()');`,
  check:["O SELECT devolveu 2 das 3 linhas.","Você entende a diferença: RLS do warehouse vale para Admin; RLS do modelo semântico não vale para Admin, Member e Contributor."],peg:"CLS é GRANT por coluna, DDM só mascara, RLS é policy com predicado. Direct Lake on SQL faz fallback quando há RLS de SQL.",ms:["secperm","rlswh"]},
 {id:"l2",d:"d1",tp:["d1-4"],t:"Git integration com GitHub e projeto .pbip",min:45,req:"Trial de 60 dias + GitHub Free",goal:"Versionar itens do workspace, sincronizar mudanças nos dois sentidos e ver o formato de projeto do Power BI.",
  steps:["No GitHub, crie um repositório privado vazio (por exemplo, <code>dp600-fabric</code>) com um README.","No workspace (você precisa ser <b>Admin</b>), abra <b>Workspace settings &gt; Git integration</b>, escolha <b>GitHub</b>, autorize a conta e selecione repositório, branch <code>main</code> e a pasta <code>fabric</code>.","Crie um notebook vazio e um lakehouse no workspace. O painel de controle de origem mostra os itens como alterados: faça o <b>Commit</b>.","No GitHub, edite o arquivo do notebook e faça commit na <code>main</code>. De volta ao Fabric, use <b>Update all</b> e confira a mudança.","Teste o isolamento: <b>Branch out to new workspace</b> cria uma branch e um workspace de feature.","No Power BI Desktop (gratuito), salve um relatório simples como <b>projeto Power BI (.pbip)</b> e inspecione as pastas geradas; versione-as no mesmo repositório."],
  code:`# Cada item vira uma pasta <nome>.<Tipo> com um arquivo .platform e a definição
fabric/
  nb_prep.Notebook/
  lh_dp600.Lakehouse/

# Projeto do Power BI Desktop (.pbip)
Vendas.pbip
Vendas.Report/
Vendas.SemanticModel/
  definition.pbism
  definition/        # TMDL: model.tmdl, relationships.tmdl, tables/*.tmdl`,
  check:["O commit apareceu no GitHub e o Update all trouxe a mudança feita lá.","O .pbip gerou arquivos de texto legíveis (TMDL) em vez de um único binário."],peg:"Só Admin conecta o workspace ao Git. Provedores: Azure DevOps, GitHub e GitHub Enterprise. .pbip é texto; .pbix é binário.",ms:["git","pbip"]},
 {id:"l3",d:"d1",tp:["d1-5","d1-6"],t:"Deployment pipeline, regras e análise de impacto",min:45,req:"Trial de 60 dias",goal:"Promover itens de Dev para Test e Prod, trocar um parâmetro com regra e consultar o impacto downstream.",
  steps:["Crie mais dois workspaces, <code>ws-dp600-test</code> e <code>ws-dp600-prod</code>, ambos na capacidade do trial.","Em <b>Deployment pipelines</b>, crie o pipeline <code>dp-dp600</code> e atribua cada workspace a um estágio (Development, Test, Production).","Use os itens do Lab 4 (lakehouse, notebook) e um modelo semântico Import com um parâmetro M <code>Servidor</code> (veja o código). Faça o deploy Dev para Test.","No estágio de Test, crie uma <b>deployment rule</b> (parameter rule) para o parâmetro e faça novo deploy; compare os estágios.","Promova para Prod. Em seguida, abra a <b>lineage view</b> do lakehouse e use <b>Impact analysis</b> para listar itens downstream e ver como notificar contatos.","Se o modelo for Direct Lake on OneLake, lembre que regras de data source não se aplicam: use parâmetros M."],
  code:`// Parâmetro M do modelo (valor muda por estágio com a regra)
Servidor = "dev.exemplo.local" meta [IsParameterQuery = true, Type = "Text", IsParameterQueryRequired = true]`,
  check:["Os itens existem nos três estágios e o valor do parâmetro muda em Test.","A análise de impacto listou os itens que dependem do lakehouse."],peg:"Regras (data source, parameter, default lakehouse) ficam no estágio de destino. Direct Lake on OneLake: parâmetros M e parameter rules.",ms:["pipelines","impact","xmla"]},
 {id:"l4",d:"d2",tp:["d2-1","d2-2","d2-3"],t:"Lakehouse: dados de exemplo, shortcut e OneLake catalog",min:50,req:"Trial de 60 dias",goal:"Gerar tabelas Delta com PySpark, criar um shortcut sem copiar dados e localizar os itens no OneLake catalog.",
  steps:["Crie o lakehouse <code>lh_dp600</code> (com schemas) e um segundo, <code>lh_origem</code>.","Em um notebook ligado ao <code>lh_dp600</code>, rode o script abaixo: ele cria as dimensões, a fato e uma tabela suja <code>stg_cliente</code> (com duplicados e nulos) usada nos próximos labs.","No <code>lh_origem</code>, grave a tabela <code>regiao_meta</code>. No <code>lh_dp600</code>, em <b>Tables</b>, crie um <b>shortcut</b> do OneLake para ela: nenhum dado é copiado.","Abra o <b>SQL analytics endpoint</b> do <code>lh_dp600</code> e consulte as tabelas e o shortcut.","No <b>OneLake catalog</b>, encontre os dois lakehouses filtrando por tipo e workspace; abra o <b>Real-Time hub</b> para conhecer as fontes de streaming."],
  code:`from pyspark.sql import functions as F

prod = spark.createDataFrame([(i, f"Produto {i}", ["Bebidas","Snacks","Limpeza"][i % 3], 5.0 + i) for i in range(1, 31)],
                             ["ProdutoId","Nome","Categoria","Custo"])
cli = spark.createDataFrame([(i, f"Cliente {i}", ["Norte","Sul","Leste","Oeste"][i % 4]) for i in range(1, 201)],
                            ["ClienteId","Nome","Regiao"])
datas = (spark.sql("SELECT explode(sequence(to_date('2025-01-01'), to_date('2026-12-31'), interval 1 day)) AS Data")
         .withColumn("DataId", F.date_format("Data", "yyyyMMdd").cast("int"))
         .withColumn("Ano", F.year("Data")).withColumn("Mes", F.month("Data")))
vendas = (spark.range(1, 50001).withColumnRenamed("id", "VendaId")
          .withColumn("ProdutoId", (F.rand(7) * 30).cast("int") + 1)
          .withColumn("ClienteId", (F.rand(11) * 200).cast("int") + 1)
          .withColumn("Data", F.expr("date_add(to_date('2025-01-01'), cast(rand(3) * 729 as int))"))
          .withColumn("Qtd", (F.rand(5) * 9).cast("int") + 1)
          .withColumn("Preco", F.round(F.rand(9) * 90 + 10, 2))
          .withColumn("DataId", F.date_format("Data", "yyyyMMdd").cast("int")))
sujo = (cli.union(cli.limit(20))
        .withColumn("Desconto", F.when(F.col("ClienteId") % 5 == 0, F.lit(None).cast("double")).otherwise(F.lit(0.1))))

for nome, df in {"dim_produto": prod, "dim_cliente": cli, "dim_data": datas,
                 "fato_vendas": vendas, "stg_cliente": sujo}.items():
    df.write.format("delta").mode("overwrite").saveAsTable(nome)

# no lh_origem (outro notebook): tabela que será exposta por shortcut
spark.createDataFrame([("Norte", "N"), ("Sul", "S"), ("Leste", "L"), ("Oeste", "O")],
                      ["Regiao", "Sigla"]).write.format("delta").mode("overwrite").saveAsTable("regiao_meta")`,
  check:["As cinco tabelas aparecem em Tables e no SQL analytics endpoint.","O shortcut abre a tabela do outro lakehouse sem ter copiado dados."],peg:"Só Delta em Tables aparece como tabela. Shortcut é referência, não cópia. O endpoint do lakehouse é somente leitura.",ms:["onelakecat","shortcuts","decision"]},
 {id:"l5",d:"d2",tp:["d2-2","d2-5","d2-6"],t:"Dataflow Gen2: limpar duplicados e nulos com Power Query",min:40,req:"Trial de 60 dias",goal:"Limpar a tabela suja e gravá-la em um warehouse usando um destino de dados.",
  steps:["Crie o warehouse <code>wh_dp600</code> (vazio) no workspace.","Crie um <b>Dataflow Gen2</b>, escolha <b>Get data &gt; Lakehouse</b> e a tabela <code>stg_cliente</code>.","Use a interface: <b>Remove duplicates</b> em <code>ClienteId</code>, <b>Replace values</b> (null por 0 em <code>Desconto</code>) e <b>Change type</b>. Confira o código no editor avançado: ele deve ficar parecido com o abaixo.","Em <b>Data destination</b>, aponte para o warehouse <code>wh_dp600</code>, tabela nova <code>dim_cliente_limpa</code>.","Publique e rode. Confira 200 linhas (os 20 duplicados saíram) e nulos tratados."],
  code:`// Fonte é o passo gerado pelo conector do lakehouse
let
  SemDuplicados = Table.Distinct(Fonte, {"ClienteId"}),
  SemNulos = Table.ReplaceValue(SemDuplicados, null, 0, Replacer.ReplaceValue, {"Desconto"}),
  Tipos = Table.TransformColumnTypes(SemNulos, {{"ClienteId", Int64.Type}, {"Desconto", type number}})
in
  Tipos`,
  check:["A tabela do warehouse tem 200 linhas.","Nenhum valor nulo em Desconto."],peg:"Table.Distinct com lista de colunas; Merge junta colunas, Append empilha linhas; destino define onde o resultado é gravado.",ms:["dfg2"]},
 {id:"l6",d:"d2",tp:["d2-4","d2-5"],t:"Warehouse: esquema estrela com T-SQL, view, função e procedure",min:45,req:"Trial de 60 dias",goal:"Montar o esquema estrela com CTAS, declarar chaves NOT ENFORCED e criar view, função e stored procedure.",
  steps:["Abra uma nova consulta SQL no <code>wh_dp600</code>.","Rode os CTAS: eles leem as tabelas do lakehouse por <b>nome de três partes</b> (<code>lh_dp600.dbo.tabela</code>), sem ETL.","Crie a tabela de produto com <code>NOT NULL</code> e a chave primária <code>NOT ENFORCED</code>; observe que a constraint não valida dados.","Crie a view, a função e a procedure. Execute a procedure e consulte a função."],
  code:`CREATE TABLE dbo.dim_cliente AS SELECT ClienteId, Nome, Regiao FROM lh_dp600.dbo.dim_cliente;
CREATE TABLE dbo.dim_data AS SELECT DataId, Data, Ano, Mes FROM lh_dp600.dbo.dim_data;
CREATE TABLE dbo.fato_vendas AS
SELECT VendaId, ProdutoId, ClienteId, DataId, Data, Qtd, Preco,
       CAST(Qtd * Preco AS decimal(18,2)) AS Total
FROM lh_dp600.dbo.fato_vendas;

CREATE TABLE dbo.dim_produto (ProdutoId int NOT NULL, Nome varchar(100), Categoria varchar(50), Custo decimal(10,2));
ALTER TABLE dbo.dim_produto ADD CONSTRAINT pk_dim_produto PRIMARY KEY NONCLUSTERED (ProdutoId) NOT ENFORCED;
INSERT INTO dbo.dim_produto
SELECT ProdutoId, Nome, Categoria, CAST(Custo AS decimal(10,2)) FROM lh_dp600.dbo.dim_produto;
GO
CREATE VIEW dbo.vw_vendas_mes AS
SELECT d.Ano, d.Mes, SUM(f.Total) AS Receita
FROM dbo.fato_vendas f JOIN dbo.dim_data d ON d.DataId = f.DataId
GROUP BY d.Ano, d.Mes;
GO
CREATE FUNCTION dbo.fn_vendas_regiao (@regiao varchar(20))
RETURNS TABLE AS
RETURN (SELECT c.Regiao, SUM(f.Total) AS Receita
        FROM dbo.fato_vendas f JOIN dbo.dim_cliente c ON c.ClienteId = f.ClienteId
        WHERE c.Regiao = @regiao GROUP BY c.Regiao);
GO
CREATE PROCEDURE dbo.sp_recarrega_resumo AS
BEGIN
  DROP TABLE IF EXISTS dbo.vendas_resumo;
  CREATE TABLE dbo.vendas_resumo AS SELECT * FROM dbo.vw_vendas_mes;
END;
GO
EXEC dbo.sp_recarrega_resumo;
SELECT * FROM dbo.fn_vendas_regiao('Sul');`,
  check:["As quatro tabelas existem no warehouse e a procedure gerou vendas_resumo.","Você sabe por que PRIMARY KEY exige NOT ENFORCED aqui."],peg:"Warehouse tem DML completo; endpoint do lakehouse não. PK, FK e UNIQUE só NOT ENFORCED. CTAS cria e carrega; COPY INTO ingere arquivos.",ms:["whdoc","tsql","starschema"]},
 {id:"l7",d:"d2",tp:["d2-6","d2-7"],t:"SQL analytics endpoint, visual query editor e limpeza em SQL",min:40,req:"Trial de 60 dias",goal:"Deduplicar e tratar nulos em T-SQL, criar uma query visual e salvá-la como view.",
  steps:["Abra o SQL analytics endpoint do <code>lh_dp600</code> e rode a consulta de deduplicação abaixo sobre <code>stg_cliente</code> (mantém uma linha por cliente).","Confirme que um <code>UPDATE</code> em tabela do endpoint falha (somente leitura) e que <code>CREATE VIEW</code> funciona.","Crie uma <b>New visual query</b>: arraste <code>fato_vendas</code> e <code>dim_cliente</code>, faça <b>Merge</b>, <b>Group by</b> região somando <code>Qtd</code> e use <b>Save as view</b>.","Use <b>View SQL</b> para ver o T-SQL gerado e compare com o escrito à mão."],
  code:`WITH ranq AS (
  SELECT *, ROW_NUMBER() OVER (PARTITION BY ClienteId ORDER BY Nome) AS rn
  FROM dbo.stg_cliente
)
SELECT ClienteId, Nome, Regiao, COALESCE(Desconto, 0) AS Desconto
FROM ranq WHERE rn = 1;

-- clientes sem venda (anti-join)
SELECT c.ClienteId
FROM dbo.dim_cliente c
LEFT JOIN dbo.fato_vendas f ON f.ClienteId = c.ClienteId
WHERE f.ClienteId IS NULL;

-- acumulado por cliente
SELECT ClienteId, Data, Qtd * Preco AS Total,
  SUM(Qtd * Preco) OVER (PARTITION BY ClienteId ORDER BY Data
      ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW) AS Acumulado
FROM dbo.fato_vendas;`,
  check:["A deduplicação devolveu 200 linhas.","A view criada pela query visual aparece em Views."],peg:"COALESCE troca NULL; ROW_NUMBER deduplica; o endpoint do lakehouse não faz DML em tabelas.",ms:["visualquery","whdoc"]},
 {id:"l8",d:"d2",tp:["d2-8"],t:"Eventstream, Eventhouse e KQL",min:45,req:"Trial de 60 dias (eventstream consome capacidade enquanto ativo)",goal:"Ingerir dados de exemplo em tempo real em um KQL database e consultá-los com KQL.",
  steps:["Crie um <b>Eventhouse</b> (<code>eh_dp600</code>) e um <b>Eventstream</b> (<code>es_dp600</code>).","No eventstream, adicione a fonte <b>Sample data</b> (por exemplo, Bicycles) e o destino <b>Eventhouse</b>, tabela <code>Bicicletas</code>; publique.","No KQL database, abra um <b>KQL queryset</b> e rode as consultas abaixo. Comece por <code>getschema</code> para confirmar os nomes das colunas.","Ative <b>OneLake availability</b> no KQL database e veja a tabela como Delta em outros engines.","<b>Pare e apague o eventstream</b> ao terminar para não consumir capacidade."],
  code:`Bicicletas | getschema
Bicicletas | take 10
Bicicletas | summarize Total = count() by Neighbourhood | top 5 by Total desc
Bicicletas | summarize media = avg(No_Bikes) by Neighbourhood | order by media desc
Bicicletas
| extend ocupacao = todouble(No_Bikes) / (No_Bikes + No_Empty_Docks)
| project Street, ocupacao
| top 5 by ocupacao desc
Bicicletas
| where ingestion_time() > ago(1h)
| summarize leituras = count() by bin(ingestion_time(), 5m)
| render timechart`,
  check:["O top 5 por vizinhança foi retornado.","Você viu a diferença entre take (arbitrário) e top (ordenado)."],peg:"KQL usa pipe; join padrão é innerunique; take não ordena; bin agrupa por intervalo.",ms:["kql","eh_onelake"]},
 {id:"l9",d:"d3",tp:["d3-1","d3-2","d3-7"],t:"Modelo semântico Direct Lake e DAX query view",min:45,req:"Trial de 60 dias (Direct Lake exige capacidade Fabric)",goal:"Criar um modelo Direct Lake sobre o lakehouse, definir relacionamentos e a tabela de datas e inspecionar framing e memória.",
  steps:["No <code>lh_dp600</code>, use <b>New semantic model</b> e selecione as quatro tabelas do esquema estrela. Abra o <b>Model view</b> pela web.","Crie os relacionamentos muitos-para-um, filtro em direção única: <code>fato_vendas[ProdutoId]</code> para <code>dim_produto</code>, <code>[ClienteId]</code> para <code>dim_cliente</code> e <code>[DataId]</code> para <code>dim_data</code>.","Marque <code>dim_data</code> como tabela de datas (coluna <code>Data</code>) e crie a medida <code>Receita</code>.","Abra o <b>DAX query view</b> e rode a consulta. Depois rode <code>INFO.STORAGETABLECOLUMNSEGMENTS()</code> para ver quais colunas foram carregadas.","Rode um <b>Refresh</b> do modelo (framing) e compare com um refresh de modelo Import: o do Direct Lake copia só metadados. Na documentação, veja a diferença entre Direct Lake on OneLake e Direct Lake on SQL analytics endpoint e onde fica a propriedade <b>Direct Lake behavior</b>."],
  code:`Receita = SUMX(fato_vendas, fato_vendas[Qtd] * fato_vendas[Preco])

EVALUATE
SUMMARIZECOLUMNS(dim_data[Ano], dim_produto[Categoria], "Receita", [Receita])
ORDER BY dim_data[Ano], dim_produto[Categoria]

EVALUATE INFO.STORAGETABLECOLUMNSEGMENTS()`,
  check:["A consulta devolveu receita por ano e categoria.","Você identificou colunas residentes em memória depois da consulta."],peg:"Direct Lake: refresh é framing. Fallback para DirectQuery é do modo on SQL endpoint, via DirectLakeBehavior. Duplicatas no lado um quebram a consulta.",ms:["dl","dlhow","storagemode"]},
 {id:"l10",d:"d3",tp:["d3-3"],t:"DAX: variáveis, iteradores, KEEPFILTERS, janela e funções de informação",min:40,req:"Trial de 60 dias",goal:"Escrever medidas com VAR, SUMX, OFFSET, RANKX e ISINSCOPE e ver a diferença entre substituir e manter filtros.",
  steps:["No DAX query view do modelo do Lab 9, cole o bloco <code>DEFINE</code> e rode o primeiro <code>EVALUATE</code> (receita, margem e mês anterior).","Rode o segundo <code>EVALUATE</code>: compare <code>Substitui</code> e <code>Interseção</code>. O primeiro ignora o filtro de Bebidas; o segundo mantém e fica em branco.","Rode o terceiro: ranking denso de produtos por receita.","Quando estiver satisfeito, use <b>Update model with changes</b> para gravar as medidas no modelo, e liste-as com <code>INFO.MEASURES()</code>."],
  code:`DEFINE
  MEASURE fato_vendas[Receita] = SUMX(fato_vendas, fato_vendas[Qtd] * fato_vendas[Preco])
  MEASURE fato_vendas[Margem %] =
    VAR Rec = [Receita]
    VAR Custo = SUMX(fato_vendas, fato_vendas[Qtd] * RELATED(dim_produto[Custo]))
    RETURN DIVIDE(Rec - Custo, Rec)
  MEASURE fato_vendas[Receita Mes Anterior] =
    CALCULATE([Receita],
      OFFSET(-1, ALLSELECTED(dim_data[Ano], dim_data[Mes]),
             ORDERBY(dim_data[Ano], ASC, dim_data[Mes], ASC)))
  MEASURE fato_vendas[Posicao] = RANKX(ALL(dim_produto[Nome]), [Receita], , DESC, DENSE)
EVALUATE
SUMMARIZECOLUMNS(dim_data[Ano], dim_data[Mes],
  "Receita", [Receita], "Margem %", [Margem %], "Mes anterior", [Receita Mes Anterior])
ORDER BY dim_data[Ano], dim_data[Mes]

EVALUATE
CALCULATETABLE(
  ROW("Substitui", CALCULATE([Receita], dim_produto[Categoria] = "Snacks"),
      "Interseção", CALCULATE([Receita], KEEPFILTERS(dim_produto[Categoria] = "Snacks"))),
  dim_produto[Categoria] = "Bebidas")

EVALUATE
SUMMARIZECOLUMNS(dim_produto[Nome], "Receita", [Receita], "Posicao", [Posicao])
ORDER BY [Posicao]`,
  check:["O mês anterior do primeiro mês da série ficou em branco.","Substitui devolveu a receita de Snacks e Interseção devolveu vazio."],peg:"VAR avalia uma vez; booleano no CALCULATE substitui o filtro da coluna; KEEPFILTERS faz interseção; OFFSET usa ORDERBY.",ms:["daxref"]},
 {id:"l11",d:"d3",tp:["d3-4"],t:"Calculation group, dynamic format string e field parameter",min:40,req:"Trial de 60 dias + Power BI Desktop",goal:"Substituir dezenas de medidas por um calculation group, formatar valores dinamicamente e trocar medidas com um slicer.",
  steps:["No Power BI Desktop, conecte ao modelo do Lab 9 (live connection) e edite o modelo. Na <b>Model view</b>, crie um <b>calculation group</b> <code>Tempo</code> com a coluna <code>Periodo</code>.","Crie os itens com as expressões abaixo e use <code>Periodo</code> em uma matriz com os meses; veja <code>Receita</code> e <code>Margem %</code> mudarem juntos.","Em um item do calculation group (ou em uma medida), defina a <b>dynamic format string</b> para formatar a moeda (use uma tabela auxiliar <code>Moeda</code> criada por você).","Crie um <b>field parameter</b> com <code>Receita</code> e <code>Margem %</code>, coloque-o em um slicer e no eixo de um gráfico.","Observe que calculation groups e field parameters são permitidos mesmo em Direct Lake."],
  code:`-- itens do calculation group Tempo[Periodo]
Atual = SELECTEDMEASURE()
YTD = CALCULATE(SELECTEDMEASURE(), DATESYTD(dim_data[Data]))
AnoAnterior = CALCULATE(SELECTEDMEASURE(), SAMEPERIODLASTYEAR(dim_data[Data]))

-- expressão de dynamic format string de uma medida de valor
IF(SELECTEDVALUE(Moeda[Codigo]) = "BRL", "R$ #,0.00", "$ #,0.00")

-- field parameter (tabela calculada gerada pela interface)
Metrica = {
  ("Receita", NAMEOF('fato_vendas'[Receita]), 0),
  ("Margem %", NAMEOF('fato_vendas'[Margem %]), 1)
}`,
  check:["Uma única coluna Periodo aplicou YTD e ano anterior a duas medidas.","O slicer trocou a medida do gráfico."],peg:"Calculation item usa SELECTEDMEASURE(); dynamic format string mantém o número; field parameter usa NAMEOF e troca campos em slicers.",ms:["calcgroups","fieldparam"]},
 {id:"l12",d:"d3",tp:["d3-5","d3-6","d3-8"],t:"Incremental refresh, large format, XMLA e Performance Analyzer",min:60,req:"Trial de 60 dias + Power BI Desktop",goal:"Configurar atualização incremental, habilitar o formato de modelo grande, ver as partições pelo XMLA e medir visuais.",
  steps:["No Power BI Desktop, conecte (<b>SQL Server</b>, modo Import) ao SQL analytics endpoint do <code>lh_dp600</code> e traga <code>fato_vendas</code>.","No Power Query, crie os parâmetros <code>RangeStart</code> e <code>RangeEnd</code> (tipo Date/Time) e filtre <code>Data</code> com eles (código abaixo). Verifique se o filtro tem <b>query folding</b> (clique direito no passo &gt; <i>View native query</i>).","Feche e aplique; na tabela, configure <b>Incremental refresh</b>: armazenar os últimos 2 anos e atualizar o último mês.","Publique no workspace, em <b>Model settings</b> habilite <b>Large semantic model storage format</b> e execute o primeiro refresh.","Conecte ao workspace com o SSMS pelo endpoint XMLA (somente leitura já vem habilitado) e veja as partições criadas.","Abra o relatório, use o <b>Performance Analyzer</b> e <b>Start recording</b>; copie a consulta DAX de um visual lento e rode-a no DAX query view."],
  code:`// consulta do Power Query com filtro por RangeStart e RangeEnd
let
  Fonte = Sql.Database("<endpoint>.datawarehouse.fabric.microsoft.com", "lh_dp600"),
  Fato = Fonte{[Schema = "dbo", Item = "fato_vendas"]}[Data],
  Filtrado = Table.SelectRows(Fato, each [Data] >= RangeStart and [Data] < RangeEnd)
in
  Filtrado

// XMLA: powerbi://api.powerbi.com/v1.0/myorg/ws-dp600-dev`,
  check:["O SSMS mostrou partições por período no modelo.","A medição do Performance Analyzer separou DAX query e exibição."],peg:"RangeStart e RangeEnd (nomes reservados, sensíveis a maiúsculas); sem folding o filtro não vai à fonte; XMLA já vem em leitura; gravar exige habilitar read-write.",ms:["incr","largemodels","perfanalyzer"]}
];
var VIEWS=["plano","d1","d2","d3","simulados","pegadinhas","marcadores","relatos","laboratorios"];
