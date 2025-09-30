import { RouterModule, Routes } from '@angular/router';
import { LoginModelComponent } from './componentes/login-model/login-model.component';
import { RegsiterComponentComponent } from './componentes/regsiter-component/regsiter-component.component';
import { UserComponentComponent } from './componentes/user-component/user-component.component';
import { AdminComponentComponent } from './componentes/admin-component/admin-component.component';
import path from 'path';
export const routes: Routes = [ {path:"login", component:LoginModelComponent},
    {path:"register", component:RegsiterComponentComponent},
    {path:"user", component:UserComponentComponent},
    {path:"admin", component:AdminComponentComponent}, 
    { path: 'register/:id', component: RegsiterComponentComponent ,    data: { renderMode: 'ssr' } 
}, 
    { path: '', redirectTo: '/login' ,pathMatch : 'full'}, 
  { path: '**', redirectTo: '/login' } 
];


export class AppRoutingModule {}
