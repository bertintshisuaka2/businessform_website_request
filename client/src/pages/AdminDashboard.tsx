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
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { trpc } from "@/lib/trpc";
import { Trash2, LogOut, FileText, Trash } from "lucide-react";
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
import { Link } from "wouter";
import { useEffect, useState } from "react";
import { useLocation } from "wouter";
import { toast } from "sonner";
import { format } from "date-fns";
import { useLanguage } from "@/contexts/LanguageContext";

export default function AdminDashboard() {
  const [, setLocation] = useLocation();
  const utils = trpc.useUtils();
  const { t } = useLanguage();
  const [pinDialogOpen, setPinDialogOpen] = useState(false);
  const [pin, setPin] = useState("");
  const [selectedId, setSelectedId] = useState<number | null>(null);

  // Check if admin is authenticated
  useEffect(() => {
    const isAuthenticated = localStorage.getItem("adminAuthenticated");
    if (!isAuthenticated) {
      setLocation("/admin/login");
    }
  }, [setLocation]);

  const { data: submissions, isLoading } = trpc.customer.list.useQuery();
  const { data: stats } = trpc.customer.getStats.useQuery();

  const deleteMutation = trpc.customer.delete.useMutation({
    onSuccess: () => {
      toast.success("Item moved to trash");
      setPinDialogOpen(false);
      setPin("");
      setSelectedId(null);
      utils.customer.list.invalidate();
      utils.customer.getStats.invalidate();
    },
    onError: (error: any) => {
      toast.error(error.message === "Invalid PIN" ? "Invalid PIN" : `Delete failed: ${error.message}`);
    },
  });

  const updateStatusMutation = trpc.customer.updateStatus.useMutation({
    onSuccess: () => {
      utils.customer.list.invalidate();
    },
    onError: (error: any) => {
      toast.error(`Update failed: ${error.message}`);
    },
  });

  const handleLogout = () => {
    localStorage.removeItem("adminAuthenticated");
    toast.success(t("admin.logoutSuccess"));
    setLocation("/");
  };

  const handleDelete = (id: number) => {
    setSelectedId(id);
    setPinDialogOpen(true);
  };

  const handleConfirmDelete = () => {
    if (!selectedId || !pin) return;
    deleteMutation.mutate({ id: selectedId, pin });
  };

  const handleStatusChange = (id: number, status: string) => {
    updateStatusMutation.mutate({ id, status });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-black border-b border-yellow-500/20">
        <div className="container flex h-16 items-center justify-between">
          <h1 className="text-xl font-bold text-yellow-500">{t("admin.dashboard")}</h1>
          <div className="flex items-center gap-4">
            <Link href="/admin/trash">
              <Button
                variant="ghost"
                size="sm"
                className="text-yellow-500 hover:text-yellow-400 hover:bg-yellow-500/10"
              >
                <Trash className="w-4 h-4 mr-2" />
                Trash
              </Button>
            </Link>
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
        </div>
      </header>

      {/* Main Content */}
      <div className="container py-8 space-y-6">
        {/* Statistics Cards */}
        <div className="grid md:grid-cols-2 gap-6">
          {/* Total Submissions Card */}
          <Card className="bg-gradient-to-br from-blue-500 to-blue-600 text-white">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg font-medium">Total Submissions</CardTitle>
                <div className="p-3 bg-white/20 rounded-lg">
                  <FileText className="w-6 h-6" />
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-4xl font-bold">{stats?.totalSubmissions || 0}</div>
              <p className="text-blue-100 text-sm mt-2">Customer website requests</p>
            </CardContent>
          </Card>

          {/* Deleted Items Card */}
          <Card className="bg-gradient-to-br from-red-500 to-red-600 text-white">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg font-medium">Deleted Items</CardTitle>
                <div className="p-3 bg-white/20 rounded-lg">
                  <Trash className="w-6 h-6" />
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-4xl font-bold">{stats?.deletedCount || 0}</div>
              <p className="text-red-100 text-sm mt-2">Total submissions removed</p>
            </CardContent>
          </Card>
        </div>

        {/* Submissions Table */}
        <Card>
          <CardHeader>
            <CardTitle>{t("admin.submissions")}</CardTitle>
            <CardDescription>
              {t("admin.submissions.description")}
            </CardDescription>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <div className="text-center py-8 text-gray-500">{t("admin.loading")}</div>
            ) : !submissions || submissions.length === 0 ? (
              <div className="text-center py-8 text-gray-500">
                {t("admin.noSubmissions")}
              </div>
            ) : (
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>{t("admin.date")}</TableHead>
                      <TableHead>{t("admin.businessName")}</TableHead>
                      <TableHead>{t("admin.contactName")}</TableHead>
                      <TableHead>{t("admin.email")}</TableHead>
                      <TableHead>{t("admin.phone")}</TableHead>
                      <TableHead>{t("admin.description")}</TableHead>
                      <TableHead>{t("admin.status")}</TableHead>
                      <TableHead className="text-right">{t("admin.actions")}</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {submissions.map((submission) => (
                      <TableRow key={submission.id}>
                        <TableCell className="whitespace-nowrap">
                          {format(new Date(submission.createdAt), "MMM d, yyyy")}
                        </TableCell>
                        <TableCell className="font-medium">
                          {submission.businessName}
                        </TableCell>
                        <TableCell>{submission.contactName}</TableCell>
                        <TableCell>{submission.email}</TableCell>
                        <TableCell>{submission.phone || "—"}</TableCell>
                        <TableCell className="max-w-xs truncate">
                          {submission.description}
                        </TableCell>
                        <TableCell>
                          <Select
                            value={submission.status}
                            onValueChange={(value) => handleStatusChange(submission.id, value)}
                          >
                            <SelectTrigger className="w-[140px]">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="pending">{t("status.pending")}</SelectItem>
                              <SelectItem value="in_progress">{t("status.in_progress")}</SelectItem>
                              <SelectItem value="completed">{t("status.completed")}</SelectItem>
                            </SelectContent>
                          </Select>
                        </TableCell>
                        <TableCell className="text-right">
                          <Button
                            variant="destructive"
                            size="sm"
                            onClick={() => handleDelete(submission.id)}
                            disabled={deleteMutation.isPending}
                            className="gap-2"
                          >
                            <Trash2 className="w-4 h-4" />
                            Delete
                          </Button>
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
            <DialogTitle>Confirm Delete</DialogTitle>
            <DialogDescription>
              Enter your admin PIN to move this item to trash.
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
              onClick={handleConfirmDelete}
              disabled={pin.length !== 4 || deleteMutation.isPending}
            >
              {deleteMutation.isPending ? "Deleting..." : "Move to Trash"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
