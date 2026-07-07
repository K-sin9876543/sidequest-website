export type FormActionState = {
  status: "idle" | "success" | "error";
  message?: string;
};

export const initialFormState: FormActionState = { status: "idle" };

export function formStr(formData: FormData, key: string): string {
  return (formData.get(key) as string | null)?.trim() ?? "";
}
