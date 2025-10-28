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
import { Badge } from "@/components/ui/badge";
import { trpc } from "@/lib/trpc";
import { Trash2, LogOut } from "lucide-react";
import { useEffect } from "react";
import { useLocation } from "wouter";
import { toast } from "sonner";
import { format } from "date-fns";
import { useLanguage } from "@/contexts/LanguageContext";

export default function AdminDashboard() {
  const [, setLocation] = useLocation();
  const utils = trpc.useUtils();
  const { t } = useLanguage();

  // Check if admin is authenticated
  useEffect(() => {
    const isAuthenticated = localStorage.getItem("adminAuthenticated");
    if (!isAuthenticated) {
      setLocation("/admin/login");
    }
  }, [setLocation]);

  const { data: submissions, isLoading } = trpc.customer.list.useQuery();

  const deleteMutation = trpc.customer.delete.useMutation({
    onSuccess: () => {
      toast.success(t("admin.deleteSuccess"));
      utils.customer.list.invalidate();
    },
    onError: (error: any) => {
      toast.error(`${t("admin.deleteError")}: ${error.message}`);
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
    if (confirm(t("admin.deleteConfirm"))) {
      deleteMutation.mutate({ id });
    }
  };

  const handleStatusChange = (id: number, status: string) => {
    updateStatusMutation.mutate({ id, status });
  };

  const getStatusBadge = (status: string) => {
    const statusMap: Record<string, { variant: "default" | "secondary" | "destructive" | "outline", label: string }> = {
      pending: { variant: "outline", label: t("status.pending") },
      in_progress: { variant: "secondary", label: t("status.in_progress") },
      completed: { variant: "default", label: t("status.completed") },
    };
    const config = statusMap[status] || statusMap.pending;
    return <Badge variant={config.variant}>{config.label}</Badge>;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-black border-b border-yellow-500/20">
        <div className="container flex h-16 items-center justify-between">
          <h1 className="text-xl font-bold text-yellow-500">{t("admin.dashboard")}</h1>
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
    </div>
  );
}
