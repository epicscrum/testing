/**
 * Minimal in-memory Firestore (Admin SDK shape) for the EPIC-AUTH-004 suites.
 * Records every write so a test can prove WHAT was (and was not) written.
 * Supports doc get/set/update/delete, `where(field, "==", v).limit().get()`
 * and `runTransaction`. Dotted `update` keys are stored flat (good enough here).
 */

export interface RecordedWrite {
  readonly op: "set" | "update" | "delete";
  readonly path: string;
  readonly data?: Record<string, unknown>;
}

type Doc = Record<string, unknown>;

export function createFakeFirestore() {
  const store = new Map<string, Doc>();
  const writes: RecordedWrite[] = [];
  let autoId = 0;

  function ref(collection: string, id: string) {
    const path = `${collection}/${id}`;
    const self = {
      id,
      path,
      get: async () => ({
        exists: store.has(path),
        id,
        ref: self,
        data: () => store.get(path),
        get: (field: string) => store.get(path)?.[field],
      }),
      set: async (data: Doc) => {
        writes.push({ op: "set", path, data });
        store.set(path, { ...data });
      },
      update: async (data: Doc) => {
        writes.push({ op: "update", path, data });
        store.set(path, { ...(store.get(path) ?? {}), ...data });
      },
      delete: async () => {
        writes.push({ op: "delete", path });
        store.delete(path);
      },
    };
    return self;
  }

  function collection(name: string) {
    const query = (filters: [string, unknown][], max: number) => ({
      where: (field: string, _op: string, value: unknown) =>
        query([...filters, [field, value]], max),
      limit: (n: number) => query(filters, n),
      get: async () => {
        const docs = [...store.entries()]
          .filter(([path, doc]) => path.startsWith(`${name}/`) &&
            filters.every(([f, v]) => doc[f] === v))
          .slice(0, max)
          .map(([path]) => ref(name, path.slice(name.length + 1)));
        return {
          empty: docs.length === 0,
          docs: docs.map((d) => ({
            id: d.id,
            ref: d,
            data: () => store.get(d.path),
            get: (field: string) => store.get(d.path)?.[field],
          })),
        };
      },
    });
    return {
      doc: (id?: string) => ref(name, id ?? `${name}-auto-${++autoId}`),
      ...query([], Number.MAX_SAFE_INTEGER),
    };
  }

  const db = {
    collection,
    runTransaction: async <T>(
      fn: (tx: {
        get: (r: ReturnType<typeof ref>) => ReturnType<ReturnType<typeof ref>["get"]>;
        set: (r: ReturnType<typeof ref>, d: Doc) => void;
        delete: (r: ReturnType<typeof ref>) => void;
      }) => Promise<T>
    ): Promise<T> => {
      const pending: (() => Promise<void>)[] = [];
      const result = await fn({
        get: (r) => r.get(),
        set: (r, d) => void pending.push(() => r.set(d)),
        delete: (r) => void pending.push(() => r.delete()),
      });
      for (const apply of pending) await apply();
      return result;
    },
  };

  return {
    db,
    store,
    writes,
    reset(): void {
      store.clear();
      writes.length = 0;
      autoId = 0;
    },
    writesTo: (prefix: string) =>
      writes.filter((w) => w.path.startsWith(prefix)),
  };
}

export type FakeFirestore = ReturnType<typeof createFakeFirestore>;

/** Shared singleton so `vi.mock` factories and tests see the same state. */
export const fakeFirestore: FakeFirestore = createFakeFirestore();
