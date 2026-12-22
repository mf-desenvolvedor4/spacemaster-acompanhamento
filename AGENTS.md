# Acompanhamento da SpaceMaster

Em toda alteração ou publicação, preserve o estado do checklist. O Roadmap e a Estrutura de banco são a ferramenta pessoal de organização do projeto.

- Preserve a chave local `spacemaster.acompanhamento.v1`, a compatibilidade com o JSON salvo e com os backups existentes. Mantenha a leitura das conclusões da versão anterior em `spacemaster.roadmap.concluidas.v2`.
- Preserve os identificadores já usados para etapas, tarefas, tabelas, consultas e pontos a validar. Novos itens recebem identificadores próprios. Mudanças de visual, texto ou posição mantêm os identificadores existentes.
- Preserve todas as situações e observações, inclusive o motivo guardado quando um item deixa de estar impedido. Teste com dados fictícios em um perfil ou ambiente isolado das marcações pessoais.
- Antes de publicar uma alteração que afete o checklist, verifique se a revisão lê um JSON da versão anterior e mantém os mesmos valores nas duas telas depois de recarregar. Se houver necessidade de alterar o formato ou os identificadores dos dados, combine a mudança com o usuário e preserve a carga existente por meio de uma migração compatível.
