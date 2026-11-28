import { Component, OnInit, inject, signal } from '@angular/core';
import { Produto } from '../../servicos/produto';

@Component({
  selector: 'app-painel-principal',
  standalone: false,
  styleUrl: './painel-principal.css',
  templateUrl: './painel-principal.html',
})
export class PainelPrincipal implements OnInit {
  private produtoService = inject(Produto);
  produtos = signal<any[]>([]);

  ngOnInit(): void {
    this.produtoService.obterProdutos().subscribe(dados => {
      this.produtos.set(dados);
    });
  }
}