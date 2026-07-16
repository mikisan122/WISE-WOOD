import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { usePortfolio, InstagramPost } from '../context/PortfolioContext';
import { PortfolioProject } from '../types';
import { 
  X, Plus, Edit2, Trash2, RotateCcw, Image, Save, Eye, Lock, Unlock, 
  Settings, Key, Layers, Palette, Grid, Tag, Folder, Sparkles, Check, 
  HelpCircle, Upload, Download, ExternalLink, Instagram, AlertTriangle
} from 'lucide-react';

interface AdminPanelProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function AdminPanel({ isOpen, onClose }: AdminPanelProps) {
  const { 
    projects, 
    instagramFeed, 
    instagramUsername, 
    isLoading,
    addProject, 
    updateProject, 
    deleteProject, 
    resetProjects,
    addInstagramPost,
    updateInstagramPost,
    deleteInstagramPost,
    resetInstagramFeed,
    updateInstagramUsername
  } = usePortfolio();

  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [activeTab, setActiveTab] = useState<'projects' | 'instagram'>('projects');
  
  // Project editing states
  const [editingProject, setEditingProject] = useState<PortfolioProject | null>(null);
  const [isAddingProject, setIsAddingProject] = useState(false);
  const [projectForm, setProjectForm] = useState({
    title: '',
    subtitle: '',
    category: 'Carpintería' as 'Carpintería' | 'Renders' | 'Arquitectura',
    image: '',
    description: '',
    type: '',
    client: '',
    location: '',
    year: new Date().getFullYear().toString(),
    area: '',
    materials: '',
    colors: [] as { name: string; hex: string }[]
  });

  // Color temp state for the color palette builder
  const [newColorName, setNewColorName] = useState('');
  const [newColorHex, setNewColorHex] = useState('#ffffff');

  // Instagram editing states
  const [editingIgPost, setEditingIgPost] = useState<InstagramPost | null>(null);
  const [isAddingIgPost, setIsAddingIgPost] = useState(false);
  const [igForm, setIgForm] = useState({
    imageUrl: '',
    likes: 0,
    comments: 0,
    caption: '',
    permalink: 'https://instagram.com'
  });

  // Notification state
  const [notification, setNotification] = useState<{ message: string; type: 'success' | 'error' } | null>(null);

  // Custom confirmation modal state
  const [confirmState, setConfirmState] = useState<{
    isOpen: boolean;
    title: string;
    message: string;
    onConfirm: () => void | Promise<void>;
  } | null>(null);

  const showNotification = (message: string, type: 'success' | 'error' = 'success') => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 3000);
  };

  // Drag and drop / local file upload states & handlers
  const [isDraggingProject, setIsDraggingProject] = useState(false);
  const [isDraggingIg, setIsDraggingIg] = useState(false);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>, target: 'project' | 'instagram') => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 5 * 1024 * 1024) {
      showNotification('La imagen es demasiado grande. Intenta con una menor a 5MB.', 'error');
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      const result = event.target?.result as string;
      if (target === 'project') {
        setProjectForm(prev => ({ ...prev, image: result }));
      } else {
        setIgForm(prev => ({ ...prev, imageUrl: result }));
      }
      showNotification('Imagen cargada correctamente');
    };
    reader.onerror = () => {
      showNotification('Error al leer el archivo', 'error');
    };
    reader.readAsDataURL(file);
  };

  const handleDragOver = (e: React.DragEvent, target: 'project' | 'instagram') => {
    e.preventDefault();
    if (target === 'project') {
      setIsDraggingProject(true);
    } else {
      setIsDraggingIg(true);
    }
  };

  const handleDragLeave = (target: 'project' | 'instagram') => {
    if (target === 'project') {
      setIsDraggingProject(false);
    } else {
      setIsDraggingIg(false);
    }
  };

  const handleDrop = (e: React.DragEvent, target: 'project' | 'instagram') => {
    e.preventDefault();
    if (target === 'project') {
      setIsDraggingProject(false);
    } else {
      setIsDraggingIg(false);
    }
    
    const file = e.dataTransfer.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      showNotification('Por favor selecciona un archivo de imagen válido', 'error');
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      showNotification('La imagen es demasiado grande. Intenta con una menor a 5MB.', 'error');
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      const result = event.target?.result as string;
      if (target === 'project') {
        setProjectForm(prev => ({ ...prev, image: result }));
      } else {
        setIgForm(prev => ({ ...prev, imageUrl: result }));
      }
      showNotification('Imagen cargada correctamente');
    };
    reader.readAsDataURL(file);
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === '1234' || password.toLowerCase() === 'admin') {
      setIsAuthenticated(true);
      setPasswordError('');
      showNotification('Sesión iniciada correctamente', 'success');
    } else {
      setPasswordError('Contraseña incorrecta. Pista: es "1234" o "admin"');
    }
  };

  const handleResetProjects = async () => {
    setConfirmState({
      isOpen: true,
      title: 'Restablecer Proyectos',
      message: '¿Estás seguro de que deseas restablecer los proyectos de fábrica? Se perderán todos los cambios personalizados.',
      onConfirm: async () => {
        await resetProjects();
        showNotification('Proyectos restablecidos correctamente');
        setConfirmState(null);
      }
    });
  };

  const handleResetInstagram = async () => {
    setConfirmState({
      isOpen: true,
      title: 'Restablecer Feed Social',
      message: '¿Estás seguro de que deseas restablecer el feed de Instagram de fábrica?',
      onConfirm: async () => {
        await resetInstagramFeed();
        showNotification('Feed de Instagram restablecido');
        setConfirmState(null);
      }
    });
  };

  // Color Palette Helpers
  const addColorToPalette = () => {
    if (!newColorName.trim()) return;
    setProjectForm(prev => ({
      ...prev,
      colors: [...prev.colors, { name: newColorName, hex: newColorHex }]
    }));
    setNewColorName('');
    setNewColorHex('#ffffff');
  };

  const removeColorFromPalette = (index: number) => {
    setProjectForm(prev => ({
      ...prev,
      colors: prev.colors.filter((_, i) => i !== index)
    }));
  };

  // Submit project
  const handleProjectSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!projectForm.title || !projectForm.image || !projectForm.description) {
      showNotification('Por favor completa los campos principales (Título, Imagen y Descripción)', 'error');
      return;
    }

    const formattedMaterials = projectForm.materials
      ? projectForm.materials.split(',').map(m => m.trim()).filter(Boolean)
      : [];

    const projectData = {
      title: projectForm.title,
      subtitle: projectForm.subtitle,
      category: projectForm.category,
      image: projectForm.image,
      description: projectForm.description,
      type: projectForm.type || 'Proyecto de Diseño',
      client: projectForm.client || 'Privado',
      location: projectForm.location || 'México',
      year: projectForm.year,
      area: projectForm.area || undefined,
      materials: formattedMaterials.length > 0 ? formattedMaterials : undefined,
      colors: projectForm.colors.length > 0 ? projectForm.colors : undefined
    };

    try {
      if (editingProject) {
        await updateProject(editingProject.id, projectData);
        showNotification('Proyecto actualizado con éxito');
      } else {
        await addProject(projectData);
        showNotification('Proyecto creado con éxito');
      }
      closeProjectForm();
    } catch (err) {
      showNotification('Error al guardar el proyecto', 'error');
    }
  };

  const startEditProject = (p: PortfolioProject) => {
    setEditingProject(p);
    setProjectForm({
      title: p.title,
      subtitle: p.subtitle,
      category: p.category,
      image: p.image,
      description: p.description,
      type: p.type || '',
      client: p.client || '',
      location: p.location || '',
      year: p.year || '',
      area: p.area || '',
      materials: p.materials ? p.materials.join(', ') : '',
      colors: p.colors || []
    });
    setIsAddingProject(true);
  };

  const closeProjectForm = () => {
    setIsAddingProject(false);
    setEditingProject(null);
    setProjectForm({
      title: '',
      subtitle: '',
      category: 'Carpintería',
      image: '',
      description: '',
      type: '',
      client: '',
      location: '',
      year: new Date().getFullYear().toString(),
      area: '',
      materials: '',
      colors: []
    });
  };

  const handleDeleteProject = async (id: string, name: string) => {
    setConfirmState({
      isOpen: true,
      title: 'Eliminar Proyecto',
      message: `¿Estás seguro de que deseas eliminar el proyecto "${name}"? Esta acción no se puede deshacer.`,
      onConfirm: async () => {
        await deleteProject(id);
        showNotification('Proyecto eliminado');
        setConfirmState(null);
      }
    });
  };

  // Submit Instagram
  const handleIgSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!igForm.imageUrl || !igForm.caption) {
      showNotification('Por favor completa la URL de la imagen y la descripción', 'error');
      return;
    }

    const postData = {
      imageUrl: igForm.imageUrl,
      likes: Number(igForm.likes) || 0,
      comments: Number(igForm.comments) || 0,
      caption: igForm.caption,
      permalink: igForm.permalink || 'https://instagram.com'
    };

    try {
      if (editingIgPost) {
        await updateInstagramPost(editingIgPost.id, postData);
        showNotification('Publicación de Instagram actualizada');
      } else {
        await addInstagramPost(postData);
        showNotification('Publicación de Instagram añadida');
      }
      closeIgForm();
    } catch (err) {
      showNotification('Error al guardar la publicación', 'error');
    }
  };

  const startEditIg = (post: InstagramPost) => {
    setEditingIgPost(post);
    setIgForm({
      imageUrl: post.imageUrl,
      likes: post.likes,
      comments: post.comments,
      caption: post.caption,
      permalink: post.permalink
    });
    setIsAddingIgPost(true);
  };

  const closeIgForm = () => {
    setIsAddingIgPost(false);
    setEditingIgPost(null);
    setIgForm({
      imageUrl: '',
      likes: 0,
      comments: 0,
      caption: '',
      permalink: 'https://instagram.com'
    });
  };

  const handleDeleteIg = async (id: string) => {
    setConfirmState({
      isOpen: true,
      title: 'Eliminar Publicación',
      message: '¿Estás seguro de que deseas eliminar esta publicación de Instagram? Esta acción no se puede deshacer.',
      onConfirm: async () => {
        await deleteInstagramPost(id);
        showNotification('Publicación eliminada');
        setConfirmState(null);
      }
    });
  };

  const handleExportData = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify({ projects, instagramFeed, instagramUsername }, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `wisewood_backup_${new Date().toISOString().split('T')[0]}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
    showNotification('Respaldo JSON descargado');
  };

  const handleImportData = (e: React.ChangeEvent<HTMLInputElement>) => {
    const fileReader = new FileReader();
    if (e.target.files && e.target.files[0]) {
      fileReader.readAsText(e.target.files[0], "UTF-8");
      fileReader.onload = (event) => {
        try {
          const parsed = JSON.parse(event.target?.result as string);
          if (parsed.projects && Array.isArray(parsed.projects)) {
            localStorage.setItem('ww_projects', JSON.stringify(parsed.projects));
            if (parsed.instagramFeed && Array.isArray(parsed.instagramFeed)) {
              localStorage.setItem('ww_instagram_feed', JSON.stringify(parsed.instagramFeed));
            }
            if (parsed.instagramUsername) {
              localStorage.setItem('ww_instagram_username', parsed.instagramUsername);
            }
            showNotification('Datos importados con éxito. Recargando página...', 'success');
            setTimeout(() => window.location.reload(), 1500);
          } else {
            showNotification('El archivo JSON no tiene el formato correcto', 'error');
          }
        } catch (error) {
          showNotification('Error al analizar el archivo JSON', 'error');
        }
      };
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-150 flex justify-end bg-brand-black/90 backdrop-blur-md"
        >
          {/* Overlay click block to close */}
          <div className="absolute inset-0 -z-10" onClick={onClose} />

          {/* CMS Main Box */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 180 }}
            className="w-full max-w-4xl h-screen bg-brand-black border-l border-white/10 flex flex-col overflow-hidden relative shadow-2xl"
          >
            {/* Header */}
            <div className="p-6 border-b border-white/10 flex items-center justify-between bg-brand-gray-dark/40">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 rounded-xs bg-brand-accent flex items-center justify-center text-brand-black">
                  <Settings size={16} className="animate-spin-slow" />
                </div>
                <div>
                  <h2 className="font-display font-bold text-lg text-brand-white uppercase tracking-wider">
                    Panel de Administración (CMS)
                  </h2>
                  <p className="text-[10px] text-brand-accent tracking-widest uppercase">
                    Gestión asíncrona de contenidos
                  </p>
                </div>
              </div>
              <button
                id="cms-close-button"
                onClick={onClose}
                className="w-10 h-10 border border-white/10 hover:border-brand-accent hover:text-brand-accent text-brand-white rounded-xs flex items-center justify-center transition-colors cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            {/* Notification Alert */}
            <AnimatePresence>
              {notification && (
                <motion.div
                  initial={{ opacity: 0, y: -15, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -15, scale: 0.95 }}
                  className={`absolute top-20 right-6 z-20 px-4 py-2.5 rounded-xs border text-xs font-semibold flex items-center space-x-2 shadow-lg ${
                    notification.type === 'success'
                      ? 'bg-brand-accent/10 border-brand-accent text-brand-accent'
                      : 'bg-red-500/10 border-red-500 text-red-400'
                  }`}
                >
                  <Sparkles size={14} />
                  <span>{notification.message}</span>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Content Area */}
            {!isAuthenticated ? (
              /* LOGIN FORM */
              <div className="flex-1 flex flex-col items-center justify-center p-8 max-w-md mx-auto w-full">
                <div className="w-16 h-16 rounded-full bg-white/5 border border-white/10 flex items-center justify-center mb-6 text-brand-accent">
                  <Lock size={28} />
                </div>
                <h3 className="font-display text-lg text-brand-white font-medium text-center mb-2">
                  Área Restringida
                </h3>
                <p className="text-xs text-brand-gray-medium text-center mb-8">
                  Ingresa las credenciales para poder editar los contenidos de tu portafolio y redes sociales en tiempo real.
                </p>

                <form onSubmit={handleLogin} className="w-full space-y-4">
                  <div>
                    <label className="block text-[9px] uppercase tracking-widest text-brand-accent font-bold mb-2">
                      Contraseña de Acceso
                    </label>
                    <input
                      id="cms-pass-input"
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Contraseña (pista: 1234 o admin)"
                      className="w-full bg-white/5 border border-white/15 px-4 py-3 rounded-xs text-sm text-brand-white focus:outline-none focus:border-brand-accent transition-colors"
                    />
                    {passwordError && (
                      <p className="text-[11px] text-red-400 mt-1.5 font-medium">{passwordError}</p>
                    )}
                  </div>

                  <button
                    id="cms-login-btn"
                    type="submit"
                    className="w-full bg-brand-accent text-brand-black py-3.5 rounded-xs text-xs font-bold uppercase tracking-widest hover:bg-brand-white hover:text-brand-black transition-colors duration-300 cursor-pointer flex items-center justify-center space-x-2"
                  >
                    <Unlock size={14} />
                    <span>Desbloquear Consola</span>
                  </button>
                </form>
              </div>
            ) : (
              /* CMS DESKTOP CONSOLE */
              <div className="flex-1 flex flex-col overflow-hidden">
                {/* Tabs & Utilities Bar */}
                <div className="px-6 py-4 border-b border-white/10 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 bg-brand-gray-dark/15">
                  {/* Tab Selector */}
                  <div className="flex bg-white/5 p-1 rounded-xs border border-white/10 max-w-xs">
                    <button
                      id="cms-tab-projects"
                      onClick={() => setActiveTab('projects')}
                      className={`flex-1 py-1.5 px-4 text-[10px] font-bold uppercase tracking-wider rounded-xs transition-all ${
                        activeTab === 'projects'
                          ? 'bg-brand-accent text-brand-black font-semibold'
                          : 'text-zinc-400 hover:text-brand-white'
                      }`}
                    >
                      Proyectos ({projects.length})
                    </button>
                    <button
                      id="cms-tab-instagram"
                      onClick={() => setActiveTab('instagram')}
                      className={`flex-1 py-1.5 px-4 text-[10px] font-bold uppercase tracking-wider rounded-xs transition-all ${
                        activeTab === 'instagram'
                          ? 'bg-brand-accent text-brand-black font-semibold'
                          : 'text-zinc-400 hover:text-brand-white'
                      }`}
                    >
                      Feed Social ({instagramFeed.length})
                    </button>
                  </div>


                </div>

                {/* Main scrollable body */}
                <div className="flex-1 overflow-y-auto p-6 space-y-6">
                  {isLoading && (
                    <div className="absolute inset-0 bg-brand-black/70 backdrop-blur-xs z-30 flex flex-col items-center justify-center space-y-3">
                      <div className="w-10 h-10 border-2 border-brand-accent border-t-transparent rounded-full animate-spin" />
                      <p className="text-[10px] uppercase tracking-widest text-brand-accent font-bold">
                        Sincronizando Base de Datos...
                      </p>
                    </div>
                  )}

                  {activeTab === 'projects' ? (
                    /* PROJECTS TAB VIEW */
                    <div className="space-y-6">
                      {/* Projects Section Header */}
                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="text-xs uppercase tracking-widest font-bold text-brand-white">
                            Catálogo de Proyectos
                          </h4>
                          <p className="text-[10px] text-zinc-400 mt-1">
                            Añade tus obras y renders para mostrarlos en el bento-grid de la página principal.
                          </p>
                        </div>
                        {!isAddingProject && (
                          <button
                            id="cms-add-project-btn"
                            onClick={() => setIsAddingProject(true)}
                            className="bg-brand-accent text-brand-black hover:bg-brand-white hover:text-brand-black px-4 py-2 text-[10px] uppercase tracking-widest font-bold rounded-xs transition-colors duration-300 flex items-center space-x-1 cursor-pointer"
                          >
                            <Plus size={12} />
                            <span>Añadir Obra</span>
                          </button>
                        )}
                      </div>

                      {isAddingProject ? (
                        /* PROJECT ADD/EDIT FORM */
                        <form onSubmit={handleProjectSubmit} className="bg-brand-gray-dark border border-white/10 p-6 rounded-xs space-y-6">
                          <div className="flex justify-between items-center border-b border-white/10 pb-4">
                            <h5 className="font-display text-sm font-semibold text-brand-white flex items-center gap-1.5">
                              <Sparkles size={14} className="text-brand-accent" />
                              {editingProject ? 'Editar Proyecto Existente' : 'Nuevo Proyecto para Portafolio'}
                            </h5>
                            <button
                              id="cms-cancel-project-form-btn"
                              type="button"
                              onClick={closeProjectForm}
                              className="text-xs text-zinc-400 hover:text-brand-white cursor-pointer uppercase tracking-wider"
                            >
                              Cancelar
                            </button>
                          </div>

                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {/* Category */}
                            <div>
                              <label className="block text-[9px] uppercase tracking-widest text-brand-accent font-bold mb-1.5">
                                Categoría
                              </label>
                              <select
                                value={projectForm.category}
                                onChange={(e) => setProjectForm(prev => ({ ...prev, category: e.target.value as any }))}
                                className="w-full bg-brand-black border border-white/15 p-2.5 rounded-xs text-xs text-brand-white focus:outline-none focus:border-brand-accent"
                              >
                                <option value="Carpintería">Carpintería de Autor</option>
                                <option value="Renders">Visualización Renders 3D</option>
                                <option value="Arquitectura">Arquitectura y Obra</option>
                              </select>
                            </div>

                            {/* Title */}
                            <div>
                              <label className="block text-[9px] uppercase tracking-widest text-brand-accent font-bold mb-1.5">
                                Título del Proyecto *
                              </label>
                              <input
                                type="text"
                                value={projectForm.title}
                                onChange={(e) => setProjectForm(prev => ({ ...prev, title: e.target.value }))}
                                placeholder="Ej. Puerta Monumental de Cedro"
                                className="w-full bg-brand-black border border-white/15 p-2.5 rounded-xs text-xs text-brand-white focus:outline-none focus:border-brand-accent"
                                required
                              />
                            </div>

                            {/* Subtitle */}
                            <div>
                              <label className="block text-[9px] uppercase tracking-widest text-brand-accent font-bold mb-1.5">
                                Subtítulo o Vibe
                              </label>
                              <input
                                type="text"
                                value={projectForm.subtitle}
                                onChange={(e) => setProjectForm(prev => ({ ...prev, subtitle: e.target.value }))}
                                placeholder="Ej. Acceso contemporáneo de alta escala"
                                className="w-full bg-brand-black border border-white/15 p-2.5 rounded-xs text-xs text-brand-white focus:outline-none focus:border-brand-accent"
                              />
                            </div>

                            {/* Image (File Upload or URL) */}
                            <div>
                              <label className="block text-[9px] uppercase tracking-widest text-brand-accent font-bold mb-1.5 flex justify-between items-center">
                                <span>Imagen del Proyecto *</span>
                                <span className="text-[8px] text-zinc-400">Sube un archivo o ingresa URL</span>
                              </label>
                              
                              {/* Drag & Drop Zone */}
                              <div
                                onDragOver={(e) => handleDragOver(e, 'project')}
                                onDragLeave={() => handleDragLeave('project')}
                                onDrop={(e) => handleDrop(e, 'project')}
                                className={`relative border border-dashed rounded-xs transition-all duration-300 flex flex-col items-center justify-center p-4 min-h-[140px] text-center cursor-pointer ${
                                  isDraggingProject 
                                    ? 'border-brand-accent bg-brand-accent/10' 
                                    : 'border-white/15 bg-brand-black hover:border-white/30'
                                }`}
                                onClick={(e) => {
                                  // Avoid triggering file open when clicking delete button or group overlay
                                  if ((e.target as HTMLElement).closest('.stop-click-prop')) return;
                                  document.getElementById('project-file-input')?.click();
                                }}
                              >
                                {projectForm.image ? (
                                  <div className="relative w-full h-32 group rounded-xs overflow-hidden">
                                    <img 
                                      src={projectForm.image} 
                                      alt="Vista previa del proyecto" 
                                      className="w-full h-full object-cover"
                                    />
                                    <div className="absolute inset-0 bg-brand-black/75 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center space-y-2">
                                      <Upload size={20} className="text-brand-accent animate-bounce" />
                                      <span className="text-[10px] uppercase tracking-widest text-brand-white font-bold">Cambiar Imagen</span>
                                      <span className="text-[8px] text-zinc-400">Haz clic o arrastra otra imagen</span>
                                    </div>
                                    
                                    {/* Quick remove button */}
                                    <button
                                      type="button"
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        setProjectForm(prev => ({ ...prev, image: '' }));
                                      }}
                                      className="stop-click-prop absolute top-2 right-2 p-1.5 bg-brand-black/80 hover:bg-red-500 text-brand-white rounded-xs transition-colors cursor-pointer"
                                      title="Quitar imagen"
                                    >
                                      <X size={12} />
                                    </button>
                                  </div>
                                ) : (
                                  <div className="flex flex-col items-center justify-center space-y-2 py-4 w-full h-full">
                                    <div className="p-3 rounded-full bg-white/5 text-brand-accent border border-white/5">
                                      <Upload size={20} />
                                    </div>
                                    <div>
                                      <p className="text-xs text-brand-white font-semibold">Sube una imagen desde tu dispositivo</p>
                                      <p className="text-[10px] text-zinc-400 mt-1">Haz clic para buscar, o arrastra y suelta el archivo aquí</p>
                                    </div>
                                    <span className="text-[8px] text-zinc-500 font-mono uppercase">PNG, JPG, WEBP de hasta 5MB</span>
                                  </div>
                                )}
                                
                                <input
                                  id="project-file-input"
                                  type="file"
                                  accept="image/*"
                                  onChange={(e) => handleImageUpload(e, 'project')}
                                  className="hidden"
                                />
                              </div>

                              {/* Manual URL Input toggle / details */}
                              <details className="mt-3 group">
                                <summary className="text-[9px] uppercase tracking-widest text-zinc-400 hover:text-brand-accent cursor-pointer transition-colors focus:outline-none select-none list-none flex items-center gap-1">
                                  <span className="transition-transform group-open:rotate-90">▶</span>
                                  <span>O pegar URL directa de imagen</span>
                                </summary>
                                <div className="mt-2 space-y-2">
                                  <input
                                    type="text"
                                    value={projectForm.image}
                                    onChange={(e) => setProjectForm(prev => ({ ...prev, image: e.target.value }))}
                                    placeholder="Ej. https://images.unsplash.com/... o un path"
                                    className="w-full bg-brand-black border border-white/15 p-2 rounded-xs text-xs text-brand-white focus:outline-none focus:border-brand-accent"
                                  />
                                  {/* Suggestions palette */}
                                  <div className="flex gap-1.5 overflow-x-auto pb-1">
                                    {[
                                      { label: "Maderas", url: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=800&q=80" },
                                      { label: "Render", url: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=800&q=80" },
                                      { label: "Cocina", url: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80" },
                                      { label: "Carpintería", url: "https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=800&q=80" }
                                    ].map(sug => (
                                      <button
                                        key={sug.label}
                                        type="button"
                                        onClick={() => setProjectForm(prev => ({ ...prev, image: sug.url }))}
                                        className="bg-white/5 hover:bg-brand-accent/20 border border-white/10 hover:border-brand-accent px-2 py-0.5 text-[8px] uppercase tracking-wider text-zinc-300 rounded-xs transition-colors cursor-pointer whitespace-nowrap"
                                      >
                                        + {sug.label}
                                      </button>
                                    ))}
                                  </div>
                                </div>
                              </details>
                            </div>
                          </div>

                          {/* Description */}
                          <div>
                            <label className="block text-[9px] uppercase tracking-widest text-brand-accent font-bold mb-1.5">
                              Concepto y Descripción *
                            </label>
                            <textarea
                              value={projectForm.description}
                              onChange={(e) => setProjectForm(prev => ({ ...prev, description: e.target.value }))}
                              placeholder="Describe la obra, el reto de diseño y por qué es un proyecto único..."
                              rows={3}
                              className="w-full bg-brand-black border border-white/15 p-2.5 rounded-xs text-xs text-brand-white focus:outline-none focus:border-brand-accent resize-none"
                              required
                            />
                          </div>

                          {/* Detail specifications */}
                          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                            <div>
                              <label className="block text-[9px] uppercase tracking-widest text-zinc-400 font-bold mb-1">
                                Tipo de Proyecto
                              </label>
                              <input
                                type="text"
                                value={projectForm.type}
                                onChange={(e) => setProjectForm(prev => ({ ...prev, type: e.target.value }))}
                                placeholder="Ej. Puerta Residencial"
                                className="w-full bg-brand-black border border-white/15 p-2 rounded-xs text-xs text-brand-white focus:outline-none focus:border-brand-accent"
                              />
                            </div>
                            <div>
                              <label className="block text-[9px] uppercase tracking-widest text-zinc-400 font-bold mb-1">
                                Cliente
                              </label>
                              <input
                                type="text"
                                value={projectForm.client}
                                onChange={(e) => setProjectForm(prev => ({ ...prev, client: e.target.value }))}
                                placeholder="Ej. Residencial Privado"
                                className="w-full bg-brand-black border border-white/15 p-2 rounded-xs text-xs text-brand-white focus:outline-none focus:border-brand-accent"
                              />
                            </div>
                            <div>
                              <label className="block text-[9px] uppercase tracking-widest text-zinc-400 font-bold mb-1">
                                Ubicación
                              </label>
                              <input
                                type="text"
                                value={projectForm.location}
                                onChange={(e) => setProjectForm(prev => ({ ...prev, location: e.target.value }))}
                                placeholder="Ej. CDMX"
                                className="w-full bg-brand-black border border-white/15 p-2 rounded-xs text-xs text-brand-white focus:outline-none focus:border-brand-accent"
                              />
                            </div>
                            <div>
                              <label className="block text-[9px] uppercase tracking-widest text-zinc-400 font-bold mb-1">
                                Año
                              </label>
                              <input
                                type="text"
                                value={projectForm.year}
                                onChange={(e) => setProjectForm(prev => ({ ...prev, year: e.target.value }))}
                                placeholder="Ej. 2026"
                                className="w-full bg-brand-black border border-white/15 p-2 rounded-xs text-xs text-brand-white focus:outline-none focus:border-brand-accent"
                              />
                            </div>
                          </div>

                          {/* Materials list */}
                          <div>
                            <label className="block text-[9px] uppercase tracking-widest text-brand-accent font-bold mb-1">
                              Materiales y Características (separados por comas)
                            </label>
                            <input
                              type="text"
                              value={projectForm.materials}
                              onChange={(e) => setProjectForm(prev => ({ ...prev, materials: e.target.value }))}
                              placeholder="Ej. Madera de Tzalam, Herrajes Ocultos, Luz LED"
                              className="w-full bg-brand-black border border-white/15 p-2.5 rounded-xs text-xs text-brand-white focus:outline-none focus:border-brand-accent"
                            />
                          </div>

                          {/* Submit controls */}
                          <div className="pt-4 border-t border-white/10 flex justify-end space-x-3">
                            <button
                              id="cms-cancel-sub-btn"
                              type="button"
                              onClick={closeProjectForm}
                              className="px-6 py-3 border border-white/10 hover:border-white/25 text-brand-white text-[10px] uppercase tracking-widest font-bold rounded-xs transition-colors cursor-pointer"
                            >
                              Volver a la Lista
                            </button>
                            <button
                              id="cms-save-project-btn"
                              type="submit"
                              className="bg-brand-accent text-brand-black hover:bg-brand-white hover:text-brand-black px-8 py-3 text-[10px] uppercase tracking-widest font-extrabold rounded-xs transition-all duration-300 shadow-md flex items-center space-x-2 cursor-pointer"
                            >
                              <Save size={12} />
                              <span>{editingProject ? 'Guardar Cambios' : 'Crear Proyecto'}</span>
                            </button>
                          </div>
                        </form>
                      ) : (
                        /* PROJECTS TABLE/LIST */
                        <div className="space-y-3">
                          {projects.length === 0 ? (
                            <div className="text-center py-12 border border-dashed border-white/10 rounded-xs">
                              <Folder size={32} className="mx-auto text-zinc-600 mb-3" />
                              <p className="text-xs text-zinc-400 font-semibold uppercase tracking-wider">No hay proyectos</p>
                              <p className="text-[10px] text-zinc-500 mt-1">Utiliza el botón de arriba para crear tu primer proyecto.</p>
                            </div>
                          ) : (
                            <div className="grid grid-cols-1 gap-3">
                              {projects.map((p) => (
                                <div 
                                  key={p.id}
                                  className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between p-4 bg-brand-gray-dark border border-white/5 hover:border-white/15 transition-all rounded-xs gap-4"
                                >
                                  {/* Thumbnail & Title */}
                                  <div className="flex items-center space-x-4">
                                    <div className="w-16 h-12 bg-brand-black rounded-xs overflow-hidden border border-white/10 flex-shrink-0">
                                      <img src={p.image} alt={p.title} className="w-full h-full object-cover" />
                                    </div>
                                    <div className="min-w-0">
                                      <div className="flex items-center space-x-2">
                                        <span className="text-[8px] bg-brand-accent/15 border border-brand-accent/20 text-brand-accent px-1.5 py-0.5 rounded-xs font-bold uppercase tracking-wider">
                                          {p.category}
                                        </span>
                                        <span className="text-[9px] text-zinc-400 font-mono">ID: {p.id}</span>
                                      </div>
                                      <h5 className="font-display font-bold text-sm text-brand-white truncate mt-1">
                                        {p.title}
                                      </h5>
                                      <p className="text-xs text-zinc-300 truncate font-semibold">
                                        {p.subtitle}
                                      </p>
                                    </div>
                                  </div>

                                  {/* Actions */}
                                  <div className="flex items-center space-x-2 justify-end">
                                    <button
                                      id={`cms-edit-btn-${p.id}`}
                                      onClick={() => startEditProject(p)}
                                      className="p-2 border border-white/10 hover:border-brand-accent text-zinc-400 hover:text-brand-accent rounded-xs transition-colors cursor-pointer"
                                      title="Editar"
                                    >
                                      <Edit2 size={13} />
                                    </button>
                                    <button
                                      id={`cms-delete-btn-${p.id}`}
                                      onClick={() => handleDeleteProject(p.id, p.title)}
                                      className="p-2 border border-white/10 hover:border-red-400 text-zinc-400 hover:text-red-400 rounded-xs transition-colors cursor-pointer"
                                      title="Eliminar"
                                    >
                                      <Trash2 size={13} />
                                    </button>
                                  </div>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  ) : (
                    /* INSTAGRAM TAB VIEW */
                    <div className="space-y-6">
                      {/* Social Setup & Feed manager */}
                      <div className="bg-brand-gray-dark border border-white/5 p-6 rounded-xs space-y-4">
                        <h4 className="text-xs uppercase tracking-widest font-bold text-brand-white flex items-center gap-1.5">
                          <Instagram size={14} className="text-brand-accent" />
                          Configuración del Canal de Instagram
                        </h4>
                        <p className="text-[10px] text-zinc-400 leading-relaxed">
                          Ingresa tu identificador de Instagram. Las fotos se renderizan dinámicamente simulando la API oficial en el pie de página de tu sitio.
                        </p>

                        <div className="flex gap-3 max-w-md">
                          <input
                            type="text"
                            value={instagramUsername}
                            onChange={(e) => updateInstagramUsername(e.target.value)}
                            placeholder="Ej. @arq.olivermerancio"
                            className="flex-1 bg-brand-black border border-white/15 px-3 py-2 rounded-xs text-xs text-brand-white focus:outline-none focus:border-brand-accent font-semibold"
                          />
                          <div className="bg-brand-accent/15 border border-brand-accent/20 px-3 py-2 text-brand-accent rounded-xs text-xs font-bold flex items-center">
                            Canal Activo
                          </div>
                        </div>
                      </div>

                      {/* Social Feed List */}
                      <div className="space-y-6">
                        <div className="flex items-center justify-between">
                          <div>
                            <h4 className="text-xs uppercase tracking-widest font-bold text-brand-white">
                              Publicaciones en el Feed Social
                            </h4>
                            <p className="text-[10px] text-zinc-400 mt-1">
                              Gestiona las fotos, el número de likes/comentarios y los enlaces a cada post en tiempo real.
                            </p>
                          </div>
                          {!isAddingIgPost && (
                            <button
                              id="cms-add-ig-btn"
                              onClick={() => setIsAddingIgPost(true)}
                              className="bg-brand-accent text-brand-black hover:bg-brand-white hover:text-brand-black px-4 py-2 text-[10px] uppercase tracking-widest font-bold rounded-xs transition-colors duration-300 flex items-center space-x-1 cursor-pointer"
                            >
                              <Plus size={12} />
                              <span>Nueva Foto</span>
                            </button>
                          )}
                        </div>

                        {isAddingIgPost ? (
                          /* INSTAGRAM ADD/EDIT FORM */
                          <form onSubmit={handleIgSubmit} className="bg-brand-gray-dark border border-white/10 p-6 rounded-xs space-y-6">
                            <div className="flex justify-between items-center border-b border-white/10 pb-4">
                              <h5 className="font-display text-sm font-semibold text-brand-white flex items-center gap-1.5">
                                <Sparkles size={14} className="text-brand-accent" />
                                {editingIgPost ? 'Editar Publicación' : 'Añadir Publicación al Feed'}
                              </h5>
                              <button
                                id="cms-cancel-ig-form-btn"
                                type="button"
                                onClick={closeIgForm}
                                className="text-xs text-zinc-400 hover:text-brand-white cursor-pointer uppercase tracking-wider"
                              >
                                Cancelar
                              </button>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                              {/* Image (File Upload or URL) */}
                              <div>
                                <label className="block text-[9px] uppercase tracking-widest text-brand-accent font-bold mb-1.5 flex justify-between items-center">
                                  <span>Imagen de la Publicación *</span>
                                  <span className="text-[8px] text-zinc-400">Sube un archivo o ingresa URL</span>
                                </label>
                                
                                {/* Drag & Drop Zone */}
                                <div
                                  onDragOver={(e) => handleDragOver(e, 'instagram')}
                                  onDragLeave={() => handleDragLeave('instagram')}
                                  onDrop={(e) => handleDrop(e, 'instagram')}
                                  className={`relative border border-dashed rounded-xs transition-all duration-300 flex flex-col items-center justify-center p-4 min-h-[140px] text-center cursor-pointer ${
                                    isDraggingIg 
                                      ? 'border-brand-accent bg-brand-accent/10' 
                                      : 'border-white/15 bg-brand-black hover:border-white/30'
                                  }`}
                                  onClick={(e) => {
                                    if ((e.target as HTMLElement).closest('.stop-click-prop')) return;
                                    document.getElementById('ig-file-input')?.click();
                                  }}
                                >
                                  {igForm.imageUrl ? (
                                    <div className="relative w-full h-32 group rounded-xs overflow-hidden">
                                      <img 
                                        src={igForm.imageUrl} 
                                        alt="Vista previa de Instagram" 
                                        className="w-full h-full object-cover"
                                      />
                                      <div className="absolute inset-0 bg-brand-black/75 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center space-y-2">
                                        <Upload size={20} className="text-brand-accent animate-bounce" />
                                        <span className="text-[10px] uppercase tracking-widest text-brand-white font-bold">Cambiar Imagen</span>
                                        <span className="text-[8px] text-zinc-400">Haz clic o arrastra otra imagen</span>
                                      </div>
                                      
                                      {/* Quick remove button */}
                                      <button
                                        type="button"
                                        onClick={(e) => {
                                          e.stopPropagation();
                                          setIgForm(prev => ({ ...prev, imageUrl: '' }));
                                        }}
                                        className="stop-click-prop absolute top-2 right-2 p-1.5 bg-brand-black/80 hover:bg-red-500 text-brand-white rounded-xs transition-colors cursor-pointer"
                                        title="Quitar imagen"
                                      >
                                        <X size={12} />
                                      </button>
                                    </div>
                                  ) : (
                                    <div className="flex flex-col items-center justify-center space-y-2 py-4 w-full h-full">
                                      <div className="p-3 rounded-full bg-white/5 text-brand-accent border border-white/5">
                                        <Upload size={20} />
                                      </div>
                                      <div>
                                        <p className="text-xs text-brand-white font-semibold">Sube una imagen desde tu dispositivo</p>
                                        <p className="text-[10px] text-zinc-400 mt-1">Haz clic para buscar, o arrastra y suelta el archivo aquí</p>
                                      </div>
                                      <span className="text-[8px] text-zinc-500 font-mono uppercase">PNG, JPG, WEBP de hasta 5MB</span>
                                    </div>
                                  )}
                                  
                                  <input
                                    id="ig-file-input"
                                    type="file"
                                    accept="image/*"
                                    onChange={(e) => handleImageUpload(e, 'instagram')}
                                    className="hidden"
                                  />
                                </div>

                                {/* Manual URL Input toggle / details */}
                                <details className="mt-3 group">
                                  <summary className="text-[9px] uppercase tracking-widest text-zinc-400 hover:text-brand-accent cursor-pointer transition-colors focus:outline-none select-none list-none flex items-center gap-1">
                                    <span className="transition-transform group-open:rotate-90">▶</span>
                                    <span>O pegar URL directa de imagen</span>
                                  </summary>
                                  <div className="mt-2 space-y-2">
                                    <input
                                      type="text"
                                      value={igForm.imageUrl}
                                      onChange={(e) => setIgForm(prev => ({ ...prev, imageUrl: e.target.value }))}
                                      placeholder="Ej. https://images.unsplash.com/..."
                                      className="w-full bg-brand-black border border-white/15 p-2 rounded-xs text-xs text-brand-white focus:outline-none focus:border-brand-accent"
                                    />
                                    {/* Preset Suggestions */}
                                    <div className="flex gap-1.5 overflow-x-auto pb-1">
                                      {["https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=600&q=80", "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=600&q=80"].map((u, i) => (
                                        <button
                                          key={i}
                                          type="button"
                                          onClick={() => setIgForm(prev => ({ ...prev, imageUrl: u }))}
                                          className="text-[8px] bg-white/5 border border-white/10 px-2 py-0.5 rounded-xs hover:border-brand-accent text-zinc-400 hover:text-brand-white transition-colors cursor-pointer whitespace-nowrap"
                                        >
                                          Preajuste {i+1}
                                        </button>
                                      ))}
                                    </div>
                                  </div>
                                </details>
                              </div>


                              {/* Permalink */}
                              <div className="md:col-span-2">
                                <label className="block text-[9px] uppercase tracking-widest text-zinc-400 font-bold mb-1.5">
                                  Enlace de Instagram (Permalink)
                                </label>
                                <input
                                  type="text"
                                  value={igForm.permalink}
                                  onChange={(e) => setIgForm(prev => ({ ...prev, permalink: e.target.value }))}
                                  placeholder="Ej. https://instagram.com/p/..."
                                  className="w-full bg-brand-black border border-white/15 p-2.5 rounded-xs text-xs text-brand-white focus:outline-none focus:border-brand-accent"
                                />
                              </div>
                            </div>

                            {/* Caption */}
                            <div>
                              <label className="block text-[9px] uppercase tracking-widest text-brand-accent font-bold mb-1.5">
                                Texto del Post (Caption) *
                              </label>
                              <textarea
                                value={igForm.caption}
                                onChange={(e) => setIgForm(prev => ({ ...prev, caption: e.target.value }))}
                                placeholder="Describe el post de instagram..."
                                rows={2}
                                className="w-full bg-brand-black border border-white/15 p-2.5 rounded-xs text-xs text-brand-white focus:outline-none focus:border-brand-accent resize-none"
                                required
                              />
                            </div>

                            {/* Submit controls */}
                            <div className="pt-4 border-t border-white/10 flex justify-end space-x-3">
                              <button
                                type="button"
                                onClick={closeIgForm}
                                className="px-6 py-3 border border-white/10 hover:border-white/25 text-brand-white text-[10px] uppercase tracking-widest font-bold rounded-xs transition-colors cursor-pointer"
                              >
                                Volver a la Lista
                              </button>
                              <button
                                type="submit"
                                className="bg-brand-accent text-brand-black hover:bg-brand-white hover:text-brand-black px-8 py-3 text-[10px] uppercase tracking-widest font-extrabold rounded-xs transition-all duration-300 shadow-md flex items-center space-x-2 cursor-pointer"
                              >
                                <Save size={12} />
                                <span>{editingIgPost ? 'Guardar Cambios' : 'Añadir Post'}</span>
                              </button>
                            </div>
                          </form>
                        ) : (
                          /* INSTAGRAM POSTS TILES */
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {instagramFeed.map((post) => (
                              <div key={post.id} className="bg-brand-gray-dark border border-white/5 p-4 rounded-xs flex gap-4 hover:border-white/15 transition-all">
                                <div className="w-16 h-16 bg-black rounded-xs overflow-hidden border border-white/10 flex-shrink-0">
                                  <img src={post.imageUrl} alt="Instagram" className="w-full h-full object-cover" />
                                </div>
                                <div className="flex-1 min-w-0 flex flex-col justify-between">
                                  <div>
                                    <p className="text-[10px] text-zinc-400 font-mono leading-none">ID: {post.id}</p>
                                    <p className="text-xs text-zinc-200 truncate mt-1.5 font-semibold">
                                      {post.caption}
                                    </p>
                                  </div>
                                  <div className="flex items-center space-x-2 mt-2 self-end">
                                    <button
                                      onClick={() => startEditIg(post)}
                                      className="p-1.5 border border-white/10 hover:border-brand-accent text-zinc-400 hover:text-brand-accent rounded-xs transition-colors cursor-pointer"
                                    >
                                      <Edit2 size={11} />
                                    </button>
                                    <button
                                      onClick={() => handleDeleteIg(post.id)}
                                      className="p-1.5 border border-white/10 hover:border-red-400 text-zinc-400 hover:text-red-400 rounded-xs transition-colors cursor-pointer"
                                    >
                                      <Trash2 size={11} />
                                    </button>
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}
          </motion.div>

          {/* Custom Confirmation Modal */}
          <AnimatePresence>
            {confirmState?.isOpen && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-[200] flex items-center justify-center bg-black/85 backdrop-blur-xs p-4"
              >
                <motion.div
                  initial={{ scale: 0.95, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.95, opacity: 0 }}
                  transition={{ type: 'spring', duration: 0.3 }}
                  className="w-full max-w-md bg-brand-black border border-white/10 p-6 rounded-xs shadow-2xl"
                  onClick={(e) => e.stopPropagation()}
                >
                  <div className="flex items-start space-x-3.5">
                    <div className="p-3 bg-red-500/10 border border-red-500/20 text-red-500 rounded-xs flex-shrink-0">
                      <AlertTriangle size={20} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-display font-bold text-sm text-brand-white uppercase tracking-wider">
                        {confirmState.title}
                      </h3>
                      <p className="text-xs text-zinc-400 mt-2 leading-relaxed">
                        {confirmState.message}
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-white/5 flex justify-end space-x-3">
                    <button
                      type="button"
                      onClick={() => setConfirmState(null)}
                      className="px-4 py-2 border border-white/10 hover:border-white/25 text-brand-white text-[10px] uppercase tracking-widest font-bold rounded-xs transition-colors cursor-pointer"
                    >
                      Cancelar
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        confirmState.onConfirm();
                      }}
                      className="bg-red-500 text-brand-white hover:bg-red-600 px-5 py-2 text-[10px] uppercase tracking-widest font-extrabold rounded-xs transition-colors cursor-pointer flex items-center space-x-1.5 shadow-md"
                    >
                      <Trash2 size={11} />
                      <span>Confirmar</span>
                    </button>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
