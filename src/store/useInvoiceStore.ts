import { create } from "zustand";
import { persist } from "zustand/middleware";
import { InvoiceRecord, UploadRecord } from "@/types/invoice";

type InvoiceStoreState = {
  uploads: UploadRecord[];
  invoices: InvoiceRecord[];
  addUpload: (upload: UploadRecord, invoices: InvoiceRecord[]) => void;
  updateUpload: (uploadId: string, patch: Partial<UploadRecord>) => void;
  deleteUpload: (uploadId: string) => void;
  updateInvoice: (invoiceId: string, patch: Partial<InvoiceRecord>) => void;
  deleteInvoice: (invoiceId: string) => void;
  clearAllData: () => void;
};

export const useInvoiceStore = create<InvoiceStoreState>()(
  persist(
    (set) => ({
      uploads: [],
      invoices: [],
      addUpload: (upload, invoices) =>
        set((state) => ({
          uploads: [upload, ...state.uploads],
          invoices: [...invoices, ...state.invoices],
        })),
      updateUpload: (uploadId, patch) =>
        set((state) => ({
          uploads: state.uploads.map((upload) =>
            upload.id === uploadId
              ? {
                  ...upload,
                  ...patch,
                  updatedAt: new Date().toISOString(),
                }
              : upload,
          ),
        })),
      deleteUpload: (uploadId) =>
        set((state) => ({
          uploads: state.uploads.filter((upload) => upload.id !== uploadId),
          invoices: state.invoices.filter((invoice) => invoice.uploadId !== uploadId),
        })),
      updateInvoice: (invoiceId, patch) =>
        set((state) => ({
          invoices: state.invoices.map((invoice) =>
            invoice.id === invoiceId
              ? {
                  ...invoice,
                  ...patch,
                  updatedAt: new Date().toISOString(),
                }
              : invoice,
          ),
        })),
      deleteInvoice: (invoiceId) =>
        set((state) => {
          const nextInvoices = state.invoices.filter((invoice) => invoice.id !== invoiceId);
          const nextUploads = state.uploads.map((upload) =>
            upload.invoiceIds.includes(invoiceId)
              ? {
                  ...upload,
                  invoiceIds: upload.invoiceIds.filter((id) => id !== invoiceId),
                  updatedAt: new Date().toISOString(),
                }
              : upload,
          );

          return {
            uploads: nextUploads,
            invoices: nextInvoices,
          };
        }),
      clearAllData: () =>
        set({
          uploads: [],
          invoices: [],
        }),
    }),
    {
      name: "invoice-manager-poc",
    },
  ),
);
