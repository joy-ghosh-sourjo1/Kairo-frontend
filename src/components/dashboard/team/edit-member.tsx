"use client";

import * as React from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Camera, Loader2, Save, X } from "lucide-react";
import { toast } from "sonner";
import { AddMemberSchema } from "@/Schema/add-member.schema";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { DashboardApi, type ApiTeamMember } from "@/lib/api/dashboardApi";
import { getErrorMessage } from "@/lib/apiClient";
import { useAuth } from "@/lib/auth/authProvider";

interface EditMemberProps {
  member: ApiTeamMember | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit?: (member: ApiTeamMember, payload: FormData) => void;
}

export function EditMember({
  member,
  open,
  onOpenChange,
  onSubmit,
}: EditMemberProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] w-full max-w-[calc(100%-2rem)] gap-0 overflow-y-auto rounded-xl border border-border bg-card p-0 shadow-xl sm:max-w-md">
        <DialogHeader className="border-b border-border px-6 py-4 pr-12">
          <DialogTitle className="font-sans text-base font-semibold normal-case tracking-normal text-foreground">
            Edit Member
          </DialogTitle>
          <DialogDescription className="text-[13px] text-muted-foreground">
            Update teammate profile details and active status.
          </DialogDescription>
        </DialogHeader>

        {member ? (
          <div className="p-6">
            <EditMemberForm
              key={member.id}
              member={member}
              onClose={() => onOpenChange(false)}
              onSubmit={onSubmit}
            />
          </div>
        ) : null}
      </DialogContent>
    </Dialog>
  );
}

interface EditMemberFormProps {
  member: ApiTeamMember;
  onClose: () => void;
  onSubmit?: (member: ApiTeamMember, payload: FormData) => void;
}

function EditMemberForm({ member, onClose, onSubmit }: EditMemberFormProps) {
  const { user } = useAuth()
  const [photoPreview, setPhotoPreview] = React.useState<string | null>(
    member.photo_url ?? null
  );
  const fileInputRef = React.useRef<HTMLInputElement>(null);
  const queryClient = useQueryClient();

  React.useEffect(() => {
    return () => {
      if (photoPreview && photoPreview.startsWith("blob:")) {
        URL.revokeObjectURL(photoPreview);
      }
    };
  }, [photoPreview]);

  function clearPhoto() {
    if (photoPreview && photoPreview.startsWith("blob:")) {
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
    if (photoPreview && photoPreview.startsWith("blob:")) {
      URL.revokeObjectURL(photoPreview);
    }
    setPhotoPreview(URL.createObjectURL(file));
  }

  const { mutate: editMember, isPending } = useMutation({
    mutationFn: ({
      managerId,
      payload,
    }: {
      managerId: string;
      payload: FormData;
      memberName: string;
    }) => DashboardApi.editMember(managerId, payload),

    onSuccess: async (_data, variables) => {
      toast.success("Member updated", {
        description: `${variables.memberName} has been updated.`,
      });

      await queryClient.invalidateQueries({ queryKey: ["team-members"] });
      onClose();
    },

    onError: (error) => {
      toast.error(getErrorMessage(error, "Unable to update member"));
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
    formData.append("id", String(member.id));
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

    if (onSubmit) {
      onSubmit(member, formData);
      onClose();
      return;
    }
    if (!user?.id) {
      return;
    }

    editMember({
      managerId: user?.id,
      payload: formData,
      memberName: parsed.data.name,
    });
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      {/* Circular Photo Upload with Preview */}
      <div className="flex items-center gap-4">
        <label
          htmlFor={`edit-member-photo-${member.id}`}
          className="relative flex size-16 shrink-0 cursor-pointer items-center justify-center overflow-hidden rounded-full border border-dashed border-border bg-muted/60 transition-colors hover:border-primary"
        >
          {photoPreview ? (
            <img
              src={photoPreview}
              alt={`${member.name} photo preview`}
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
            id={`edit-member-photo-${member.id}`}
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
        <Label
          htmlFor={`edit-member-name-${member.id}`}
          className="text-xs font-medium"
        >
          Name <span className="text-destructive">*</span>
        </Label>
        <Input
          id={`edit-member-name-${member.id}`}
          name="name"
          defaultValue={member.name}
          required
          disabled={isPending}
          placeholder="e.g. Jordan Rivera"
          className="h-9"
        />
      </div>

      {/* Email * */}
      <div className="flex flex-col gap-1.5">
        <Label
          htmlFor={`edit-member-email-${member.id}`}
          className="text-xs font-medium"
        >
          Email <span className="text-destructive">*</span>
        </Label>
        <Input
          id={`edit-member-email-${member.id}`}
          name="email"
          type="email"
          defaultValue={member.email}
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
            htmlFor={`edit-member-phone-${member.id}`}
            className="text-xs font-medium"
          >
            Phone
          </Label>
          <Input
            id={`edit-member-phone-${member.id}`}
            name="phone_number"
            type="tel"
            defaultValue={member.phone_number ?? ""}
            disabled={isPending}
            placeholder="+1 (555) 000-0000"
            className="h-9"
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <Label
            htmlFor={`edit-member-dept-${member.id}`}
            className="text-xs font-medium"
          >
            Department
          </Label>
          <Input
            id={`edit-member-dept-${member.id}`}
            name="dept"
            defaultValue={member.dept ?? ""}
            disabled={isPending}
            placeholder="e.g. Engineering"
            className="h-9"
          />
        </div>
      </div>

      {/* Designation */}
      <div className="flex flex-col gap-1.5">
        <Label
          htmlFor={`edit-member-designation-${member.id}`}
          className="text-xs font-medium"
        >
          Designation
        </Label>
        <Input
          id={`edit-member-designation-${member.id}`}
          name="designation"
          defaultValue={member.designation ?? ""}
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
        <Switch
          name="is_active"
          defaultChecked={member.is_active}
          disabled={isPending}
        />
      </label>

      {/* Modal Footer */}
      <div className="-mx-6 -mb-6 mt-2 flex flex-col-reverse gap-2 border-t border-border bg-muted/40 px-6 py-4 sm:flex-row sm:justify-end">
        <Button
          type="button"
          variant="outline"
          onClick={onClose}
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
            <Save className="size-4" />
          )}
          Save Changes
        </Button>
      </div>
    </form>
  );
}