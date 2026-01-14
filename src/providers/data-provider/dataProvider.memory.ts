import type {
  BaseRecord,
  DataProvider,
  GetListParams,
  GetListResponse,
  GetOneParams,
  GetOneResponse,
  CreateParams,
  CreateResponse,
  UpdateParams,
  UpdateResponse,
  DeleteOneParams,
  DeleteOneResponse,
} from "@refinedev/core";

type Price = BaseRecord & {
  sku: string;
  market?: string | null;
  currency: string;
  cadence?: string | null;
  price: number;
  isActive: boolean;
  validFrom?: string | null;
  validTo?: string | null;
};

let prices: Price[] = [
  {
    id: 1,
    sku: "DOG-FLEA-MEDIUM",
    market: "IT",
    currency: "EUR",
    cadence: "monthly",
    price: 19.99,
    isActive: true,
    validFrom: "2026-01-01",
    validTo: null,
  },
];

const nextId = () =>
  prices.length ? Math.max(...prices.map((p) => Number(p.id))) + 1 : 1;

export const memoryDataProvider: DataProvider = {
  getList: async <TData extends BaseRecord = BaseRecord>(
    params: GetListParams
  ): Promise<GetListResponse<TData>> => {
    if (params.resource !== "prices") {
      return { data: [] as TData[], total: 0 };
    }

    const pagination = params.pagination as any;
    const current = typeof pagination?.current === "number" ? pagination.current : 1;
    const pageSize = typeof pagination?.pageSize === "number" ? pagination.pageSize : 25;

    const start = (current - 1) * pageSize;
    const end = start + pageSize;

    return {
      data: prices.slice(start, end) as unknown as TData[],
      total: prices.length,
    };
  },

  getOne: async <TData extends BaseRecord = BaseRecord>(
    params: GetOneParams
  ): Promise<GetOneResponse<TData>> => {
    if (params.resource !== "prices") throw new Error("Resource not found");

    const id = Number(params.id);
    const record = prices.find((p) => Number(p.id) === id);
    if (!record) throw new Error("Record not found");

    return { data: record as unknown as TData };
  },

  create: async <TData extends BaseRecord = BaseRecord, TVariables = {}>(
    params: CreateParams<TVariables>
  ): Promise<CreateResponse<TData>> => {
    if (params.resource !== "prices") throw new Error("Resource not found");

    const created: Price = {
      id: nextId(),
      ...(params.variables as any),
    };

    prices = [created, ...prices];

    return { data: created as unknown as TData };
  },

  update: async <TData extends BaseRecord = BaseRecord, TVariables = {}>(
    params: UpdateParams<TVariables>
  ): Promise<UpdateResponse<TData>> => {
    if (params.resource !== "prices") throw new Error("Resource not found");

    const id = Number(params.id);
    const index = prices.findIndex((p) => Number(p.id) === id);
    if (index === -1) throw new Error("Record not found");

    const updated: Price = {
      ...prices[index],
      ...(params.variables as any),
      id: prices[index].id,
    };

    prices[index] = updated;

    return { data: updated as unknown as TData };
  },

  deleteOne: async <TData extends BaseRecord = BaseRecord, TVariables = {}>(
    params: DeleteOneParams<TVariables>
  ): Promise<DeleteOneResponse<TData>> => {
    if (params.resource !== "prices") throw new Error("Resource not found");

    const id = Number(params.id);
    const record = prices.find((p) => Number(p.id) === id);
    prices = prices.filter((p) => Number(p.id) !== id);

    return {
      data: (record ?? ({ id } as BaseRecord)) as unknown as TData,
    };
  },

  getApiUrl: () => "",
};
