import { Routes } from '@angular/router';
import { adminGuard, authGuard } from './core/guards/auth.guard';
import { AdminLayoutComponent } from './features/admin/admin.layout';
import { AdminDashboardComponent } from './features/admin/dashboard/dashboard.component';
import { MembersListComponent } from './features/admin/members/members-list.component';
import { MemberDetailComponent } from './features/admin/members/member-detail.component';
import { MemberFormComponent } from './features/admin/members/member-form.component';
import { PostsListComponent } from './features/admin/posts/posts-list.component';
import { CardsComponent } from './features/admin/cards/cards.component';
import { ExportsComponent } from './features/admin/exports/exports.component';
import { LoginComponent } from './features/auth/login.component';
import { UnauthorizedComponent } from './features/auth/unauthorized.component';
import { WelcomeComponent } from './features/public/welcome.component';

export const routes: Routes = [
  {
    path: '',
    component: WelcomeComponent
  },
  {
    path: 'login',
    component: LoginComponent
  },
  {
    path: 'unauthorized',
    component: UnauthorizedComponent
  },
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
        component: MemberDetailComponent
      },
      {
        path: 'members/new',
        component: MemberFormComponent
      },
      {
        path: 'posts',
        component: PostsListComponent
      },
      {
        path: 'cards',
        component: CardsComponent
      },
      {
        path: 'exports',
        component: ExportsComponent
      },
      {
        path: '',
        redirectTo: 'dashboard',
        pathMatch: 'full'
      }
    ]
  },
  {
    path: 'form',
    loadComponent: () =>
      import('./features/public/census-form/census-form.component').then(
        m => m.CensusFormComponent
      )
  },
  {
    path: '**',
    redirectTo: ''
  }
];
