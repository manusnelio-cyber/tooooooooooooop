# 🚀 Plano GTM 30 Dias: Aquisição de Nutricionistas & Liquidez do Marketplace (CalorIA)

Este plano operacional detalha a estratégia de **Go-To-Market (GTM) de 30 dias** desenvolvida para resolver o problema de oferta (*Cold Start*) do **CalorIA Marketplace**. O objetivo é atrair, converter e ativar **50 nutricionistas inovadores de alto desempenho** para o lote Beta Fundador (*Founding Members*).

---

## 🏆 KRs & Métricas de Sucesso (30 Dias)

| Métrica | Meta / KR | Descrição |
| :--- | :--- | :--- |
| **Outreach Volume** | 500 Leads | Nutricionistas qualificados contactados via LinkedIn / E-mail |
| **Landing Page Traffic** | 100 Visualizações | Visitas qualificadas na calculadora de renda de `nutris.caloria.app` |
| **Beta Signups** | 30 Cadastros | Cadastros iniciados no formulário de Onboarding |
| **Aprovados KYC** | 15 Nutris | Profissionais aprovados na verificação do CRN e documentação fiscal |
| **First Booking Active** | 10 Nutris | Profissionais que concluem pelo menos 1 consulta no mês 1 |
| **GMV Mês 1** | R$ 25.000,00 | Volume transacionado de consultas processadas no marketplace |
| **CAC Nutri** | < R$ 200,00 | Custo de Aquisição de Cliente (Nutricionista) |
| **Time to First Booking** | < 7 dias | Tempo entre a aprovação do KYC e o primeiro agendamento |

---

## 📅 Linha do Tempo de Execução (30 Dias)

### Semana 1 (Dias 1 - 7): Setup, Prospecção Ativa e CRM
*   **Ação 1:** Extração e Higienização da lista de **500 Nutricionistas-Alvo** no Sales Navigator (conforme filtro estabelecido no arquivo `/GTM_NUTRI_LIST_500.csv`).
*   **Ação 2:** Enriquecimento de e-mails corporativos (B2B) via Apollo.io e validação de e-mails para evitar bounce.
*   **Ação 3:** Início dos disparos do **Dia 1 (DM LinkedIn)** e **Dia 3 (Case Study de R$ 8.210)**.
*   **Ação 4:** Configuração da automação de agendamentos no CRM (ex: HubSpot ou Pipefy) para acompanhar o funil de aquisição.

### Semana 2 (Dias 8 - 15): Webinar de Atração e Fechamento Lote Beta
*   **Ação 1:** Disparos de convites para o Webinar Exclusivo: *"Como escalar consultório nutricional com IA"* (Dia 7).
*   **Ação 2:** Execução do Webinar (quinta-feira à noite) demonstrando ao vivo:
    1.  Como os pacientes utilizam o escaneamento de fotos de pratos por IA do CalorIA.
    2.  Como o prontuário automatizado do nutricionista economiza 50% do tempo de preparação de plano alimentar.
    3.  Apresentação do split promocional de 88/12 e do lote limitado de 50 vagas fundadoras.
*   **Ação 3:** Envio do follow-up com calculadora interativa em `nutris.caloria.app` (Dia 10) e fechamento agressivo com gatilhos de escassez (Dia 15).

### Semana 3 (Dias 16 - 22): Onboarding Técnico e KYC
*   **Ação 1:** Análise diária das submissões de KYC do NutriPortal (CRN-3/4/8, RG, CPF e CNAE 8650-0/01 para serviços de nutrição clínica).
*   **Ação 2:** Integração com a carteira Stripe / PIX para split financeiro automático de 12% de comissão.
*   **Ação 3:** Atribuição do **Featured Badge de Founding Nutritionist** no diretório público do CalorIA para os 15 primeiros cadastros aprovados.

### Semana 4 (Dias 23 - 30): Ativação, Primeira Consulta e Geração de Demanda (GMV)
*   **Ação 1:** Realização de Onboarding Calls individuais de 15 minutos via videoconferência integrada do CalorIA para sanar dúvidas de usabilidade.
*   **Ação 2:** Disparo de notificações push segmentadas dentro do aplicativo para a base de mais de 10.000 usuários ativos recomendando os novos nutricionistas fundadores credenciados.
*   **Ação 3:** Liquidação das primeiras consultas e validação do fluxo do split de pagamentos (processamento e repasse quinzenal).

---

## 🩺 Estrutura do Nutri Success Team

Para garantir uma taxa de retenção estelar e ativar rapidamente os profissionais credenciados, estruturamos a contratação do **Nutri Success Manager (NSM)**:

1.  **Perfil Requerido:** Ex-nutricionista clínico com viés de operações ou profissional de Customer Success de empresas de SaaS de saúde.
2.  **Responsabilidades Chave:**
    *   **Onboarding Call (15 min):** Ligação rápida para alinhar as configurações de preço da sessão, sincronia de agenda e setup do prontuário eletrônico.
    *   **Check-in Semanal (Primeiros 30 dias):** Garantir que o nutricionista esteja respondendo aos agendamentos de forma rápida e registrando as prescrições de planos alimentares.
    *   **Venda Cruzada (Cross-Sell):** Identificar profissionais elegíveis para upgrade de features premium de IA avançada (gerador de cardápios otimizado por LLM e relatórios detalhados de exames clínicos).

---

## 📊 Painel Kanban de Metas e Recursos (KRs)

```
+--------------------------------------------------------------------------------------------------------------------------+
|                                                  📋 KANBAN DE GTM (30 DIAS)                                              |
+------------------------------------+------------------------------------+------------------------------------------------+
|          📅 BACKLOG / PLANEJADO    |          ⚡ EM ANDAMENTO           |                ✅ CONCLUÍDO / ENTREGUE         |
+------------------------------------+------------------------------------+------------------------------------------------+
| * Contratar 1 Nutri Success        | * Disparar DMs LinkedIn Sequência  | * Definição da Estratégia de GTM 30 Dias       |
|   Manager (Dia 20)                 |   (Meta: 500 Leads qualificadas)   |                                                |
|                                    |                                    | * Criação da Lista de Prospecção Semente       |
| * Disparar Notificação Push para   | * Configurar Automação do Funil    |   (50 Perfis do Sales Navigator qualificados)  |
|   usuários ativos (Dia 25)         |   no CRM de Vendas                 |   -> Arquivo: `GTM_NUTRI_LIST_500.csv`         |
|                                    |                                    |                                                |
| * Auditar e liberar os primeiros   | * Promover tráfego orgânico/pago   | * Geração de todos os 5 Templates de Outreach  |
|   15 KYC aprovados de CRN          |   para: `nutris.caloria.app`       |   -> Arquivo: `GTM_OUTREACH_TEMPLATES.md`       |
|                                    |                                    |                                                |
| * Validar repasses quinzenais PIX  | * Preparar infraestrutura de vídeo | * Desenvolvimento do Código React da           |
|   no primeiro lote de consultas    |   e slides para o Webinar do Dia 7 |   Landing Page Interativa com Calculadora      |
|                                    |                                    |   -> Componente: `NutriLandingPage.tsx`        |
+------------------------------------+------------------------------------+------------------------------------------------+
```

---

## 🛡️ Tratamento de Objeções Legais & Regulatórias (Cheat Sheet para Vendedores)

| Objeção do Nutricionista | Resposta do Vendedor CalorIA / Script de Conversão |
| :--- | :--- |
| **"O CFN permite consultas online?"** | *"Sim! Conforme a Resolução CFN nº 646/2020, o atendimento de telessaúde é totalmente regulamentado, desde que o profissional esteja devidamente inscrito em seu respectivo conselho regional e utilize plataformas que garantam sigilo de dados."* |
| **"E se o paciente cancelar de última hora?"** | *"Temos uma política rígida de cancelamento: se o paciente cancelar com menos de 24h de antecedência, cobramos o valor integral da consulta e fazemos o repasse do seu split normalmente para proteger a sua agenda."* |
| **"Vou ter que pagar mensalidade pelo prontuário de IA?"** | *"Não! Como membro fundador do lote Beta, você tem acesso vitalício sem custo ao prontuário integrado e videochamada criptografada. Nosso único ganho é o take-rate de 12% sobre as consultas efetivamente realizadas."* |
| **"Como emito nota fiscal desse repasse?"** | *"Você emite uma única nota fiscal de serviços de telessaúde para a conta do paciente ou para a CalorIA consolidada. Nosso sistema envia um relatório detalhado quinzenal contendo todas as transações para facilitar seu trabalho contábil."* |
