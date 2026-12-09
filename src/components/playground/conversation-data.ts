type Base = {
  id: string
  /** Avatar offset from the left edge of the conversation, as in the design. */
  x: number
  /** Vertical padding of the row. */
  pad?: string
  /** Chevron icon; rows without one cannot be collapsed. */
  chevron?: "chevron-expand" | "collapse-down"
  children?: Step[]
}

export type Step = Base &
  (
    | { kind: "code"; phase: "Run" | "Result"; fn: string }
    | { kind: "group"; icon: "flow-parallel" | "agent"; title: string; link?: boolean; menu?: boolean }
    | {
        kind: "message"
        icon: "synthetic-user" | "agent" | "output-node"
        text: string
        answer?: boolean
        tip?: boolean
        inlineTime?: boolean
      }
  )

function codeRun(id: string, x: number): Step {
  return {
    id,
    x,
    pad: "pb-2",
    chevron: "chevron-expand",
    kind: "code",
    phase: "Run",
    fn: "save_city_list",
    children: [
      { id: `${id}-result`, x: x + 66, pad: "py-2", kind: "code", phase: "Result", fn: "save_city_list" },
    ],
  }
}

function resolveCity(id: string, city: string, cityId: number, extra: Step[] = []): Step {
  return {
    id,
    x: 170,
    pad: "py-2",
    chevron: "chevron-expand",
    kind: "group",
    icon: "agent",
    title: "Resolve City",
    link: true,
    menu: true,
    children: [
      { id: `${id}-in`, x: 228, kind: "message", icon: "synthetic-user", text: city, tip: true, inlineTime: true },
      { id: `${id}-out`, x: 228, pad: "py-2", kind: "message", icon: "agent", text: `{“city_id”: ${cityId}}` },
      ...extra,
    ],
  }
}

export const steps: Step[][] = [
  [codeRun("save", 36)],
  [
    {
      id: "parallel",
      x: 32,
      pad: "pb-2",
      chevron: "chevron-expand",
      kind: "group",
      icon: "flow-parallel",
      title: "My Parallel Tasks 1",
      link: true,
      children: [
        {
          id: "task1",
          x: 108,
          pad: "py-2",
          chevron: "chevron-expand",
          kind: "group",
          icon: "flow-parallel",
          title: "Task 1",
          children: [
            codeRun("task1-save", 174),
            resolveCity("task1-city", "London", 15, [
              {
                id: "london",
                x: 228,
                pad: "py-2",
                kind: "message",
                icon: "output-node",
                text: "There will be 20 degrees tomorrow in London",
                answer: true,
              },
            ]),
          ],
        },
        {
          id: "task2",
          x: 108,
          pad: "py-2",
          chevron: "collapse-down",
          kind: "group",
          icon: "flow-parallel",
          title: "Task 2",
          children: [
            codeRun("task2-save", 174),
            resolveCity("task2-city", "Paris", 19),
            {
              id: "paris",
              x: 170,
              pad: "py-2",
              kind: "message",
              icon: "output-node",
              text: "There will be 18 degrees tomorrow in Paris",
              answer: true,
            },
          ],
        },
      ],
    },
  ],
  [
    {
      id: "agent",
      x: 32,
      pad: "pb-2",
      chevron: "collapse-down",
      kind: "group",
      icon: "agent",
      title: "agent_name",
      link: true,
      menu: true,
      children: [
        {
          id: "agent-in",
          x: 98,
          pad: "py-2",
          chevron: "collapse-down",
          kind: "message",
          icon: "synthetic-user",
          text: "Show me weather forecast for all european capitals for tomorrow",
          tip: true,
        },
        { id: "agent-out", x: 102, pad: "py-2", kind: "message", icon: "agent", text: "[“London”, “Paris”]", tip: true },
      ],
    },
  ],
]

export const finalAnswer: Step = {
  id: "final",
  x: 32,
  pad: "py-2",
  kind: "message",
  icon: "agent",
  text: "There will be 18 degrees tomorrow in Paris and 20 degrees in London.",
  answer: true,
}
