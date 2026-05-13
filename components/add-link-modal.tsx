"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Plus, Upload, Loader2 } from "lucide-react";

const linkSchema = z.object({
  companyName: z.string().min(1, "Company name is required"),
  url: z.string().url("Please enter a valid URL (e.g. https://careers.google.com)"),
});

type LinkFormData = z.infer<typeof linkSchema>;

interface AddLinkModalProps {
  onAdd: () => void;
}

export default function AddLinkModal({ onAdd }: AddLinkModalProps) {
  const [open, setOpen] = useState(false);
  const [logoFile, setLogoFile] = useState<File | null>(null);
  const [logoPreview, setLogoPreview] = useState<string>("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<LinkFormData>({
    resolver: zodResolver(linkSchema),
  });

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setLogoFile(file);
      const reader = new FileReader();
      reader.onloadend = () => setLogoPreview(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  const onSubmit = async (data: LinkFormData) => {
    setIsSubmitting(true);
    try {
      let logoUrl = "";

      if (logoFile) {
        const formData = new FormData();
        formData.append("file", logoFile);
        const uploadRes = await fetch("/api/upload", {
          method: "POST",
          body: formData,
        });
        if (uploadRes.ok) {
          const uploadData = await uploadRes.json();
          logoUrl = uploadData.url;
        }
      }

      const res = await fetch("/api/links", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          companyName: data.companyName,
          url: data.url,
          logoUrl,
        }),
      });

      if (res.ok) {
        reset();
        setLogoFile(null);
        setLogoPreview("");
        setOpen(false);
        onAdd();
      }
    } catch (error) {
      console.error("Failed to add link:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="gap-2 bg-white/15 hover:bg-white/25 text-white border border-white/20 backdrop-blur-sm rounded-xl px-6 py-3 text-base font-medium transition-all duration-200 hover:scale-105">
          <Plus className="w-5 h-5" />
          Add Portal
        </Button>
      </DialogTrigger>
      <DialogContent className="bg-slate-900/95 backdrop-blur-xl border-white/15 text-white sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-xl font-bold text-white">
            Add Career Portal
          </DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5 mt-2">
          {/* Company Name */}
          <div className="space-y-2">
            <Label htmlFor="companyName" className="text-white/80">
              Company Name *
            </Label>
            <Input
              id="companyName"
              placeholder="e.g. Google"
              {...register("companyName")}
              className="bg-white/10 border-white/20 text-white placeholder:text-white/30 focus:border-purple-400"
            />
            {errors.companyName && (
              <p className="text-red-400 text-sm">{errors.companyName.message}</p>
            )}
          </div>

          {/* URL */}
          <div className="space-y-2">
            <Label htmlFor="url" className="text-white/80">
              Career Portal URL *
            </Label>
            <Input
              id="url"
              placeholder="https://careers.google.com"
              {...register("url")}
              className="bg-white/10 border-white/20 text-white placeholder:text-white/30 focus:border-purple-400"
            />
            {errors.url && (
              <p className="text-red-400 text-sm">{errors.url.message}</p>
            )}
          </div>

          {/* Logo Upload */}
          <div className="space-y-2">
            <Label className="text-white/80">Company Logo (optional)</Label>
            <div className="flex items-center gap-4">
              {logoPreview && (
                <div className="w-12 h-12 rounded-xl overflow-hidden border border-white/20 bg-white/10 flex-shrink-0">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={logoPreview}
                    alt="Logo preview"
                    className="w-full h-full object-contain"
                  />
                </div>
              )}
              <label className="flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl border border-dashed border-white/20 bg-white/5 cursor-pointer hover:bg-white/10 transition-colors">
                <Upload className="w-4 h-4 text-white/50" />
                <span className="text-sm text-white/50">
                  {logoFile ? logoFile.name : "Choose image"}
                </span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="hidden"
                />
              </label>
            </div>
          </div>

          {/* Submit */}
          <Button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white font-medium py-3 rounded-xl transition-all duration-200"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Adding...
              </>
            ) : (
              <>
                <Plus className="w-4 h-4 mr-2" />
                Add Portal
              </>
            )}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
