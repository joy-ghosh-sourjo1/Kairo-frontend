"use client";

import * as React from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Camera, Loader2, UserPlus, X } from "lucide-react";
import { toast } from "sonner";
import { AddMemberSchema } from "@/Schema/add-member.schema";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { DashboardApi } from "@/lib/api/dashboardApi";
import { getErrorMessage } from "@/lib/apiClient";

interface AddMemberProps {
  trigger?: React.ReactElement;
}

export function AddMember({ trigger }: AddMemberProps) {
  const [open, setOpen] = React.useState(false);
  const [photoPreview, setPhotoPreview] = React.useState<string | null>(null);
  const formRef = React.useRef<HTMLFormElement>(null);
  const fileInputRef = React.useRef<HTMLInputElement>(null);
  const queryClient = useQueryClient();

  React.useEffect(() => {
    return () => {
      if (photoPreview) {
        URL.revokeObjectURL(photoPreview);
      }
    };
  }, [photoPreview]);

  function clearPhoto() {
    if (photoPreview) {
      URL.revokeObjectURL(photoPreview);
    }
    setPhotoPreview(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  }

  function handlePhotoChange(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) {
      clearPhoto();
      return;
    }
    if (photoPreview) {
      URL.revokeObjectURL(photoPreview);
    }
    setPhotoPreview(URL.createObjectURL(file));
  }

  const { mutate: addMember, isPending } = useMutation({
    mutationFn: ({ payload }: { payload: FormData; memberName: string }) =>
      DashboardApi.addMember(payload),

    onSuccess: async (_data, variables) => {
      toast.success("Member added", {
        description: `${variables.memberName} has been added to your team.`,
      });

      formRef.current?.reset();
      clearPhoto();

      await queryClient.invalidateQueries({ queryKey: ["team-members"] });
      setOpen(false);
    },

    onError: (error) => {
      toast.error(getErrorMessage(error, "Unable to add member"));
    },
  });

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);

    const parsed = AddMemberSchema.safeParse({
      name: data.get("name"),
      email: data.get("email"),
      phone_number: data.get("phone_number") ?? "",
      designation: data.get("designation") ?? "",
      dept: data.get("dept") ?? "",
      is_active: data.get("is_active") === "on",
    });

    if (!parsed.success) {
      toast.error(parsed.error.issues[0]?.message ?? "Invalid member details");
      return;
    }

    const formData = new FormData();
    formData.append("name", parsed.data.name);
    formData.append("email", parsed.data.email);
    formData.append("phone_number", parsed.data.phone_number ?? "");
    formData.append("designation", parsed.data.designation ?? "");
    formData.append("dept", parsed.data.dept ?? "");
    formData.append("is_active", String(parsed.data.is_active));

    const photo = data.get("photo");
    if (photo instanceof File && photo.size > 0) {
      formData.append("photo", photo);
    }

    addMember({ payload: formData, memberName: parsed.data.name });
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger
        render={
          trigger ?? (
            <Button className="w-full gap-2 sm:w-auto">
              <UserPlus className="size-4" />
              Add Member
            </Button>
          )
        }
      />

      <DialogContent className="max-h-[90vh] w-full max-w-[calc(100%-2rem)] gap-0 overflow-y-auto rounded-xl border border-border bg-card p-0 shadow-xl sm:max-w-md">
        <DialogHeader className="border-b border-border px-6 py-4 pr-12">
          <DialogTitle className="font-sans text-base font-semibold normal-case tracking-normal text-foreground">
            Add Member
          </DialogTitle>
          <DialogDescription className="text-[13px] text-muted-foreground">
            Invite a teammate to assign and track tasks.
          </DialogDescription>
        </DialogHeader>

        <div className="p-6">
          <form
            ref={formRef}
            onSubmit={handleSubmit}
            className="flex flex-col gap-4"
          >
            {/* Circular Photo Upload with Preview */}
            <div className="flex items-center gap-4">
              <label
                htmlFor="add-member-photo"
                className="relative flex size-16 shrink-0 cursor-pointer items-center justify-center overflow-hidden rounded-full border border-dashed border-border bg-muted/60 transition-colors hover:border-primary"
              >
                {photoPreview ? (
                  <img
                    src={photoPreview}
                    alt="Member photo preview"
                    className="size-full object-cover"
                  />
                ) : (
                  <Camera
                    className="size-5 text-muted-foreground"
                    aria-hidden="true"
                  />
                )}
                <input
                  ref={fileInputRef}
                  id="add-member-photo"
                  name="photo"
                  type="file"
                  accept="image/*"
                  disabled={isPending}
                  onChange={handlePhotoChange}
                  className="sr-only"
                />
              </label>
              <div className="flex min-w-0 flex-1 flex-col gap-0.5">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-medium text-foreground">
                    Profile Photo
                  </span>
                  {photoPreview ? (
                    <button
                      type="button"
                      onClick={clearPhoto}
                      disabled={isPending}
                      className="inline-flex items-center gap-0.5 text-[11px] font-medium text-muted-foreground hover:text-destructive"
                    >
                      <X className="size-3" />
                      Remove
                    </button>
                  ) : null}
                </div>
                <span className="text-[13px] text-muted-foreground">
                  PNG, JPG or WebP up to 2MB.
                </span>
              </div>
            </div>

            {/* Name * */}
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="add-member-name" className="text-xs font-medium">
                Name <span className="text-destructive">*</span>
              </Label>
              <Input
                id="add-member-name"
                name="name"
                required
                disabled={isPending}
                placeholder="e.g. Jordan Rivera"
                className="h-9"
              />
            </div>

            {/* Email * */}
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="add-member-email" className="text-xs font-medium">
                Email <span className="text-destructive">*</span>
              </Label>
              <Input
                id="add-member-email"
                name="email"
                type="email"
                required
                disabled={isPending}
                placeholder="jordan@kairo.app"
                className="h-9"
              />
            </div>

            {/* Phone & Department */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="flex flex-col gap-1.5">
                <Label
                  htmlFor="add-member-phone"
                  className="text-xs font-medium"
                >
                  Phone
                </Label>
                <Input
                  id="add-member-phone"
                  name="phone_number"
                  type="tel"
                  disabled={isPending}
                  placeholder="+1 (555) 000-0000"
                  className="h-9"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <Label
                  htmlFor="add-member-dept"
                  className="text-xs font-medium"
                >
                  Department
                </Label>
                <Input
                  id="add-member-dept"
                  name="dept"
                  disabled={isPending}
                  placeholder="e.g. Engineering"
                  className="h-9"
                />
              </div>
            </div>

            {/* Designation */}
            <div className="flex flex-col gap-1.5">
              <Label
                htmlFor="add-member-designation"
                className="text-xs font-medium"
              >
                Designation
              </Label>
              <Input
                id="add-member-designation"
                name="designation"
                disabled={isPending}
                placeholder="e.g. Product Designer"
                className="h-9"
              />
            </div>

            {/* Active Member Toggle */}
            <label className="flex cursor-pointer items-center justify-between rounded-lg border border-border bg-muted/30 px-3.5 py-2.5">
              <div className="flex flex-col">
                <span className="text-sm font-medium text-foreground">
                  Active member
                </span>
                <span className="text-xs text-muted-foreground">
                  Allow this teammate to be assigned tasks
                </span>
              </div>
              <Switch name="is_active" defaultChecked disabled={isPending} />
            </label>

            {/* Modal Footer */}
            <div className="-mx-6 -mb-6 mt-2 flex flex-col-reverse gap-2 border-t border-border bg-muted/40 px-6 py-4 sm:flex-row sm:justify-end">
              <Button
                type="button"
                variant="outline"
                onClick={() => setOpen(false)}
                disabled={isPending}
                className="w-full sm:w-auto"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={isPending}
                className="w-full gap-2 sm:w-auto"
              >
                {isPending ? (
                  <Loader2 className="size-4 animate-spin" />
                ) : (
                  <UserPlus className="size-4" />
                )}
                Add Member
              </Button>
            </div>
          </form>
        </div>
      </DialogContent>
    </Dialog>
  );
}
