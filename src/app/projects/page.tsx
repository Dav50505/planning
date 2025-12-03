"use client";

import * as React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Plus,
  Search,
  Filter,
  MoreHorizontal,
  MapPin,
  Calendar,
  Building2,
  FileStack,
  ChevronRight,
} from "lucide-react";
import { MainLayout } from "@/components/layout/main-layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Badge, StatusBadge } from "@/components/ui/badge";
import { EmptyState } from "@/components/ui/empty-state";
import { PageLoader } from "@/components/ui/loading";
import { useProjectStore } from "@/stores/project-store";
import { formatDate } from "@/lib/utils";

const statusCounts = {
  all: 0,
  draft: 0,
  submitted: 0,
  under_review: 0,
  approved: 0,
};

export default function ProjectsPage() {
  const { projects, isLoading, fetchProjects, setFilters, filters } =
    useProjectStore();
  const [searchQuery, setSearchQuery] = React.useState("");
  const [activeStatus, setActiveStatus] = React.useState("all");

  React.useEffect(() => {
    fetchProjects();
  }, [fetchProjects]);

  // Calculate status counts
  const counts = React.useMemo(() => {
    const counts = { ...statusCounts };
    counts.all = projects.length;
    projects.forEach((p) => {
      if (counts[p.status as keyof typeof counts] !== undefined) {
        counts[p.status as keyof typeof counts]++;
      }
    });
    return counts;
  }, [projects]);

  // Filter projects
  const filteredProjects = React.useMemo(() => {
    return projects.filter((p) => {
      if (activeStatus !== "all" && p.status !== activeStatus) return false;
      if (
        searchQuery &&
        !p.project_name.toLowerCase().includes(searchQuery.toLowerCase()) &&
        !p.address.toLowerCase().includes(searchQuery.toLowerCase())
      ) {
        return false;
      }
      return true;
    });
  }, [projects, activeStatus, searchQuery]);

  const statusTabs = [
    { key: "all", label: "All Projects", count: counts.all },
    { key: "draft", label: "Drafts", count: counts.draft },
    { key: "submitted", label: "Submitted", count: counts.submitted },
    { key: "under_review", label: "Under Review", count: counts.under_review },
    { key: "approved", label: "Approved", count: counts.approved },
  ];

  return (
    <MainLayout>
      {/* Page Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Projects</h1>
            <p className="mt-1 text-slate-500">
              Manage your permit applications and track their progress
            </p>
          </div>
          <Link href="/projects/new">
            <Button size="lg">
              <Plus className="mr-2 h-5 w-5" />
              New Project
            </Button>
          </Link>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          {
            label: "Total Projects",
            value: counts.all,
            icon: FileStack,
            color: "from-indigo-500 to-violet-500",
          },
          {
            label: "Under Review",
            value: counts.under_review,
            icon: Building2,
            color: "from-amber-500 to-orange-500",
          },
          {
            label: "Approved",
            value: counts.approved,
            icon: FileStack,
            color: "from-emerald-500 to-teal-500",
          },
          {
            label: "Drafts",
            value: counts.draft,
            icon: FileStack,
            color: "from-slate-400 to-slate-500",
          },
        ].map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <Card className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-500">{stat.label}</p>
                  <p className="mt-1 text-3xl font-bold text-slate-900">
                    {stat.value}
                  </p>
                </div>
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${stat.color}`}
                >
                  <stat.icon className="h-6 w-6 text-white" />
                </div>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Filters and Search */}
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        {/* Status Tabs */}
        <div className="flex gap-1 overflow-x-auto rounded-lg bg-slate-100 p-1">
          {statusTabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveStatus(tab.key)}
              className={`flex items-center gap-2 whitespace-nowrap rounded-md px-4 py-2 text-sm font-medium transition-all ${
                activeStatus === tab.key
                  ? "bg-white text-slate-900 shadow-sm"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              {tab.label}
              <span
                className={`rounded-full px-2 py-0.5 text-xs ${
                  activeStatus === tab.key
                    ? "bg-indigo-100 text-indigo-700"
                    : "bg-slate-200 text-slate-600"
                }`}
              >
                {tab.count}
              </span>
            </button>
          ))}
        </div>

        {/* Search */}
        <div className="relative w-full sm:w-80">
          <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
          <Input
            type="search"
            placeholder="Search projects..."
            className="pl-10"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      {/* Projects List */}
      {isLoading ? (
        <PageLoader />
      ) : filteredProjects.length === 0 ? (
        <EmptyState
          icon="folder"
          title="No projects yet"
          description="Create your first project to get started with permit submittals"
          action={{
            label: "Create Project",
            onClick: () => (window.location.href = "/projects/new"),
          }}
        />
      ) : (
        <div className="space-y-4">
          {filteredProjects.map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
            >
              <Link href={`/projects/${project.id}`}>
                <Card hoverable className="p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3">
                        <h3 className="text-lg font-semibold text-slate-900">
                          {project.project_name}
                        </h3>
                        <StatusBadge status={project.status} />
                      </div>
                      <div className="mt-2 flex flex-wrap items-center gap-4 text-sm text-slate-500">
                        <span className="flex items-center gap-1.5">
                          <MapPin className="h-4 w-4" />
                          {project.address}, {project.city}
                        </span>
                        <span className="flex items-center gap-1.5">
                          <Building2 className="h-4 w-4" />
                          {project.jurisdiction?.name || "Unknown Jurisdiction"}
                        </span>
                        <span className="flex items-center gap-1.5">
                          <Calendar className="h-4 w-4" />
                          {formatDate(project.created_at)}
                        </span>
                      </div>
                    </div>
                    <ChevronRight className="h-5 w-5 text-slate-400" />
                  </div>
                </Card>
              </Link>
            </motion.div>
          ))}
        </div>
      )}
    </MainLayout>
  );
}




