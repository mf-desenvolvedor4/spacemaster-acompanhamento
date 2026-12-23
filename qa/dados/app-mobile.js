// Roteiro de testes do app (mobile). Mesma fonte de docs/roteiro-teste-app.md; ao mudar um, ajuste o outro.
(window.QA_TELAS = window.QA_TELAS || []).push(
  {
    "id": "app-entrada",
    "titulo": "Entrada e sessão",
    "caminho": "Entrada · Sessão · Conta",
    "etapa": 1,
    "tarefas": [
      "LOGIN-03"
    ],
    "situacao": "parcial",
    "objetivo": "Entrar, manter, revalidar e encerrar a sessão no aparelho, com o token só no cofre.",
    "contas": "Dev (dev@dev.com) e conta sem vínculo (vendedora@spacemaster.exemplo.test)",
    "area": "App (mobile)",
    "ambiente": "mobile",
    "limites": "Repita cada caso em Android e em iOS (Expo Go ou instalação interna) e anote na observação o aparelho, o sistema e o que falhou. Sem dados reais.",
    "casos": [
      {
        "id": "a1",
        "titulo": "Abrir o app sem sessão.",
        "esperado": "Aparece **Acesse sua conta**, sem chamar a API.",
        "tarefa": "LOGIN-03"
      },
      {
        "id": "a2",
        "titulo": "Tocar em Entrar com os campos vazios.",
        "esperado": "Erro abaixo de cada campo e o foco vai para o primeiro.",
        "tarefa": "LOGIN-03"
      },
      {
        "id": "a3",
        "titulo": "Entrar com o Dev e a senha errada.",
        "esperado": "Alerta de recusa; a senha é apagada e o usuário fica.",
        "tarefa": "LOGIN-03"
      },
      {
        "id": "a4",
        "titulo": "Tocar em Entrar e logo em **Cancelar**.",
        "esperado": "Volta à entrada, sem sessão e sem erro.",
        "tarefa": "LOGIN-03"
      },
      {
        "id": "a5",
        "titulo": "Entrar com o Dev e a senha certa.",
        "esperado": "Abre o Início, com **Entrando…** durante a espera.",
        "tarefa": "LOGIN-03"
      },
      {
        "id": "a6",
        "titulo": "Fechar o app por completo e abrir de novo.",
        "esperado": "Volta à sessão, sem pedir a senha.",
        "tarefa": "LOGIN-03"
      },
      {
        "id": "a7",
        "titulo": "Deixar o app em segundo plano, revogar as sessões do app no banco (comando em Entrar no app) e voltar.",
        "esperado": "Leva à entrada com **Sessão encerrada**.",
        "tarefa": "LOGIN-03"
      },
      {
        "id": "a8",
        "titulo": "Entrar de novo, ligar o modo avião e tentar **Sair**.",
        "esperado": "Alerta com **Tentar novamente**; a sessão continua.",
        "tarefa": "LOGIN-03"
      },
      {
        "id": "a9",
        "titulo": "Com o modo avião, fechar e abrir o app.",
        "esperado": "**Não foi possível verificar sua sessão**, com **Tentar novamente**; não vai para a entrada.",
        "tarefa": "LOGIN-03"
      },
      {
        "id": "a10",
        "titulo": "Desligar o modo avião, tocar em **Tentar novamente** e depois **Sair** na tela Conta.",
        "esperado": "Volta à entrada; o token some (reabrir pede a senha).",
        "tarefa": "LOGIN-03"
      },
      {
        "id": "a11",
        "titulo": "Entrar com a conta sem vínculo.",
        "esperado": "**Acesso ainda não liberado**, com **Sair**.",
        "tarefa": "LOGIN-03"
      },
      {
        "id": "a12",
        "titulo": "Ligar o leitor de tela (TalkBack, VoiceOver) e percorrer a entrada.",
        "esperado": "Campos, botões e alertas são anunciados com o rótulo.",
        "tarefa": "LOGIN-03"
      },
      {
        "id": "a13",
        "titulo": "Com o tema Escuro (Opções) ou o aparelho no escuro, sair e olhar a entrada, a verificação de sessão e a conta sem vínculo.",
        "esperado": "As telas seguem o tema: fundo escuro, texto claro, botão laranja com texto escuro, alertas legíveis e barra de status clara.",
        "tarefa": "LOGIN-03"
      }
    ]
  },
  {
    "id": "app-associados",
    "titulo": "Associados: busca e ficha",
    "caminho": "Associados · Ficha do associado",
    "etapa": 1,
    "tarefas": [
      "CAD-04"
    ],
    "situacao": "parcial",
    "objetivo": "Buscar associados e abrir a ficha com histórico de visitas, posição financeira e chamados, só no escopo da conta.",
    "contas": "Dev; supervisora@spacemaster.exemplo.test (duas unidades)",
    "area": "App (mobile)",
    "ambiente": "mobile",
    "limites": "Repita cada caso em Android e em iOS (Expo Go ou instalação interna) e anote na observação o aparelho, o sistema e o que falhou. Sem dados reais.",
    "casos": [
      {
        "id": "b1",
        "titulo": "Supervisora: abrir **Associados** e buscar por nome.",
        "esperado": "Só aparecem associados das suas duas unidades.",
        "tarefa": "CAD-04"
      },
      {
        "id": "b2",
        "titulo": "Buscar uma unidade fora do escopo dela.",
        "esperado": "Nenhum resultado.",
        "tarefa": "CAD-04"
      },
      {
        "id": "b3",
        "titulo": "Abrir a ficha de um associado do escopo.",
        "esperado": "Identificação, endereço, contatos e pessoas batem com a ficha web.",
        "tarefa": "CAD-04"
      },
      {
        "id": "b4",
        "titulo": "Abrir o endereço direto da ficha de uma unidade fora do escopo (/associados/ID, pelo link direto).",
        "esperado": "**Acesso restrito** ou não encontrado, nunca os dados.",
        "tarefa": "CAD-04"
      },
      {
        "id": "b5",
        "titulo": "Dev: abrir a ficha de um associado com atividades e tocar em **Histórico de visitas**.",
        "esperado": "Lista da mais recente para a mais antiga; os filtros de situação e a paginação funcionam; tocar abre a ficha da atividade.",
        "tarefa": "CAD-04"
      },
      {
        "id": "b6",
        "titulo": "Dev: abrir **Posição financeira** e alternar Todos, Vencidos e A vencer.",
        "esperado": "Totais, faixas e títulos conferem com a ficha no web.",
        "tarefa": "CAD-04"
      },
      {
        "id": "b7",
        "titulo": "Dev: abrir **Chamados**.",
        "esperado": "Lista os tickets do associado, igual a /chamados filtrado no web.",
        "tarefa": "CAD-04"
      },
      {
        "id": "b8",
        "titulo": "Com a mesma sessão aberta, retirar o vínculo da supervisora (web) e voltar ao app.",
        "esperado": "Ao voltar ao primeiro plano ou na primeira chamada, a unidade some e o acesso direto vira restrito.",
        "tarefa": "CAD-04"
      },
      {
        "id": "b9",
        "titulo": "Modo avião na lista de associados.",
        "esperado": "Mensagem clara de falha, com **Tentar novamente**.",
        "tarefa": "CAD-04"
      },
      {
        "id": "b10",
        "titulo": "Dev: na lista de Associados, tocar no botão + do canto.",
        "esperado": "Abre o formulário de novo associado; a conta sem permissão de criar não vê o botão.",
        "tarefa": "CAD-04"
      }
    ]
  },
  {
    "id": "app-menu-acesso",
    "titulo": "Menu e acesso por regra",
    "caminho": "Início · Área",
    "etapa": 1,
    "tarefas": [
      "ACL-05"
    ],
    "situacao": "parcial",
    "objetivo": "O menu do app segue a mesma regra do web e o acesso direto é negado sem permissão.",
    "contas": "Dev; conta só com Posição Financeira; conta sem Atividades",
    "area": "App (mobile)",
    "ambiente": "mobile",
    "limites": "Repita cada caso em Android e em iOS (Expo Go ou instalação interna) e anote na observação o aparelho, o sistema e o que falhou. Sem dados reais.",
    "casos": [
      {
        "id": "c1",
        "titulo": "Dev: abrir o Início.",
        "esperado": "Todos os módulos aparecem.",
        "tarefa": "ACL-05"
      },
      {
        "id": "c2",
        "titulo": "Conta **só com Posição Financeira**: abrir o Início.",
        "esperado": "**Financeiro** aparece; **Associados** não.",
        "tarefa": "ACL-05"
      },
      {
        "id": "c3",
        "titulo": "Mesma conta: abrir Financeiro.",
        "esperado": "Tela de preparação, sem erro.",
        "tarefa": "ACL-05"
      },
      {
        "id": "c4",
        "titulo": "Mesma conta: abrir o endereço direto de Associados (/area/associados, pelo link direto).",
        "esperado": "**Acesso restrito**.",
        "tarefa": "ACL-05"
      },
      {
        "id": "c5",
        "titulo": "Dev com a sessão aberta: retirar um perfil dele no banco/web e voltar ao app.",
        "esperado": "O menu se atualiza ao voltar ao primeiro plano; as ações perdidas somem.",
        "tarefa": "ACL-05"
      },
      {
        "id": "c6",
        "titulo": "Conta sem permissão de Atividades: abrir o link direto /atividades/ID.",
        "esperado": "**Acesso restrito**.",
        "tarefa": "ACL-05"
      }
    ]
  },
  {
    "id": "app-visitas",
    "titulo": "Atividades e visitas",
    "caminho": "Atividades · Registrar visita · Checklist",
    "etapa": 2,
    "tarefas": [
      "VIS-05",
      "VIS-06"
    ],
    "situacao": "parcial",
    "objetivo": "Agenda, ficha da atividade, registrar e agendar visita, reagendar, trocar responsável e responder o checklist do tipo.",
    "contas": "Dev",
    "area": "App (mobile)",
    "ambiente": "mobile",
    "limites": "Repita cada caso em Android e em iOS (Expo Go ou instalação interna) e anote na observação o aparelho, o sistema e o que falhou. Sem dados reais.",
    "casos": [
      {
        "id": "d1",
        "titulo": "Dev: abrir **Atividades** e trocar entre Hoje, Atrasadas, Concluídas, Minhas, Equipe e Todas.",
        "esperado": "Cada recorte mostra o total; a lista confere com /atividades/agenda no web.",
        "tarefa": "VIS-05"
      },
      {
        "id": "d2",
        "titulo": "Buscar parte de um título e paginar.",
        "esperado": "A busca filtra; Anterior e Próxima funcionam.",
        "tarefa": "VIS-05"
      },
      {
        "id": "d3",
        "titulo": "Tocar em **Registrar visita**, escolher **Agora**, um associado, tipo, responsável, título; **Registrar agora**.",
        "esperado": "Abre a ficha da nova atividade, agendada, com Concluir. Aparece no web.",
        "tarefa": "VIS-05"
      },
      {
        "id": "d4",
        "titulo": "Repetir com **Agendar**, início 24/12/2026 09:00 e fim 24/12/2026 10:00.",
        "esperado": "A atividade aparece em Agendadas.",
        "tarefa": "VIS-05"
      },
      {
        "id": "d5",
        "titulo": "Digitar um fim antes do início, e um início fora do formato.",
        "esperado": "Aviso na tela; nada é enviado.",
        "tarefa": "VIS-05"
      },
      {
        "id": "d6",
        "titulo": "Na ficha do associado, tocar em **Registrar visita**.",
        "esperado": "O associado já vem escolhido.",
        "tarefa": "VIS-05"
      },
      {
        "id": "d7",
        "titulo": "**Reenvio:** preencher Agendar, ligar o modo avião, tocar em Agendar (falha), desligar e tocar de novo, sem fechar o formulário.",
        "esperado": "Uma única atividade criada (conferir no web).",
        "tarefa": "VIS-05"
      },
      {
        "id": "d8",
        "titulo": "Numa atividade agendada: **Reagendar** com novo horário e motivo; depois **Trocar responsável**.",
        "esperado": "A ficha mostra o novo horário e o novo responsável; o histórico registra os dois.",
        "tarefa": "VIS-05"
      },
      {
        "id": "d9",
        "titulo": "Numa atividade agendada cujo tipo tem checklist: conferir que **Concluir** está desativado e tocar em **Responder checklist**.",
        "esperado": "Aparece o checklist; sem responder, Concluir segue desativado.",
        "tarefa": "VIS-05"
      },
      {
        "id": "d10",
        "titulo": "No checklist, deixar uma obrigatória em branco e enviar.",
        "esperado": "Aviso **Responda: …**; nada é enviado.",
        "tarefa": "VIS-05"
      },
      {
        "id": "d11",
        "titulo": "Preencher tudo (a opção de uma pergunta pai abre a condicional) e enviar.",
        "esperado": "Volta à ficha; o botão do checklist some e **Concluir** libera. O checklist aparece em /atividades/checklists no web.",
        "tarefa": "VIS-05"
      },
      {
        "id": "d12",
        "titulo": "Tocar em **Concluir**.",
        "esperado": "A ficha mostra **Atividade concluída.**",
        "tarefa": "VIS-05"
      },
      {
        "id": "d13",
        "titulo": "Em outra atividade agendada: **Cancelar atividade** com menos de 3 letras e depois com motivo.",
        "esperado": "Confirmar só habilita com 3 letras; cancela e atualiza.",
        "tarefa": "VIS-05"
      },
      {
        "id": "d14",
        "titulo": "**Reabrir** a atividade concluída, com motivo.",
        "esperado": "Volta a agendada.",
        "tarefa": "VIS-05"
      },
      {
        "id": "d16",
        "titulo": "Dev: abrir Atividades (abre em Por dia).",
        "esperado": "Atividades da semana agrupadas por dia (Hoje destacado), com o horário; confere com a agenda do web no mesmo período.",
        "tarefa": "VIS-05"
      },
      {
        "id": "d17",
        "titulo": "Tocar em Semana ›, ‹ Semana e Hoje.",
        "esperado": "O período muda de 7 em 7 dias e Hoje volta à semana atual.",
        "tarefa": "VIS-05"
      },
      {
        "id": "d18",
        "titulo": "Trocar entre Minhas, Equipe e Todas e buscar por um título.",
        "esperado": "A lista muda e a busca filtra dentro da semana.",
        "tarefa": "VIS-05"
      },
      {
        "id": "d19",
        "titulo": "Tocar em Por situação.",
        "esperado": "Aparecem os recortes Hoje, Atrasadas, Concluídas…, como antes.",
        "tarefa": "VIS-05"
      },
      {
        "id": "d15",
        "titulo": "Abrir a mesma atividade no web e no app e alterar uma delas, depois agir na outra.",
        "esperado": "A segunda mostra o aviso de conflito, com a ação de atualizar.",
        "tarefa": "VIS-05"
      },
      {
        "id": "d20",
        "titulo": "Na Agenda (Por dia e Por situação), tocar no botão + do canto.",
        "esperado": "Abre Registrar visita; o botão não cobre o fim da lista ao rolar.",
        "tarefa": "VIS-05"
      },
      {
        "id": "d21",
        "titulo": "Na Agenda, escolher um Tipo de atividade e um Responsável (nas duas visões).",
        "esperado": "A lista mostra só aquele tipo e aquele responsável; voltar a Todos restaura a lista.",
        "tarefa": "VIS-05"
      }
    ]
  },
  {
    "id": "app-inicio-tema",
    "titulo": "Início e tema",
    "caminho": "Início · Opções · Avisos",
    "etapa": 1,
    "tarefas": [
      "BASE-06"
    ],
    "situacao": "parcial",
    "objetivo": "Início com cartões de gestão, tema claro, escuro ou do sistema, avisos e Opções.",
    "contas": "Dev; supervisora@spacemaster.exemplo.test",
    "area": "App (mobile)",
    "ambiente": "mobile",
    "limites": "Repita cada caso em Android e em iOS (Expo Go ou instalação interna) e anote na observação o aparelho, o sistema e o que falhou. Sem dados reais.",
    "casos": [
      {
        "id": "e1",
        "titulo": "Dev: entrar e ver o **Início**.",
        "esperado": "Cabeçalho com avatar, SPACE MASTER, sino e ⋮; cartões Gestão da carteira, atalhos, Comunicados, Atividades da equipe, Adimplência e Minhas atividades.",
        "tarefa": "BASE-06"
      },
      {
        "id": "e2",
        "titulo": "Conferir os números do cartão **Gestão da carteira** com **Associados › Cluster** no web.",
        "esperado": "Ok, Alerta, Crítico e Sem histórico iguais.",
        "tarefa": "BASE-06"
      },
      {
        "id": "e3",
        "titulo": "Tocar em um atalho (Agenda, Chamados, Associados…).",
        "esperado": "Abre a área; só aparecem as áreas da conta.",
        "tarefa": "BASE-06"
      },
      {
        "id": "e4",
        "titulo": "Conta restrita (supervisora@spacemaster.exemplo.test): ver o Início.",
        "esperado": "Só os cartões e atalhos que a conta pode abrir.",
        "tarefa": "BASE-06"
      },
      {
        "id": "e5",
        "titulo": "Tocar no avatar ou no ⋮, escolher **Claro**, depois **Escuro** e **Sistema** (mude o tema do aparelho).",
        "esperado": "O app troca na hora, continua na mesma tela e lembra a escolha ao reabrir.",
        "tarefa": "BASE-06"
      },
      {
        "id": "e6",
        "titulo": "Tocar no sino.",
        "esperado": "Lista de avisos; **Marcar como lidos** zera a contagem do sino ao voltar.",
        "tarefa": "BASE-06"
      },
      {
        "id": "e7",
        "titulo": "Tocar no **+** do Início.",
        "esperado": "Abre **Registrar visita**.",
        "tarefa": "BASE-06"
      },
      {
        "id": "e8",
        "titulo": "Em **Opções**, tocar em **Encerrar sessão**.",
        "esperado": "Volta à entrada.",
        "tarefa": "BASE-06"
      }
    ]
  },
  {
    "id": "app-chamados",
    "titulo": "Chamados",
    "caminho": "Chamados · Chamado · Abrir chamado",
    "etapa": 3,
    "tarefas": [
      "CHA-04"
    ],
    "situacao": "parcial",
    "objetivo": "Lista por visão, ficha com as ações do estado e abertura de chamado.",
    "contas": "Dev; conta sem Chamados › Listagem",
    "area": "App (mobile)",
    "ambiente": "mobile",
    "limites": "Repita cada caso em Android e em iOS (Expo Go ou instalação interna) e anote na observação o aparelho, o sistema e o que falhou. Sem dados reais.",
    "casos": [
      {
        "id": "f1",
        "titulo": "Dev: Início › **Chamados**; alternar Meus, Pendentes e Todos.",
        "esperado": "Cada visão mostra a contagem; a lista confere com /chamados no web.",
        "tarefa": "CHA-04"
      },
      {
        "id": "f2",
        "titulo": "Buscar por parte de um protocolo e de um assunto; paginar.",
        "esperado": "A busca filtra; Anterior e Próxima funcionam.",
        "tarefa": "CHA-04"
      },
      {
        "id": "f3",
        "titulo": "Tocar em **Abrir chamado**, escolher categoria, assunto e descrição; **Abrir chamado**.",
        "esperado": "Abre a ficha do novo chamado, Aberto, com protocolo AAMMDD-NNNN.",
        "tarefa": "CHA-04"
      },
      {
        "id": "f4",
        "titulo": "Na ficha, **Iniciar atendimento**; depois **Pausar prazo** com motivo.",
        "esperado": "Estado Em atendimento; o selo mostra Prazo pausado.",
        "tarefa": "CHA-04"
      },
      {
        "id": "f5",
        "titulo": "**Responder e retomar** com um texto.",
        "esperado": "O prazo volta; a ficha confere com o web.",
        "tarefa": "CHA-04"
      },
      {
        "id": "f6",
        "titulo": "**Resolver**, depois **Avaliar** com nota 5.",
        "esperado": "Aguardando avaliação e depois Fechado, com Avaliação 5 de 5.",
        "tarefa": "CHA-04"
      },
      {
        "id": "f7",
        "titulo": "**Reabrir** o chamado com motivo.",
        "esperado": "Estado Reaberto.",
        "tarefa": "CHA-04"
      },
      {
        "id": "f8",
        "titulo": "Abrir um chamado importado com briefing e conversa.",
        "esperado": "Briefing e mensagens legíveis, sem marcas HTML.",
        "tarefa": "CHA-04"
      },
      {
        "id": "f9",
        "titulo": "Conta sem Chamados › Listagem.",
        "esperado": "Chamados não aparece no menu nem no Início.",
        "tarefa": "CHA-04"
      },
      {
        "id": "f10",
        "titulo": "Dev: na lista de Chamados, tocar no botão + do canto.",
        "esperado": "Abre Abrir chamado; a conta sem Chamados › Inserir/Editar não vê o botão.",
        "tarefa": "CHA-04"
      },
      {
        "id": "f11",
        "titulo": "Ao abrir um chamado, buscar um associado, escolher um da lista e abrir.",
        "esperado": "A ficha do novo chamado mostra o associado escolhido; sem escolher, o chamado abre sem associado.",
        "tarefa": "CHA-04"
      },
      {
        "id": "f12",
        "titulo": "Numa ficha com permissão de prazo, tocar em Alterar prazo, digitar DD/MM/AAAA HH:MM e confirmar (e também uma data fora do formato).",
        "esperado": "O prazo muda e a ficha confere com o web; a data inválida mostra aviso e não envia.",
        "tarefa": "CHA-04"
      },
      {
        "id": "f13",
        "titulo": "Com Chamados › Alterar categoria/responsável: Trocar categoria e Trocar responsável.",
        "esperado": "A ficha mostra a nova categoria e o novo responsável; o histórico do web registra as duas trocas.",
        "tarefa": "CHA-04"
      },
      {
        "id": "f14",
        "titulo": "Conta sem essas permissões: abrir a ficha.",
        "esperado": "Os botões de prazo, categoria e responsável não aparecem.",
        "tarefa": "CHA-04"
      },
      {
        "id": "f15",
        "titulo": "Dev: Chamados › Dashboard; conferir prazo, situações, satisfação, evolução, classificação, categorias e associados.",
        "esperado": "Os números conferem com Chamados › Dashboard no web para o mesmo período.",
        "tarefa": "CHA-06"
      },
      {
        "id": "f16",
        "titulo": "Informar um período (DD/MM/AAAA) e tocar em Aplicar período; depois uma data fora do formato.",
        "esperado": "Os números mudam para o período; a data inválida mostra aviso e não consulta.",
        "tarefa": "CHA-06"
      },
      {
        "id": "f17",
        "titulo": "Conta sem Chamados › Relatório: abrir Chamados.",
        "esperado": "O botão Dashboard não aparece.",
        "tarefa": "CHA-06"
      },
      {
        "id": "F18",
        "titulo": "Conta com papel Atende no workspace de TI: Chamados › Quadro de atendimento.",
        "esperado": "Abre o quadro com uma aba por coluna (Sem classificação e as opções), com o total; a primeira com cartões fica selecionada.",
        "tarefa": "CHA-05"
      },
      {
        "id": "F19",
        "titulo": "Tocar em Mover num cartão e escolher outra coluna.",
        "esperado": "O cartão sai da coluna atual, aparece \"Chamado movido\" e o total das colunas se atualiza; o estado do chamado não muda.",
        "tarefa": "CHA-05"
      },
      {
        "id": "F20",
        "titulo": "Conta sem papel Atende em nenhum workspace: abrir o quadro.",
        "esperado": "Mostra \"Sem bancada de atendimento\".",
        "tarefa": "CHA-05"
      }
    ]
  }
);
(window.QA_TELAS = window.QA_TELAS || []).push(
  {
    "id": "app-cluster",
    "titulo": "Associados: Cluster",
    "caminho": "Associados › Cluster · Unidades do cluster",
    "etapa": 1,
    "tarefas": [
      "CAR-01"
    ],
    "situacao": "parcial",
    "objetivo": "Painel de cluster por grupo, com a situação de cada associado (Ok, Atenção, Crítico, Sem histórico) e a lista de unidades.",
    "contas": "Dev; supervisora@spacemaster.exemplo.test; conta sem Cluster de Clientes",
    "area": "App (mobile)",
    "ambiente": "mobile",
    "limites": "Repita cada caso em Android e em iOS (Expo Go ou instalação interna) e anote na observação o aparelho, o sistema e o que falhou. Sem dados reais.",
    "casos": [
      {
        "id": "g1",
        "titulo": "Dev: Início › cartão Gestão da carteira (ou Associados › aba Cluster).",
        "esperado": "Abre a aba Cluster com os grupos, a barra e as contagens Ok, Atenção, Crítico e Sem histórico; confere com Associados › Cluster no web.",
        "tarefa": "CAR-01"
      },
      {
        "id": "g2",
        "titulo": "Tocar no nome de um grupo.",
        "esperado": "Lista as unidades do grupo, com a situação, os dias desde a última atividade e a próxima atividade.",
        "tarefa": "CAR-01"
      },
      {
        "id": "g3",
        "titulo": "Tocar em um cluster dentro do grupo e depois em Sem cluster (se houver).",
        "esperado": "A lista mostra só as unidades daquele cluster (ou as sem cluster).",
        "tarefa": "CAR-01"
      },
      {
        "id": "g4",
        "titulo": "Filtrar por situação (Crítico, por exemplo) e buscar por parte do nome ou da cidade; paginar.",
        "esperado": "A lista filtra e o total confere com a contagem do painel.",
        "tarefa": "CAR-01"
      },
      {
        "id": "g5",
        "titulo": "Tocar em uma unidade da lista.",
        "esperado": "Abre a ficha do associado.",
        "tarefa": "CAR-01"
      },
      {
        "id": "g6",
        "titulo": "Supervisora (supervisora@spacemaster.exemplo.test): abrir a aba Cluster.",
        "esperado": "Só conta as unidades das suas duas unidades de escopo.",
        "tarefa": "CAR-01"
      },
      {
        "id": "g7",
        "titulo": "Conta sem Cluster de Clientes: abrir Associados.",
        "esperado": "Só aparece a Lista, sem a aba Cluster.",
        "tarefa": "CAR-01"
      }
    ]
  }
);
(window.QA_TELAS = window.QA_TELAS || []).push(
  {
    "id": "app-conteudos",
    "titulo": "Conteúdos",
    "caminho": "Conteúdos · Conteúdo",
    "etapa": 3,
    "tarefas": [
      "CONT-01"
    ],
    "situacao": "parcial",
    "objetivo": "Navegar pelas pastas, buscar, favoritar e abrir conteúdos, registrando a leitura.",
    "contas": "Dev; conta sem Wiki › Visualizar",
    "area": "App (mobile)",
    "ambiente": "mobile",
    "limites": "Repita cada caso em Android e em iOS (Expo Go ou instalação interna) e anote na observação o aparelho, o sistema e o que falhou. Sem dados reais.",
    "casos": [
      {
        "id": "h1",
        "titulo": "Dev: Início › Conteúdos.",
        "esperado": "Lista as pastas da raiz com a contagem de subpastas e conteúdos, igual a /conteudos no web.",
        "tarefa": "CONT-01"
      },
      {
        "id": "h2",
        "titulo": "Entrar em uma pasta e usar o caminho de pastas no alto para voltar.",
        "esperado": "A lista muda de pasta e o caminho leva de volta à Raiz.",
        "tarefa": "CONT-01"
      },
      {
        "id": "h3",
        "titulo": "Buscar por parte de um título.",
        "esperado": "Lista conteúdos de qualquer pasta visível, com o nome da pasta.",
        "tarefa": "CONT-01"
      },
      {
        "id": "h4",
        "titulo": "Abrir um conteúdo, tocar em Favoritar e abrir a aba Favoritos.",
        "esperado": "O conteúdo aparece em Favoritos; Remover dos favoritos o tira.",
        "tarefa": "CONT-01"
      },
      {
        "id": "h5",
        "titulo": "Abrir um conteúdo de texto (HTML).",
        "esperado": "O texto aparece legível, sem marcas HTML.",
        "tarefa": "CONT-01"
      },
      {
        "id": "h6",
        "titulo": "Abrir um conteúdo de link, PDF ou vídeo e tocar em Abrir.",
        "esperado": "Abre o endereço no aparelho; a leitura é registrada (confere no web, em Conteúdos).",
        "tarefa": "CONT-01"
      },
      {
        "id": "h7",
        "titulo": "Conta sem Wiki › Visualizar: abrir o Início.",
        "esperado": "Conteúdos não aparece no menu nem nos atalhos.",
        "tarefa": "CONT-01"
      }
    ]
  }
);
(window.QA_TELAS = window.QA_TELAS || []).push(
  {
    "id": "app-comunicados",
    "titulo": "Comunicados",
    "caminho": "Comunicados · Comunicado",
    "etapa": 3,
    "tarefas": [
      "CONT-04"
    ],
    "situacao": "parcial",
    "objetivo": "Ler o feed, abrir um comunicado e confirmar a ciência.",
    "contas": "Dev; conta de um perfil que está no público de um comunicado",
    "area": "App (mobile)",
    "ambiente": "mobile",
    "limites": "Repita cada caso em Android e em iOS (Expo Go ou instalação interna) e anote na observação o aparelho, o sistema e o que falhou. Sem dados reais.",
    "casos": [
      {
        "id": "i1",
        "titulo": "Dev: Início › Comunicados.",
        "esperado": "O feed mostra assunto, grupo, data e trecho, do mais novo para o mais antigo, igual a /comunicados no web.",
        "tarefa": "CONT-04"
      },
      {
        "id": "i2",
        "titulo": "Buscar por parte do assunto e filtrar por grupo; paginar.",
        "esperado": "A lista filtra e a paginação funciona.",
        "tarefa": "CONT-04"
      },
      {
        "id": "i3",
        "titulo": "Abrir um comunicado publicado.",
        "esperado": "Mostra assunto, grupo, autor, data, corpo e anexos; a leitura é registrada para quem não edita.",
        "tarefa": "CONT-04"
      },
      {
        "id": "i4",
        "titulo": "Tocar em Estou ciente.",
        "esperado": "Mostra Ciência confirmada em com a data; repetir não muda a data.",
        "tarefa": "CONT-04"
      },
      {
        "id": "i5",
        "titulo": "Conta fora do público do comunicado: abrir o link direto comunicados/item/ID.",
        "esperado": "Comunicado não encontrado, sem mostrar o conteúdo.",
        "tarefa": "CONT-04"
      }
    ]
  }
);
(window.QA_TELAS = window.QA_TELAS || []).push(
  {
    "id": "app-campanhas",
    "titulo": "Campanhas de atividade",
    "caminho": "Atividades › Campanhas · Campanha",
    "etapa": 2,
    "tarefas": [
      "CAR-05"
    ],
    "situacao": "parcial",
    "objetivo": "Ver as campanhas com o progresso, o progresso por pessoa e as unidades com a atividade gerada.",
    "contas": "Dev; conta de uma pessoa do público de uma campanha",
    "area": "App (mobile)",
    "ambiente": "mobile",
    "limites": "Repita cada caso em Android e em iOS (Expo Go ou instalação interna) e anote na observação o aparelho, o sistema e o que falhou. Sem dados reais.",
    "casos": [
      {
        "id": "j1",
        "titulo": "Dev: Início › Campanhas (ou Atividades › Campanhas).",
        "esperado": "Lista os agrupadores com ciclos e campanhas e o progresso de cada um, igual a Atividades › Campanhas no web.",
        "tarefa": "CAR-05"
      },
      {
        "id": "j2",
        "titulo": "Alternar Ativas e Inativas e buscar por nome.",
        "esperado": "A lista muda e a busca filtra.",
        "tarefa": "CAR-05"
      },
      {
        "id": "j3",
        "titulo": "Abrir uma campanha.",
        "esperado": "Mostra período, orientações, o progresso e o progresso por pessoa.",
        "tarefa": "CAR-05"
      },
      {
        "id": "j4",
        "titulo": "Filtrar as unidades por pessoa e por situação (Pendente, Agendada, Concluída, Cancelada).",
        "esperado": "A lista filtra e a paginação funciona.",
        "tarefa": "CAR-05"
      },
      {
        "id": "j5",
        "titulo": "Tocar em uma unidade com atividade gerada e em uma pendente.",
        "esperado": "A com atividade abre a ficha da atividade; a pendente abre a ficha do associado.",
        "tarefa": "CAR-05"
      },
      {
        "id": "j6",
        "titulo": "Conta sem Campanhas de atividade: abrir Atividades.",
        "esperado": "O botão Campanhas não aparece e Campanhas some do Início.",
        "tarefa": "CAR-05"
      },
      {
        "id": "J7",
        "titulo": "Ficha da campanha, unidade com tarefa pendente (conta que pode agendar): tocar em Agendar, informar início DD/MM/AAAA HH:MM e confirmar.",
        "esperado": "A unidade passa a ter atividade agendada na lista; data inválida mostra aviso e não envia.",
        "tarefa": "CAR-05"
      },
      {
        "id": "J8",
        "titulo": "Conta sem permissão de agendar na unidade: abrir a ficha da campanha.",
        "esperado": "O botão Agendar não aparece.",
        "tarefa": "CAR-05"
      }
    ]
  }
);
(window.QA_TELAS = window.QA_TELAS || []).push(
  {
    "id": "app-opcoes",
    "titulo": "Opções da conta",
    "caminho": "Opções · Perfil · Notificações · Dispositivos",
    "etapa": 1,
    "tarefas": [
      "CONTA-01",
      "CONTA-02",
      "USO-04"
    ],
    "situacao": "parcial",
    "objetivo": "Editar o perfil e as preferências, escolher os canais de aviso e encerrar sessões de outros aparelhos.",
    "contas": "Dev; qualquer conta ativa",
    "area": "App (mobile)",
    "ambiente": "mobile",
    "limites": "Repita cada caso em Android e em iOS (Expo Go ou instalação interna) e anote na observação o aparelho, o sistema e o que falhou. Foto de perfil, Integrações e Lista de transmissão ficam fora do app por ora.",
    "casos": [
      {
        "id": "k1",
        "titulo": "Dev: tocar no avatar e abrir Perfil.",
        "esperado": "Mostra nome, e-mail e cargo só para leitura, e telefone, aniversário, assinatura e preferências editáveis, iguais ao Perfil no web.",
        "tarefa": "CONTA-01"
      },
      {
        "id": "k2",
        "titulo": "Alterar telefone e aniversário (DD/MM/AAAA) e tocar em Salvar.",
        "esperado": "Mostra Perfil salvo.; ao reabrir e no web os valores aparecem.",
        "tarefa": "CONTA-01"
      },
      {
        "id": "k3",
        "titulo": "Digitar um aniversário fora do formato e salvar.",
        "esperado": "Aviso Aniversário: use DD/MM/AAAA.; nada é enviado.",
        "tarefa": "CONTA-01"
      },
      {
        "id": "k4",
        "titulo": "Ligar Não perturbe, desligar o aviso de um módulo e salvar.",
        "esperado": "As escolhas ficam gravadas (conferir no web, em Perfil).",
        "tarefa": "CONTA-01"
      },
      {
        "id": "k5",
        "titulo": "Abrir Notificações, trocar um canal de um evento e Salvar preferências.",
        "esperado": "Mostra Preferências salvas.; canais fixos aparecem marcados e não mudam.",
        "tarefa": "CONTA-01"
      },
      {
        "id": "k6",
        "titulo": "Abrir Dispositivos.",
        "esperado": "Lista as sessões abertas com aparelho, canal, IP, entrada e último uso; a sua aparece como Este dispositivo.",
        "tarefa": "CONTA-01"
      },
      {
        "id": "k7",
        "titulo": "Entrar no web com a mesma conta e, no app, Encerrar a sessão do navegador.",
        "esperado": "Pede confirmação; o navegador perde o acesso na próxima ação.",
        "tarefa": "CONTA-01"
      },
      {
        "id": "k8",
        "titulo": "Encerrar os outros com mais de uma sessão ativa.",
        "esperado": "Pede confirmação e mostra quantos dispositivos foram encerrados.",
        "tarefa": "CONTA-01"
      },
      {
        "id": "k9",
        "titulo": "Tocar em Encerrar esta sessão na sua própria sessão.",
        "esperado": "Pede confirmação e volta à entrada.",
        "tarefa": "CONTA-01"
      },
      {
        "id": "k10",
        "titulo": "Abrir Opções.",
        "esperado": "Não aparecem Integrações nem Lista de transmissão (ficam fora do app por ora).",
        "tarefa": "CONTA-01"
      }
    ]
  }
);
(window.QA_TELAS = window.QA_TELAS || []).push(
  {
    "id": "app-checklists",
    "titulo": "Checklists respondidos",
    "caminho": "Atividades › Checklists · Laudo",
    "etapa": 2,
    "tarefas": [
      "VIS-07"
    ],
    "situacao": "parcial",
    "objetivo": "Consultar os checklists respondidos, ver o laudo e aprovar ou reprovar.",
    "contas": "Dev; conta sem Checklists › Visualizar",
    "area": "App (mobile)",
    "ambiente": "mobile",
    "limites": "Repita cada caso em Android e em iOS (Expo Go ou instalação interna) e anote na observação o aparelho, o sistema e o que falhou. Exportação e PDF ficam no web.",
    "casos": [
      {
        "id": "l1",
        "titulo": "Dev: Atividades › Checklists.",
        "esperado": "Lista os checklists respondidos com modelo, atividade, associado, responsável, data e aprovação, igual a Atividades › Checklists no web.",
        "tarefa": "VIS-07"
      },
      {
        "id": "l2",
        "titulo": "Filtrar por tipo de atividade e buscar por parte de um nome; paginar.",
        "esperado": "A lista filtra e a paginação funciona.",
        "tarefa": "VIS-07"
      },
      {
        "id": "l3",
        "titulo": "Abrir um checklist respondido.",
        "esperado": "Mostra o laudo: versão, pontuação com a faixa, respondente e as perguntas com as respostas por grupo.",
        "tarefa": "VIS-07"
      },
      {
        "id": "l4",
        "titulo": "Em um checklist que exige aprovação, com a permissão de aprovar: Aprovar (e em outro, Reprovar com observação).",
        "esperado": "O laudo mostra a decisão, o autor e a observação; repetir não é possível.",
        "tarefa": "VIS-07"
      },
      {
        "id": "l5",
        "titulo": "Conta sem Checklists › Visualizar: abrir Atividades.",
        "esperado": "O botão Checklists não aparece.",
        "tarefa": "VIS-07"
      }
    ]
  }
);
(window.QA_TELAS = window.QA_TELAS || []).push(
  {
    "id": "app-gestao-agenda",
    "titulo": "Gestão da agenda",
    "caminho": "Atividades › Gestão da agenda",
    "etapa": 2,
    "tarefas": [
      "CAR-03"
    ],
    "situacao": "parcial",
    "objetivo": "Ver o aproveitamento da agenda por pessoa, no mês ou na semana.",
    "contas": "Dev; conta sem Gestão de equipes",
    "area": "App (mobile)",
    "ambiente": "mobile",
    "limites": "Repita cada caso em Android e em iOS (Expo Go ou instalação interna) e anote na observação o aparelho, o sistema e o que falhou.",
    "casos": [
      {
        "id": "m1",
        "titulo": "Dev: Atividades › Gestão da agenda.",
        "esperado": "Mostra o período do mês, o resumo e o aproveitamento de cada pessoa, igual a Atividades › Gestão Agenda no web.",
        "tarefa": "CAR-03"
      },
      {
        "id": "m2",
        "titulo": "Alternar Mensal e Semanal e usar ‹ Anterior, Hoje e Próximo ›.",
        "esperado": "O período muda (mês ou semana) e os números mudam junto.",
        "tarefa": "CAR-03"
      },
      {
        "id": "m3",
        "titulo": "Buscar uma pessoa e filtrar por perfil.",
        "esperado": "A lista filtra e o resumo acompanha as pessoas listadas.",
        "tarefa": "CAR-03"
      },
      {
        "id": "m4",
        "titulo": "Conta sem Gestão de equipes: abrir Atividades.",
        "esperado": "O botão Gestão da agenda não aparece.",
        "tarefa": "CAR-03"
      }
    ]
  }
);
(window.QA_TELAS = window.QA_TELAS || []).push(
  {
    "id": "app-acessos",
    "titulo": "Acessos",
    "caminho": "Acessos › Histórico, Report semanal, Gestão de equipes",
    "etapa": 2,
    "tarefas": [
      "USO-02",
      "USO-03",
      "CAR-09"
    ],
    "situacao": "parcial",
    "objetivo": "Acompanhar o uso do sistema e a equipe pelo app, só leitura.",
    "contas": "Dev; conta sem monitor de usuários e sem Gestão de equipes",
    "area": "App (mobile)",
    "ambiente": "mobile",
    "limites": "Repita cada caso em Android e em iOS (Expo Go ou instalação interna) e anote na observação o aparelho, o sistema e o que falhou.",
    "casos": [
      {
        "id": "n1",
        "titulo": "Dev: Início › Acessos (ou Acessos no menu). Aba Histórico.",
        "esperado": "Mostra o período, o resumo (pessoas, com e sem acesso), o mapa diário e a lista por pessoa, igual ao web.",
        "tarefa": "USO-02"
      },
      {
        "id": "n2",
        "titulo": "Trocar o canal Todos / Web / App e buscar uma pessoa.",
        "esperado": "Resumo, mapa e lista mudam juntos; a busca filtra a lista.",
        "tarefa": "USO-02"
      },
      {
        "id": "n3",
        "titulo": "Aba Report semanal: usar Semana anterior e Próxima semana.",
        "esperado": "Mostra taxa geral, percentual por dia (seg a sex) e por perfil; Próxima fica desativada na semana de referência.",
        "tarefa": "USO-03"
      },
      {
        "id": "n4",
        "titulo": "Aba Gestão de equipes: informar um período DD/MM/AAAA e aplicar.",
        "esperado": "Mostra check-ins, pessoas sem registros e a última localização de cada pessoa; data inválida mostra aviso.",
        "tarefa": "CAR-09"
      },
      {
        "id": "n5",
        "titulo": "Conta sem Usuários › monitor e sem Gestão de equipes: abrir Acessos.",
        "esperado": "Mostra \"Sem acesso\" ou a área nem aparece; conta com só uma das permissões vê só as abas dela.",
        "tarefa": "USO-02"
      }
    ]
  }
);
(window.QA_TELAS = window.QA_TELAS || []).push(
  {
    "id": "app-edicao-conteudos",
    "titulo": "Comunicados e Conteúdos: criar e editar",
    "caminho": "Comunicados e Conteúdos › + Novo / Editar",
    "etapa": 2,
    "tarefas": [
      "CONT-04",
      "CONT-01"
    ],
    "situacao": "parcial",
    "objetivo": "Criar, editar, publicar e inativar comunicados e criar e editar conteúdos pelo app.",
    "contas": "Dev; conta só de leitura",
    "area": "App (mobile)",
    "ambiente": "mobile",
    "limites": "Repita cada caso em Android e em iOS (Expo Go ou instalação interna) e anote na observação o aparelho, o sistema e o que falhou.",
    "casos": [
      {
        "id": "o1",
        "titulo": "Conta com Comunicados › Inserir/Editar: Comunicados › botão + Novo comunicado; escolher grupo, assunto e texto e salvar.",
        "esperado": "Abre a ficha do comunicado como rascunho, com identificador próprio.",
        "tarefa": "CONT-04"
      },
      {
        "id": "o2",
        "titulo": "Na ficha do rascunho: Publicar.",
        "esperado": "A situação passa a Publicado; a primeira publicação avisa o público uma vez só.",
        "tarefa": "CONT-04"
      },
      {
        "id": "o3",
        "titulo": "Na ficha publicada: Editar (mudar o assunto) e depois Inativar.",
        "esperado": "A edição vale sem avisar de novo; inativar tira o comunicado do feed de quem só lê.",
        "tarefa": "CONT-04"
      },
      {
        "id": "o4",
        "titulo": "Conta só de leitura: abrir Comunicados e a ficha.",
        "esperado": "Não aparecem o botão + nem Editar, Publicar e Inativar.",
        "tarefa": "CONT-04"
      },
      {
        "id": "o5",
        "titulo": "Conta com Wiki › Inserir/Editar: Conteúdos › + Novo conteúdo (tipo Link, com endereço) e salvar.",
        "esperado": "Abre a ficha do conteúdo criado na pasta escolhida.",
        "tarefa": "CONT-01"
      },
      {
        "id": "o6",
        "titulo": "Novo conteúdo do tipo Texto: escrever o texto e salvar; depois Editar e mudar o título e a situação para Inativo.",
        "esperado": "O texto aparece na ficha; a edição preserva capa, anexos e ordem.",
        "tarefa": "CONT-01"
      },
      {
        "id": "o7",
        "titulo": "Conta só de leitura: abrir Conteúdos e uma ficha.",
        "esperado": "Não aparecem + nem Editar.",
        "tarefa": "CONT-01"
      }
    ]
  }
);
(window.QA_TELAS = window.QA_TELAS || []).push(
  {
    "id": "app-config-atividades",
    "titulo": "Configurações › Atividades",
    "caminho": "Opções › Configurações › Atividades",
    "etapa": 2,
    "tarefas": [
      "VIS-01"
    ],
    "situacao": "parcial",
    "objetivo": "Ver os tipos de atividade por agrupador e cadastrar agrupadores pelo app.",
    "contas": "Dev; conta sem Config. tipos de atividade",
    "area": "App (mobile)",
    "ambiente": "mobile",
    "limites": "Repita cada caso em Android e em iOS (Expo Go ou instalação interna) e anote na observação o aparelho, o sistema e o que falhou.",
    "casos": [
      {
        "id": "p1",
        "titulo": "Dev: Opções › Configurações › Atividades.",
        "esperado": "Lista os agrupadores com seus tipos, mais \"Sem agrupamento\", com categoria, situação e quantos perfis veem e inserem cada tipo.",
        "tarefa": "VIS-01"
      },
      {
        "id": "p2",
        "titulo": "Buscar um tipo pelo nome.",
        "esperado": "A lista filtra os tipos e esconde os agrupadores sem resultado.",
        "tarefa": "VIS-01"
      },
      {
        "id": "p3",
        "titulo": "Botão + Novo agrupador: nome, ícone, cor #RRGGBB, marcar tipos e salvar.",
        "esperado": "Volta à lista com o agrupador novo e os tipos marcados dentro dele; cor inválida mostra aviso e não salva.",
        "tarefa": "VIS-01"
      },
      {
        "id": "p4",
        "titulo": "Editar agrupador: mudar o nome e desmarcar um tipo; salvar.",
        "esperado": "O tipo desmarcado vai para \"Sem agrupamento\". Se outra pessoa alterou o agrupador antes, a API recusa por conflito e o app mostra o erro.",
        "tarefa": "VIS-01"
      },
      {
        "id": "p5",
        "titulo": "Editar agrupador › Excluir agrupador › Confirmar exclusão.",
        "esperado": "O agrupador some e os tipos dele ficam em \"Sem agrupamento\".",
        "tarefa": "VIS-01"
      },
      {
        "id": "p6",
        "titulo": "Conta sem Atividades › Config. tipos de atividade: abrir Configurações.",
        "esperado": "O item Atividades não aparece.",
        "tarefa": "VIS-01"
      }
    ]
  }
);
(window.QA_TELAS = window.QA_TELAS || []).push(
  {
    "id": "app-config-jornadas",
    "titulo": "Configurações › Jornada",
    "caminho": "Opções › Configurações › Jornada",
    "etapa": 2,
    "tarefas": [
      "CAR-02"
    ],
    "situacao": "parcial",
    "objetivo": "Criar, editar e excluir jornadas de trabalho pelo app.",
    "contas": "Dev; conta sem Config. tipos de atividade",
    "area": "App (mobile)",
    "ambiente": "mobile",
    "limites": "Repita cada caso em Android e em iOS (Expo Go ou instalação interna) e anote na observação o aparelho, o sistema e o que falhou.",
    "casos": [
      {
        "id": "q1",
        "titulo": "Dev: Opções › Configurações › Jornada.",
        "esperado": "Lista as jornadas com horas por semana, dias com escala, perfis, exceções e o modo fora do horário; mostra quantos perfis ativos estão sem jornada.",
        "tarefa": "CAR-02"
      },
      {
        "id": "q2",
        "titulo": "+ Nova jornada: descrição, horários por dia (ex.: 08:00-12:00, 13:00-18:00), perfis, salvar.",
        "esperado": "Volta à lista com a jornada nova e o total semanal certo (almoço não conta).",
        "tarefa": "CAR-02"
      },
      {
        "id": "q3",
        "titulo": "Informar horário sobreposto ou fim antes do início num dia e salvar.",
        "esperado": "Mostra a mensagem do dia (nome do dia e o conflito) e não grava.",
        "tarefa": "CAR-02"
      },
      {
        "id": "q4",
        "titulo": "Editar jornada: adicionar exceção Sem expediente e outra Horário especial; salvar.",
        "esperado": "As exceções aparecem na lista com a data, o tipo e o motivo; data repetida é recusada.",
        "tarefa": "CAR-02"
      },
      {
        "id": "q5",
        "titulo": "Marcar um perfil que hoje está em outra jornada e salvar.",
        "esperado": "O perfil passa para esta jornada (aviso \"hoje em outra jornada\" antes de salvar).",
        "tarefa": "CAR-02"
      },
      {
        "id": "q6",
        "titulo": "Excluir jornada com perfis vinculados.",
        "esperado": "A API recusa e o app mostra o erro; sem perfis, exclui (ou inativa, se já teve perfis).",
        "tarefa": "CAR-02"
      },
      {
        "id": "q7",
        "titulo": "Conta sem Config. tipos de atividade: abrir Configurações.",
        "esperado": "O item Jornada não aparece.",
        "tarefa": "CAR-02"
      }
    ]
  }
);
(window.QA_TELAS = window.QA_TELAS || []).push(
  {
    "id": "app-config-chamados",
    "titulo": "Configurações › Chamados",
    "caminho": "Opções › Configurações › Chamados",
    "etapa": 3,
    "tarefas": [
      "CHA-01"
    ],
    "situacao": "parcial",
    "objetivo": "Consultar a configuração de Chamados pelo app.",
    "contas": "Dev; conta sem Chamados › Configuração",
    "area": "App (mobile)",
    "ambiente": "mobile",
    "limites": "Repita cada caso em Android e em iOS (Expo Go ou instalação interna) e anote na observação o aparelho, o sistema e o que falhou.",
    "casos": [
      {
        "id": "r1",
        "titulo": "Dev: Opções › Configurações › Chamados. Aba Categorias.",
        "esperado": "Mostra a árvore de departamentos e categorias; tocar numa categoria abre prazo, atendimento, briefing, perfis que criam e executam, classificações e perguntas.",
        "tarefa": "CHA-01"
      },
      {
        "id": "r2",
        "titulo": "Aba Atendimento.",
        "esperado": "Lista cada atendimento com fuso, regra de feriado e os horários de segunda a domingo.",
        "tarefa": "CHA-01"
      },
      {
        "id": "r3",
        "titulo": "Aba Geral.",
        "esperado": "Mostra os prazos de fechamento e reabertura e o bloqueio por avaliação pendente, iguais ao web.",
        "tarefa": "CHA-01"
      },
      {
        "id": "r4",
        "titulo": "Abas Classificação e Workspaces.",
        "esperado": "Classificações com opções e marcas (Status, Kanban, Obrigatória); workspaces com categorias e papéis por perfil.",
        "tarefa": "CHA-01"
      },
      {
        "id": "r5",
        "titulo": "Conta sem Chamados › Configuração: abrir Configurações.",
        "esperado": "O item Chamados não aparece.",
        "tarefa": "CHA-01"
      }
    ]
  }
);
(window.QA_TELAS = window.QA_TELAS || []).push(
  {
    "id": "app-config-checklists-grupos",
    "titulo": "Configurações › Checklists e Comunicados",
    "caminho": "Opções › Configurações › Checklists / Comunicados",
    "etapa": 2,
    "tarefas": [
      "VIS-03",
      "CONT-04"
    ],
    "situacao": "parcial",
    "objetivo": "Consultar modelos de checklist, editar dados, duplicar, ajustar a faixa de pontuação e gerir grupos de comunicados.",
    "contas": "Dev; conta sem as permissões",
    "area": "App (mobile)",
    "ambiente": "mobile",
    "limites": "Repita cada caso em Android e em iOS (Expo Go ou instalação interna) e anote na observação o aparelho, o sistema e o que falhou.",
    "casos": [
      {
        "id": "s1",
        "titulo": "Dev: Opções › Configurações › Checklists.",
        "esperado": "Lista os modelos com situação, versão vigente, respondidos e tipos de atividade.",
        "tarefa": "VIS-03"
      },
      {
        "id": "s2",
        "titulo": "Abrir um modelo.",
        "esperado": "Mostra situação, tipos, versões (a vigente marcada) e as perguntas da versão vigente com tipo, obrigatoriedade, peso e opções.",
        "tarefa": "VIS-03"
      },
      {
        "id": "s3",
        "titulo": "Conta com Cadastrar templates: Editar dados (nome e situação) e salvar; depois Duplicar modelo.",
        "esperado": "A alteração aparece; a cópia abre como modelo Em cadastro com as mesmas perguntas.",
        "tarefa": "VIS-03"
      },
      {
        "id": "s4",
        "titulo": "Faixa de pontuação: mudar um fim de faixa e salvar; depois digitar faixas fora de ordem ou sem terminar em 100.",
        "esperado": "Salva quando válida; caso contrário mostra a mensagem e não envia. Conta sem Configurar regras só consulta.",
        "tarefa": "VIS-03"
      },
      {
        "id": "s5",
        "titulo": "Opções › Configurações › Comunicados: + Novo grupo (código, nome, uma regra de perfil) e salvar.",
        "esperado": "O grupo aparece na lista com a contagem de regras; sem regras mostra \"Todos os leitores\".",
        "tarefa": "CONT-04"
      },
      {
        "id": "s6",
        "titulo": "Editar o grupo: trocar o nome, desativar, remover a regra.",
        "esperado": "Salvo; o grupo inativo some do feed e dos filtros de comunicados.",
        "tarefa": "CONT-04"
      },
      {
        "id": "s7",
        "titulo": "Conta sem Checklists e sem Comunicados › Configuração: abrir Configurações.",
        "esperado": "Os itens Checklists e Comunicados não aparecem.",
        "tarefa": "VIS-03"
      }
    ]
  }
);
(window.QA_TELAS = window.QA_TELAS || []).push(
  {
    "id": "app-config-report",
    "titulo": "Configurações › Report Semanal",
    "caminho": "Opções › Configurações › Report Semanal",
    "etapa": 2,
    "tarefas": [
      "USO-03"
    ],
    "situacao": "parcial",
    "objetivo": "Escolher os perfis que não aparecem no report semanal.",
    "contas": "Dev; conta com alcance só de equipe",
    "area": "App (mobile)",
    "ambiente": "mobile",
    "limites": "Repita cada caso em Android e em iOS (Expo Go ou instalação interna) e anote na observação o aparelho, o sistema e o que falhou.",
    "casos": [
      {
        "id": "t1",
        "titulo": "Conta com alcance da organização em Usuários › monitor: Opções › Configurações › Report Semanal.",
        "esperado": "Lista os perfis com a marcação de quem está fora do report.",
        "tarefa": "USO-03"
      },
      {
        "id": "t2",
        "titulo": "Marcar um perfil e Salvar; abrir Acessos › Report semanal.",
        "esperado": "O perfil some do report (e da taxa geral); desmarcar e salvar o traz de volta.",
        "tarefa": "USO-03"
      },
      {
        "id": "t3",
        "titulo": "Conta só com alcance de unidades (equipe): abrir a tela e salvar.",
        "esperado": "A API recusa por falta de alcance e o app mostra o erro; nada muda.",
        "tarefa": "USO-03"
      }
    ]
  }
);
(window.QA_TELAS = window.QA_TELAS || []).push(
  {
    "id": "app-config-usuarios",
    "titulo": "Configurações › Usuários",
    "caminho": "Opções › Configurações › Usuários",
    "etapa": 1,
    "tarefas": [
      "USR-01",
      "USR-02",
      "USR-03",
      "LOGIN-05"
    ],
    "situacao": "parcial",
    "objetivo": "Listar, ver, cadastrar e editar usuários e gerir o acesso da conta pelo app.",
    "contas": "Dev; conta sem Usuários › Inserir/Editar",
    "area": "App (mobile)",
    "ambiente": "mobile",
    "limites": "Repita cada caso em Android e em iOS (Expo Go ou instalação interna) e anote na observação o aparelho, o sistema e o que falhou. Convite e link de recuperação ficam no web.",
    "casos": [
      {
        "id": "u1",
        "titulo": "Dev: Opções › Configurações › Usuários.",
        "esperado": "Lista as contas ativas com cargo, perfis e responsável; alternar Ativos/Desativados/Todos, filtrar por perfil e buscar por nome, e-mail ou cargo.",
        "tarefa": "USR-01"
      },
      {
        "id": "u2",
        "titulo": "Abrir um usuário.",
        "esperado": "A ficha mostra situação, dados, acesso (login, último acesso, sessões), perfis, unidades, responsáveis e equipe, com vigência.",
        "tarefa": "USR-03"
      },
      {
        "id": "u3",
        "titulo": "+ Novo usuário: nome, e-mail, perfil, unidade e responsável; cadastrar.",
        "esperado": "Abre a ficha da conta nova sem login (o convite é gerado no web); e-mail repetido ou inválido mostra o erro.",
        "tarefa": "USR-02"
      },
      {
        "id": "u4",
        "titulo": "Editar usuário: trocar cargo e perfil, desativar; salvar.",
        "esperado": "As mudanças aparecem na ficha; desativar encerra as sessões da conta; edição concorrente mostra conflito.",
        "tarefa": "USR-02"
      },
      {
        "id": "u5",
        "titulo": "Ficha de conta com login ativo: Encerrar sessões e Revogar login (com confirmação).",
        "esperado": "Mostra quantas sessões foram encerradas; após revogar, a situação passa a \"Login revogado\".",
        "tarefa": "LOGIN-05"
      },
      {
        "id": "u6",
        "titulo": "Conta sem Usuários › Inserir/Editar: abrir a lista e uma ficha.",
        "esperado": "Não aparecem + Novo usuário, Editar usuário nem as ações de acesso; conta fora do alcance responde \"não encontrado\".",
        "tarefa": "USR-01"
      }
    ]
  }
);
(window.QA_TELAS = window.QA_TELAS || []).push(
  {
    "id": "app-pastas-conteudos",
    "titulo": "Pastas de conteúdos",
    "caminho": "Conteúdos › Nova pasta / Editar pasta",
    "etapa": 2,
    "tarefas": [
      "CONT-01"
    ],
    "situacao": "parcial",
    "objetivo": "Criar, mover, ordenar, inativar pastas e definir o acesso pelo app.",
    "contas": "Dev; conta só de leitura",
    "area": "App (mobile)",
    "ambiente": "mobile",
    "limites": "Repita cada caso em Android e em iOS (Expo Go ou instalação interna) e anote na observação o aparelho, o sistema e o que falhou.",
    "casos": [
      {
        "id": "v1",
        "titulo": "Conta com Wiki › Inserir/Editar: Conteúdos, na raiz ou dentro de uma pasta, Nova pasta aqui; informar nome e criar.",
        "esperado": "A pasta aparece na lista, dentro da pasta em que estava.",
        "tarefa": "CONT-01"
      },
      {
        "id": "v2",
        "titulo": "Editar pasta numa subpasta: trocar nome, ordem e a pasta de origem; salvar.",
        "esperado": "A pasta muda de nome e de lugar; mover para dentro de si mesma ou de uma subpasta é recusado.",
        "tarefa": "CONT-01"
      },
      {
        "id": "v3",
        "titulo": "Editar pasta: desligar Pasta ativa e salvar.",
        "esperado": "A pasta e tudo dentro dela somem para quem só lê; quem edita continua vendo (marcada Inativa).",
        "tarefa": "CONT-01"
      },
      {
        "id": "v4",
        "titulo": "Editar pasta › Acesso à pasta: adicionar uma regra Permitir de um perfil e salvar.",
        "esperado": "Só quem casa com a regra vê a pasta; \"Sem regras\" devolve a herança.",
        "tarefa": "CONT-01"
      },
      {
        "id": "v5",
        "titulo": "Conta só de leitura: abrir Conteúdos.",
        "esperado": "Não aparecem Nova pasta aqui nem Editar pasta.",
        "tarefa": "CONT-01"
      }
    ]
  }
);
(window.QA_TELAS = window.QA_TELAS || []).push(
  {
    "id": "app-cadastro-campanhas",
    "titulo": "Cadastro de campanhas",
    "caminho": "Atividades › Campanhas › Cadastro de campanhas",
    "etapa": 2,
    "tarefas": [
      "CAR-05"
    ],
    "situacao": "parcial",
    "objetivo": "Criar agrupadores, ciclos e campanhas e publicá-las pelo app.",
    "contas": "Dev; conta sem Campanhas › Cadastro",
    "area": "App (mobile)",
    "ambiente": "mobile",
    "limites": "Repita cada caso em Android e em iOS (Expo Go ou instalação interna) e anote na observação o aparelho, o sistema e o que falhou.",
    "casos": [
      {
        "id": "w1",
        "titulo": "Conta com Campanhas › Cadastro: Atividades › Campanhas › Cadastro de campanhas.",
        "esperado": "Lista agrupadores, ciclos e campanhas com situação (Em cadastro, Publicada, Ativa, Inativa); alternar Ativas/Inativas e buscar.",
        "tarefa": "CAR-05"
      },
      {
        "id": "w2",
        "titulo": "Novo agrupador (nome) e depois Novo ciclo (agrupador, nome e datas).",
        "esperado": "O agrupador nasce com o ciclo Geral; o ciclo aparece no agrupador; fim antes do início é recusado.",
        "tarefa": "CAR-05"
      },
      {
        "id": "w3",
        "titulo": "Nova campanha: nome, ciclo, tipo de atividade, datas e adicionar pessoas e unidades ao público; criar rascunho.",
        "esperado": "O rascunho aparece Em cadastro; pessoa e unidade repetidas no público são barradas.",
        "tarefa": "CAR-05"
      },
      {
        "id": "w4",
        "titulo": "Editar rascunho: trocar o nome e remover uma pessoa do público; salvar.",
        "esperado": "A alteração é salva; edição concorrente mostra conflito.",
        "tarefa": "CAR-05"
      },
      {
        "id": "w5",
        "titulo": "Publicar o rascunho e confirmar.",
        "esperado": "A campanha passa a Publicada e cada pessoa e unidade do público ganha uma tarefa pendente de agendamento (visível na ficha da campanha).",
        "tarefa": "CAR-05"
      },
      {
        "id": "w6",
        "titulo": "Inativar e Excluir uma campanha (com confirmação).",
        "esperado": "Inativar leva à aba Inativas; excluir remove a campanha e preserva as atividades geradas.",
        "tarefa": "CAR-05"
      },
      {
        "id": "w7",
        "titulo": "Conta sem Campanhas › Cadastro: abrir Campanhas.",
        "esperado": "O botão Cadastro de campanhas não aparece.",
        "tarefa": "CAR-05"
      }
    ]
  }
);
(window.QA_TELAS = window.QA_TELAS || []).push(
  {
    "id": "app-ti",
    "titulo": "T.I.",
    "caminho": "Menu › T.I.",
    "etapa": 3,
    "tarefas": [
      "CHA-05"
    ],
    "situacao": "parcial",
    "objetivo": "Abrir a área T.I. com Solicitações e Atendimento.",
    "contas": "Dev; conta só Solicita; conta sem Chamados",
    "area": "App (mobile)",
    "ambiente": "mobile",
    "limites": "Repita cada caso em Android e em iOS (Expo Go ou instalação interna) e anote na observação o aparelho, o sistema e o que falhou.",
    "casos": [
      {
        "id": "x1",
        "titulo": "Dev: Menu › T.I..",
        "esperado": "Mostra Solicitações e Atendimento (em vez de \"Área em preparação\").",
        "tarefa": "CHA-05"
      },
      {
        "id": "x2",
        "titulo": "Abrir Solicitações.",
        "esperado": "Lista os chamados do workspace de TI (visão Todos); abrir e acompanhar funciona como em Chamados.",
        "tarefa": "CHA-05"
      },
      {
        "id": "x3",
        "titulo": "Abrir Atendimento.",
        "esperado": "Abre o quadro de atendimento; conta sem papel Atende vê \"Sem bancada de atendimento\".",
        "tarefa": "CHA-05"
      },
      {
        "id": "x4",
        "titulo": "Conta sem Chamados: abrir T.I.",
        "esperado": "Mostra acesso restrito.",
        "tarefa": "CHA-05"
      }
    ]
  }
);
(window.QA_TELAS = window.QA_TELAS || []).push(
  {
    "id": "app-posicao-financeira",
    "titulo": "Posição Financeira",
    "caminho": "Associados › Posição financeira",
    "etapa": 2,
    "tarefas": [
      "FIN-04"
    ],
    "situacao": "parcial",
    "objetivo": "Ver vencidos e a vencer por associado e a adimplência.",
    "contas": "Dev; conta sem Visualizar Posição Financeira",
    "area": "App (mobile)",
    "ambiente": "mobile",
    "limites": "Repita cada caso em Android e em iOS (Expo Go ou instalação interna) e anote na observação o aparelho, o sistema e o que falhou.",
    "casos": [
      {
        "id": "y1",
        "titulo": "Dev: Associados › aba Posição financeira.",
        "esperado": "Mostra o resumo (vencido, a vencer, adimplência, data da carga) e a lista de associados com vencido, a vencer e o vencimento mais antigo.",
        "tarefa": "FIN-04"
      },
      {
        "id": "y2",
        "titulo": "Alternar Todos em aberto e Inadimplentes, filtrar por UF e buscar por nome ou CNPJ.",
        "esperado": "Resumo e lista mudam juntos; os totais do resumo batem com a soma da lista do mesmo filtro.",
        "tarefa": "FIN-04"
      },
      {
        "id": "y3",
        "titulo": "Tocar num associado.",
        "esperado": "Abre a ficha do associado; na aba Financeiro estão os títulos.",
        "tarefa": "FIN-04"
      },
      {
        "id": "y4",
        "titulo": "No Início, tocar no cartão de adimplência.",
        "esperado": "Abre Associados já na aba Posição financeira.",
        "tarefa": "FIN-04"
      },
      {
        "id": "y5",
        "titulo": "Conta sem Visualizar Posição Financeira: abrir Associados.",
        "esperado": "A aba Posição financeira não aparece e o CNPJ não é mostrado fora da unidade permitida.",
        "tarefa": "FIN-04"
      }
    ]
  }
);
(window.QA_TELAS = window.QA_TELAS || []).push(
  {
    "id": "app-atividades-rapidas",
    "titulo": "Atividades Rápidas",
    "caminho": "Atividades › Atividades rápidas",
    "etapa": 1,
    "tarefas": [
      "VIS-08"
    ],
    "situacao": "parcial",
    "objetivo": "Agendar pelo atalho de um tipo de atividade rápida, com associados autorizados ao tipo.",
    "contas": "Dev; conta sem tipo com Ação rápida",
    "area": "App (mobile)",
    "ambiente": "mobile",
    "limites": "Repita cada caso em Android e em iOS (Expo Go ou instalação interna) e anote na observação o aparelho, o sistema e o que falhou.",
    "casos": [
      {
        "id": "z1",
        "titulo": "Dev: Atividades › botão Atividades rápidas.",
        "esperado": "Lista os tipos ativos com Inserir, Ação rápida e alcance de Agendar do perfil. Conta sem esses tipos não vê o botão.",
        "tarefa": "VIS-08"
      },
      {
        "id": "z2",
        "titulo": "Abrir um tipo, buscar um associado (2 letras ou mais) e escolher.",
        "esperado": "A busca devolve só associados autorizados ao tipo; o responsável oferecido é a própria conta ou a equipe dela.",
        "tarefa": "VIS-08"
      },
      {
        "id": "z3",
        "titulo": "Preencher o título, deixar o início vazio e tocar em Agendar.",
        "esperado": "A atividade é criada com início agora e a ficha abre. Reenviar após perder a conexão não duplica.",
        "tarefa": "VIS-08"
      },
      {
        "id": "z4",
        "titulo": "Tipo que exige associado: tentar agendar sem escolher.",
        "esperado": "Aviso 'Este tipo exige um associado' e nada é gravado.",
        "tarefa": "VIS-08"
      }
    ]
  }
);
(window.QA_TELAS = window.QA_TELAS || []).push(
  {
    "id": "app-audiencia",
    "titulo": "Audiência",
    "caminho": "Conteúdos › Audiência",
    "etapa": 1,
    "tarefas": [
      "CONT-05"
    ],
    "situacao": "parcial",
    "objetivo": "Acompanhar acessos a conteúdos e comunicados, com Top 10, ranking e quem acessou cada item.",
    "contas": "Dev; conta sem Wiki › Monitorar",
    "area": "App (mobile)",
    "ambiente": "mobile",
    "limites": "Repita cada caso em Android e em iOS (Expo Go ou instalação interna) e anote na observação o aparelho, o sistema e o que falhou.",
    "casos": [
      {
        "id": "aa1",
        "titulo": "Dev: Conteúdos › botão Audiência.",
        "esperado": "Abre o painel com totais, Top 10, pastas e grupos e acessos por dia dos últimos 30 dias. Conta sem Wiki › Monitorar não vê o botão.",
        "tarefa": "CONT-05"
      },
      {
        "id": "aa2",
        "titulo": "Trocar o período (7, 30, 90 dias) e o tipo (Tudo, Conteúdos, Comunicados).",
        "esperado": "Totais, Top 10 e ranking mudam juntos e batem com o painel do web no mesmo período.",
        "tarefa": "CONT-05"
      },
      {
        "id": "aa3",
        "titulo": "Tocar num item do Top 10.",
        "esperado": "Lista quem acessou, com acessos e último acesso; no comunicado mostra também a ciência de cada pessoa.",
        "tarefa": "CONT-05"
      }
    ]
  }
);
(window.QA_TELAS = window.QA_TELAS || []).push(
  {
    "id": "app-listas-produtos",
    "titulo": "Listas de Produtos",
    "caminho": "Conteúdos › Listas de produtos",
    "etapa": 1,
    "tarefas": [
      "CONT-02"
    ],
    "situacao": "parcial",
    "objetivo": "Consultar as listas de produtos importadas e seus itens com preço.",
    "contas": "Dev; conta sem Wiki › Inserir/Editar",
    "area": "App (mobile)",
    "ambiente": "mobile",
    "limites": "Repita cada caso em Android e em iOS (Expo Go ou instalação interna) e anote na observação o aparelho, o sistema e o que falhou.",
    "casos": [
      {
        "id": "ab1",
        "titulo": "Dev: Conteúdos › botão Listas de produtos.",
        "esperado": "Lista as listas ativas com itens, itens sem preço e data de atualização. Conta sem Wiki › Inserir/Editar não vê o botão.",
        "tarefa": "CONT-02"
      },
      {
        "id": "ab2",
        "titulo": "Buscar por nome (sem acento) e alternar Mostrar inativas.",
        "esperado": "A lista filtra; as inativas aparecem só quando ligadas e vêm marcadas como Inativa.",
        "tarefa": "CONT-02"
      },
      {
        "id": "ab3",
        "titulo": "Abrir uma lista.",
        "esperado": "Mostra os itens na ordem da lista, com preço em reais ou 'sem preço'; lista inativa traz o aviso de versão anterior.",
        "tarefa": "CONT-02"
      }
    ]
  }
);
