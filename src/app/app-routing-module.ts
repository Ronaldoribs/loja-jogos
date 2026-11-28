import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PainelPrincipal } from './componentes/painel-principal/painel-principal';
import { CadastroProduto } from './componentes/cadastro-produto/cadastro-produto';

const routes: Routes = [
  { path: '', component: PainelPrincipal },
  { path: 'cadastro', component: CadastroProduto }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }