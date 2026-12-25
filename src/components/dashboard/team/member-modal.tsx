"use client";

import * as React from "react";
import { UserPlus } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { AddMemberForm } from "./add-member-form";

interface AddMemberModalProps {
  trigger?: React.ReactElement;
}

export function AddMemberModal({ trigger }: AddMemberModalProps) {
  const [open, setOpen] = React.useState(false);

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
          <AddMemberForm
            onSuccess={() => setOpen(false)}
            onCancel={() => setOpen(false)}
          />
        </div>
      </DialogContent>
    </Dialog>
  );
}
