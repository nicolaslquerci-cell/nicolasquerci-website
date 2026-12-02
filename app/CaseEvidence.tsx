import type { Locale } from "./i18n";
import "./caseEvidence.css";

type CaseId = "soma" | "revizo" | "ventrix" | "cargo";
type Evidence = {
  label: string;
  title: string;
  intro: string;
  decisionsLabel: string;
  decisions: [string, string][];
  planLabel: string;
  participants: string;
  tasks: string[];
  observe: string;
  change: string;
  status: string;
};

const evidence: Record<CaseId, Record<Locale, Evidence>> = {
  soma: {
    pt: {
      label: "DECISÕES / PLANO DE VALIDAÇÃO",
      title: "A divisão só é simples quando os dois a entendem.",
      intro: "O protótipo traduz necessidades do casal em escolhas de interface. O roteiro abaixo documenta como eu testaria essas escolhas; ainda não representa um teste realizado nem resultados medidos.",
      decisionsLabel: "Decisões do protótipo",
      decisions: [
        ["Acordo antes da cobrança", "Mostrar a proporção de cada pessoa antes de confirmar uma despesa evita que a regra fique escondida no saldo final."],
        ["Registro com confirmação", "O assistente sugere categoria e divisão, mas a pessoa confirma o lançamento antes de ele aparecer para o casal."],
        ["Panorama compartilhado", "Saldo, gastos do mês e participação individual aparecem juntos para apoiar uma conversa com o mesmo contexto."],
      ],
      planLabel: "Roteiro de teste proposto",
      participants: "Convidar casais que dividem despesas, incluindo quem usa planilha e quem usa apenas mensagens. Observar cada pessoa separadamente e depois a decisão em conjunto.",
      tasks: ["Registrar uma compra e explicar quanto cada pessoa pagará.", "Alterar a proporção da divisão antes de confirmar.", "Encontrar o gasto total do mês e identificar uma despesa recente."],
      observe: "Registrar interpretações da divisão, erros, pontos de hesitação e confiança declarada antes da confirmação. Anotar o caminho seguido, sem conduzir a resposta.",
      change: "Se a proporção for interpretada de maneiras diferentes, aproximar valor e regra de divisão da ação de confirmar; repetir a tarefa com a versão ajustada.",
      status: "Teste planejado · sem participantes ou resultados atribuídos",
    },
    en: {
      label: "DECISIONS / VALIDATION PLAN",
      title: "A split is simple only when both people understand it.",
      intro: "The prototype turns couples' needs into interface choices. The plan below explains how I would test them; it does not claim a completed study or measured results.",
      decisionsLabel: "Prototype decisions",
      decisions: [
        ["Agreement before charging", "Show each person's share before confirming an expense so the rule is not hidden in the final balance."],
        ["Logging with confirmation", "The assistant suggests a category and split, but the person confirms the entry before it is shared."],
        ["Shared overview", "Balance, monthly spending and individual shares appear together to give both people the same context."],
      ],
      planLabel: "Proposed test script",
      participants: "Recruit couples who split expenses, including spreadsheet and messaging users. Observe each person separately, then their shared decision.",
      tasks: ["Log a purchase and explain what each person will pay.", "Change the split before confirming.", "Find total monthly spending and a recent expense."],
      observe: "Record interpretations of the split, errors, hesitation and stated confidence before confirmation. Observe the path without leading participants.",
      change: "If people interpret the split differently, move the amount and rule closer to confirmation, then repeat the task with the revised version.",
      status: "Planned test · no participants or results claimed",
    },
    es: {
      label: "DECISIONES / PLAN DE VALIDACIÓN",
      title: "Dividir es fácil solo si ambas personas lo entienden.",
      intro: "El prototipo transforma necesidades de la pareja en decisiones de interfaz. Este plan explica cómo las probaría; no representa una prueba realizada ni resultados medidos.",
      decisionsLabel: "Decisiones del prototipo",
      decisions: [
        ["Acuerdo antes del cobro", "Mostrar la parte de cada persona antes de confirmar evita ocultar la regla en el saldo final."],
        ["Registro con confirmación", "El asistente sugiere categoría y división, pero la persona confirma antes de compartir el gasto."],
        ["Panorama compartido", "Saldo, gastos del mes y participación individual aparecen juntos para dar el mismo contexto a ambos."],
      ],
      planLabel: "Guion de prueba propuesto",
      participants: "Invitar a parejas que comparten gastos, con o sin hojas de cálculo. Observar primero a cada persona y luego la decisión conjunta.",
      tasks: ["Registrar una compra y explicar cuánto pagará cada persona.", "Cambiar la proporción antes de confirmar.", "Encontrar el gasto mensual y una compra reciente."],
      observe: "Registrar interpretaciones, errores, dudas y confianza declarada antes de confirmar, sin dirigir la respuesta.",
      change: "Si la proporción se interpreta de formas distintas, acercar importe y regla a la confirmación y repetir la tarea.",
      status: "Prueba planificada · sin participantes ni resultados atribuidos",
    },
    zh: {
      label: "设计决策 / 验证计划",
      title: "只有双方都看懂，分摊才算简单。",
      intro: "原型将伴侣的需求转化为界面决策。以下是拟开展的测试方案，并非已完成的测试或已测得的结果。",
      decisionsLabel: "原型中的决策",
      decisions: [
        ["先达成约定，再确认支出", "确认前展示每个人的分摊比例，避免规则只隐藏在最终余额中。"],
        ["记录前再次确认", "助手可以建议分类和分摊方式，但需要用户确认后才与伴侣共享。"],
        ["共同查看全局", "余额、月度支出和个人占比放在一起，让双方基于同一信息交流。"],
      ],
      planLabel: "拟定测试任务",
      participants: "邀请共同承担开支的伴侣，包括使用表格或消息记账的人。先分别观察，再观察共同决策。",
      tasks: ["记录一笔消费并说明双方各付多少。", "确认前调整分摊比例。", "找到本月总支出和最近一笔消费。"],
      observe: "记录对分摊规则的理解、错误、犹豫以及确认前的自述信心；不引导答案。",
      change: "若两人对比例理解不同，将金额和规则移近确认操作，再用调整后的版本重复任务。",
      status: "计划中的测试 · 不声称已有参与者或结果",
    },
  },
  revizo: {
    pt: {
      label: "DECISÕES / PLANO DE VALIDAÇÃO",
      title: "Aprovar exige saber qual versão está em jogo.",
      intro: "O fluxo conecta comentário, alteração e aceite. Este roteiro explicita como verificar a compreensão do protótipo com os três papéis do projeto; não há teste concluído ou redução de retrabalho medida.",
      decisionsLabel: "Decisões do protótipo",
      decisions: [
        ["Comentário no render", "O marcador mantém a observação no ponto exato da imagem e conserva a conversa quando chega uma nova versão."],
        ["Versões comparáveis", "A comparação mostra o que mudou e a qual solicitação cada ajuste responde, evitando aprovar pelo nome do arquivo."],
        ["Aceite explícito", "A confirmação apresenta versão, pendências e responsável, deixando claro o que foi aprovado."],
      ],
      planLabel: "Roteiro de teste proposto",
      participants: "Convidar artista 3D, arquiteto ou gestor e cliente aprovador. Usar o mesmo render em duas versões para observar a passagem de informação entre papéis.",
      tasks: ["Marcar um ajuste em um ponto específico do render.", "Encontrar a versão mais recente e conferir se o ajuste foi aplicado.", "Aprovar a versão correta ou apontar o que ainda impede o aceite."],
      observe: "Registrar versão escolhida, comentários perdidos, dúvidas sobre pendências e explicação espontânea do estado final.",
      change: "Se alguém aprovar a versão errada, reforçar identificação e comparação no momento do aceite; retestar antes de reduzir etapas.",
      status: "Teste planejado · sem participantes ou resultados atribuídos",
    },
    en: {
      label: "DECISIONS / VALIDATION PLAN",
      title: "Approval starts with knowing which version is under review.",
      intro: "The flow connects comments, changes and sign-off. This script shows how to evaluate the prototype with all three roles; no completed test or measured reduction in rework is claimed.",
      decisionsLabel: "Prototype decisions",
      decisions: [
        ["Comments on the render", "Markers keep feedback attached to the exact place and preserve the conversation across versions."],
        ["Comparable versions", "Comparison shows what changed and which request each change addresses, instead of relying on file names."],
        ["Explicit sign-off", "Confirmation shows the version, open items and approver so the accepted work is clear."],
      ],
      planLabel: "Proposed test script",
      participants: "Recruit a 3D artist, an architect or manager, and a client approver. Use the same render in two versions to observe how information passes between roles.",
      tasks: ["Mark a change at a specific point on the render.", "Find the latest version and check whether the change was made.", "Approve the right version or identify what still blocks sign-off."],
      observe: "Record the version selected, lost comments, uncertainty about open items and each person's spontaneous explanation of the final state.",
      change: "If someone approves the wrong version, strengthen version identification and comparison at sign-off, then retest before removing steps.",
      status: "Planned test · no participants or results claimed",
    },
    es: {
      label: "DECISIONES / PLAN DE VALIDACIÓN",
      title: "Aprobar exige saber qué versión se está revisando.",
      intro: "El flujo conecta comentarios, cambios y aprobación. Este guion muestra cómo evaluaría el prototipo con los tres roles; no afirma pruebas realizadas ni reducción medida del retrabajo.",
      decisionsLabel: "Decisiones del prototipo",
      decisions: [
        ["Comentario sobre el render", "El marcador mantiene la observación en el punto exacto y conserva la conversación entre versiones."],
        ["Versiones comparables", "La comparación muestra qué cambió y a qué pedido responde, sin depender del nombre del archivo."],
        ["Aprobación explícita", "La confirmación muestra versión, pendientes y responsable para aclarar qué se aprobó."],
      ],
      planLabel: "Guion de prueba propuesto",
      participants: "Invitar a un artista 3D, un arquitecto o gestor y un cliente aprobador. Usar un mismo render en dos versiones para observar el paso de información.",
      tasks: ["Marcar un cambio en un punto preciso del render.", "Encontrar la última versión y verificar el cambio.", "Aprobar la versión correcta o indicar qué impide la aprobación."],
      observe: "Registrar la versión elegida, comentarios perdidos, dudas sobre pendientes y la explicación espontánea del estado final.",
      change: "Si alguien aprueba la versión equivocada, reforzar identificación y comparación en el momento de aprobar y repetir la prueba.",
      status: "Prueba planificada · sin participantes ni resultados atribuidos",
    },
    zh: {
      label: "设计决策 / 验证计划",
      title: "审批之前，必须知道当前是哪一版。",
      intro: "流程连接评论、修改与确认。以下方案说明如何与三个角色验证原型；不声称已完成测试或已测得返工减少。",
      decisionsLabel: "原型中的决策",
      decisions: [
        ["在效果图上评论", "标记将意见固定在图像的准确位置，并在新版本中保留讨论上下文。"],
        ["可比较的版本", "对比视图展示修改内容及其对应的请求，而不依赖文件名判断。"],
        ["明确的审批", "确认时展示版本、待办事项和审批人，明确最终认可的内容。"],
      ],
      planLabel: "拟定测试任务",
      participants: "邀请 3D 艺术家、建筑师或项目经理，以及客户审批人。用同一效果图的两个版本观察信息传递。",
      tasks: ["在效果图的具体位置标注修改。", "找到最新版本并核对修改。", "批准正确版本或指出尚未满足的条件。"],
      observe: "记录所选版本、遗漏评论、对待办事项的疑问，以及参与者对最终状态的自然解释。",
      change: "如果有人批准错误版本，就在审批环节强化版本识别与对比，再测试调整后的流程。",
      status: "计划中的测试 · 不声称已有参与者或结果",
    },
  },
  ventrix: {
    pt: {
      label: "HIPÓTESES / PLANO DE VALIDAÇÃO",
      title: "A revisão do risco precisa mudar a decisão informada.",
      intro: "As perguntas de pesquisa ainda são hipóteses. O plano transforma a intenção de clareza em tarefas observáveis antes de qualquer alegação de eficácia.",
      decisionsLabel: "Decisões do protótipo",
      decisions: [
        ["Risco junto da ação", "Exposição máxima e possibilidade de perda aparecem no mesmo campo visual da confirmação."],
        ["Configuração em sequência", "Ativo, valor, prazo e direção são revisados antes do envio, sem esconder premissas em uma tela anterior."],
      ],
      planLabel: "Teste de compreensão proposto",
      participants: "Convidar pessoas com diferentes níveis de familiaridade com investimentos; apresentar cenários sem sugerir qual operação escolher.",
      tasks: ["Localizar o valor máximo que pode ser perdido.", "Explicar, com as próprias palavras, prazo e condição da operação.", "Revisar uma operação e decidir se a confirmaria."],
      observe: "Registrar respostas corretas, interpretações equivocadas e pontos em que a interface induz confiança excessiva. A decisão de operar não é tratada como sucesso do teste.",
      change: "Se o risco não for compreendido antes de confirmar, reescrever o resumo e alterar sua hierarquia; testar novamente a compreensão.",
      status: "Pesquisa e teste planejados · sem dados de usuários atribuídos",
    },
    en: {
      label: "HYPOTHESES / VALIDATION PLAN",
      title: "Risk review must support an informed decision.",
      intro: "The research questions remain hypotheses. This plan turns the goal of clarity into observable tasks before any claim of effectiveness.",
      decisionsLabel: "Prototype decisions",
      decisions: [
        ["Risk near the action", "Maximum exposure and possibility of loss appear alongside confirmation."],
        ["Sequential setup", "Asset, amount, duration and direction are reviewed before submission, without hiding assumptions on a previous screen."],
      ],
      planLabel: "Proposed comprehension test",
      participants: "Recruit people with varied investing experience; present scenarios without suggesting which trade to choose.",
      tasks: ["Locate the maximum possible loss.", "Explain the duration and conditions in their own words.", "Review a trade and decide whether they would confirm it."],
      observe: "Record correct answers, misconceptions and places where the interface encourages excessive confidence. Placing a trade is not the test's success criterion.",
      change: "If risk is not understood before confirmation, rewrite and reposition the summary, then test comprehension again.",
      status: "Research and test planned · no user data claimed",
    },
    es: {
      label: "HIPÓTESIS / PLAN DE VALIDACIÓN",
      title: "Revisar el riesgo debe permitir decidir con información.",
      intro: "Las preguntas de investigación siguen siendo hipótesis. Este plan convierte la claridad en tareas observables antes de afirmar eficacia.",
      decisionsLabel: "Decisiones del prototipo",
      decisions: [
        ["Riesgo junto a la acción", "La exposición máxima y la posibilidad de pérdida aparecen cerca de la confirmación."],
        ["Configuración secuencial", "Activo, importe, plazo y dirección se revisan antes de enviar la operación."],
      ],
      planLabel: "Prueba de comprensión propuesta",
      participants: "Invitar a personas con distintos niveles de experiencia financiera, sin sugerir qué operación elegir.",
      tasks: ["Encontrar la pérdida máxima posible.", "Explicar plazo y condiciones con sus propias palabras.", "Revisar una operación y decidir si la confirmarían."],
      observe: "Registrar respuestas correctas, malentendidos y señales de confianza excesiva. Operar no es el criterio de éxito.",
      change: "Si no comprenden el riesgo, reescribir y reorganizar el resumen y volver a probarlo.",
      status: "Investigación y prueba planificadas · sin datos atribuidos",
    },
    zh: {
      label: "假设 / 验证计划",
      title: "风险复核应帮助用户作出知情决定。",
      intro: "研究问题目前仍是假设。此计划将“清晰”转化为可观察的任务，而不提前声称有效。",
      decisionsLabel: "原型中的决策",
      decisions: [
        ["风险紧邻操作", "最大损失和亏损可能性与确认操作同时呈现。"],
        ["分步设置", "提交前依次复核资产、金额、期限和方向，不把重要前提藏在前一屏。"],
      ],
      planLabel: "拟定理解度测试",
      participants: "邀请具有不同投资经验的人，在不暗示操作选择的情况下给出情境任务。",
      tasks: ["找出可能损失的最大金额。", "用自己的话解释期限和条件。", "复核一笔操作并决定是否确认。"],
      observe: "记录正确理解、误解及界面造成过度自信的位置。完成交易不是测试成功标准。",
      change: "若确认前无法理解风险，重写并调整摘要层级，再次测试理解情况。",
      status: "研究和测试均为计划 · 不声称已有用户数据",
    },
  },
  cargo: {
    pt: {
      label: "GAME UI / PLANO DE PLAYTEST",
      title: "A HUD precisa funcionar quando o jogo acelera.",
      intro: "A leitura em um segundo é uma intenção de design, não uma medida já comprovada. Um playtest comparando cenários claros e escuros ajudaria a validar essa hierarquia.",
      decisionsLabel: "Decisões de interface",
      decisions: [
        ["Objetivo e tempo persistentes", "Agenda e cronômetro permanecem visíveis durante o deslocamento para reduzir consultas ao menu."],
        ["Estado por mais de uma pista", "Cor, avatar, texto e preenchimento identificam equipe e progresso sem depender apenas da cor."],
      ],
      planLabel: "Playtest proposto",
      participants: "Formar grupos de novos jogadores e observar uma partida cooperativa sem explicar previamente a HUD.",
      tasks: ["Identificar o próximo item a entregar durante a ação.", "Encontrar o tempo restante e o estado de outro jogador.", "Executar as ações de interagir, soltar e arremessar usando as dicas da tela."],
      observe: "Registrar pausas, consultas, erros de comando e pedidos de ajuda; comparar legibilidade em ambientes claros e escuros.",
      change: "Se as dicas exigirem parar a partida, reduzir texto e aproximá-las da ação. Se a equipe se confundir, reforçar identificadores além da cor e repetir o playtest.",
      status: "Playtest planejado · sem desempenho medido atribuído",
    },
    en: {
      label: "GAME UI / PLAYTEST PLAN",
      title: "The HUD must work when the game speeds up.",
      intro: "One-second readability is a design goal, not a measured result. A playtest across bright and dark maps would test the hierarchy.",
      decisionsLabel: "Interface decisions",
      decisions: [
        ["Persistent goal and time", "The mission and timer remain visible while moving so players need not open a menu."],
        ["More than one status cue", "Color, avatar, text and fill distinguish team members and progress without relying on color alone."],
      ],
      planLabel: "Proposed playtest",
      participants: "Bring together new players and observe a co-op match without explaining the HUD first.",
      tasks: ["Identify the next item to deliver during play.", "Find remaining time and another player's status.", "Interact, drop and throw using on-screen hints."],
      observe: "Record pauses, menu checks, command errors and requests for help; compare readability on bright and dark maps.",
      change: "If hints force a pause, shorten them and move them closer to the action. If teammates are confused, reinforce identifiers beyond color and retest.",
      status: "Planned playtest · no measured performance claimed",
    },
    es: {
      label: "GAME UI / PLAN DE PLAYTEST",
      title: "La HUD debe funcionar cuando el juego acelera.",
      intro: "La lectura en un segundo es una intención de diseño, no un resultado medido. Un playtest en mapas claros y oscuros permitiría comprobarla.",
      decisionsLabel: "Decisiones de interfaz",
      decisions: [
        ["Objetivo y tiempo visibles", "Misión y reloj permanecen visibles al moverse para evitar consultas al menú."],
        ["Estado con varias señales", "Color, avatar, texto y relleno distinguen equipo y progreso sin depender solo del color."],
      ],
      planLabel: "Playtest propuesto",
      participants: "Reunir jugadores nuevos y observar una partida cooperativa sin explicar previamente la HUD.",
      tasks: ["Identificar el próximo objeto durante la partida.", "Encontrar el tiempo restante y el estado de un compañero.", "Interactuar, soltar y lanzar usando las pistas de pantalla."],
      observe: "Registrar pausas, consultas, errores y solicitudes de ayuda; comparar mapas claros y oscuros.",
      change: "Si las pistas obligan a detenerse, acortarlas y acercarlas a la acción. Si se confunde el equipo, reforzar identificadores además del color.",
      status: "Playtest planificado · sin rendimiento medido atribuido",
    },
    zh: {
      label: "游戏界面 / 试玩测试计划",
      title: "节奏加快时，HUD 仍须清晰可用。",
      intro: "“一秒读懂”是设计目标，而非已测得的结果。可在明暗不同的地图中通过试玩检验信息层级。",
      decisionsLabel: "界面中的决策",
      decisions: [
        ["目标与时间持续可见", "移动时也能看到任务和计时器，减少打开菜单的需要。"],
        ["多种状态提示", "颜色、头像、文字和填充共同区分队友与进度，不只依赖颜色。"],
      ],
      planLabel: "拟定试玩任务",
      participants: "邀请新玩家组成合作队伍，事先不解释 HUD，直接观察对局。",
      tasks: ["在行动中找出下一个搬运目标。", "找到剩余时间和另一位玩家的状态。", "利用屏幕提示完成互动、放下和投掷。"],
      observe: "记录停顿、菜单查看、操作错误和求助；比较明暗场景中的可读性。",
      change: "若提示迫使玩家暂停，就缩短文字并靠近动作；若队友难以区分，就增强颜色以外的标识并重新测试。",
      status: "计划中的试玩测试 · 不声称已测得表现",
    },
  },
};

export function CaseEvidence({ caseId, locale }: { caseId: CaseId; locale: Locale }) {
  const data = evidence[caseId][locale];
  return (
    <section className={`case-evidence case-evidence--${caseId}`} aria-labelledby={`${caseId}-evidence-title`}>
      <div className="case-evidence__wrap">
        <div className="case-evidence__intro">
          <span className="case-evidence__eyebrow">{data.label}</span>
          <h2 id={`${caseId}-evidence-title`}>{data.title}</h2>
          <p>{data.intro}</p>
        </div>
        <div className="case-evidence__columns">
          <div className="case-evidence__decisions">
            <h3>{data.decisionsLabel}</h3>
            <ol>{data.decisions.map(([title, body], index) => <li key={title}><span>{String(index + 1).padStart(2, "0")}</span><div><strong>{title}</strong><p>{body}</p></div></li>)}</ol>
          </div>
          <div className="case-evidence__plan">
            <div className="case-evidence__plan-head"><h3>{data.planLabel}</h3><span>{data.status}</span></div>
            <p>{data.participants}</p>
            <ol>{data.tasks.map((task) => <li key={task}>{task}</li>)}</ol>
            <div className="case-evidence__note"><strong>{locale === "pt" ? "O que observar" : locale === "es" ? "Qué observar" : locale === "zh" ? "观察重点" : "What to observe"}</strong><p>{data.observe}</p></div>
            <div className="case-evidence__note"><strong>{locale === "pt" ? "O que mudaria" : locale === "es" ? "Qué cambiaría" : locale === "zh" ? "如何调整" : "What would change"}</strong><p>{data.change}</p></div>
          </div>
        </div>
      </div>
    </section>
  );
}
