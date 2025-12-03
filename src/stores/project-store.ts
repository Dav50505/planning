import { create } from "zustand";
import { createClient } from "@/lib/supabase/client";
import type { Project, ProjectWithRelations } from "@/types/database";

interface ProjectFilters {
  status?: string;
  jurisdiction_id?: string;
  project_type_id?: string;
  search?: string;
}

interface ProjectState {
  projects: ProjectWithRelations[];
  currentProject: ProjectWithRelations | null;
  isLoading: boolean;
  filters: ProjectFilters;
  setProjects: (projects: ProjectWithRelations[]) => void;
  setCurrentProject: (project: ProjectWithRelations | null) => void;
  setIsLoading: (isLoading: boolean) => void;
  setFilters: (filters: ProjectFilters) => void;
  fetchProjects: () => Promise<void>;
  fetchProject: (id: string) => Promise<void>;
  createProject: (project: Partial<Project> & { user_id: string; project_name: string; project_type_id: string; jurisdiction_id: string; address: string; city: string; zip: string; owner_name: string }) => Promise<Project | null>;
  updateProject: (id: string, updates: Partial<Project>) => Promise<void>;
  deleteProject: (id: string) => Promise<void>;
}

export const useProjectStore = create<ProjectState>((set, get) => ({
  projects: [],
  currentProject: null,
  isLoading: false,
  filters: {},

  setProjects: (projects) => set({ projects }),
  setCurrentProject: (currentProject) => set({ currentProject }),
  setIsLoading: (isLoading) => set({ isLoading }),
  setFilters: (filters) => set({ filters }),

  fetchProjects: async () => {
    const supabase = createClient();
    set({ isLoading: true });

    try {
      const { filters } = get();
      let query = supabase
        .from("projects")
        .select(`
          *,
          jurisdiction:jurisdictions(*),
          project_type:project_types(*)
        `)
        .order("created_at", { ascending: false });

      if (filters.status) {
        query = query.eq("status", filters.status);
      }
      if (filters.jurisdiction_id) {
        query = query.eq("jurisdiction_id", filters.jurisdiction_id);
      }
      if (filters.project_type_id) {
        query = query.eq("project_type_id", filters.project_type_id);
      }
      if (filters.search) {
        query = query.or(
          `project_name.ilike.%${filters.search}%,address.ilike.%${filters.search}%`
        );
      }

      const { data, error } = await query;

      if (error) throw error;

      set({ projects: data || [], isLoading: false });
    } catch (error) {
      console.error("Error fetching projects:", error);
      set({ isLoading: false });
    }
  },

  fetchProject: async (id: string) => {
    const supabase = createClient();
    set({ isLoading: true });

    try {
      const { data, error } = await supabase
        .from("projects")
        .select(`
          *,
          jurisdiction:jurisdictions(*),
          project_type:project_types(*),
          documents(*),
          compiled_packages(*),
          portal_submissions(*)
        `)
        .eq("id", id)
        .single();

      if (error) throw error;

      set({ currentProject: data, isLoading: false });
    } catch (error) {
      console.error("Error fetching project:", error);
      set({ isLoading: false });
    }
  },

  createProject: async (project) => {
    const supabase = createClient();

    try {
      const { data, error } = await (supabase
        .from("projects") as any)
        .insert(project)
        .select()
        .single();

      if (error) throw error;

      // Refresh projects list
      await get().fetchProjects();

      return data;
    } catch (error) {
      console.error("Error creating project:", error);
      return null;
    }
  },

  updateProject: async (id: string, updates: Partial<Project>) => {
    const supabase = createClient();

    try {
      const { error } = await (supabase
        .from("projects") as any)
        .update(updates)
        .eq("id", id);

      if (error) throw error;

      // Refresh projects list
      await get().fetchProjects();

      // Update current project if it's the one being edited
      const { currentProject } = get();
      if (currentProject?.id === id) {
        await get().fetchProject(id);
      }
    } catch (error) {
      console.error("Error updating project:", error);
    }
  },

  deleteProject: async (id: string) => {
    const supabase = createClient();

    try {
      const { error } = await supabase.from("projects").delete().eq("id", id);

      if (error) throw error;

      // Refresh projects list
      await get().fetchProjects();

      // Clear current project if it was deleted
      const { currentProject } = get();
      if (currentProject?.id === id) {
        set({ currentProject: null });
      }
    } catch (error) {
      console.error("Error deleting project:", error);
    }
  },
}));

