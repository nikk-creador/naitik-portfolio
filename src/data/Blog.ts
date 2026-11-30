import type { BlogPost } from "../types/Content";

export const TECHNICAL_POSTS: BlogPost[] = [
  {
    title: "State management made simple with Zustand",
    slug: "react-native-state-management-zustand",
    desc: "A lightweight pattern for React Native state using slices, selectors, and persist without Redux overhead.",
    body: [
      "Why: predictable state without Redux ceremony; selectors keep renders cheap.",
      "How: compose slices, add devtools/persist, keep actions pure and colocated.",
      "Pattern: export typed hooks per slice so components only see what they need.",
      "Guardrails: memoize selectors and avoid spreading store state into props.",
      "Ship: persist critical slices (auth/session), leave volatile UI state in components.",
    ],
    tags: ["React Native", "Zustand", "State"],
    snippets: [
      {
        title: "Zustand store with slices + persist",
        code: `import { create } from 'zustand';
import { devtools, persist } from 'zustand/middleware';

type UserSlice = {
  user?: { id: string; name: string };
  setUser: (user: UserSlice['user']) => void;
};

type ThemeSlice = {
  theme: 'light' | 'dark';
  setTheme: (t: ThemeSlice['theme']) => void;
};

const userSlice = (set): UserSlice => ({
  user: undefined,
  setUser: (user) => set({ user }),
});

const themeSlice = (set): ThemeSlice => ({
  theme: 'light',
  setTheme: (theme) => set({ theme }),
});

export const useStore = create<UserSlice & ThemeSlice>()(
  devtools(
    persist(
      (set, get) => ({
        ...userSlice(set, get),
        ...themeSlice(set, get),
      }),
      { name: 'app-storage' }
    )
  )
);`,
      },
    ],
  },
  {
    title: "React Hooks you actually reach for",
    slug: "react-hooks-that-stick",
    desc: "From useMemo and useCallback sanity to custom hooks that keep components lean and readable.",
    body: [
      "Why: custom hooks package side-effects so components stay readable.",
      "How: honest deps, cleanup in effects, avoid data fetches in render paths.",
      "Pattern: push data fetching and subscriptions into hooks; leave components for layout.",
      "Guardrails: prefer useRef over useState when tracking mutable values that shouldn't render.",
      "Checklist: deps array linting on, stable callbacks for children that memoize.",
    ],
    tags: ["React", "Hooks", "Patterns"],
    snippets: [
      {
        title: "Composable fetch hook with suspense-friendly shape",
        code: `function useResource<T>(key: string, fetcher: () => Promise<T>) {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    let active = true;
    setLoading(true);
    fetcher()
      .then((res) => active && setData(res))
      .catch((err) => active && setError(err))
      .finally(() => active && setLoading(false));
    return () => {
      active = false;
    };
  }, [key, fetcher]);

  return { data, loading, error };
}

const { data, loading } = useResource('posts', () =>
  fetch('/api/posts').then((r) => r.json())
);`,
      },
    ],
  },
  {
    title: "Debugging React Native with Flipper",
    slug: "debugging-with-flipper",
    desc: "Set up Flipper plugins for logs, network, layout, and React DevTools to get real observability on device.",
    body: [
      "Why: device-first debugging beats simulators; Flipper shows real network and layout.",
      "How: enable Hermes, add RN plugin, use Network/Layout/React tools for profiling.",
      "Workflow: reproduce on device, capture Network trace, inspect layout bounds for tap targets.",
      "Performance: profile re-render count via React DevTools, then memoize hotspots.",
      "Ship: keep Flipper enabled in dev builds and strip plugins from release builds.",
    ],
    tags: ["React Native", "Flipper", "Debugging"],
    snippets: [
      {
        title: "Enable Flipper + Hermes in React Native",
        code: `project.ext.react = [
  enableHermes: true,
  jsEngine: "hermes"
]

import React from 'react';
import { LogBox } from 'react-native';

if (__DEV__) {
  import('react-native-flipper');
}

LogBox.ignoreLogs(['Flipper']);`,
      },
    ],
  },
  {
    title: "React Native + TypeScript with the new architecture",
    slug: "react-native-typescript-new-arch",
    desc: "Using Fabric and TurboModules with strong typing for safer cross-platform components.",
    body: [
      "Why: new arch + TS keeps native boundaries safe and predictable.",
      "How: type TurboModules, keep Fabric props strict, and split platform styling.",
      "Interop: define Spec interfaces once, reuse them in native + JS for end-to-end type safety.",
      "UI: Fabric components benefit from typed props plus platform tokens for spacing and color.",
      "Release: add CI checks that build both platforms and run TS to catch contract drift.",
    ],
    tags: ["React Native", "TypeScript", "Fabric"],
    snippets: [
      {
        title: "Typed TurboModule definition",
        code: `import { TurboModule, TurboModuleRegistry } from 'react-native';
export type Spec = TurboModule & {
  add(a: number, b: number): number;
};
export default TurboModuleRegistry.getEnforcing<Spec>('NativeMath');

import NativeMath from './NativeMath';
const sum = NativeMath.add(2, 3);`,
      },
    ],
  },
];


export const FIELD_NOTES = [
  {
    title: "The floor plan and the bill",
    slug: "platter-floor-plan-split-payments",
    desc: "Designing around the same restaurant workflow on a phone, an iPad, and a payment terminal.",
    tags: ["React Native", "Stripe Terminal", "Adaptive layout"],
    body: [
      "At Platter Management, I built adaptive layouts for phones and iPads, a custom floor plan, and split-bill logic for a restaurant management platform. Each piece has a different interface, but staff are working on the same table and the same bill.",
    ],
    sections: [
      {
        title: "Let the layout follow the work",
        text: "A tablet has room for a wider view of the floor. A phone needs a more focused view. The useful design question is which actions staff need close at hand on each device. A reusable layout pattern gives those actions a consistent place in the workflow, even when the screen changes.",
      },
      {
        title: "Give a split bill a clear state",
        text: "I integrated Stripe Terminal and Tap to Pay alongside the split-bill logic. One way to think through that flow is to separate what a guest owes from what the terminal has confirmed. If one payment succeeds and another needs attention, staff should be able to see the remaining balance and know which action to take.",
      },
      {
        title: "Review the handoffs",
        text: "Walk through a full table visit when reviewing the interface. Find the table, open its bill, split the balance, and take payment. That sequence exposes gaps between screens that are easy to miss when reviewing a floor plan or a checkout screen on its own.",
      },
    ],
  },
  {
    title: "A chat box for ERP data",
    slug: "buddybot-erp-chat-interface",
    desc: "What BuddyBot taught me about the space between a plain-language question and a structured answer.",
    tags: ["React", "OpenAI API", "NetSuite"],
    body: [
      "I built the React chat interface for BuddyBot, a NetSuite ERP assistant, and collaborated on the OpenAI and NetSuite integration. The workflow reduced manual search time by 40%. The interface started with a text box where someone could ask for the information they needed.",
    ],
    sections: [
      {
        title: "Make the request legible",
        text: "A request for recent orders sounds simple until you need to define recent. It could mean today, this week, or the last month. In an ERP interface, it helps to show which date range or filters an answer used so the person reading it can tell whether it matches the question.",
      },
      {
        title: "Design the result as carefully as the prompt",
        text: "A chat reply can explain what came back. Rows, dates, and totals often work better as structured data beside that explanation. Matching the presentation to the result helps someone scan it and decide what to do next.",
      },
      {
        title: "Give uncertainty a place in the UI",
        text: "An empty result, a failed request, and an ambiguous question call for different next steps. I’d review those states alongside a successful answer when designing a similar interface. Each one changes what the user needs to see and what they can try next.",
      },
    ],
  },
  {
    title: "Start with the data definition",
    slug: "sap-abap-data-dictionary",
    desc: "A practical way to think about ABAP queries, business rules, and the SAP Data Dictionary.",
    tags: ["SAP ABAP", "DDIC", "SQL"],
    body: [
      "As an SAP Technical Associate Analyst at CloudLabs, I built ABAP programs, optimized SQL queries using the Data Dictionary, and helped translate business requirements into technical specifications. In each of those tasks, understanding what the data represents helps you decide how to retrieve it.",
    ],
    sections: [
      {
        title: "Define one row",
        text: "Before writing a query, put the meaning of one output row into words. It might represent a document, a line item, or a total for a reporting period. That definition makes it easier to spot a join that duplicates rows or a filter that excludes records the business expects to see.",
      },
      {
        title: "Read the dictionary with the query",
        text: "The SAP Data Dictionary gives you the table and field definitions behind a query. Look at the keys and field types alongside the requirement. Check which fields identify a record and which belong in the result. Those details make the query easier to reason about when it changes later.",
      },
      {
        title: "Keep correctness in the performance review",
        text: "After changing a query, compare the old and new results on representative data. Check row counts, totals, and edge cases from the specification before drawing conclusions about runtime. That keeps the performance work tied to the business rule the program is supposed to implement.",
      },
    ],
  },
] satisfies BlogPost[];

export const BLOG_POSTS: BlogPost[] = [...FIELD_NOTES, ...TECHNICAL_POSTS];
