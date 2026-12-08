'use client';


import React, { createContext, useContext, useState, useEffect } from 'react';
import { supabase } from '../supabaseClient';
import { DEFAULT_SITE_DATA, loadSiteData, SiteData } from '../lib/siteData';
import { ServiceItem, Project, BlogPost, Testimonial, FAQItem, Feature, PageHeaderData, PageHeaderKeys, Brand } from '../types';

interface DataContextType {
  services: ServiceItem[];
  projects: Project[];
  blogPosts: BlogPost[];
  testimonials: Testimonial[];
  faqItems: FAQItem[];
  clientBrands: Brand[];
  heroSlides: any[];
  heroFeatures: Feature[];
  pageHeaders: Record<PageHeaderKeys, PageHeaderData>;
  maintenanceMode: boolean;
  updateData: (key: string, data: any) => void;
  saveToDb: (key: string, data: any) => Promise<void>;
  toggleMaintenance: (enabled: boolean) => Promise<void>;
  resetData: () => void;
  refresh: () => Promise<void>;
  loading: boolean;
}

// Fallback constants used only if DB is empty or fails initially
const DataContext = createContext<DataContextType | undefined>(undefined);

export const DataProvider = ({ children, initial = DEFAULT_SITE_DATA }: { children?: React.ReactNode; initial?: SiteData }) => {
  const [loading, setLoading] = useState(false);
  
  const [services, setServices] = useState<ServiceItem[]>(initial.services);
  const [projects, setProjects] = useState<Project[]>(initial.projects);
  const [blogPosts, setBlogPosts] = useState<BlogPost[]>(initial.blogPosts);
  const [testimonials, setTestimonials] = useState<Testimonial[]>(initial.testimonials);
  const [faqItems, setFaqItems] = useState<FAQItem[]>(initial.faqItems);
  const [clientBrands, setClientBrands] = useState<Brand[]>(initial.clientBrands);
  const [heroSlides, setHeroSlides] = useState<any[]>(initial.heroSlides);
  const [heroFeatures, setHeroFeatures] = useState<Feature[]>(initial.heroFeatures);
  const [pageHeaders, setPageHeaders] = useState<Record<PageHeaderKeys, PageHeaderData>>(initial.pageHeaders);
  const [maintenanceMode, setMaintenanceMode] = useState(initial.maintenanceMode);

  // Vuelve a leer la base de datos (lo usa el panel de administración para trabajar con datos frescos)
  const fetchData = async () => {
    setLoading(true);
    try {
      const d = await loadSiteData(supabase);
      setServices(d.services); setProjects(d.projects); setBlogPosts(d.blogPosts); setTestimonials(d.testimonials);
      setFaqItems(d.faqItems); setClientBrands(d.clientBrands); setHeroSlides(d.heroSlides); setHeroFeatures(d.heroFeatures);
      setPageHeaders(d.pageHeaders); setMaintenanceMode(d.maintenanceMode);
    } catch (error) {
      console.error('Error connecting to Supabase:', error);
    } finally {
      setLoading(false);
    }
  };

  // UPDATE LOCAL STATE (NO DB CALL)
  const updateData = (key: string, data: any) => {
    switch (key) {
      case 'services': setServices(data); break;
      case 'projects': setProjects(data); break;
      case 'blogPosts': setBlogPosts(data); break;
      case 'testimonials': setTestimonials(data); break;
      case 'faqItems': setFaqItems(data); break;
      case 'clientBrands': setClientBrands(data); break;
      case 'heroSlides': setHeroSlides(data); break;
      case 'heroFeatures': setHeroFeatures(data); break;
      case 'pageHeaders': setPageHeaders(data); break;
    }
  };

  // TOGGLE MAINTENANCE
  const toggleMaintenance = async (enabled: boolean) => {
      try {
        const { error } = await supabase.from('site_settings').upsert({
            key: 'maintenance_config',
            value: { enabled }
        });
        if (error) throw error;
        setMaintenanceMode(enabled);
      } catch (error: any) {
        console.error("Error updating maintenance mode:", error);
        alert("Error al actualizar estado de mantenimiento: " + error.message);
      }
  };

  // MANUAL SAVE TO DB
  const saveToDb = async (key: string, data: any) => {
    // Los artículos definidos en el código (ids 1000 en adelante) y su texto no existen en la base de datos: no se guardan.
    if (key === 'blogPosts') data = data.filter((r: any) => !(r.id >= 1000 && r.id < 100000000000)).map(({ body, ...r }: any) => r);
    // DB Update Logic
    try {
        if (key === 'pageHeaders') {
            // Special case: Object not Array
            const upserts = Object.keys(data).map(k => ({
                key: k,
                ...data[k as PageHeaderKeys]
            }));
            const { error } = await supabase.from('page_headers').upsert(upserts);
            if (error) throw error;
        } else {
            // General case: Arrays
            const tableNameMap: Record<string, string> = {
                'services': 'services',
                'projects': 'projects',
                'blogPosts': 'blog_posts',
                'testimonials': 'testimonials',
                'faqItems': 'faq_items',
                'clientBrands': 'client_brands',
                'heroSlides': 'hero_slides',
                'heroFeatures': 'hero_features'
            };

            const tableName = tableNameMap[key];
            if (!tableName) return;

            // 1. Get current IDs in DB
            const { data: currentDbData, error: fetchError } = await supabase.from(tableName).select('id');
            if (fetchError) throw fetchError;

            const currentIds = currentDbData?.map((r: any) => r.id) || [];
            const newIds = data.map((r: any) => r.id).filter((id: any) => id);
            
            // 2. Delete items that are no longer in the new data
            const idsToDelete = currentIds.filter((id: number) => !newIds.includes(id));
            if (idsToDelete.length > 0) {
                const { error: deleteError } = await supabase.from(tableName).delete().in('id', idsToDelete);
                if (deleteError) throw deleteError;
            }

            // 3. Upsert (Insert or Update) the rest
            const sanitizedData = data.map((item: any) => {
                const isTempId = item.id && item.id > 100000000000; // Heuristic for Date.now()
                // Si es un proyecto, asegurarnos de que los campos opcionales existan aunque sean null/vacíos para evitar errores de tipo si la columna existe
                if (key === 'projects') {
                    if (!item.gallery) item.gallery = [];
                    if (!item.scope) item.scope = [];
                }
                
                if (isTempId) {
                    const { id, ...rest } = item; // Remove temp ID to let Postgres generate one
                    return rest;
                }
                return item;
            });

            const { error: upsertError } = await supabase.from(tableName).upsert(sanitizedData);
            if (upsertError) throw upsertError;
        }
        
        // Success
        alert("Cambios guardados correctamente en la base de datos.");

    } catch (err: any) {
        console.error("Error saving to DB:", err);
        // Specialized error message for 400 (Bad Request) which usually means schema mismatch
        if (err.code === '400' || err.status === 400 || err.message?.includes('400') || err.message?.includes('column')) {
             alert(`¡ERROR DE BASE DE DATOS (400)!\n\nSupabase no encuentra las columnas nuevas.\n\nSOLUCIÓN:\n1. Ve al 'SQL Editor' en tu panel de Supabase.\n2. Copia y pega el código del archivo 'db_setup.sql' que he creado.\n3. Ejecútalo para crear las columnas 'gallery', 'description', etc.`);
        } else {
             alert(`Error guardando cambios: ${err.message}`);
        }
    }
  };

  const resetData = async () => {
    if(confirm("¿Recargar datos? Esto volverá a leer la base de datos y perderás cambios no guardados.")) {
        fetchData();
    }
  };

  return (
    <DataContext.Provider value={{
      services, projects, blogPosts, testimonials, faqItems, clientBrands, heroSlides, heroFeatures, pageHeaders, maintenanceMode,
      updateData, saveToDb, toggleMaintenance, resetData, refresh: fetchData, loading
    }}>
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => {
  const context = useContext(DataContext);
  if (context === undefined) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
};
