import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { trpc } from "@/lib/trpc";
import { RotateCcw, Trash2, LogOut, ArrowLeft } from "lucide-react";
import { useEffect, useState } from "react";
import { useLocation } from "wouter";
import { toast } from "sonner";
import { format } from "date-fns";
import { useLanguage } from "@/contexts/LanguageContext";

export default function Trash() {
  const [, setLocation] = useLocation();
  const utils = trpc.useUtils();
  const { t } = useLanguage();
  const [pinDialogOpen, setPinDialogOpen] = useState(false);
  const [pin, setPin] = useState("");
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [actionType, setActionType] = useState<"delete" | "permanentDelete" | null>(null);

  // Check if admin is authenticated
  useEffect(() => {
    const isAuthenticated = localStorage.getItem("adminAuthenticated");
    if (!isAuthenticated) {
      setLocation("/admin/login");
    }
  }, [setLocation]);

  const { data: trashedItems, isLoading } = trpc.customer.listTrash.useQuery();

  const restoreMutation = trpc.customer.restore.useMutation({
    onSuccess: () => {
      toast.success("Item restored successfully");
      utils.customer.listTrash.invalidate();
      utils.customer.list.invalidate();
      utils.customer.getStats.invalidate();
    },
    onError: (error: any) => {
      toast.error(`Restore failed: ${error.message}`);
    },
  });

  const deleteMutation = trpc.customer.delete.useMutation({
    onSuccess: () => {
      toast.success("Item moved to trash");
      setPinDialogOpen(false);
      setPin("");
      setSelectedId(null);
      utils.customer.listTrash.invalidate();
      utils.customer.getStats.invalidate();
    },
    onError: (error: any) => {
      toast.error(error.message === "Invalid PIN" ? "Invalid PIN" : `Delete failed: ${error.message}`);
    },
  });

  const permanentDeleteMutation = trpc.customer.permanentDelete.useMutation({
    onSuccess: () => {
      toast.success("Item permanently deleted");
      setPinDialogOpen(false);
      setPin("");
      setSelectedId(null);
      utils.customer.listTrash.invalidate();
    },
    onError: (error: any) => {
      toast.error(error.message === "Invalid PIN" ? "Invalid PIN" : `Permanent delete failed: ${error.message}`);
    },
  });

  const handleLogout = () => {
    localStorage.removeItem("adminAuthenticated");
    toast.success(t("admin.logoutSuccess"));
    setLocation("/");
  };

  const handleRestore = (id: number) => {
    restoreMutation.mutate({ id });
  };

  const handlePermanentDelete = (id: number) => {
    setSelectedId(id);
    setActionType("permanentDelete");
    setPinDialogOpen(true);
  };

  const handleConfirmAction = () => {
    if (!selectedId || !pin) return;

    if (actionType === "permanentDelete") {
      permanentDeleteMutation.mutate({ id: selectedId, pin });
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-black border-b border-yellow-500/20">
        <div className="container flex h-16 items-center justify-between">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setLocation("/admin/dashboard")}
              className="text-yellow-500 hover:text-yellow-400 hover:bg-yellow-500/10"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Dashboard
            </Button>
            <h1 className="text-xl font-bold text-yellow-500">Trash</h1>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={handleLogout}
            className="text-yellow-500 border-yellow-500 hover:bg-yellow-500 hover:text-black"
          >
            <LogOut className="w-4 h-4 mr-2" />
            {t("admin.logout")}
          </Button>
        </div>
      </header>

      {/* Main Content */}
      <div className="container py-8">
        <Card>
          <CardHeader>
            <CardTitle>Deleted Submissions</CardTitle>
            <CardDescription>
              Items in trash can be restored or permanently deleted
            </CardDescription>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <div className="text-center py-8 text-gray-500">Loading...</div>
            ) : !trashedItems || trashedItems.length === 0 ? (
              <div className="text-center py-8 text-gray-500">
                Trash is empty
              </div>
            ) : (
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Deleted Date</TableHead>
                      <TableHead>Business Name</TableHead>
                      <TableHead>Contact Name</TableHead>
                      <TableHead>Email</TableHead>
                      <TableHead>Phone</TableHead>
                      <TableHead>Description</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {trashedItems.map((item) => (
                      <TableRow key={item.id} className="bg-red-50/50">
                        <TableCell className="whitespace-nowrap">
                          {item.deletedAt ? format(new Date(item.deletedAt), "MMM d, yyyy HH:mm") : "—"}
                        </TableCell>
                        <TableCell className="font-medium">
                          {item.businessName}
                        </TableCell>
                        <TableCell>{item.contactName}</TableCell>
                        <TableCell>{item.email}</TableCell>
                        <TableCell>{item.phone || "—"}</TableCell>
                        <TableCell className="max-w-xs truncate">
                          {item.description}
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="flex gap-2 justify-end">
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => handleRestore(item.id)}
                              disabled={restoreMutation.isPending}
                              className="gap-2 text-green-600 border-green-600 hover:bg-green-50"
                            >
                              <RotateCcw className="w-4 h-4" />
                              Restore
                            </Button>
                            <Button
                              variant="destructive"
                              size="sm"
                              onClick={() => handlePermanentDelete(item.id)}
                              disabled={permanentDeleteMutation.isPending}
                              className="gap-2"
                            >
                              <Trash2 className="w-4 h-4" />
                              Delete Forever
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* PIN Confirmation Dialog */}
      <Dialog open={pinDialogOpen} onOpenChange={setPinDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Confirm Permanent Deletion</DialogTitle>
            <DialogDescription>
              This action cannot be undone. Enter your admin PIN to permanently delete this item.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="confirm-pin">Admin PIN</Label>
              <Input
                id="confirm-pin"
                type="password"
                inputMode="numeric"
                maxLength={4}
                placeholder="Enter 4-digit PIN"
                value={pin}
                onChange={(e) => setPin(e.target.value.replace(/\D/g, ""))}
                className="text-center text-2xl tracking-widest"
                autoFocus
              />
            </div>
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => {
                setPinDialogOpen(false);
                setPin("");
                setSelectedId(null);
              }}
            >
              Cancel
            </Button>
            <Button
              variant="destructive"
              onClick={handleConfirmAction}
              disabled={pin.length !== 4 || permanentDeleteMutation.isPending}
            >
              {permanentDeleteMutation.isPending ? "Deleting..." : "Delete Forever"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
