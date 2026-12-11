import type { Tok } from "@/app/components/ui/CodeLines";

export type ChatItem = { k: "p"; s: string } | { k: "code"; lines: Tok[][] };
export type Convo = {
  id: string;
  chip: string;
  user: string;
  think: string[];
  secs: string;
  answer: ChatItem[];
};

export const convos: Convo[] = [
  {
    id: "borrow",
    chip: "why is my rust loop rejected?",
    user: "why does the borrow checker reject this loop? it compiles if i remove the push…",
    think: [
      "reading E0502 at line 3 · cannot borrow `items` as mutable",
      "loop holds &items[i] (immutable) while the body calls items.push",
      "rule: one mutable XOR many immutable · conflict confirmed",
      "plan: split the read pass from the write pass",
    ],
    secs: "2.4s",
    answer: [
      { k: "p", s: "Your loop holds an immutable borrow of items for as long as item is alive — and then the body tries to mutate items with push. The borrow checker isn't being pedantic; those two genuinely cannot coexist." },
      { k: "p", s: "The fix is shape, not syntax: finish all reading first, then mutate. Two passes, and the immutable borrow ends before the write begins." },
      {
        k: "code",
        lines: [
          [["let ", "kw"], ["mut idx: "], ["Vec", "tp"], ["<"], ["usize", "tp"], ["> = "], ["Vec", "tp"], ["::"], ["new", "fn"], ["();"]],
          [["for ", "kw"], ["i "], ["in ", "kw"], ["0", "num"], ["..items."], ["len", "fn"], ["() { idx."], ["push", "fn"], ["(i); }   "], ["// read pass", "cmt"]],
          [["for ", "kw"], ["i "], ["in ", "kw"], ["idx { items."], ["push", "fn"], ["(make(i)); }   "], ["// write pass", "cmt"]],
        ],
      },
      { k: "p", s: "Collect what you need, drop the borrow, then write. The compiler relaxes the moment the lifetimes stop overlapping." },
    ],
  },
  {
    id: "symbol",
    chip: "java: cannot find symbol",
    user: "java says \"cannot find symbol\" on my stream chain. what symbol? where?",
    think: [
      "locating caret · token `toList` unresolved at Main.java:14",
      "scope chain: file → package → java.util.stream · not imported",
      "candidates: Collectors.toList (static) · Stream.toList (16+)",
      "plan: show the static import and the modern alternative",
    ],
    secs: "1.8s",
    answer: [
      { k: "p", s: "\"Cannot find symbol\" is javac saying: the name you wrote does not exist in any scope I can see. The caret points at the exact token — here, toList()." },
      { k: "p", s: "It's a static method on Collectors, so it needs either a static import or a qualified call. On Java 16+ there's a cleaner option directly on Stream." },
      {
        k: "code",
        lines: [
          [["import ", "kw"], ["static ", "kw"], ["java.util.stream.Collectors.toList;"]],
          [["List<String> names = users."], ["stream", "fn"], ["()."], ["map", "fn"], ["(User::getName)"]],
          [["    ."], ["collect", "fn"], ["(toList());   "], ["// or .toList() on 16+", "cmt"]],
        ],
      },
      { k: "p", s: "One import, or one version bump, and the symbol resolves. Nothing was ever wrong with your logic." },
    ],
  },
  {
    id: "async",
    chip: "explain async/await",
    user: "explain async/await like i'm the runtime. no restaurant metaphors.",
    think: [
      "user wants the runtime's-eye view · skip the syntax recap",
      "model: one call stack · macrotask queue · microtask queue",
      "await = park the function, queue its continuation as a microtask",
      "plan: annotate their snippet with the exact park points",
    ],
    secs: "2.1s",
    answer: [
      { k: "p", s: "Picture me as the runtime: one call stack, a queue of macrotasks, and a microtask queue I drain after every stack unwind." },
      { k: "p", s: "When your function hits await, I don't block — I park it, register its continuation as a microtask, and go run somebody else's code. The thread never idles." },
      {
        k: "code",
        lines: [
          [["const ", "kw"], ["res = "], ["await ", "kw"], ["fetch", "fn"], ["("], ["`/api/${id}`", "str"], [");   "], ["// park here", "cmt"]],
          [["return ", "kw"], ["await ", "kw"], ["res."], ["json", "fn"], ["();        "], ["// park again", "cmt"]],
        ],
      },
      { k: "p", s: "Miss the await and I never park: you keep the Promise object itself, which is why res.json() explodes — the value hasn't landed yet." },
    ],
  },
];