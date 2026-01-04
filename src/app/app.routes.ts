import { Routes } from '@angular/router';
import { adminGuard, authGuard } from './core/guards/auth.guard';
import { AdminLayoutComponent } from './features/admin/admin.layout';
import { AdminDashboardComponent } from './features/admin/dashboard/dashboard.component';
import { MembersListComponent } from './features/admin/members/members-list.component';

export const routes: Routes = [
  {
    path: 'admin',
    component: AdminLayoutComponent,
    canActivate: [authGuard, adminGuard],
    children: [
      {
        path: 'dashboard',
        component: AdminDashboardComponent
      },
      {
        path: 'members',
        component: MembersListComponent
      },
      {
        path: 'members/:id',
        loadComponent: () =>
          import('./features/admin/members/member-detail.component').then(
            m => m.MemberDetailComponent
          )
      },
      {
        path: 'members/new',
        loadComponent: () =>
          import('./features/admin/members/member-form.component').then(
            m => m.MemberFormComponent
          )
      },
      {
        path: 'posts',
        loadComponent: () =>
          import('./features/admin/posts/posts-list.component').then(
            m => m.PostsListComponent
          )
      },
      {
        path: 'cards',
        loadComponent: () =>
          import('./features/admin/cards/cards.component').then(
            m => m.CardsComponent
          )
      },
      {
        path: 'exports',
        loadComponent: () =>
          import('./features/admin/exports/exports.component').then(
            m => m.ExportsComponent
          )
      }
    ]
  },
  {
    path: 'login',
    loadComponent: () =>
      import('./features/auth/login.component').then(m => m.LoginComponent)
  },
  {
    path: 'unauthorized',
    loadComponent: () =>
      import('./features/auth/unauthorized.component').then(
        m => m.UnauthorizedComponent
      )
  },
  {
    path: '',
    redirectTo: 'admin/dashboard',
    pathMatch: 'full'
  },
  {
    path: '**',
    redirectTo: 'admin/dashboard'
  }
];
