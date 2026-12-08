'use client';
import { Img } from './Img';


import React, { useState, useEffect, useCallback } from 'react';
import { Link, useParams } from './nav';
import { ArrowLeft, Calendar, User, CheckCircle2, Play, Image as ImageIcon, X, ChevronLeft, ChevronRight, Info, Sliders, FolderOpen } from 'lucide-react';
import { useData } from '../context/DataContext';
import { PageHeader, AboutPageLogic, ServicesPageLogic, ProjectsPageLogic, ContactPageLogic } from './PublicPages';
import { BottomBanner } from './Sections';
import { whatsappLink } from '../constants';
import { useLang, useT } from '../lib/i18n/context';
import { slugify } from '../utils';
import { Fit, Wrap } from './ui';

const es = {
    detail: 'Detalle',
    notFound: 'Proyecto no encontrado',
    back: 'Volver a proyectos',
    about: 'Sobre el proyecto',
    aboutFallback: (category: string) => `Este proyecto destaca por la implementación de técnicas avanzadas en ${category}. Nuestro equipo se encargó de garantizar los más altos estándares de calidad y seguridad.`,
    pending: '* Descripción pendiente de actualización en admin.',
    scope: 'Alcance del trabajo',
    scopeDefault: ['Planificación y Diseño Técnico', 'Ejecución y Supervisión', 'Pruebas de Calidad'],
    gallery: 'Galería multimedia',
    galleryAlt: (i: number) => `Galería ${i}`,
    videoTitle: (i: number) => `Video ${i}`,
    specs: 'Ficha técnica',
    client: 'Cliente',
    clientDefault: 'Cliente Confidencial',
    location: 'Ubicación',
    locationDefault: 'República Dominicana',
    services: 'Servicios',
    quote: 'Cotizar un proyecto similar',
    related: 'Quizás le interese',
    lightboxVideo: 'Lightbox Video',
    image: 'Imagen',
    close: 'Cerrar',
    prev: 'Anterior',
    next: 'Siguiente',
    articles: 'Artículos',
    articleNotFound: 'Artículo no encontrado',
    backBlog: 'Volver al blog',
    articleContent: 'Contenido del artículo',
    moreInfo: 'Para más información sobre cómo podemos asistirle en su próximo proyecto, ',
    moreInfoLink: 'contacte a nuestro equipo de ingeniería',
    fallback1: (title: string) => `En la industria de la construcción moderna, la eficiencia y la calidad son pilares fundamentales. ${title} representa uno de los desafíos más interesantes que enfrentamos hoy en día.`,
    fallback2: 'Este artículo explora en detalle las mejores prácticas y metodologías aplicadas por Didusa SRL para garantizar resultados óptimos. La integración de nuevas tecnologías y el cumplimiento de normativas internacionales nos permiten ofrecer soluciones duraderas.',
    keyPoints: 'Puntos clave',
    points: ['Selección rigurosa de materiales certificados.', 'Cumplimiento de normativas vigentes en República Dominicana.', 'Impacto positivo en la vida útil de la edificación y reducción de costos operativos.'],
    moreInfoPlain: 'Para más información sobre cómo podemos asistirle en su próximo proyecto, no dude en contactar a nuestro equipo de ingeniería.',
};
const en: typeof es = {
    detail: 'Detail',
    notFound: 'Project not found',
    back: 'Back to projects',
    about: 'About the project',
    aboutFallback: (category: string) => `This project stands out for its use of advanced techniques in ${category}. Our team made sure the work met the highest standards of quality and safety.`,
    pending: '* Description pending update in the admin panel.',
    scope: 'Scope of work',
    scopeDefault: ['Planning and Technical Design', 'Execution and Supervision', 'Quality Testing'],
    gallery: 'Media gallery',
    galleryAlt: (i: number) => `Gallery ${i}`,
    videoTitle: (i: number) => `Video ${i}`,
    specs: 'Project details',
    client: 'Client',
    clientDefault: 'Confidential Client',
    location: 'Location',
    locationDefault: 'Dominican Republic',
    services: 'Services',
    quote: 'Request a quote for a similar project',
    related: 'You may also be interested in',
    lightboxVideo: 'Lightbox Video',
    image: 'Image',
    close: 'Close',
    prev: 'Previous',
    next: 'Next',
    articles: 'Articles',
    articleNotFound: 'Article not found',
    backBlog: 'Back to the blog',
    articleContent: 'Article content',
    moreInfo: 'For more information on how we can help with your next project, please ',
    moreInfoLink: 'get in touch with our engineering team',
    fallback1: (title: string) => `In modern construction, efficiency and quality are fundamental pillars. ${title} is one of the most interesting challenges we face today.`,
    fallback2: 'This article looks in detail at the best practices and methods Didusa SRL applies to guarantee outstanding results. Integrating new technologies and complying with international standards allows us to deliver lasting solutions.',
    keyPoints: 'Key points',
    points: ['Rigorous selection of certified materials.', 'Compliance with current regulations in the Dominican Republic.', 'A positive impact on the service life of the building and lower operating costs.'],
    moreInfoPlain: 'For more information on how we can help with your next project, please get in touch with our engineering team.',
};
const COPY = { es, en };

// --- EXPORTED PAGES FROM MODULE ---
export const AboutPage = AboutPageLogic;
export const ServicesPage = ServicesPageLogic;
export const ProjectsPage = ProjectsPageLogic;
export const ContactPage = ContactPageLogic;

// --- DETAIL PAGES KEPT HERE FOR SIMPLICITY ---

export const ProjectDetailPage = () => {
    const t = useT(COPY);
    const lang = useLang();
    const { slug, id } = useParams();
    const { projects } = useData();
    const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
    const [cloudinaryImages, setCloudinaryImages] = useState<{ type: 'image' | 'video'; url: string; caption?: string }[]>([]);
    const [loadingCloudinary, setLoadingCloudinary] = useState(false);
    const [cloudinaryError, setCloudinaryError] = useState<boolean>(false);
    
    const urlParam = slug || id;
    const project = projects.find(p => {
        if (!p) return false;
        return slugify(p.title) === urlParam || p.id?.toString() === urlParam;
    });

    // Reset lightbox when project changes
    useEffect(() => {
        setLightboxIndex(null);
    }, [urlParam]);

    // Keyboard navigation for lightbox
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (lightboxIndex === null) return;
            if (e.key === 'Escape') setLightboxIndex(null);
            if (e.key === 'ArrowLeft') handlePrev();
            if (e.key === 'ArrowRight') handleNext();
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [lightboxIndex]);

    // Fetch dynamic Cloudinary images if cloudinaryTag and cloudinaryCloudName are specified
    useEffect(() => {
        if (!project || !project.cloudinaryCloudName || !project.cloudinaryTag) {
            setCloudinaryImages([]);
            setCloudinaryError(false);
            return;
        }

        const fetchImages = async () => {
            setLoadingCloudinary(true);
            setCloudinaryError(false);
            
            // Try different candidate tags in sequence
            const tagsToTry = [
                project.cloudinaryTag,
                project.cloudinaryTag.toLowerCase(),
                "lopesan",
                "lopesas",
                "proyecto-lopesan",
                "proyecto_lopesan"
            ];
            const uniqueTags = Array.from(new Set(tagsToTry.filter(Boolean)));
            
            let loadedImages: { type: 'image'; url: string; caption: string }[] = [];
            let success = false;

            for (const tag of uniqueTags) {
                try {
                    const url = `https://res.cloudinary.com/${project.cloudinaryCloudName}/image/list/${tag}.json`;
                    const res = await fetch(url);
                    if (res.ok) {
                        const data = await res.json();
                        if (data && data.resources && data.resources.length > 0) {
                            loadedImages = data.resources.map((r: any) => ({
                                type: 'image' as const,
                                url: `https://res.cloudinary.com/${project.cloudinaryCloudName}/image/upload/v${r.version}/${r.public_id}.${r.format}`,
                                caption: r.context?.custom?.caption || `${project.title} - ${t.detail}`
                            }));
                            success = true;
                            break; // Stop at first successful tag load
                        }
                    }
                } catch (err) {
                    console.warn(`Could not load Cloudinary tag "${tag}":`, err);
                }
            }

            if (success && loadedImages.length > 0) {
                setCloudinaryImages(loadedImages);
                setCloudinaryError(false);
            } else {
                setCloudinaryImages([]);
                setCloudinaryError(true);
            }
            setLoadingCloudinary(false);
        };

        fetchImages();
    }, [project?.cloudinaryCloudName, project?.cloudinaryTag, t.detail]);

    if (!project) return <div className="py-40 text-center">{t.notFound}</div>;

    // Combine static gallery with dynamically fetched Cloudinary images (ignoring duplicates)
    const baseGallery = project.gallery || [];
    const galleryUrls = new Set(baseGallery.map(item => item.url));
    const uniqueCloudinaryImages = cloudinaryImages.filter(item => !galleryUrls.has(item.url));
    const gallery = [...baseGallery, ...uniqueCloudinaryImages];
    
    // Logic for related projects (show 3 projects that are NOT the current one)
    const relatedProjects = projects.filter(p => p.id !== project.id).slice(0, 3);

    const getEmbedUrl = (url: string) => {
        // Simple helper to convert standard youtube links to embed
        if (url.includes('youtube.com/watch?v=')) {
            return url.replace('watch?v=', 'embed/');
        } else if (url.includes('youtu.be/')) {
            return url.replace('youtu.be/', 'youtube.com/embed/');
        }
        return url; // Assume already embed or direct video file
    };

    const handlePrev = (e?: React.MouseEvent) => {
        e?.stopPropagation();
        setLightboxIndex((prev) => (prev !== null ? (prev - 1 + gallery.length) % gallery.length : null));
    };

    const handleNext = (e?: React.MouseEvent) => {
        e?.stopPropagation();
        setLightboxIndex((prev) => (prev !== null ? (prev + 1) % gallery.length : null));
    };

    return (
        <>
            <div className="bg-galv pb-12 pt-32 md:pt-40">
                <Wrap>
                    <Link to="/projects" className="inline-flex items-center gap-2 font-bold text-acero transition hover:text-ducto"><ArrowLeft size={16} aria-hidden="true"/> {t.back}</Link>
                    <p className="mt-8 text-sm font-bold text-azul">{project.category}</p>
                    <h1 className="display mt-2 max-w-[22ch] text-[clamp(2.2rem,5vw,4.6rem)] text-ducto">{project.title}</h1>
                    <div className="chamfer mt-10 bg-chapa">
                        <Img src={project.image} alt={project.title} sizes="(min-width: 1280px) 1280px, 100vw" width={1600} height={800} {...({ fetchpriority: 'high' } as Record<string, string>)} className="aspect-[16/8] w-full object-cover"/>
                    </div>
                </Wrap>
            </div>

            <Fit tone="white" size="md" labelledBy="project-about-title">
                <Wrap>
                <div className="grid gap-14 lg:grid-cols-12">
                    <div className="lg:col-span-8">
                        <h2 id="project-about-title" className="display mb-6 text-3xl" style={{ fontStretch: '112%' }}>{t.about}</h2>
                        
                        {project.description ? (
                             <p className="text-acero text-lg leading-relaxed mb-6 whitespace-pre-line">
                                {project.description}
                             </p>
                        ) : (
                            <p className="text-acero text-lg leading-relaxed mb-6">
                                {t.aboutFallback(project.category)}
                                <br/><br/>
                                <span className="text-sm italic text-acero">{t.pending}</span>
                            </p>
                        )}
                        
                        <h3 className="display mb-4 mt-10 text-2xl" style={{ fontStretch: '112%' }}>{t.scope}</h3>
                        {project.scope && project.scope.length > 0 ? (
                            <ul className="space-y-2 mb-12">
                               {project.scope.map((item, i) => (
                                    <li key={i} className="flex items-center text-acero">
                                        <CheckCircle2 className="text-frio mr-2 flex-shrink-0" size={18}/> 
                                        <span>{item}</span>
                                    </li>
                               ))}
                            </ul>
                        ) : (
                            <ul className="space-y-2 mb-12">
                               {t.scopeDefault.map((item) => (
                                   <li key={item} className="flex items-center text-acero"><CheckCircle2 className="text-frio mr-2" size={18}/> {item}</li>
                               ))}
                            </ul>
                        )}

                        {/* GALLERY SECTION */}
                        {gallery.length > 0 && (
                            <div className="mt-12">
                                <h3 className="display mb-6 text-2xl" style={{ fontStretch: '112%' }}>{t.gallery}</h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    {gallery.map((item, idx) => (
                                        <div 
                                            key={idx} 
                                            className="chamfer chamfer-sm overflow-hidden bg-ducto cursor-pointer"
                                            onClick={() => setLightboxIndex(idx)}
                                        >
                                            {item.type === 'video' ? (
                                                <div className="aspect-video w-full relative group">
                                                    {/* Video Cover / Placeholder to allows click */}
                                                    <div className="absolute inset-0 z-10 flex items-center justify-center bg-black/20 group-hover:bg-black/40 transition">
                                                        <Play size={48} className="text-white opacity-80 group-hover:scale-110 transition"/>
                                                    </div>
                                                    <iframe 
                                                        src={getEmbedUrl(item.url)} 
                                                        className="w-full h-full pointer-events-none" // Disable interaction in preview to allow lightbox click
                                                        title={t.videoTitle(idx)} 
                                                        frameBorder="0"
                                                    ></iframe>
                                                </div>
                                            ) : (
                                                <div className="aspect-video w-full group relative overflow-hidden">
                                                    <img 
                                                        src={item.url} 
                                                        alt={item.caption || t.galleryAlt(idx)} 
                                                        className="w-full h-full object-cover"
                                                    />
                                                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition flex items-center justify-center">
                                                         <ImageIcon className="text-white opacity-0 group-hover:opacity-100 transition transform scale-50 group-hover:scale-100" />
                                                    </div>
                                                    {item.caption && (
                                                        <div className="absolute bottom-0 left-0 right-0 bg-black/60 text-white text-xs p-2 opacity-0 group-hover:opacity-100 transition">
                                                            {item.caption}
                                                        </div>
                                                    )}
                                                </div>
                                            )}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}



                    </div>
                    <div className="lg:col-span-4">
                        <div className="chamfer bg-galv p-8 lg:sticky lg:top-24">
                            <h3 className="display mb-6 border-b-2 border-ducto pb-4 text-2xl" style={{ fontStretch: '112%' }}>{t.specs}</h3>
                            <div className="space-y-4">
                                <div>
                                    <span className="block text-sm font-bold text-acero">{t.client}</span>
                                    <span className="font-semibold text-ducto">{project.client || t.clientDefault}</span>
                                </div>
                                <div>
                                    <span className="block text-sm font-bold text-acero">{t.location}</span>
                                    <span className="font-semibold text-ducto">{project.location || t.locationDefault}</span>
                                </div>
                                <div>
                                    <span className="block text-sm font-bold text-acero">{t.services}</span>
                                    <span className="font-semibold text-ducto">{project.category}</span>
                                </div>
                            </div>
                            <a 
                                href={whatsappLink(lang)}
                                target="_blank"
                                rel="noopener noreferrer" 
                                className="btn btn-azul mt-8 w-full justify-center"
                            >
                               {t.quote}
                            </a>
                        </div>
                    </div>
                </div>
                </Wrap>
            </Fit>

            {/* RELATED PROJECTS SECTION */}
            {relatedProjects.length > 0 && (
                <Fit tone="light" size="md" labelledBy="related-title">
                    <Wrap>
                        <h3 id="related-title" className="display mb-8 text-3xl" style={{ fontStretch: '112%' }}>{t.related}</h3>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            {relatedProjects.map(p => (
                                <Link to={`/projects/${slugify(p.title)}`} key={p.id} className="group block">
                                     <div className="chamfer overflow-hidden bg-chapa">
                                        <Img src={p.image} alt="" width={700} height={500} loading="lazy" className="aspect-[4/3] w-full object-cover transition duration-700 group-hover:scale-[1.04]"/>
                                     </div>
                                     <p className="mt-4 text-sm font-bold text-azul">{p.category}</p>
                                     <h4 className="display mt-1 text-xl" style={{ fontStretch: '112%' }}><span className="u-grow">{p.title}</span></h4>
                                </Link>
                            ))}
                        </div>
                    </Wrap>
                </Fit>
            )}

            {/* LIGHTBOX MODAL */}
            {lightboxIndex !== null && (
                <div className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center backdrop-blur-sm" onClick={() => setLightboxIndex(null)}>
                    {/* Close Button */}
                    <button 
                        onClick={() => setLightboxIndex(null)}
                        aria-label={t.close}
                        className="absolute top-4 right-4 text-white/70 hover:text-white transition p-2 bg-white/10 rounded-full"
                    >
                        <X size={32} />
                    </button>

                    {/* Navigation Buttons */}
                    <button 
                        onClick={handlePrev}
                        aria-label={t.prev}
                        className="absolute left-4 text-white/70 hover:text-white transition p-4 bg-white/10 hover:bg-white/20 rounded-full hidden md:block"
                    >
                        <ChevronLeft size={40} />
                    </button>
                    <button 
                        onClick={handleNext}
                        aria-label={t.next}
                        className="absolute right-4 text-white/70 hover:text-white transition p-4 bg-white/10 hover:bg-white/20 rounded-full hidden md:block"
                    >
                        <ChevronRight size={40} />
                    </button>

                    {/* Content */}
                    <div 
                        className="max-w-[90vw] max-h-[85vh] relative flex flex-col items-center justify-center" 
                        onClick={(e) => e.stopPropagation()} // Prevent closing when clicking content
                    >
                        {gallery[lightboxIndex].type === 'video' ? (
                            <div className="aspect-video w-[80vw] md:w-[60vw]">
                                <iframe 
                                    src={getEmbedUrl(gallery[lightboxIndex].url)} 
                                    className="w-full h-full rounded shadow-2xl" 
                                    title={t.lightboxVideo} 
                                    allowFullScreen
                                ></iframe>
                            </div>
                        ) : (
                            <img 
                                src={gallery[lightboxIndex].url} 
                                alt={gallery[lightboxIndex].caption || t.image} 
                                className="max-w-full max-h-[80vh] object-contain rounded shadow-2xl"
                            />
                        )}
                        
                        {/* Caption & Counter */}
                        <div className="mt-4 text-center text-white">
                            <p className="text-lg font-medium">{gallery[lightboxIndex].caption}</p>
                            <p className="text-sm text-acero mt-1">
                                {lightboxIndex + 1} / {gallery.length}
                            </p>
                        </div>

                         {/* Mobile Nav Helper (Below Image) */}
                         <div className="flex md:hidden justify-center gap-8 mt-4">
                            <button onClick={handlePrev} aria-label={t.prev} className="p-3 bg-white/10 rounded-full text-white"><ChevronLeft /></button>
                            <button onClick={handleNext} aria-label={t.next} className="p-3 bg-white/10 rounded-full text-white"><ChevronRight /></button>
                         </div>
                    </div>
                </div>
            )}

            <BottomBanner />
        </>
    )
}

export const BlogPage = () => {
  const t = useT(COPY);
  const { blogPosts, pageHeaders } = useData();
  const header = pageHeaders['blog'];

  return (
    <>
      <PageHeader title={header.title} subtitle={header.subtitle} bgImage={header.bgImage} />
      <Fit tone="white" size="md" labelledBy="blog-list-title">
        <Wrap>
          <h2 id="blog-list-title" className="sr-only">{t.articles}</h2>
          <ul className="border-t-2 border-ducto">
            {blogPosts.map(post => (
              <li key={post.id} className="border-b border-chapa">
                <Link to={`/blog/${post.id}`} className="group grid items-center gap-5 py-8 md:grid-cols-[9rem_1fr_13rem] md:gap-10">
                  <p className="text-sm font-bold text-acero">
                    <span className="block text-azul">{post.category}</span>
                    <span className="block">{post.date}</span>
                  </p>
                  <div>
                    <h3 className="display text-2xl md:text-3xl" style={{ fontStretch: '112%' }}><span className="u-grow">{post.title}</span></h3>
                    <p className="mt-2 line-clamp-2 max-w-[62ch] text-acero">{post.excerpt}</p>
                  </div>
                  <div className="chamfer chamfer-sm hidden bg-chapa md:block">
                    <Img src={post.image} alt="" width={520} height={340} loading="lazy" className="aspect-[3/2] w-full object-cover transition duration-700 group-hover:scale-105" />
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </Wrap>
      </Fit>
      <BottomBanner />
    </>
  );
};

export const BlogPostPage = () => {
    const t = useT(COPY);
    const { id } = useParams();
    const { blogPosts } = useData();
    const post = blogPosts.find(p => p.id === Number(id));

    if (!post) return <div className="py-40 text-center">{t.articleNotFound}</div>;

    return (
        <>
            <div className="bg-galv pb-12 pt-32 md:pt-40">
                <Wrap>
                    <p className="text-sm font-bold text-azul">{post.category}</p>
                    <h1 className="display mt-2 max-w-[24ch] text-[clamp(2rem,4.6vw,4.2rem)] text-ducto">{post.title}</h1>
                    <p className="mt-5 flex items-center gap-2 text-sm font-semibold text-acero"><Calendar size={16} aria-hidden="true"/> {post.date}</p>
                    <div className="chamfer mt-10 bg-chapa">
                        <Img src={post.image} alt="" width={1600} height={800} {...({ fetchpriority: 'high' } as Record<string, string>)} className="aspect-[16/8] w-full object-cover" />
                    </div>
                </Wrap>
            </div>

            <Fit tone="white" size="md" labelledBy="article-title">
                <Wrap>
                    <article className="max-w-[68ch]">
                        <Link to="/blog" className="inline-flex items-center gap-2 font-bold text-acero transition hover:text-ducto"><ArrowLeft size={16} aria-hidden="true"/> {t.backBlog}</Link>
                        <h2 id="article-title" className="sr-only">{t.articleContent}</h2>
                        <p className="mt-8 border-l-4 border-azul pl-5 text-xl font-medium leading-relaxed text-ducto">{post.excerpt}</p>
                        <div className="mt-8 space-y-6 text-lg leading-relaxed text-acero">
                            {post.body ? (
                              <>
                                {post.body.map((block, i) => (
                                  <React.Fragment key={i}>
                                    {block.h && <h3 className="display pt-4 text-2xl text-ducto" style={{ fontStretch: '112%' }}>{block.h}</h3>}
                                    {block.p && <p>{block.p}</p>}
                                    {block.ul && (
                                      <ul className="space-y-3">
                                        {block.ul.map(t => (
                                          <li key={t} className="flex items-start gap-3"><span aria-hidden="true" className="mt-3 h-1.5 w-3 flex-none bg-azul" />{t}</li>
                                        ))}
                                      </ul>
                                    )}
                                  </React.Fragment>
                                ))}
                                <p>
                                  {t.moreInfo}<Link to="/contact" className="font-bold text-azul underline underline-offset-4">{t.moreInfoLink}</Link>.
                                </p>
                              </>
                            ) : (
                              <>
                            <p>{t.fallback1(post.title)}</p>
                            <p>{t.fallback2}</p>
                            <h3 className="display pt-4 text-2xl text-ducto" style={{ fontStretch: '112%' }}>{t.keyPoints}</h3>
                            <ul className="space-y-3">
                               {t.points.map(point => (
                                 <li key={point} className="flex items-start gap-3"><span aria-hidden="true" className="mt-3 h-1.5 w-3 flex-none bg-azul" />{point}</li>
                               ))}
                            </ul>
                            <p>{t.moreInfoPlain}</p>
                              </>
                            )}
                        </div>
                    </article>
                </Wrap>
            </Fit>
            <BottomBanner />
        </>
    );
};
