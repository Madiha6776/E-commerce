"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { Building2, Loader2, MapPin, Phone, Plus, Trash2, X } from "lucide-react";
import { getAddresses } from "@/features/checkout/apis/addresses.action";
import { addAddress, removeAddress } from "../apis/profile.api";
import { addressSchema, AddressType } from "../schemas/profile.schema";

const inputClass =
  "h-11 w-full rounded-xl border border-gray-200 bg-white px-4 text-sm outline-none focus:border-green-600 focus:ring-2 focus:ring-green-100";

export default function AddressesCom() {
  const queryClient = useQueryClient();
  const [showForm, setShowForm] = useState(false);
  const { data: addresses = [], isLoading } = useQuery({ queryKey: ["addresses"], queryFn: getAddresses });

  const refresh = () => queryClient.invalidateQueries({ queryKey: ["addresses"] });

  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<AddressType>({
    resolver: zodResolver(addressSchema),
  });

    async function onAdd(values: AddressType) {
    try {
      await addAddress(values);
      toast.success("Address added");
      reset();
      setShowForm(false);
      refresh();
    } catch (error) {
      toast.error((error as Error).message);
    }
  }

  const remove = useMutation({
    mutationFn: removeAddress,
    onSuccess: () => {
      toast.success("Address removed");
      refresh();
    },
    onError: (error) => toast.error(error.message),
  });


  return (
    <div>
      <div className="mb-5 flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold">My Addresses</h2>
          <p className="text-sm text-gray-500">Manage your saved delivery addresses</p>
        </div>
        <button
          onClick={() => setShowForm((v) => !v)}
          className="flex items-center gap-1.5 rounded-xl bg-green-600 px-4 py-2.5 text-sm font-semibold text-white shadow-md shadow-green-600/30 hover:bg-green-700"
        >
          {showForm ? <X className="size-4" /> : <Plus className="size-4" />}
          {showForm ? "Cancel" : "Add Address"}
        </button>
      </div>

      {/* Add form */}
      {showForm && (
        <form onSubmit={handleSubmit(onAdd)} noValidate className="mb-5 grid gap-4 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:grid-cols-2">
          {[
            { name: "name", placeholder: "Address name (e.g. Home)" },
            { name: "city", placeholder: "City" },
            { name: "details", placeholder: "Street, building, apartment" },
            { name: "phone", placeholder: "01xxxxxxxxx" },
          ].map((f) => (
            <div key={f.name}>
              <input placeholder={f.placeholder} className={inputClass} {...register(f.name as keyof AddressType)} />
              {errors[f.name as keyof AddressType] && (
                <p className="mt-1 text-xs text-red-500">{errors[f.name as keyof AddressType]?.message}</p>
              )}
            </div>
          ))}
          <button
            disabled={isSubmitting}
            className="flex h-11 items-center justify-center gap-2 rounded-xl bg-green-600 font-semibold text-white hover:bg-green-700 disabled:opacity-60 sm:col-span-2"
          >
            {isSubmitting && <Loader2 className="size-4 animate-spin" />} Save Address
          </button>
        </form>
      )}

      {/* List */}
      {isLoading ? (
        <p className="text-sm text-gray-500">Loading...</p>
      ) : addresses.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-gray-300 bg-white py-12 text-center text-gray-500">
          <MapPin className="mx-auto size-10 text-gray-300" />
          <p className="mt-3">No saved addresses yet</p>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {addresses.map((a) => (
            <div key={a._id} className="flex items-start gap-3 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
              <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-green-50 text-green-600">
                <MapPin className="size-5" />
              </span>
              <div className="flex-1">
                <p className="font-semibold">{a.name}</p>
                <p className="text-sm text-gray-500">{a.details}</p>
                <p className="mt-2 flex flex-wrap gap-4 text-xs text-gray-500">
                  <span className="flex items-center gap-1"><Phone className="size-3.5" /> {a.phone}</span>
                  <span className="flex items-center gap-1"><Building2 className="size-3.5" /> {a.city}</span>
                </p>
              </div>
              <button
                onClick={() => remove.mutate(a._id)}
                disabled={remove.isPending}
                aria-label="Remove address"
                className="grid size-9 place-items-center rounded-lg bg-gray-100 text-gray-500 hover:bg-red-50 hover:text-red-500"
              >
                {remove.isPending && remove.variables === a._id ? <Loader2 className="size-4 animate-spin" /> : <Trash2 className="size-4" />}
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
