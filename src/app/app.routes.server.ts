import { RenderMode, ServerRoute } from '@angular/ssr';

export const serverRoutes: ServerRoute[] = [
  
   { path: '', renderMode: RenderMode.Prerender },
  { path: 'login', renderMode: RenderMode.Prerender },
  { path: 'register', renderMode: RenderMode.Prerender },
  { path: 'user', renderMode: RenderMode.Prerender },
  { path: 'admin', renderMode: RenderMode.Prerender },

  { path: 'register/:id', renderMode: RenderMode.Server },

  { path: '**', renderMode: RenderMode.Server }
  
];
