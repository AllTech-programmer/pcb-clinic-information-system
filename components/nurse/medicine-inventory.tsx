"use client"

import { useState, useEffect } from "react"
import { getMedicineInventory, dispenseMedicine } from "@/lib/supabase/db"

interface Medicine {
  id: string
  medicine_name: string
  dosage: string
  quantity: number
  unit: "tablet" | "capsule" | "syrup" | "tube" | "bottle"
  expiry_date: string
}

export function MedicineInventory() {
  const [medicines, setMedicines] = useState<Medicine[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchMedicines = async () => {
      try {
        setLoading(true)
        const data = await getMedicineInventory()
        setMedicines(data || [])
      } catch (err) {
        console.error("[v0] Error fetching medicines:", err)
      } finally {
        setLoading(false)
      }
    }

    fetchMedicines()
  }, [])

  const handleDispenseMedicine = async (id: string) => {
    try {
      await dispenseMedicine(id, 1)
      // Refresh the list
      const data = await getMedicineInventory()
      setMedicines(data || [])
    } catch (err) {
      console.error("[v0] Error dispensing medicine:", err)
    }
  }

  const getStatusColor = (quantity: number, status: string) => {
    if (status === "expired") return "bg-danger/10 text-danger border-danger/20"
    if (quantity < 10) return "bg-warning/10 text-warning border-warning/20"
    return "bg-accent/10 text-accent border-accent/20"
  }

  if (loading) {
    return <div className="text-center py-12 text-muted-foreground">Loading inventory...</div>
  }

  return (
    <div className="space-y-6">
      {/* Medicine Inventory Table */}
      <div className="card overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border">
              <th className="text-left py-3 px-4 font-semibold text-card-foreground">Medicine Name</th>
              <th className="text-left py-3 px-4 font-semibold text-card-foreground">Dosage</th>
              <th className="text-left py-3 px-4 font-semibold text-card-foreground">Quantity</th>
              <th className="text-left py-3 px-4 font-semibold text-card-foreground">Unit</th>
              <th className="text-left py-3 px-4 font-semibold text-card-foreground">Expiry Date</th>
              <th className="text-left py-3 px-4 font-semibold text-card-foreground">Status</th>
              <th className="text-left py-3 px-4 font-semibold text-card-foreground">Action</th>
            </tr>
          </thead>
          <tbody>
            {medicines.map((medicine) => {
              const isExpired = new Date(medicine.expiry_date) < new Date()
              return (
                <tr key={medicine.id} className="border-b border-border/50 hover:bg-muted/50">
                  <td className="py-3 px-4 text-foreground font-medium">{medicine.medicine_name}</td>
                  <td className="py-3 px-4 text-muted-foreground">-</td>
                  <td className="py-3 px-4 text-foreground font-semibold">{medicine.quantity}</td>
                  <td className="py-3 px-4 text-muted-foreground capitalize">{medicine.unit}</td>
                  <td className="py-3 px-4 text-muted-foreground">
                    {new Date(medicine.expiry_date).toLocaleDateString()}
                  </td>
                  <td className="py-3 px-4">
                    <span
                      className={`text-xs px-3 py-1 rounded-full border capitalize ${getStatusColor(
                        medicine.quantity,
                        isExpired ? "expired" : "ok",
                      )}`}
                    >
                      {isExpired ? "Expired" : medicine.quantity < 10 ? "Low Stock" : "In Stock"}
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    {!isExpired && medicine.quantity > 0 && (
                      <button
                        onClick={() => handleDispenseMedicine(medicine.id)}
                        className="text-xs text-primary hover:underline font-medium"
                      >
                        Dispense
                      </button>
                    )}
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>

      {medicines.length === 0 && (
        <div className="card text-center py-12">
          <p className="text-muted-foreground">No medicines in inventory.</p>
        </div>
      )}
    </div>
  )
}
