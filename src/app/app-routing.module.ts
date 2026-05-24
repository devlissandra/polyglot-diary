import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { IdiomasComponent } from './components/idiomas/idiomas.component';
import { VocabularioComponent } from './components/vocabulario/vocabulario.component';
import { CronogramaComponent } from './components/cronograma/cronograma.component';
import { SobreComponent } from './components/sobre/sobre.component';
import { QuemSomosComponent } from './components/quem-somos/quem-somos.component';
import { ContatoComponent } from './components/contato/contato.component';

const routes: Routes = [
  { path: '',            component: HomeComponent },
  { path: 'idiomas',     component: IdiomasComponent },
  { path: 'vocabulario', component: VocabularioComponent },
  { path: 'cronograma',  component: CronogramaComponent },
  { path: 'sobre',       component: SobreComponent },
  { path: 'quem-somos',  component: QuemSomosComponent },
  { path: 'contato',     component: ContatoComponent },
  { path: '**',          redirectTo: '' },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}