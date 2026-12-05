import { Routes } from '@angular/router';
import { Mainbody } from '../mainbody/mainbody';
import { About } from '../about/about';

export const routes: Routes = [
  { path: '', component: Mainbody },
  { path: 'about', component: About },
];
