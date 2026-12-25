
export type ClientStatus = "ACTIVE" | "INACTIVE" | "LEAD";

export interface Client {
  id: string;
  name: string;
  email: string | null;
  phone: string | null;
  company: string | null;
  businessType: string | null;
  status: ClientStatus;
  notes: string | null;
  createdAt: string;
  updatedAt: string;
}

export type CreateClientInput = {
  name: string;
  email?: string;
  phone?: string;
  company?: string;
  businessType?: string;
  notes?: string;
};

export type UpdateClientInput = Partial<CreateClientInput>;
